# Changed — Bundle Modifications Report (Part 021 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `21 / 199` (**338** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 27. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L654-L674` → after: `L500-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L500-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L500-L511) · [Before (L654-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L654-L674)

```diff
-       const eI = (0, fI.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         AI = (0, GI.e)(LI, eI),
-         TI = (0, SI.c)(AI),
-         HI = void 0 !== TI.blurhash;
-       return (0, yI.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
-           loaderType: "Secondary"
-         }), !TI.failed && (null !== TI.src || HI) && (0, yI.jsx)("div", {
-           className: XI()("SchematicImage", uI.j, {
-             SchematicImageFadeIn: TI.fadeIn && !HI
-           }),
-           style: (0, uI.h)(TI),
-           children: (0, yI.jsx)(uI.d, {
-             image: TI
-           })
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: iV
+       } = (0, AV.D)();
+       return (0, WV.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: GV,
+         ...(0, TV.i)(kV, "pointerup"),
+         children: [(0, WV.jsx)(yV.e, {
+           name: "plus"
+         }), iV(GV ? "mapPick:adding" : "mapPick:addMapShort"), !GV && (0, WV.jsx)(sV, {
+           price: FV
```

#### 28. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L699-L703` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L518-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L518-L521) · [Before (L699-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L699-L703)

```diff
-         folderName: LI,
-         onTexturePackUpdated: XI,
-         disabled: JI = !1,
-         maxFileSizeMb: BI,
-         packOwner: hI
+         maps: GV,
+         imageDir: FV,
+         onPick: kV,
+         onBack: iV
```

#### 29. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L707-L757` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L525) · [Before (L707-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L707-L757)

```diff
-       } = (0, fI.C)(), [zI, dI] = (0, AI.useState)(!1), [CI, wI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(null), sI = (0, AI.useRef)(null);
-       async function WI(II) {
-         dI(!0);
-         try {
-           const LI = await (0, GI.j)(II);
-           if ("customGame" === hI && (0, uI.i)(LI)) return void wI(pI(uI.c));
-           if (void 0 !== BI) {
-             const II = JSON.stringify(LI).length / 1048576;
-             if (II > BI) return void wI(pI("customTexturePack:packTooBig", {
-               size: II.toFixed(1),
-               max: BI
-             }))
-           }
-           wI(null), UI(null), XI(LI), sI.current = LI,
-             function(II, LI) {
-               const AI = II.modelOverrides;
- ... (35 more removed lines; see GitHub link above)
+       } = (0, AV.D)();
```

#### 30. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L759` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L527) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L759)

```diff
-         className: "CustomTexturePackContainer",
+         className: "MapAddPicker",
```

#### 31. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L761-L813` → after: `L529-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L529-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L529-L539) · [Before (L761-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L761-L813)

```diff
-           className: "CustomTextureWarning",
-           children: [pI("settingsMenu:customTextureWarning"), ".", (0, cI.jsx)("br", {}), pI("settingsMenu:viewDocumentation"), ":", " ", (0, cI.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), CI && (0, cI.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [pI("general:error"), ": ", CI]
-         }), mI && (0, cI.jsx)("div", {
-           className: "CustomTextureError",
-           children: mI
-         }), (0, cI.jsxs)("div", {
-           ...FI({
-             className: aI()("CustomTextureFolderUpload", {
- ... (37 more removed lines; see GitHub link above)
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, WV.jsx)("span", {
+             className: "MapVoteTitle",
+             children: lV("mapPick:pickTitle")
+           }), (0, WV.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, TV.i)(iV, "pointerup"),
+             children: [(0, WV.jsx)(yV.e, {
+               name: "arrow-left"
+             }), lV("mapPick:back")]
```

#### 32. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L831-L832` → after: `L557-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L557-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L557-L584) · [Before (L831-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L831-L832)

```diff
-     function GI() {
-       return !(0, KI.isMobile)()
+     function bV(VV) {
+       let {
+         name: GV,
+         src: FV,
+         onPick: iV
+       } = VV;
+       const [lV, fV] = (0, kV.useState)(!1);
+       return (0, WV.jsxs)(LV.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, TV.i)(iV, "pointerup"),
+         children: [(0, WV.jsx)("span", {
+           className: "MapAddPickerMapImage",
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L837-L839` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L590) · [Before (L837-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L837-L839)

```diff
-         disabled: LI,
-         openFolderPicker: eI,
-         onFiles: KI
+         addedBy: FV
```

#### 34. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L843-L865` → after: `L594-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L594-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L594-L603) · [Before (L843-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L843-L865)

```diff
-       } = (0, aI.C)(), yI = (0, AI.useRef)(null);
-       return (0, fI.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, fI.jsx)("input", {
-           ref: yI,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(II) {
-             const LI = Array.from(II.target.files);
-             II.target.value = "", KI(LI)
-           }
-         }), GI() && (0, fI.jsx)(XI.f, {
-           disabled: LI,
-           onClick: eI,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, AV.D)(), iV = null === (GV = (0, qV.i)("players").byId[FV]) || void 0 === GV ? void 0 : GV.name, lV = iV ? kV("mapPick:addedBy", {
+         player: (0, rV.g)(iV, EV.gameBridge.latest("hiddenPlayerNames"))
+       }) : kV("mapPick:addedTag");
+       return (0, WV.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, WV.jsx)(yV.e, {
+           name: "plus"
+         }), (0, WV.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: lV
```

#### 35. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L869-L886` → after: `L607-L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L607-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L607-L609) · [Before (L869-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L869-L886)

```diff
-   },
-   7903: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => cI,
-       d: () => JI
-     });
-     var AI = eI(5989),
-       XI = eI(2973),
-       aI = eI(73),
-       KI = eI(1309),
-       SI = eI.n(KI),
-       fI = eI(1533),
-       GI = eI(1864),
-       uI = eI(5982),
-       yI = eI(1736),
-       TI = eI(7911),
- ... (2 more removed lines; see GitHub link above)
+     var QV = FV(65309);
+     const VG = "mapVoteStrip",
+       GG = 8;
```

#### 36. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L889-L890` → after: `L612-L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L612-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L612-L614) · [Before (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L889-L890)

```diff
-       var II;
-       const [, LI] = (0, aI.useReducer)((II => II + 1), 0);
+       const VV = (0, wV.q)();
+       return 1 === VV.length && VV[0] === VG && ((0, wV.u)(VG), !0)
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L892-L912` → after: `L616-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L616-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L616-L642) · [Before (L892-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L892-L912)

```diff
-       function eI(II) {
-         uI.b.setFromJson(II, "player");
-         const eI = uI.b.saveTexturePack(),
-           AI = uI.b.toJson();
-         eI.then((II => {
-           II && (0, HI.d)(AI)
-         })), LI()
-       }
-       async function KI(II) {
-         if (uI.b.getId() !== II.metaData.id) {
-           if (uI.b.getId() === XI.n.CUSTOM && uI.b.getFromFolderName()) {
-             const II = yI.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               tone: "destructive",
- ... (5 more removed lines; see GitHub link above)
+     function kG(VV) {
+       var GV, FV, iV, MV, jV;
+       let {
+         maps: wV,
+         myVoteWeight: qV,
+         votes: aV,
+         imageDir: BV,
+         mutationLabel: mV,
+         className: DV,
+         mapAdd: UV
+       } = VV;
+       const {
+         t: JV
+       } = (0, AV.D)(), EV = qV > 1, rV = (0, dV.f)(), ZV = !EV && rV, [vV, xV] = (0, kV.useState)(null), sV = (0, YV.f)(cV.e, aV.getView()), {
+         isTouchScreen: bV,
+         loadingOverlayVisible: hV
+ ... (11 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L914` → after: `L644-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L644-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L644-L669) · [Before (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L914)

```diff
-           eI(II)
+         }), [VV]), GV
+       }(), fG = nV(UV, aV, BV, lG), KG = HV(), yG = lG && null !== KG && (null !== fG.maps || fG.adding);
+       ! function(VV) {
+         const GV = (0, kV.useRef)(!1);
+         (0, kV.useEffect)((() => {
+           VV && !GV.current && (GV.current = !0, (0, CV.f)({
+             id: "map_vote.add_map_shown"
+           }))
+         }), [VV])
+       }(yG && !fG.adding && !sV.hidden && !hV && !GG);
+       const IG = (0, gV.d)(),
+         dG = !bV && !sV.hidden && !GG && !IG;
+       (0, eV.e)(!0, dG, VG, !0);
+       const XG = dG && !hV;
+       (0, kV.useEffect)((() => {
+         if (!XG) return;
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L916-L932` → after: `L671-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L671-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L671-L767) · [Before (L916-L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L916-L932)

```diff
-       }
-       const SI = AI.b,
-         fI = [SI, ...Object.values(XI.n).filter((II => II !== SI))];
-       return (0, vI.jsx)(vI.Fragment, {
-         children: (0, vI.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, vI.jsx)("div", {
-             className: "TexturePackList",
-             children: fI.map((II => (0, vI.jsx)(JI, {
-               id: II,
-               isSelected: II === uI.b.getId(),
-               setSelected: KI
-             }, II)))
-           }), uI.b.getId() === XI.n.CUSTOM && (0, vI.jsx)(TI.d, {
-             folderName: null !== (II = uI.b.getFromFolderName()) && void 0 !== II ? II : null,
-             onTexturePackUpdated: function(II) {
- ... (1 more removed lines; see GitHub link above)
+       }), [XG, aV]);
+       const MG = ZV && !hV;
+       (0, kV.useEffect)((() => {
+         MG && (0, XV.d)()
+       }), [MG]);
+       const LG = null !== (GV = null !== (FV = sV.pending) && void 0 !== FV ? FV : null === (iV = wV.find((VV => VV[6]))) || void 0 === iV ? void 0 : iV[0]) && void 0 !== GV ? GV : null,
+         jG = null !== (MV = null === (jV = wV.find((VV => VV[0] === LG))) || void 0 === jV ? void 0 : jV[1]) && void 0 !== MV ? MV : null;
+       return hV ? null : sV.hidden ? (0, WV.jsx)(KV.f, {
+         children: (0, WV.jsxs)(LV.e, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, TV.i)((() => {
+ ... (81 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L934` → after: `L769-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L769-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L769-L780) · [Before (L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L934)

```diff
-             packOwner: "player"
+             children: wV.map(((VV, GV) => (0, WV.jsx)(iG, {
+               map: VV,
+               chance: (0, fV.k)(wV, GV),
+               mine: LG === VV[0],
+               onVote: VV => {
+                 aV.vote(VV), FG()
+               },
+               showHeads: !bV,
+               imageDir: BV,
+               mutationLabel: mV(VV[3]),
+               addShown: lG
+             }, VV[0])))
```

#### 41. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L942-L945` → after: `L788-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L788-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L788-L795) · [Before (L942-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L942-L945)

```diff
-         id: LI,
-         isSelected: eI,
-         setSelected: KI,
-         disabled: uI = !1
+         map: GV,
+         chance: FV,
+         mine: iV,
+         onVote: fV,
+         showHeads: KV,
+         imageDir: IV,
+         mutationLabel: dV,
+         addShown: XV
```

#### 42. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L947-L962` → after: `L797-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L797-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L797-L806) · [Before (L947-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L947-L962)

```diff
-       const [yI, TI] = (0, aI.useState)(!0), [HI, cI] = (0, aI.useState)(""), [JI, BI] = (0, aI.useState)(""), [hI, pI] = (0, aI.useState)(""), zI = (0, aI.useRef)({});
-       return (0, aI.useEffect)((() => {
-         (0, AI.f)(LI).then((II => {
-           var LI;
-           II && (zI.current = II, TI(!1), cI(zI.current.metaData.name), BI(zI.current.metaData.author), pI(null !== (LI = zI.current.metaData.previewImage) && void 0 !== LI ? LI : ""))
-         })).catch((II => {
-           console.warn(`Failed to fetch texture pack ${LI}`, II)
-         }))
-       }), [LI]), (0, vI.jsxs)(fI.b, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": uI || void 0,
-         className: SI()("TexturePack", {
-           Selected: eI,
-           Custom: LI === XI.n.CUSTOM,
-           Disabled: uI
+       const {
+         t: jV
+       } = (0, AV.D)(), [RV, eV, gV, , YV, , , wV, oV, OV] = GV, [tV, qV] = (0, kV.useState)(!1);
+       return (0, WV.jsxs)(LV.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: lV()("MapVoteCard", {
+           Mine: iV
```

#### 43. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L964-L980` → after: `L808-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L808-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L808-L868) · [Before (L964-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L964-L980)

```diff
-         onClick: () => {
-           yI || uI || KI(zI.current)
-         },
-         children: [(0, vI.jsx)("div", {
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: hI ? `url(${hI})` : void 0
-           }
-         }), yI && (0, vI.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, vI.jsx)(GI.e, {})
-         }), !yI && HI && (0, vI.jsx)("div", {
-           className: "TexturePackName",
-           children: HI
-         }), !yI && JI && (0, vI.jsx)("div", {
-           className: "TexturePackAuthor",
- ... (1 more removed lines; see GitHub link above)
+         "aria-pressed": iV,
+         ...(0, TV.i)((() => {
+           iV || fV(RV)
+         }), "pointerup"),
+         children: [(0, WV.jsxs)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== oV && (0, WV.jsx)(MV.d, {
+             game: {
+               schematicId: oV
+             }
+           }), null === oV && !tV && (0, WV.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${IV}/${gV}`,
+             onError: () => {
+               qV(!0)
+             }
+ ... (45 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1002` → after: `L874-L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L874-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L874-L887) · [Before (L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1002)

```diff
-       return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
+       let {
+         voters: GV
+       } = VV;
+       const FV = (0, qV.i)("players");
+       return (0, WV.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: GV.slice(0, GG).map((VV => {
+           var GV;
+           const kV = null === (GV = FV.byId[VV]) || void 0 === GV ? void 0 : GV.cosmetics;
+           return kV && (0, WV.jsx)(jV.d, {
+             cosmetics: kV
+           }, VV)
+         }))
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1006-L1009` → after: `L908-L952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L908-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L908-L952) · [Before (L1006-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1006-L1009)

```diff
-       const LI = new Map(II.map((II => [fI(II).join("."), II])));
-       if (0 === LI.size) return [];
-       const eI = uI([...LI.values()]);
-       return 0 === eI[0].length ? [] : eI
+       let {
+         titleId: GV,
+         title: FV,
+         meta: kV,
+         leading: IV,
+         className: XV,
+         children: LV,
+         footer: jV
+       } = VV;
+       return (0, MV.jsx)(yV.d, {
+         close: dV.o,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, MV.jsxs)(fV.e, {
+           as: "section",
+           level: 3,
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1013` → after: `L956-L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L956-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L956-L984) · [Before (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1013)

```diff
-       return XI.map((LI => LI(II)))
+       let {
+         columns: GV,
+         teamStyle: FV,
+         rows: kV,
+         getRowKey: lV,
+         renderRow: KV,
+         className: yV,
+         card: dV = !1
+       } = VV;
+       const XV = (0, MV.jsx)(IV.b, {
+         className: iV()("MatchBoardTable", {
+           Team: void 0 !== FV
+         }),
+         columns: GV,
+         rows: kV,
+         getRowKey: lV,
+ ... (13 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1018-L1038` → after: `L988-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L988-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L988-L1020) · [Before (L1018-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1018-L1038)

```diff
-       const LI = XI.map((LI => new Set(II.map(LI)))),
-         eI = LI.reduce(((II, LI) => II * LI.size), 1),
-         AI = LI.every(((II, LI) => 1 === II.size || II.size === GI[LI]));
-       if (eI === II.length && AI) return [XI.filter(((II, eI) => 1 === LI[eI].size)).map((LI => LI(II[0])))];
-       let aI = null;
-       for (let KI = 0; KI < XI.length; KI++) {
-         if (1 === LI[KI].size) continue;
-         const eI = yI(II, XI[KI]).flatMap(uI);
-         (null === aI || eI.length < aI.length) && (aI = eI)
-       }
-       return aI
-     }
- 
-     function yI(II, LI) {
-       const eI = new Map;
-       for (const XI of II) {
- ... (5 more removed lines; see GitHub link above)
+       let {
+         playerId: GV,
+         name: FV,
+         mine: kV,
+         dead: lV,
+         values: fV,
+         lead: KV,
+         note: yV,
+         style: IV
+       } = VV;
+       return (0, MV.jsxs)("tr", {
+         className: iV()({
+           Mine: kV,
+           Dead: lV
+         }),
+         style: IV,
+ ... (17 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1041` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1023) · [Before (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1041)

```diff
-   38790: (II, LI, eI) => {
+   65348: (VV, GV, FV) => {
```

#### 49. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1043-L1044` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1025) · [Before (L1043-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1043-L1044)

```diff
-       e: () => uI,
-       g: () => yI
+       d: () => IV
```

#### 50. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1046-L1047` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1027) · [Before (L1046-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1046-L1047)

```diff
-     var AI = eI(1533),
-       XI = (eI(73), eI(1309)),
+     var kV = FV(1414),
```

#### 51. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1049-L1052` → after: `L1029-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1029-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1029-L1032) · [Before (L1049-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1049-L1052)

```diff
-       KI = eI(6925),
-       SI = eI(435),
-       fI = eI(1438),
-       GI = eI(1336);
+       lV = FV(1897),
+       fV = FV(1444);
+     const KV = 19,
+       yV = 2 * Math.PI * KV;
```

#### 52. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1056-L1059` → after: `L1036-L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1036-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1036-L1039) · [Before (L1056-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1056-L1059)

```diff
-         value: LI,
-         onChange: eI,
-         showAll: XI,
-         disabled: uI = !1
+         secondsLeft: GV,
+         totalSeconds: FV,
+         done: kV,
+         className: IV
```

#### 53. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1061-L1063` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1041) · [Before (L1061-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1061-L1063)

```diff
-       const {
-         t: yI
-       } = (0, fI.C)();
+       const dV = FV > 0 ? Math.min(1, GV / FV) : 0;
```

#### 54. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1065-L1087` → after: `L1043-L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1043-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1043-L1063) · [Before (L1065-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1065-L1087)

```diff
-         className: aI()("BloxdForm GamemodeForm", {
-           BasicOptions: !XI
-         }),
-         children: [(0, GI.jsx)("div", {
-           className: "SectionTitle",
-           children: yI("classic:defaultGamemode")
-         }), (0, GI.jsx)(AI.b, {
-           level: 2,
-           className: "SectionBody",
-           children: KI.C.map((II => XI || (0, KI.u)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("WorldGamemode", {
-               Selected: LI === II
-             }),
-             disabled: uI,
-             onClick: () => {
- ... (7 more removed lines; see GitHub link above)
+         className: iV()("MatchCountdownRing", IV),
+         children: [(0, fV.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, fV.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: KV
+           }), (0, fV.jsx)("circle", {
+             className: "MatchCountdownRingFill",
+             cx: "22",
+             cy: "22",
+             r: KV,
+             strokeDasharray: yV,
+             strokeDashoffset: yV * (1 - (kV ? 0 : dV))
+           })]
+ ... (5 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1094-L1099` → after: `L1080-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1080-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1080-L1084) · [Before (L1094-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1094-L1099)

```diff
-         mapTypes: LI,
-         value: eI,
-         onChange: XI,
-         showAll: uI,
-         disabled: yI = !1,
-         children: TI
+         killerId: GV,
+         eyebrow: FV,
+         title: yV,
+         detail: IV,
+         state: dV
```

#### 56. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1101-L1128` → after: `L1086-L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1086-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1086-L1116) · [Before (L1101-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1101-L1128)

```diff
-       const {
-         t: HI
-       } = (0, fI.C)();
-       return (0, GI.jsxs)("div", {
-         className: aI()("BloxdForm MapTypeForm", {
-           BasicOptions: !uI
-         }),
-         children: [(0, GI.jsx)("div", {
-           className: "SectionTitle",
-           children: HI("customLobby:mapType")
-         }), (0, GI.jsx)(AI.b, {
-           level: 2,
-           className: "SectionBody",
-           children: LI.map((II => uI || (0, KI.y)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("MapType", {
- ... (12 more removed lines; see GitHub link above)
+       return (0, KV.jsxs)(iV.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== GV && (0, KV.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, KV.jsx)(fV.b, {
+             playerId: GV
+           })
+         }), null === GV && (0, KV.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, KV.jsx)(kV.e, {
+             name: "skull"
+           })
+         }), (0, KV.jsxs)("div", {
+           className: "MatchDeathWho",
+ ... (15 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1132` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1120) · [Before (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1132)

```diff
-   7926: (II, LI, eI) => {
+   65331: (VV, GV, FV) => {
```

#### 58. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1134-L1136` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1122) · [Before (L1134-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1134-L1136)

```diff
-       b: () => AI.g,
-       f: () => XI,
-       i: () => AI.k
+       e: () => lV
```

#### 59. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1138-L1151` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1124-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1124-L1125) · [Before (L1138-L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1138-L1151)

```diff
-     var AI = eI(7931);
-     const XI = [!1, !0].flatMap((II => ["terrain", "liquid", "model", "sky"].map((LI => ({
-       strict: II,
-       program: LI
-     })))))
-   },
-   7944: (II, LI, eI) => {
-     function AI(II, LI) {
-       return KI(II, LI)
-     }
- 
-     function XI(II, LI) {
-       return KI(aI(II), aI(LI))
-     }
+     var kV = FV(76),
+       iV = FV(4327);
```

#### 60. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1154-L1173` → after: `L1128-L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1128-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1128-L1134) · [Before (L1154-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1154-L1173)

```diff
-       var LI, eI, AI, XI, aI;
-       return {
-         textureOverrides: null !== (LI = II.textureOverrides) && void 0 !== LI ? LI : {},
-         modelOverrides: null !== (eI = II.modelOverrides) && void 0 !== eI ? eI : {},
-         skyBoxes: null !== (AI = II.skyBoxes) && void 0 !== AI ? AI : {},
-         customCss: null !== (XI = II.customCss) && void 0 !== XI ? XI : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (aI = II.animations) && void 0 !== aI ? aI : {}
-       }
-     }
- 
-     function KI(II, LI) {
-       if (II === LI) return !0;
-       if ("object" !== typeof II || "object" !== typeof LI || null === II || null === LI || Array.isArray(II) !== Array.isArray(LI)) return !1;
- ... (4 more removed lines; see GitHub link above)
+       (0, kV.useEffect)((() => {
+         if (!VV) return;
+         const GV = (0, iV.I)(iV.C);
+         return () => {
+           GV(), (0, iV.m)()
+         }
+       }), [VV])
```

#### 61. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1180` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1137) · [Before (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1180)

```diff
-   7940: (II, LI, eI) => {
+   65323: (VV, GV, FV) => {
```

#### 62. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1182-L1183` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1139-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1139-L1140) · [Before (L1182-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1182-L1183)

```diff
-       d: () => KI,
-       e: () => SI
+       e: () => lV,
+       i: () => fV
```

#### 63. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1185-L1193` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1142-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1142-L1143) · [Before (L1185-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1185-L1193)

```diff
-     var AI = eI(2973),
-       XI = eI(7944);
-     let aI = null;
- 
-     function KI(II) {
-       aI = {
-         pack: II.metaData.id === AI.d ? null : II
-       }
-     }
+     var kV = FV(76);
+     const iV = 3e3;
```

#### 64. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1195-L1196` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1145-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1145-L1146) · [Before (L1195-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1195-L1196)

```diff
-     function SI(II) {
-       return !(null === aI || !(0, XI.f)(aI.pack, II)) && (aI = null, !0)
+     function lV(VV, GV) {
+       return VV >= GV - iV
```

#### 65. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1213-L1240` → after: `L1149-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1149-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1149-L1158) · [Before (L1213-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1213-L1240)

```diff
-       function LI() {
-         return II
-       }
-       II.isRequired = II;
-       var eI = {
-         array: II,
-         bigint: II,
-         bool: II,
-         func: II,
-         number: II,
-         object: II,
-         string: II,
-         symbol: II,
-         any: II,
-         arrayOf: LI,
-         element: II,
- ... (12 more removed lines; see GitHub link above)
+     function fV(VV, GV) {
+       var FV;
+       const iV = (0, kV.useRef)(performance.now()),
+         fV = (0, kV.useRef)(GV);
+       !GV && fV.current && (iV.current = performance.now()), fV.current = GV;
+       const KV = (0, kV.useRef)(null);
+       return VV && lV(VV.at, iV.current) && (KV.current = {
+         diedAt: iV.current,
+         wire: VV.wire
+       }), (null === (FV = KV.current) || void 0 === FV ? void 0 : FV.diedAt) === iV.current ? KV.current.wire : null
```

#### 66. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1243-L1250` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1161) · [Before (L1243-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1243-L1250)

```diff
-   7870: (II, LI, eI) => {
-     II.exports = eI(7876)()
-   },
-   7884: II => {
-     II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   38784: () => {},
-   7931: (II, LI, eI) => {
+   65315: (VV, GV, FV) => {
```

#### 67. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1252-L1261` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1163) · [Before (L1252-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1252-L1261)

```diff
-       d: () => SI,
-       f: () => KI,
-       g: () => AI,
-       h: () => cI,
-       i: () => yI,
-       k: () => XI,
-       l: () => aI,
-       m: () => GI,
-       p: () => uI,
-       r: () => TI
+       d: () => lV
```

#### 68. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1263-L1308` → after: `L1165-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1165-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1165-L1170) · [Before (L1263-L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1263-L1308)

```diff
-     const AI = 5;
- 
-     function XI(II) {
-       return II === AI
-     }
- 
-     function aI(II) {
-       return [...II.features]
-     }
-     const KI = 262144,
-       SI = 256,
-       fI = 256;
- 
-     function GI(II) {
-       if ("object" !== typeof II || null === II || Array.isArray(II)) return "The pack has no files.";
-       const LI = [];
- ... (30 more removed lines; see GitHub link above)
+     var kV = FV(65304);
+     const iV = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
```

#### 69. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1311` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1173) · [Before (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1311)

```diff
-       return II < LI ? -1 : II > LI ? 1 : 0
+       (0, kV.d)(null === GV ? null : VV, GV, iV)
```

#### 70. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1315-L1318` → after: `L1183-L1189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1183-L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1183-L1189) · [Before (L1315-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1315-L1318)

```diff
-       const LI = new TextEncoder;
-       let eI = 0;
-       for (const {
-           source: AI
+       const [GV, FV] = (0, kV.useReducer)((VV => VV + 1), 0);
+       (0, kV.useEffect)((() => {
+         const GV = VV - performance.now();
+         if (0 === VV || GV <= 0) return;
+         const kV = window.setTimeout(FV, Math.ceil(GV));
+         return () => {
+           window.clearTimeout(kV)
```

#### 71. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1320-L1328` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1191) · [Before (L1320-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1320-L1328)

```diff
-         of II) eI += LI.encode(AI).byteLength;
-       return eI
-     }
- 
-     function HI(II) {
-       if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
-       if (II.length > fI) return `A file path is over ${fI} characters.`;
-       if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
-       return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
+       }), [VV, GV])
```

#### 72. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1330` → after: `L1193-L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1193-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1193-L1202) · [Before (L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1330)

```diff
-     const vI = /^(.*)\[rot\[([1-4])$/;
+   },
+   65264: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV,
+       e: () => lV,
+       i: () => fV,
+       j: () => kV,
+       k: () => iV
+     });
+     const kV = "lobbyMapVote";
```

#### 73. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1333-L1429` → after: `L1205-L1206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/144.js#L1205-L1206) · [Before (L1333-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/144.js#L1333-L1429)

```diff
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const AI = new Map;
-       LI.forEach(((II, LI) => {
-         let {
-           numAnimStates: eI,
-           animStartIdx: XI
-         } = II;
-         for (let aI = 1; aI < eI; aI++) AI.set(XI + aI - 1, LI)
-       }));
-       const XI = Object.entries(II),
-         aI = new Map;
-       for (const [cI, JI] of XI) {
-         const II = vI.exec(cI);
-         "1" === II?.[2] && aI.set(II[1], JI + 1)
-       }
-       const KI = II => {
- ... (81 more removed lines; see GitHub link above)
+       const FV = VV.reduce(((VV, GV) => VV + GV[5]), 0);
+       return 0 === FV ? 0 === VV.length ? 0 : Math.round(100 / VV.length) : Math.round(VV[GV][5] / FV * 100)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (90 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L4-L491) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L4)

```diff
-   38787: (II, LI, eI) => {
+   38862: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       CreateCustomLobby: () => DV
+     });
+     var kV = FV(1649),
+       iV = (FV(38864), FV(7126)),
+       lV = FV(76),
+       fV = FV(2351),
+       KV = FV(1414),
+       yV = FV.n(KV),
+       IV = FV(5288),
+       dV = FV(1475),
+       XV = FV(1572),
+       MV = FV(3108),
+       LV = FV(1979),
+       jV = FV(38867),
+ ... (472 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L6-L7` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L493) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L6-L7)

```diff
-       c: () => TI,
-       g: () => vI
+       e: () => yV
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L9-L17` → after: `L495-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L495-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L495-L532) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L9-L17)

```diff
-     var AI = eI(73),
-       XI = eI(1736),
-       aI = eI(1438),
-       KI = eI(1864),
-       SI = eI(6332),
-       fI = eI(7815),
-       GI = eI(1533),
-       uI = eI(1559),
-       yI = eI(1336);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
+ 
+     function yV(VV) {
+       let {
+         locked: GV,
+         children: FV
+       } = VV;
+       const kV = (0, lV.useRef)(null),
+         yV = (0, fV.g)(kV, "y");
+       return (0, KV.jsx)("div", {
+         ref: kV,
+         className: iV()("CreateCustomLobbyBody", {
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L29` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L544) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L29)

```diff
-       } = (0, aI.C)();
+       } = (0, lV.D)();
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L32` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L547) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L32)

```diff
-         children: [LI && (0, yI.jsx)(KI.e, {}), !LI && 0 === eI.length && (0, yI.jsx)("div", {
+         children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L35` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L550) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L35)

```diff
-         }), !LI && eI.map((II => (0, yI.jsx)(SI.e, {
+         }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L64` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L579) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L64)

```diff
-       } = (0, aI.C)(), [SI, HI] = (0, AI.useState)(null);
+       } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L68` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L583) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L68)

```diff
-           children: [(0, yI.jsx)(uI.c, {
+           children: [(0, XV.jsx)(dV.d, {
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L77` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L592) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L77)

```diff
-             }), (0, yI.jsx)(GI.b, {
+             }), (0, XV.jsx)(IV.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L90` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L605) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L90)

```diff
-         }), null !== SI && (0, yI.jsx)(fI.i, {
+         }), null !== KV && (0, XV.jsx)(yV.h, {
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L121` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L636) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L121)

```diff
-   7784: (II, LI, eI) => {
+   7988: (VV, GV, FV) => {
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L125` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L640) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L125)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L127-L133` → after: `L642-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L642-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L642-L648) · [Before (L127-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L127-L133)

```diff
-       aI = eI(1771),
-       KI = eI(1864),
-       SI = eI(5083),
-       fI = eI(813),
-       GI = eI(5043),
-       uI = eI(6367),
-       yI = eI(1336);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L140-L141` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L655-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L655-L656) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L140-L141)

```diff
-         AI = (0, GI.e)(LI, eI),
-         TI = (0, SI.c)(AI),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L145` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L660) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L145)

```diff
-         children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L148` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L663) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L148)

```diff
-           className: XI()("SchematicImage", uI.j, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L151` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L666) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L151)

```diff
-           style: (0, uI.h)(TI),
+           style: (0, dV.g)(MV),
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L157` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L672) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L157)

```diff
-           children: (0, yI.jsx)(aI.d, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L164` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L679) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L164)

```diff
-   7911: (II, LI, eI) => {
+   8111: (VV, GV, FV) => {
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L166` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L681) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L166)

```diff
-       d: () => JI
+       c: () => eV
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L168-L169` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L683-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L683-L684) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L168-L169)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L171-L180` → after: `L686-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L686-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L686-L695) · [Before (L171-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L171-L180)

```diff
-       KI = eI(7862),
-       SI = eI(1864),
-       fI = eI(1438),
-       GI = eI(5989),
-       uI = eI(6135),
-       yI = eI(1771),
-       TI = eI(5993),
-       HI = eI(7917),
-       vI = eI(7936),
-       cI = eI(1336);
+       fV = FV(8070),
+       KV = FV(1988),
+       yV = FV(1565),
+       IV = FV(6152),
+       dV = FV(6328),
+       XV = FV(1897),
+       MV = FV(6159),
+       LV = FV(8115),
+       jV = FV(8133),
+       RV = FV(1444);
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L192` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L707) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L192)

```diff
-       } = (0, fI.C)(), [zI, dI] = (0, AI.useState)(!1), [CI, wI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(null), sI = (0, AI.useRef)(null);
+       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L194` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L709) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L194)

```diff
-         dI(!0);
+         OV(!0), TV([]), cV.current = null;
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L196-L197` → after: `L711-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L711-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L711-L715) · [Before (L196-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L196-L197)

```diff
-           const LI = await (0, GI.j)(II);
-           if ("customGame" === hI && (0, uI.i)(LI)) return void wI(pI(uI.c));
+           const {
+             texturePackJson: GV,
+             warnings: kV
+           } = await (0, IV.l)(VV);
+           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L205` → after: `L723-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L723-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L723-L731) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L205)

```diff
-           wI(null), UI(null), XI(LI), sI.current = LI,
+           qV(null);
+           const lV = kV.map((VV => {
+             let {
+               translationKey: GV,
+               params: FV
+             } = VV;
+             return (0, LV.f)(wV, GV, FV)
+           }));
+           TV(lV), iV(GV), cV.current = GV,
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L208` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L734) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L208)

```diff
-               AI && eI.e(298).then((() => eI(39426))).then((eI => {
+               kV && FV.e(297).then((() => FV(39537))).then((FV => {
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L214-L215` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L740-L742) · [Before (L214-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L214-L215)

```diff
-                 const SI = XI(II.metaData);
-                 LI(KI(SI, aI(SI, AI, !1)))
+                 const KV = iV(VV.metaData),
+                   yV = fV(KV, lV(KV, kV, !1));
+                 yV && GV(yV)
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L220` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L747) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L220)

```diff
-               sI.current === LI && UI(II)
+               cV.current === GV && TV([...lV, VV])
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L223-L225` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L750-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L750-L752) · [Before (L223-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L223-L225)

```diff
-           if (LI instanceof TI.d) {
-             const II = "customTexturePack:invalidPack" !== LI.translationKey || (0, vI.h)() ? LI.translationKey : "customTexturePack:invalidPackZip";
-             wI((0, HI.h)(pI, II, LI.params))
+           if (GV instanceof MV.b) {
+             const VV = "customTexturePack:invalidPack" !== GV.translationKey || (0, jV.c)() ? GV.translationKey : "customTexturePack:invalidPackZip";
+             qV((0, LV.f)(wV, VV, GV.params))
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L236` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L763) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L236)

```diff
-       } = (0, KI.e)({
+       } = (0, fV.c)({
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L256-L258` → after: `L783-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L783-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L783-L789) · [Before (L256-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L256-L258)

```diff
-         }), mI && (0, cI.jsx)("div", {
-           className: "CustomTextureError",
-           children: mI
+         }), AV.length > 0 && (0, RV.jsxs)("div", {
+           className: "CustomTexturePackWarnings",
+           children: [(0, RV.jsx)("div", {
+             children: wV("customTexturePack:loadedWithSkips")
+           }), AV.map((VV => (0, RV.jsx)("div", {
+             children: VV
+           }, VV)))]
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L272` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L803) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L272)

```diff
-             children: (0, cI.jsx)(SI.e, {})
+             children: (0, RV.jsx)(KV.c, {})
```

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L276` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L807) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L276)

```diff
-               children: (0, cI.jsx)(yI.d, {
+               children: (0, RV.jsx)(XV.e, {
```

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L286` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L817) · [Before (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L286)

```diff
-               children: (0, cI.jsx)(yI.d, {
+               children: (0, RV.jsx)(XV.e, {
```

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L291` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L822) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L291)

```diff
-               children: pI((0, vI.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: wV((0, jV.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L293` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L824) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L293)

```diff
-           }), !zI && (0, cI.jsx)(vI.e, {
+           }), !oV && (0, RV.jsx)(jV.b, {
```

#### 38. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L304` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L835) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L304)

```diff
-   7936: (II, LI, eI) => {
+   8133: (VV, GV, FV) => {
```

#### 39. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L306-L307` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L837-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L837-L838) · [Before (L306-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L306-L307)

```diff
-       e: () => uI,
-       h: () => GI
+       b: () => dV,
+       c: () => IV
```

#### 40. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L309-L314` → after: `L840-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L840-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L840-L845) · [Before (L309-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L309-L314)

```diff
-     var AI = eI(73),
-       XI = eI(1853),
-       aI = eI(1438),
-       KI = eI(121),
-       SI = eI(5923),
-       fI = eI(1336);
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(6088),
+       yV = FV(1444);
```

#### 41. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L328` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L859) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L328)

```diff
-       } = (0, aI.C)(), yI = (0, AI.useRef)(null);
+       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
```

#### 42. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L341` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L872) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L341)

```diff
-         }), GI() && (0, fI.jsx)(XI.f, {
+         }), IV() && (0, yV.jsx)(iV.d, {
```

#### 43. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L345` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L876) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L345)

```diff
-         }), (0, fI.jsx)(XI.f, {
+         }), (0, yV.jsx)(iV.d, {
```

#### 44. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L348` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L879) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L348)

```diff
-             (0, SI.c)(yI.current)
+             (0, KV.d)(XV.current)
```

#### 45. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L355` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L886) · [Before (L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L355)

```diff
-   7903: (II, LI, eI) => {
+   8107: (VV, GV, FV) => {
```

#### 46. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L360-L363` → after: `L891-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L891-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L891-L894) · [Before (L360-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L360-L363)

```diff
-     var AI = eI(5989),
-       XI = eI(2973),
-       aI = eI(73),
-       KI = eI(1309),
+     var kV = FV(6152),
+       iV = FV(3054),
+       lV = FV(76),
+       fV = FV(1414),
```

#### 47. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L365-L371` → after: `L896-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L896-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L896-L902) · [Before (L365-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L365-L371)

```diff
-       fI = eI(1533),
-       GI = eI(1864),
-       uI = eI(5982),
-       yI = eI(1736),
-       TI = eI(7911),
-       HI = eI(7940),
-       vI = eI(1336);
+       yV = FV(1649),
+       IV = FV(1988),
+       dV = FV(6143),
+       XV = FV(1863),
+       MV = FV(8111),
+       LV = FV(8140),
+       jV = FV(1444);
```

#### 48. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L378-L380` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L909-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L909-L911) · [Before (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L378-L380)

```diff
-         uI.b.setFromJson(II, "player");
-         const eI = uI.b.saveTexturePack(),
-           AI = uI.b.toJson();
+         dV.e.setFromJson(VV, "player");
+         const FV = dV.e.saveTexturePack(),
+           kV = dV.e.toJson();
```

#### 49. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L386-L387` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L917-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L917-L918) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L386-L387)

```diff
-         if (uI.b.getId() !== II.metaData.id) {
-           if (uI.b.getId() === XI.n.CUSTOM && uI.b.getFromFolderName()) {
+         if (dV.e.getId() !== VV.metaData.id) {
+           if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
```

#### 50. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L402-L403` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L933-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L933-L934) · [Before (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L402-L403)

```diff
-       const SI = AI.b,
-         fI = [SI, ...Object.values(XI.n).filter((II => II !== SI))];
+       const KV = kV.e,
+         yV = [KV, ...Object.values(iV.r).filter((VV => VV !== KV))];
```

#### 51. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L411` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L942) · [Before (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L411)

```diff
-               isSelected: II === uI.b.getId(),
+               isSelected: VV === dV.e.getId(),
```

#### 52. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L414-L415` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L945-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L945-L946) · [Before (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L414-L415)

```diff
-           }), uI.b.getId() === XI.n.CUSTOM && (0, vI.jsx)(TI.d, {
-             folderName: null !== (II = uI.b.getFromFolderName()) && void 0 !== II ? II : null,
+           }), dV.e.getId() === iV.r.CUSTOM && (0, jV.jsx)(MV.c, {
+             folderName: null !== (VV = dV.e.getFromFolderName()) && void 0 !== VV ? VV : null,
```

#### 53. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L434` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L965) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L434)

```diff
-         (0, AI.f)(LI).then((II => {
+         (0, kV.j)(GV).then((VV => {
```

#### 54. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L436` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L967) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L436)

```diff
-           II && (zI.current = II, TI(!1), cI(zI.current.metaData.name), BI(zI.current.metaData.author), pI(null !== (LI = zI.current.metaData.previewImage) && void 0 !== LI ? LI : ""))
+           VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
```

#### 55. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L438` → after: `L969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L969) · [Before (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L438)

```diff
-           console.warn(`Failed to fetch texture pack ${LI}`, II)
+           console.warn(`Failed to fetch texture pack ${GV}`, VV)
```

#### 56. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L440` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L971) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L440)

```diff
-       }), [LI]), (0, vI.jsxs)(fI.b, {
+       }), [GV]), (0, jV.jsxs)(yV.e, {
```

#### 57. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L446` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L977) · [Before (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L446)

```diff
-           Custom: LI === XI.n.CUSTOM,
+           Custom: GV === iV.r.CUSTOM,
```

#### 58. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L455` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L986) · [Before (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L455)

```diff
-             backgroundImage: hI ? `url(${hI})` : void 0
+             backgroundImage: YV ? `url(${YV})` : void 0
```

#### 59. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L459` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L990) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L459)

```diff
-           children: (0, vI.jsx)(GI.e, {})
+           children: (0, jV.jsx)(IV.c, {})
```

#### 60. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L470` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1001) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L470)

```diff
-   7917: (II, LI, eI) => {
+   8115: (VV, GV, FV) => {
```

#### 61. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L473-L474` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1005) · [Before (L473-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L473-L474)

```diff
-       e: () => KI,
-       h: () => aI
+       f: () => lV
```

#### 62. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L476` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1007) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L476)

```diff
-     var AI = eI(7926);
+     var kV = FV(8120);
```

#### 63. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L482` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1013) · [Before (L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L482)

```diff
-       for (const XI in eI) AI[XI] = `\0${XI}\0`;
+       for (const iV in FV) kV[iV] = `\0${iV}\0`;
```

#### 64. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L487` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1018) · [Before (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L487)

```diff
-       return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
+       return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
```

#### 65. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L521` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1052) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L521)

```diff
-         eI.set(II, [...null !== (AI = eI.get(II)) && void 0 !== AI ? AI : [], XI])
+         FV.set(VV, [...null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [], iV])
```

#### 66. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L526-L528` → after: `L1057-L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1057-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1057-L1060) · [Before (L526-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L526-L528)

```diff
-   55054: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       runClientGameMessage: () => iI
+   38876: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => XV
```

#### 67. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L530-L536` → after: `L1062-L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1062-L1063) · [Before (L530-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L530-L536)

```diff
-     var AI = eI(3292),
-       XI = eI(733),
-       aI = eI(3333),
-       KI = eI(1713),
-       SI = eI(38787),
-       fI = eI(7862),
-       GI = eI(1309),
+     var kV = FV(1649),
+       iV = (FV(76), FV(1414)),
```

#### 68. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L538-L546` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1065-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1065-L1068) · [Before (L538-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L538-L546)

```diff
-       yI = eI(73),
-       TI = eI(1736),
-       HI = eI(1853),
-       vI = eI(441),
-       cI = eI(1438),
-       JI = eI(1771),
-       BI = eI(1533),
-       hI = eI(1559),
-       pI = eI(1336);
+       fV = FV(7126),
+       KV = FV(481),
+       yV = FV(1565),
+       IV = FV(1444);
```

#### 69. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L550` → after: `L1072-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1072-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1072-L1075) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L550)

```diff
-         onFilePicked: LI
+         value: GV,
+         onChange: FV,
+         showAll: iV,
+         disabled: dV = !1
```

#### 70. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L554-L563` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1079) · [Before (L554-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L554-L563)

```diff
-       } = (0, cI.C)(), [AI, XI] = (0, yI.useState)(null), {
-         getRootProps: aI,
-         getInputProps: KI,
-         isDragActive: SI
-       } = (0, fI.e)({
-         onDrop: II => {
-           II.length > 0 && XI(II[0])
-         },
-         useFsAccessApi: !1
-       }), GI = AI && AI.size > 1024 * vI.Kc;
+       } = (0, yV.D)();
```

#### 71. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L565-L722` → after: `L1081-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1081-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1081-L1097) · [Before (L565-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L565-L722)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, pI.jsxs)("div", {
-           ...aI({
-             className: uI()("SchematicUpload", {
-               ActiveDrag: SI
-             })
-           }),
-           children: [(0, pI.jsx)("input", {
-             ...KI({
-               accept: ".bloxdschem"
-             })
-           }), !SI && AI ? (0, pI.jsxs)(pI.Fragment, {
-             children: [(0, pI.jsx)("div", {
-               className: uI()("SchematicUploadIcon", "Active", {
-                 TooBig: GI
-               }),
- ... (142 more removed lines; see GitHub link above)
+         className: lV()("BloxdForm GamemodeForm", {
+           BasicOptions: !iV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: XV("classic:defaultGamemode")
+         }), (0, IV.jsx)(kV.e, {
+           level: 2,
+           className: "SectionBody",
+           children: fV.A.map((VV => iV || (0, fV.x)(VV) ? (0, IV.jsx)("button", {
+             type: "button",
+             className: lV()("WorldGamemode", {
+               Selected: GV === VV
+             }),
+             disabled: dV,
+             onClick: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L724-L725` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1099-L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1099-L1100) · [Before (L724-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L724-L725)

```diff
-             onBack: () => {
-               uI("choose")
+             style: {
+               "--background-image": `url(${KV.y[VV]})`
```

#### 73. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L727-L728` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1102-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1102-L1103) · [Before (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L727-L728)

```diff
-             prepopName: "existing" === JI ? null === (LI = eI.find((II => II.schematicId === TI))) || void 0 === LI ? void 0 : LI.name : null
-           })]
+             children: KV.u[VV]
+           }, VV) : null))
```

#### 74. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L735-L739` → after: `L1110-L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1110-L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1110-L1115) · [Before (L735-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L735-L739)

```diff
-         type: LI,
-         prepopName: eI,
-         ownedSchematics: AI,
-         onSubmit: XI,
-         onBack: aI
+         mapTypes: GV,
+         value: FV,
+         onChange: iV,
+         showAll: dV,
+         disabled: XV = !1,
+         children: MV
```

#### 75. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L743-L748` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1119) · [Before (L743-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L743-L748)

```diff
-       } = (0, cI.C)(), [SI, fI] = (0, yI.useState)(""), [GI, TI] = (0, yI.useState)(""), [vI, JI] = (0, yI.useState)(null), [BI, hI] = (0, yI.useState)(!0), zI = II => {
-         var XI;
-         II = null !== (XI = II) && void 0 !== XI ? XI : SI;
-         const aI = (0, UI.ib)(II, "new" === LI || "existing" === LI && II !== eI);
-         return aI ? (JI(KI(aI.translationKey, aI.params)), !1) : "new" === LI && AI.find((LI => LI.name === II)) ? (JI(KI("worldBuilder:schematicAlreadyExists")), !1) : (JI(null), !0)
-       };
+       } = (0, yV.D)();
```

#### 76. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L750-L803` → after: `L1121-L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1121-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1121-L1135) · [Before (L750-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L750-L803)

```diff
-         className: "SaveSchematicWindow",
-         children: [(0, pI.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: KI("general:name")
-         }), (0, pI.jsx)(wI.c, {
-           className: uI()("SaveSchematicName", {
-             Error: vI
-           }),
-           forcedText: eI,
-           onValueChange: II => {
-             fI(II), zI(II)
-           },
-           placeholderText: KI("worldBuilder:schematicNamePlaceholder"),
-           maxLength: UI.ab
-         }), (0, pI.jsx)("h2", {
-           className: uI()("SaveSchematicError", {
- ... (38 more removed lines; see GitHub link above)
+         className: lV()("BloxdForm MapTypeForm", {
+           BasicOptions: !dV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: LV("customLobby:mapType")
+         }), (0, IV.jsx)(kV.e, {
+           level: 2,
+           className: "SectionBody",
+           children: GV.map((VV => dV || (0, fV.y)(VV) ? (0, IV.jsx)("button", {
+             type: "button",
+             className: lV()("MapType", {
+               Selected: FV === VV
+             }),
+             disabled: XV,
```

#### 77. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L805-L931` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1137) · [Before (L805-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L805-L931)

```diff
-               zI() && XI(BI, SI, GI)
-             },
-             children: KI("file" === LI ? "general:download" : "general:save")
-           }), (0, pI.jsx)(HI.N, {
-             className: "SaveSchematicButton",
-             onClick: aI,
-             children: KI("general:cancel")
-           })]
-         })]
-       })
-     }
-     var FI = eI(1905),
-       lI = eI(1493),
-       nI = eI(1374);
-     async function DI(II) {
-       var LI;
- ... (111 more removed lines; see GitHub link above)
+               iV(VV)
```

#### 78. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L933-L945` → after: `L1139-L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1139-L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1139-L1140) · [Before (L933-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L933-L945)

```diff
-             onChosenEdit: (LI, eI, AI, XI) => {
-               const aI = {
-                 schematicId: LI,
-                 name: eI,
-                 description: AI,
-                 includeLobbyCode: XI
-               };
-               II = !0, DI(LI).then((II => {
-                 if (II) GI("save-to-profile", aI);
-                 else {
-                   GI("cancel", {})
-                 }
-               }))
+             style: {
+               "--background-image": `url(${KV.i[VV]})`
```

#### 79. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L947-L1036` → after: `L1142-L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1142-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1142-L1145) · [Before (L947-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L947-L1036)

```diff
-             onChosenNew: (II, LI, eI) => {
-               GI("save-to-profile", {
-                 schematicId: null,
-                 name: II,
-                 description: LI,
-                 includeLobbyCode: eI
-               })
-             }
-           })
-         } else if ("Plugin|WorldBuilder|LoadSchematic" === II) ! function(II) {
-           let {
-             ownedSchematics: LI,
-             onChosenFile: eI,
-             onChosenPreset: AI,
-             onClose: XI
-           } = II;
- ... (74 more removed lines; see GitHub link above)
+             children: KV.g[VV]
+           }, VV) : null))
+         }), MV]
+       })
```

#### 80. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1039` → after: `L1148-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1148-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1148-L1160) · [Before (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1039)

```diff
-   7944: (II, LI, eI) => {
+   8120: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV.l,
+       f: () => iV,
+       h: () => kV.q
+     });
+     var kV = FV(8124);
+     const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
+       strict: VV,
+       program: GV
+     })))))
+   },
+   8143: (VV, GV, FV) => {
```

#### 81. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1051-L1054` → after: `L1172-L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1172-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1172-L1175) · [Before (L1051-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1051-L1054)

```diff
-         textureOverrides: null !== (LI = II.textureOverrides) && void 0 !== LI ? LI : {},
-         modelOverrides: null !== (eI = II.modelOverrides) && void 0 !== eI ? eI : {},
-         skyBoxes: null !== (AI = II.skyBoxes) && void 0 !== AI ? AI : {},
-         customCss: null !== (XI = II.customCss) && void 0 !== XI ? XI : {
+         textureOverrides: null !== (GV = VV.textureOverrides) && void 0 !== GV ? GV : {},
+         modelOverrides: null !== (FV = VV.modelOverrides) && void 0 !== FV ? FV : {},
+         skyBoxes: null !== (kV = VV.skyBoxes) && void 0 !== kV ? kV : {},
+         customCss: null !== (iV = VV.customCss) && void 0 !== iV ? iV : {
```

#### 82. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1058` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1179) · [Before (L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1058)

```diff
-         animations: null !== (aI = II.animations) && void 0 !== aI ? aI : {}
+         animations: null !== (lV = VV.animations) && void 0 !== lV ? lV : {}
```

#### 83. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1071-L1072` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1192-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1192-L1193) · [Before (L1071-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1071-L1072)

```diff
-       c: () => XI,
-       f: () => AI
+       b: () => iV,
+       c: () => kV
```

#### 84. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1075` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1196) · [Before (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1075)

```diff
-   7940: (II, LI, eI) => {
+   8140: (VV, GV, FV) => {
```

#### 85. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1078` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1199) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1078)

```diff
-       e: () => SI
+       h: () => KV
```

#### 86. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1080-L1081` → after: `L1201-L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1201-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1201-L1202) · [Before (L1080-L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1080-L1081)

```diff
-     var AI = eI(2973),
-       XI = eI(7944);
+     var kV = FV(3054),
+       iV = FV(8143);
```

#### 87. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1091` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1212) · [Before (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1091)

```diff
-       return !(null === aI || !(0, XI.f)(aI.pack, II)) && (aI = null, !0)
+       return !(null === lV || !(0, iV.c)(lV.pack, VV)) && (lV = null, !0)
```

#### 88. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1094-L1095` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1215-L1216) · [Before (L1094-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1094-L1095)

```diff
-   7876: (II, LI, eI) => {
-     var AI = eI(7884);
+   8082: (VV, GV, FV) => {
+     var kV = FV(8090);
```

#### 89. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1138-L1139` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1259-L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1259-L1260) · [Before (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1138-L1139)

```diff
-   7870: (II, LI, eI) => {
-     II.exports = eI(7876)()
+   8078: (VV, GV, FV) => {
+     VV.exports = FV(8082)()
```

#### 90. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1141` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/145.js#L1262) · [Before (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/145.js#L1141)

```diff
-   7884: II => {
+   8090: VV => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L4)

```diff
-   9829: (II, LI, eI) => {
+   38867: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L6-L135` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L6-L7) · [Before (L6-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L6-L135)

```diff
-       d: () => BI
-     });
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(73),
-       KI = eI(2665),
-       SI = eI(733),
-       fI = eI(1957),
-       GI = eI(9772),
-       uI = eI(1438),
-       yI = eI(1736),
-       TI = eI(1921),
-       HI = eI(7784),
-       vI = eI(1853),
-       cI = eI(9835),
-       JI = eI(1336);
- ... (114 more removed lines; see GitHub link above)
+       d: () => MV,
+       f: () => jV
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L137-L156` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L9-L17) · [Before (L137-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L137-L156)

```diff
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(73),
-       KI = eI(2665),
-       SI = eI(4981),
-       fI = eI(9779),
-       GI = eI(1438),
-       uI = eI(4917),
-       yI = eI(4938),
-       TI = eI(4089),
-       HI = eI(5182),
-       vI = eI(1853),
-       cI = eI(5191),
-       JI = eI(1336);
- 
-     function BI(II, LI) {
- ... (4 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1863),
+       lV = FV(1565),
+       fV = FV(1988),
+       KV = FV(6512),
+       yV = FV(8007),
+       IV = FV(1649),
+       dV = FV(1683),
+       XV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L161-L172` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L21-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L21-L25) · [Before (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L161-L172)

```diff
-         plans: eI,
-         loadingLevels: AI = KI.y,
-         actionLabel: XI,
-         busy: fI,
-         paymentPending: TI = !1,
-         notice: hI,
-         closed: zI = !1,
-         analyticsClick: dI,
-         quiet: CI = !1,
-         startOnCores: wI = 0,
-         Xv: mI,
-         onChoose: UI
+         loading: GV,
+         schematics: FV,
+         onSchematicPicked: kV,
+         selectedSchematicIdList: iV = [],
+         disableAutoExport: yV
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L176-L203` → after: `L29-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L29-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L29-L41) · [Before (L176-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L176-L203)

```diff
-       } = (0, GI.C)(), WI = CI ? vI.f : vI.k, [FI, lI] = (0, aI.useState)(null), nI = void 0 === mI ? FI : mI.cores, DI = BI(eI, nI, wI), OI = null === DI ? "\u2026" : (0, SI.f)(sI, DI.pkg, "short"), MI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.map((II => ({
-         cores: II.cores,
-         pkg: II.pkg
-       })))) && void 0 !== LI ? LI : AI.map((II => ({
-         cores: II,
-         pkg: null
-       })));
-       return (0, JI.jsxs)(JI.Fragment, {
-         children: [(0, JI.jsx)("div", {
-           className: "MemberCorePlans",
-           children: MI.map((II => {
-             let {
-               cores: LI,
-               pkg: AI
-             } = II;
-             return (0, JI.jsx)(pI, {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, lV.D)();
+       return (0, XV.jsxs)("div", {
+         className: "SchematicList",
+         children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
+           className: "NoSchematicsText",
+           children: IV("worldBuilder:noSavedSchematic")
+         }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
+           source: {
+             type: "schematic",
+             schematic: VV
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L205-L206` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L43) · [Before (L205-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L205-L206)

```diff
-             const II = DI;
-             lI(II.cores), UI(II)
+             kV(VV)
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L208-L224` → after: `L45-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L45-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L45-L52) · [Before (L208-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L208-L224)

```diff
-           analyticsClick: dI,
-           children: (0, JI.jsxs)("span", {
-             className: "MemberCorePlanActionLabel",
-             children: [(0, JI.jsx)("span", {
-               children: (0, JI.jsx)(cI.c, {
-                 label: XI(OI),
-                 price: null === DI ? OI : (0, uI.g)(DI.pkg)
-               })
-             }), (0, JI.jsx)("span", {
-               className: "MemberCorePlanRecurring",
-               children: sI("payments:recurring")
-             })]
-           })
-         }), (0, JI.jsx)(yI.d, {
-           notice: hI,
-           className: "SmallTextBold MemberCorePlansNotice"
- ... (1 more removed lines; see GitHub link above)
+           isSelected: iV.includes(VV.schematicId),
+           hideCcu: !0,
+           hideFavourites: !0,
+           showPublishedChip: !0,
+           hideUnpublishedChip: !0,
+           disabled: VV.isAutoExported && yV,
+           disabledReason: "worldBuilder:autoExportDisabled"
+         }, VV.schematicId)))]
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L268-L300` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L58-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L58-L60) · [Before (L268-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L268-L300)

```diff
-         retry: LI
-       } = II;
-       return (0, JI.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, JI.jsx)(yI.h, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: LI,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
-     }
-   },
-   9857: (II, LI, eI) => {
-     eI.d(LI, {
- ... (17 more removed lines; see GitHub link above)
+         ownedSchematics: GV,
+         currentWorldSchematicId: FV,
+         onClose: iV
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L304-L341` → after: `L64-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L64-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L64-L94) · [Before (L304-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L304-L341)

```diff
-       } = (0, SI.C)(), {
-         plans: vI,
-         loadFailed: cI,
-         retry: JI,
-         purchaseUnderWay: BI,
-         subscribeHeld: hI,
-         notice: pI,
-         changePlan: zI
-       } = (0, KI.e)(aI.e), dI = null === vI ? null : (0, AI.d)(vI, LI.levels), CI = LI.subscription.actions.planChangedToday;
-       return cI ? (0, GI.jsx)(fI.i, {
-         retry: JI
-       }) : 0 === (null === dI || void 0 === dI ? void 0 : dI.length) ? null : (0, GI.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, GI.jsx)("h2", {
-           className: "MemberCoresSectionTitle",
-           children: HI("memberCores:biggerPlans")
- ... (22 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
+       return (0, XV.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === KV && (0, XV.jsxs)(XV.Fragment, {
+           children: [(0, XV.jsx)(dV.d, {
+             role: "heading",
+             "aria-level": 1,
+             children: fV("worldBuilder:schematicList")
+           }), (0, XV.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, XV.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: fV("worldBuilder:clickSchematicForOptions")
+             }), (0, XV.jsx)(IV.e, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L343-L346` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L96-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L96-L97) · [Before (L343-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L343-L346)

```diff
-           onChoose: II => {
-             zI(LI, II, "memberCores").then((II => {
-               "failed" === (null === II || void 0 === II ? void 0 : II.kind) && II.errorKey === XI.f && LI.reload()
-             }))
+           onClose: () => {
+             LV(null), iV()
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L362-L363` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L105-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L105-L107) · [Before (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L362-L363)

```diff
-         mine: LI,
-         amountClassName: eI
+         ownedSchematics: GV,
+         currentWorldSchematicId: FV,
+         onClose: kV
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L365-L425` → after: `L109-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L109-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L109-L117) · [Before (L365-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L365-L425)

```diff
-       const {
-         t: KI
-       } = (0, AI.C)();
-       return (0, aI.jsxs)(aI.Fragment, {
-         children: [(0, aI.jsx)(XI.e, {
-           amount: LI.freeCores,
-           className: eI
-         }), KI(1 === LI.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(LI.ownedCores)
-         })]
-       })
-     }
-   },
-   9809: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => fI
- ... (45 more removed lines; see GitHub link above)
+       iV.NotificationProvider.showCustomPopup({
+         body: VV => (0, XV.jsx)(LV, {
+           ownedSchematics: GV,
+           currentWorldSchematicId: FV,
+           onClose: VV
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: kV,
+         unlockPointerKey: "schematicListPopup"
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L429` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L121) · [Before (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L429)

```diff
-   7784: (II, LI, eI) => {
+   7988: (VV, GV, FV) => {
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L433` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L125) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L433)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L435-L441` → after: `L127-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L127-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L127-L133) · [Before (L435-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L435-L441)

```diff
-       aI = eI(1771),
-       KI = eI(1864),
-       SI = eI(5083),
-       fI = eI(813),
-       GI = eI(5043),
-       uI = eI(6367),
-       yI = eI(1336);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L448-L449` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L140-L141) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L448-L449)

```diff
-         AI = (0, GI.e)(LI, eI),
-         TI = (0, SI.c)(AI),
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L453` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L145) · [Before (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L453)

```diff
-         children: [TI.isLoading && !HI && (0, yI.jsx)(KI.e, {
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L456` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L148) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L456)

```diff
-           className: XI()("SchematicImage", uI.j, {
+           className: iV()("SchematicImage", dV.h, {
```

#### 19. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L459` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L151) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L459)

```diff
-           style: (0, uI.h)(TI),
+           style: (0, dV.g)(MV),
```

#### 20. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L465` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L157) · [Before (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L465)

```diff
-           children: (0, yI.jsx)(aI.d, {
+           children: (0, XV.jsx)(lV.e, {
```

#### 21. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L472` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L164) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L472)

```diff
-   9815: (II, LI, eI) => {
+   8111: (VV, GV, FV) => {
```

#### 22. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L474` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L166) · [Before (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L474)

```diff
-       d: () => JI
+       c: () => eV
```

#### 23. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L476` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L168-L169) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L476)

```diff
-     var AI = eI(1309),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 24. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L478-L488` → after: `L171-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L171-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L171-L182) · [Before (L478-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L478-L488)

```diff
-       aI = eI(73),
-       KI = eI(2665),
-       SI = eI(733),
-       fI = eI(1957),
-       GI = eI(1887),
-       uI = eI(1438),
-       yI = eI(4089),
-       TI = eI(1921),
-       HI = eI(7784),
-       vI = eI(1336);
-     const cI = (0, aI.memo)((function(II) {
+       fV = FV(8070),
+       KV = FV(1988),
+       yV = FV(1565),
+       IV = FV(6152),
+       dV = FV(6328),
+       XV = FV(1897),
+       MV = FV(6159),
+       LV = FV(8115),
+       jV = FV(8133),
+       RV = FV(1444);
+ 
+     function eV(VV) {
```

#### 25. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L490-L496` → after: `L184-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L184-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L184-L188) · [Before (L490-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L490-L496)

```diff
-         entry: {
-           game: LI,
-           fewestCores: eI
-         },
-         lit: AI,
-         analyticsValue: aI,
-         onClick: cI
+         folderName: GV,
+         onTexturePackUpdated: iV,
+         disabled: eV = !1,
+         maxFileSizeMb: gV,
+         packOwner: YV
```

#### 26. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L500-L504` → after: `L192-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L192-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L192-L253) · [Before (L500-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L500-L504)

```diff
-       } = (0, uI.C)(), {
-         schematicId: BI,
-         name: hI
-       } = LI, pI = JI("memberCores:gameFrom", {
-         cores: (0, KI.J)(eI)
+       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
+       async function pV(VV) {
+         OV(!0), TV([]), cV.current = null;
+         try {
+           const {
+             texturePackJson: GV,
+             warnings: kV
+           } = await (0, IV.l)(VV);
+           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
+           if (void 0 !== gV) {
+             const VV = JSON.stringify(GV).length / 1048576;
+             if (VV > gV) return void qV(wV("customTexturePack:packTooBig", {
+               size: VV.toFixed(1),
+               max: gV
+             }))
+           }
+ ... (46 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L506-L517` → after: `L255-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L255-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L255-L280) · [Before (L506-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L506-L517)

```diff
-       return (0, vI.jsx)("li", {
-         className: XI()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: AI
-         }),
-         children: (0, vI.jsxs)(TI.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, fI.u)((0, SI.D)(BI), LI),
-           showPress: !0,
-           title: hI,
-           ...(0, GI.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: aI
+       return (0, RV.jsxs)("div", {
+         className: "CustomTexturePackContainer",
+         children: [(0, RV.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [wV("settingsMenu:customTextureWarning"), ".", (0, RV.jsx)("br", {}), wV("settingsMenu:viewDocumentation"), ":", " ", (0, RV.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), tV && (0, RV.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [wV("general:error"), ": ", tV]
+         }), AV.length > 0 && (0, RV.jsxs)("div", {
+           className: "CustomTexturePackWarnings",
+           children: [(0, RV.jsx)("div", {
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L519-L526` → after: `L282-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L282-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L282-L291) · [Before (L519-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L519-L526)

```diff
-           onClick: cI,
-           children: [(0, vI.jsxs)("span", {
-             className: "MemberCoresGameTileImage",
-             children: [(0, vI.jsx)(HI.d, {
-               game: LI
-             }), (0, vI.jsx)("span", {
-               className: "MemberCoresGameTileCores",
-               "aria-hidden": !0,
+           children: [(0, RV.jsx)("input", {
+             ...BV({
+               webkitdirectory: "true"
+             })
+           }), oV && (0, RV.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, RV.jsx)(KV.c, {})
+           }), !oV && !mV && GV && (0, RV.jsxs)(RV.Fragment, {
+             children: [(0, RV.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
```

#### 29. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L528` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L293) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L528)

```diff
-                 amount: eI
+                 name: "folder-image"
```

#### 30. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L531-L536` → after: `L299-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L299-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L299-L314) · [Before (L531-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L531-L536)

```diff
-           }), (0, vI.jsx)("span", {
-             className: "MemberCoresGameTileName",
-             children: hI
-           }), (0, vI.jsx)("span", {
-             className: "VisuallyHidden",
-             children: pI
+           }), !oV && (mV || !GV) && (0, RV.jsxs)(RV.Fragment, {
+             children: [(0, RV.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, RV.jsx)(XV.e, {
+                 name: "up-from-bracket"
+               })
+             }), (0, RV.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: wV((0, jV.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+             })]
+           }), !oV && (0, RV.jsx)(jV.b, {
+             disabled: eV,
+             openFolderPicker: DV,
+             onFiles: VV => {
+               pV(VV)
+             }
```

#### 31. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L538-L563` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L316) · [Before (L538-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L538-L563)

```diff
-         })
-       })
-     }));
- 
-     function JI(II) {
-       let {
-         games: LI,
-         layout: eI,
-         joinable: AI,
-         analyticsValue: aI,
-         onClick: KI
-       } = II;
-       return (0, vI.jsx)("ul", {
-         className: XI()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === eI,
-           MemberCoresGameTilesFew: "card" === eI && LI.length <= 3
- ... (10 more removed lines; see GitHub link above)
+         })]
```

#### 32. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L567` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L320) · [Before (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L567)

```diff
-   9826: (II, LI, eI) => {
+   8133: (VV, GV, FV) => {
```

#### 33. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L569-L571` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L322-L323) · [Before (L569-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L569-L571)

```diff
-       d: () => vI,
-       f: () => BI,
-       i: () => JI
+       b: () => dV,
+       c: () => IV
```

#### 34. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L573-L652` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L325-L330) · [Before (L573-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L573-L652)

```diff
-     var AI = eI(73),
-       XI = eI(2665),
-       aI = eI(2629),
-       KI = eI(9772),
-       SI = eI(9779),
-       fI = eI(4638),
-       GI = eI(1905),
-       uI = eI(1374),
-       yI = eI(2660);
- 
-     function TI(II, LI) {
-       var eI;
-       const AI = null !== (eI = II.settledGames) && void 0 !== eI ? eI : null;
-       if (null === AI) return null;
-       if (!LI) return II.gamesOnly ??= {
-         games: AI,
- ... (64 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(6088),
+       yV = FV(1444);
```

#### 35. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L655-L670` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L333) · [Before (L655-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L655-L670)

```diff
-       let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const LI = (0, aI.useMemberCorePlansSold)(),
-         eI = cI(II && LI, !0);
-       return (0, AI.useMemo)((() => null === eI ? null : function(II, LI) {
-         const [eI] = LI;
-         return void 0 === eI ? null : {
-           games: II,
-           levels: LI.map((II => {
-             let {
-               cores: LI
-             } = II;
-             return LI
-           })),
-           smallestPlan: eI.pkg
-         }
-       }(eI.games, eI.plans)), [eI])
+       return !(0, fV.isMobile)()
```

#### 36. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L673-L675` → after: `L336-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L336-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L336-L368) · [Before (L673-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L673-L675)

```diff
-     function BI() {
-       var II, LI;
-       return null !== (II = null === (LI = cI(!0, !1)) || void 0 === LI ? void 0 : LI.games) && void 0 !== II ? II : null
+     function dV(VV) {
+       let {
+         disabled: GV,
+         openFolderPicker: FV,
+         onFiles: fV
+       } = VV;
+       const {
+         t: dV
+       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
+       return (0, yV.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, yV.jsx)("input", {
+           ref: XV,
+           type: "file",
+           accept: ".zip,application/zip",
+ ... (17 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L678` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L371) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L678)

```diff
-   9772: (II, LI, eI) => {
+   8107: (VV, GV, FV) => {
```

#### 38. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L680-L682` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L373-L374) · [Before (L680-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L680-L682)

```diff
-       e: () => uI,
-       f: () => TI,
-       h: () => yI
+       b: () => RV,
+       d: () => eV
```

#### 39. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L684-L720` → after: `L376-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L376-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L376-L387) · [Before (L684-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L684-L720)

```diff
-     var AI = eI(73),
-       XI = eI(4563),
-       aI = eI(1905),
-       KI = eI(2102),
-       SI = eI(1367),
-       fI = eI(1374);
-     class GI extends XI.e {
-       constructor() {
-         super("MemberCore delegations", ((II, LI) => aI.b.makeSocialApiRequest("/social/membercores/mine", II, {}, {
-           retries: LI ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(KI.d, "memberships")
-       }
- ... (21 more removed lines; see GitHub link above)
+     var kV = FV(6152),
+       iV = FV(3054),
+       lV = FV(76),
+       fV = FV(1414),
+       KV = FV.n(fV),
+       yV = FV(1649),
+       IV = FV(1988),
+       dV = FV(6143),
+       XV = FV(1863),
+       MV = FV(8111),
+       LV = FV(8140),
+       jV = FV(1444);
```

#### 40. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L723-L730` → after: `L390-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L390-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L390-L416) · [Before (L723-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L723-L730)

```diff
-       const {
-         userContext: II
-       } = (0, SI.d)();
-       (0, AI.useEffect)((() => uI.refetchWhileShown()), []);
-       const LI = (0, XI.i)(uI, !0);
-       return LI.accountId === II.whamm ? LI : {
-         ...LI,
-         data: null
+       var VV;
+       const [, GV] = (0, lV.useReducer)((VV => VV + 1), 0);
+ 
+       function FV(VV) {
+         dV.e.setFromJson(VV, "player");
+         const FV = dV.e.saveTexturePack(),
+           kV = dV.e.toJson();
+         FV.then((VV => {
+           VV && (0, LV.d)(kV)
+         })), GV()
+       }
+       async function fV(VV) {
+         if (dV.e.getId() !== VV.metaData.id) {
+           if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
+             const VV = XV.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L734-L735` → after: `L441-L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L441-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L441-L483) · [Before (L734-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L734-L735)

```diff
-     function TI(II, LI) {
-       return null !== II && 0 === II.ownedCores && LI.loaded && null === LI.subscription
+     function eV(VV) {
+       let {
+         id: GV,
+         isSelected: FV,
+         setSelected: fV,
+         disabled: dV = !1
+       } = VV;
+       const [XV, MV] = (0, lV.useState)(!0), [LV, RV] = (0, lV.useState)(""), [eV, gV] = (0, lV.useState)(""), [YV, wV] = (0, lV.useState)(""), oV = (0, lV.useRef)({});
+       return (0, lV.useEffect)((() => {
+         (0, kV.j)(GV).then((VV => {
+           var GV;
+           VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
+         })).catch((VV => {
+           console.warn(`Failed to fetch texture pack ${GV}`, VV)
+         }))
+       }), [GV]), (0, jV.jsxs)(yV.e, {
+ ... (27 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L738` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L486) · [Before (L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L738)

```diff
-   9779: (II, LI, eI) => {
+   8115: (VV, GV, FV) => {
```

#### 43. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L742-L745` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L490) · [Before (L742-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L742-L745)

```diff
-       f: () => KI,
-       h: () => uI,
-       l: () => SI,
-       o: () => aI
+       f: () => lV
```

#### 44. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L747-L748` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L492-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L492-L493) · [Before (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L747-L748)

```diff
-     var AI = eI(2665),
-       XI = eI(9787);
+     var kV = FV(8120);
+     const iV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];
```

#### 45. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L751-L752` → after: `L496-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L496-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L496-L499) · [Before (L751-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L751-L752)

```diff
-       var eI;
-       return null !== (eI = II.find((II => II.cores >= LI))) && void 0 !== eI ? eI : null
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kV = {};
+       for (const iV in FV) kV[iV] = `\0${iV}\0`;
+       return VV(GV, kV).replace(/\0(\w+)\0/g, ((VV, GV) => FV[GV]))
```

#### 46. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L756-L762` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L503) · [Before (L756-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L756-L762)

```diff
-       return II.flatMap((II => {
-         const LI = (0, AI.M)(II.productId);
-         return null === LI ? (console.warn(`Billing: the MemberCores placement sells ${II.productId}, which is no MemberCore plan`), []) : [{
-           cores: LI,
-           pkg: II
-         }]
-       })).sort(((II, LI) => II.cores - LI.cores))
+       return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
```

#### 47. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L770-L777` → after: `L507-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L507-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L507-L510) · [Before (L770-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L770-L777)

```diff
-       return II.flatMap((II => {
-         const LI = (0, AI.M)(II);
-         return null === LI ? (console.warn(`Billing: a MemberCore subscription can change to ${II}, which is no MemberCore plan`), []) : [LI]
-       }))
-     }
- 
-     function GI(II, LI) {
-       return II.filter((II => LI.includes(II.cores)))
+       const GV = new Map(VV.map((VV => [yV(VV).join("."), VV])));
+       if (0 === GV.size) return [];
+       const FV = dV([...GV.values()]);
+       return 0 === FV[0].length ? [] : FV
```

#### 48. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L780-L788` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L513-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L513-L514) · [Before (L780-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L780-L788)

```diff
-     function uI(II, LI, eI) {
-       if (null === II) return new Map;
-       let AI = [];
-       return II.date.renews ? null !== LI && (AI = (0, XI.c)(eI, LI)) : AI = eI, new Map(AI.map((LI => {
-         let {
-           delegationId: eI
-         } = LI;
-         return [eI, II.date.at]
-       })))
+     function yV(VV) {
+       return iV.map((GV => GV(VV)))
```

#### 49. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L790-L803` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L516) · [Before (L790-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L790-L803)

```diff
-   },
-   9792: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => cI,
-       g: () => HI,
-       j: () => TI
-     });
-     var AI = eI(73),
-       XI = eI(2665),
-       aI = eI(4973),
-       KI = eI(2629),
-       SI = eI(9772),
-       fI = eI(9779),
-       GI = eI(5178);
+     const IV = iV.map((VV => new Set(kV.f.map(VV)).size));
```

#### 50. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L806` → after: `L519-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L519-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L519-L529) · [Before (L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L806)

```diff
-       return null !== II && II.info.store === (0, KI.getBillingStore)()
+       const GV = iV.map((GV => new Set(VV.map(GV)))),
+         FV = GV.reduce(((VV, GV) => VV * GV.size), 1),
+         kV = GV.every(((VV, GV) => 1 === VV.size || VV.size === IV[GV]));
+       if (FV === VV.length && kV) return [iV.filter(((VV, FV) => 1 === GV[FV].size)).map((GV => GV(VV[0])))];
+       let lV = null;
+       for (let fV = 0; fV < iV.length; fV++) {
+         if (1 === GV[fV].size) continue;
+         const FV = XV(VV, iV[fV]).flatMap(dV);
+         (null === lV || FV.length < lV.length) && (lV = FV)
+       }
+       return lV
```

#### 51. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L809-L810` → after: `L532-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L532-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L532-L539) · [Before (L809-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L809-L810)

```diff
-     function yI(II) {
-       return (0, AI.useMemo)((() => null === II ? [] : (0, fI.c)(II)), [II])
+     function XV(VV, GV) {
+       const FV = new Map;
+       for (const iV of VV) {
+         var kV;
+         const VV = GV(iV);
+         FV.set(VV, [...null !== (kV = FV.get(VV)) && void 0 !== kV ? kV : [], iV])
+       }
+       return [...FV.values()]
```

#### 52. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L815-L816` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L566) · [Before (L815-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L815-L816)

```diff
-         subscription: LI,
-         reload: eI
+         onFilePicked: GV
```

#### 53. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L818-L823` → after: `L568-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L568-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L568-L625) · [Before (L818-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L818-L823)

```diff
-       const AI = yI(uI(LI) ? LI.actions.changeTo : null);
-       return KI.memberCoreUpgradesOffered && null !== LI && 0 !== AI.length ? {
-         subscription: LI,
-         levels: AI,
-         reload: eI
-       } : null
+       const {
+         t: FV
+       } = (0, RV.D)(), [kV, iV] = (0, XV.useState)(null), {
+         getRootProps: lV,
+         getInputProps: fV,
+         isDragActive: KV
+       } = (0, yV.c)({
+         onDrop: VV => {
+           VV.length > 0 && iV(VV[0])
+         },
+         useFsAccessApi: !1
+       }), IV = kV && kV.size > 1024 * jV.zc;
+       return (0, wV.jsxs)("div", {
+         className: "SchematicUploadContainer",
+         children: [(0, wV.jsxs)("div", {
+           ...lV({
+ ... (42 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L828` → after: `L630-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L630-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L630-L633) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L828)

```diff
-         subscription: LI
+         ownedSchematics: GV,
+         onClose: FV,
+         onChosenPreset: kV,
+         onChosenFile: iV
```

#### 55. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L830-L838` → after: `L635-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L635-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L635-L674) · [Before (L830-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L830-L838)

```diff
-       const eI = uI(LI),
-         AI = yI(eI ? LI.actions.changeAtRenewalTo : null),
-         aI = eI ? LI.info.pendingProductId : null,
-         KI = null === aI ? null : (0, XI.M)(aI);
-       return null === LI || 0 === AI.length && null === KI ? null : {
-         subscription: LI,
-         levels: AI,
-         movingTo: KI
-       }
+       const {
+         t: lV
+       } = (0, RV.D)();
+       return (0, wV.jsxs)(wV.Fragment, {
+         children: [(0, wV.jsx)(YV.d, {
+           role: "heading",
+           "aria-level": 1,
+           children: lV("worldBuilder:loadSchematic")
+         }), (0, wV.jsxs)("div", {
+           className: "SchematicPopupBody",
+           children: [(0, wV.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: lV("worldBuilder:chooseOneOfYourSchematics")
+           }), (0, wV.jsx)(gV.e, {
+             level: 2,
+             className: "SchematicPopupSchematicListContainer",
+ ... (24 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L840-L846` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L676-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L676-L679) · [Before (L840-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L840-L846)

```diff
-     const vI = {
-       placementId: XI.Q,
-       plan: {
-         item: XI.Q
-       },
-       loadPreview: null
-     };
+     var tV = FV(8007),
+       qV = FV(2351),
+       AV = FV(6816),
+       TV = FV(786);
```

#### 57. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L850-L885` → after: `L684-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L684-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L684-L746) · [Before (L850-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L850-L885)

```diff
-         inPopup: LI = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const eI = (0, KI.useMemberCorePlansSold)(),
-         {
-           offer: uI,
-           purchaseUnderWay: yI,
-           notice: TI,
-           subscribeHeld: HI,
-           mountedRef: cI,
-           checkOut: JI,
-           retry: BI
-         } = (0, GI.k)(vI, II),
-         [hI, pI] = (0, AI.useState)(!1);
-       let zI = null;
-       return eI && "unavailable" !== (null === uI || void 0 === uI ? void 0 : uI.kind) ? "loaded" === (null === uI || void 0 === uI ? void 0 : uI.kind) && (zI = (0, fI.f)(uI.packages)) : zI = [], {
-         plans: zI,
- ... (20 more removed lines; see GitHub link above)
+         ownedSchematics: FV,
+         onClose: kV,
+         onChosenEdit: iV,
+         onChosenNew: lV,
+         onChosenDownload: fV
+       } = VV;
+       const {
+         t: yV
+       } = (0, RV.D)(), [IV, dV] = (0, XV.useState)("choose"), [MV, jV] = (0, XV.useState)(null), [eV, oV] = (0, XV.useState)(null);
+       return (0, wV.jsxs)(wV.Fragment, {
+         children: [(0, wV.jsx)(YV.d, {
+           role: "heading",
+           "aria-level": 1,
+           children: yV("worldBuilder:saveSchematic")
+         }), (0, wV.jsxs)("div", {
+           className: "SchematicPopupBody",
+ ... (47 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L907` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L749) · [Before (L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L907)

```diff
-     function JI(II, LI) {
+     function pV(VV) {
```

#### 59. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L909` → after: `L751-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L751-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L751-L755) · [Before (L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L909)

```diff
-         customerInfo: eI
+         type: GV,
+         prepopName: FV,
+         ownedSchematics: kV,
+         onSubmit: iV,
+         onBack: lV
```

#### 60. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L911-L915` → after: `L757-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L757-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L757-L830) · [Before (L911-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L911-L915)

```diff
-       const AI = (0, KI.b)(eI.entitlements, LI);
-       if (void 0 !== AI) return Object.entries(eI.subscriptions).find((II => {
-         let [, LI] = II;
-         return LI.productId === AI.productId && LI.store === AI.store && !(0, XI.n)(LI.status)
-       }))
+       const {
+         t: fV
+       } = (0, RV.D)(), [KV, yV] = (0, XV.useState)(""), [IV, MV] = (0, XV.useState)(""), [jV, eV] = (0, XV.useState)(null), [gV, YV] = (0, XV.useState)(!0), oV = VV => {
+         var iV;
+         VV = null !== (iV = VV) && void 0 !== iV ? iV : KV;
+         const lV = (0, TV.nb)(VV, "new" === GV || "existing" === GV && VV !== FV);
+         return lV ? (eV(fV(lV.translationKey, lV.params)), !1) : "new" === GV && kV.find((GV => GV.name === VV)) ? (eV(fV("worldBuilder:schematicAlreadyExists")), !1) : (eV(null), !0)
+       };
+       return (0, wV.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, wV.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: fV("general:name")
+         }), (0, wV.jsx)(qV.c, {
+           className: dV()("SaveSchematicName", {
+             Error: jV
+ ... (58 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L919-L920` → after: `L878-L881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L878-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L878-L881) · [Before (L919-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L919-L920)

```diff
-       var LI;
-       return null !== (LI = II.pendingProductId) && void 0 !== LI ? LI : II.productId
+       CV.gameBridge.send("sendChatMessage", {
+         Nd: `//export ${VV}`,
+         channelName: null
+       })
```

#### 62. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L924-L931` → after: `L885-L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L885-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L885-L886) · [Before (L924-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L924-L931)

```diff
-       var eI;
-       const {
-         userContext: XI
-       } = (0, SI.d)(), hI = (0, GI.usePurchasesAllowed)(), pI = LI && hI, zI = null !== (eI = null === II || void 0 === II ? void 0 : II.placementId) && void 0 !== eI ? eI : null, dI = (0, AI.useRef)(II);
-       dI.current = II;
-       const [CI, wI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(!1), [sI, WI] = (0, AI.useState)(!1), [FI, lI] = (0, AI.useState)(null), [nI, DI] = (0, AI.useState)(0);
-       (0, AI.useEffect)((() => {
-         if (!pI) return;
+       if ("devDownloadJson" !== VV) ! function(VV, GV) {
+         const FV = UV.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, fV.b)().websocketUrl);
```

#### 63. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L933-L947` → after: `L888-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L888-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L888-L903) · [Before (L933-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L933-L947)

```diff
-         const LI = () => {
-           (async function(II) {
-             var LI, eI;
-             const [AI, XI] = await Promise.all([(0, cI.getBillingClient)().getSubscriptions(), null === II ? [] : (0, vI.k)(II.placementId)]), aI = void 0 === (null === II || void 0 === II ? void 0 : II.renewalPlacementIdOf) ? void 0 : JI(AI, II.entitlementId), KI = void 0 === aI … [truncated]
-             return [AI, null === KI ? XI : await (0, vI.k)(KI)]
-           })(dI.current).then((LI => {
-             let [eI, AI] = LI;
-             II || (wI({
-               for: XI,
-               answer: eI,
-               packages: AI
-             }), UI(!1))
-           }), (LI => {
-             console.error("Billing: loading the player's subscriptions failed:", LI), II || UI(!0)
-           }))
+         const IV = async (VV, GV) => {
+           if (yV) return;
+           yV = !0;
+           const {
+             gameNameWithVariation: kV,
+             lobbyName: iV
+           } = (0, fV.b)(), KV = {
+             gameNameWithVariation: kV,
+             lobbyName: iV
+           };
+           return await (0, mV.postJsonWithMetricsCookiesAndJsonResponse)(`${FV}/schematic/${VV}`, lV.n[VV].toBuffer({
+             ...KV,
+             ...GV
+           }), {
+             retries: 1
+           })
```

#### 64. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L949-L968` → after: `L905-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L905-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L905-L1012) · [Before (L949-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L949-L968)

```diff
-         LI();
-         const eI = fI.d.addRefetchListener("billing", LI);
-         return () => {
-           II = !0, eI()
-         }
-       }), [pI, XI, zI, nI]);
-       const OI = pI && null !== II && null !== CI && CI.for === XI,
-         MI = OI ? function(II, LI, eI, AI) {
-           var XI, SI;
-           const fI = (0, HI.b)(II.customerInfo, LI, AI),
-             uI = null === fI ? void 0 : JI(II, LI);
-           if (null === fI || void 0 === uI) return null;
-           const [TI, vI] = uI, cI = (0, GI.getBillingStore)(), hI = (0, GI.getBillingSurface)(), pI = BI(vI), zI = vI.store === cI && null !== (XI = eI.find((II => II.productId === pI))) && void 0 !== XI ? XI : null;
-           return {
-             key: TI,
-             info: vI,
- ... (4 more removed lines; see GitHub link above)
+         if ("Plugin|WorldBuilder|SaveSchematic" === VV) {
+           let VV = !1;
+           ! function(VV) {
+             let {
+               ownedSchematics: GV,
+               onChosenDownload: FV,
+               onChosenEdit: kV,
+               onChosenNew: iV,
+               onClose: lV
+             } = VV;
+             MV.NotificationProvider.showCustomPopup({
+               body: VV => (0, wV.jsx)(cV, {
+                 ownedSchematics: GV,
+                 onChosenDownload: FV,
+                 onChosenEdit: kV,
+                 onChosenNew: iV,
+ ... (92 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L970-L1004` → after: `L1014-L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1014-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L1014-L1019) · [Before (L970-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L970-L1004)

```diff
-         }(CI.answer, II.entitlementId, CI.packages, Date.now()) : null;
-       const NI = pI && null !== II && mI;
-       return {
-         subscription: MI,
-         loaded: OI,
-         loading: pI && null !== II && !OI && !NI,
-         loadFailed: NI,
-         busy: sI,
-         errorKey: FI,
-         change: async function(II, LI) {
-           if (null === MI || sI || (0, TI.d)(XI)) return !1;
-           if (void 0 !== LI && !await LI()) return !1;
-           WI(!0), lI(null);
-           try {
-             const LI = await
-             function(II, LI) {
- ... (19 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === VV)(0, KV.f)({
+           ownedSchematics: Array.isArray(GV) ? GV : GV.schematics,
+           currentWorldSchematicId: Array.isArray(GV) ? null : GV.currentWorldSchematicId,
+           onClose: () => {
+             IV("cancel", {})
```

#### 66. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1006-L1015` → after: `L1021-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1021-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L1021-L1030) · [Before (L1006-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L1006-L1015)

```diff
-         },
-         openManagePage: async function() {
-           if (null !== MI && !sI && !(0, TI.d)(XI)) {
-             WI(!0), lI(null);
-             try {
-               await (0, TI.g)(MI.key)
-             } catch (II) {
-               (0, TI.i)(II, lI)
-             } finally {
-               WI(!1)
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === VV) {
+           var dV;
+           const VV = null !== (dV = GV.schematic) && void 0 !== dV ? dV : GV;
+           (0, tV.j)({
+             schematic: VV,
+             inSourceWorld: VV.schematicId === GV.currentWorldSchematicId,
+             presetGameCategory: (0, EV.i)(),
+             onClose: () => {
+               IV("cancel", {})
```

#### 67. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1017-L1021` → after: `L1032-L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1032-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L1032-L1051) · [Before (L1017-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L1017-L1021)

```diff
-           }
-         },
-         reload: function() {
-           UI(!1), DI((II => II + 1))
-         }
+           })
+         } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === VV) {
+           var XV;
+           if (!Array.isArray(GV) || "string" !== typeof GV[0] || "string" !== typeof GV[1]) return;
+           const [VV, FV] = GV;
+           if ((null === (XV = uV) || void 0 === XV ? void 0 : XV.token) === FV) return void(null !== uV.answer && rV(uV.answer));
+           const kV = {
+             token: FV,
+             answer: null
+           };
+           uV = kV, DV(VV).then((VV => {
+             kV.answer = `${VV?iV.n:iV.k}${FV}`, rV(kV.answer)
+           }))
+         } else console.error(`Unknown plugin message type ${VV}`)
+       }(VV, GV);
+       else {
+ ... (4 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1025` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L1055) · [Before (L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L1025)

```diff
-   9787: (II, LI, eI) => {
+   8143: (VV, GV, FV) => {
```

#### 69. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1027-L1039` → after: `L1057-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1057-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L1057-L1074) · [Before (L1027-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L1027-L1039)

```diff
-       let eI = function(II) {
-         let LI = 0;
-         for (const {
-             cores: eI
-           }
-           of II) LI += eI;
-         return LI
-       }(II);
-       const AI = [],
-         XI = [...II].sort(((II, LI) => LI.startedAt - II.startedAt));
-       for (const aI of XI) {
-         if (eI <= LI) break;
-         AI.push(aI), eI -= aI.cores
+       return fV(VV, GV)
+     }
+ 
+     function iV(VV, GV) {
+       return fV(lV(VV), lV(GV))
+     }
+ 
+     function lV(VV) {
+       var GV, FV, kV, iV, lV;
+       return {
+         textureOverrides: null !== (GV = VV.textureOverrides) && void 0 !== GV ? GV : {},
+         modelOverrides: null !== (FV = VV.modelOverrides) && void 0 !== FV ? FV : {},
+         skyBoxes: null !== (kV = VV.skyBoxes) && void 0 !== kV ? kV : {},
+         customCss: null !== (iV = VV.customCss) && void 0 !== iV ? iV : {
+           fontFaces: [],
+           classStyles: {}
+ ... (2 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1041` → after: `L1076-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1076-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/146.js#L1076-L1084) · [Before (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/146.js#L1041)

```diff
-       return AI
+     }
+ 
+     function fV(VV, GV) {
+       if (VV === GV) return !0;
+       if ("object" !== typeof VV || "object" !== typeof GV || null === VV || null === GV || Array.isArray(VV) !== Array.isArray(GV)) return !1;
+       const FV = VV,
+         kV = GV,
+         iV = Object.keys(FV);
+       return iV.length === Object.keys(kV).length && iV.every((VV => Object.prototype.hasOwnProperty.call(kV, VV) && fV(FV[VV], kV[VV])))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L53` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L4-L52) · [Before (L4-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L4-L53)

```diff
-   7823: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => TI,
-       e: () => yI,
-       g: () => HI
-     });
-     var AI = eI(1533),
-       XI = (eI(7831), eI(1438)),
-       aI = eI(1309),
-       KI = eI.n(aI),
-       SI = eI(1745),
-       fI = (eI(73), eI(6636)),
-       GI = eI(1771),
-       uI = eI(1336);
- 
-     function yI(II) {
- ... (34 more removed lines; see GitHub link above)
+   10094: (VV, GV, FV) => {
+     function kV(VV, GV) {
+       return VV.active.reduce(((VV, GV) => VV + GV.cores), GV)
+     }
+ 
+     function iV(VV, GV, FV) {
+       const iV = GV - VV.freeCores;
+       if (iV <= 0) return null;
+       const lV = kV(VV, GV);
+       if (VV.ownedCores < GV) return {
+         shortBy: iV,
+         kind: "ownTooFew",
+         owned: VV.ownedCores,
+         delegated: lV - GV,
+         upgradeTo: lV
+       };
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L56-L80` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L55-L56) · [Before (L56-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L56-L80)

```diff
-     function TI(II) {
-       let {
-         checked: LI,
-         setChecked: eI,
-         disabled: XI = !1,
-         ariaLabel: aI
-       } = II;
-       return (0, uI.jsx)(AI.b, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": XI || void 0,
-         onClick: II => {
-           XI || eI(!LI)
-         },
- ... (9 more removed lines; see GitHub link above)
+     function lV(VV, GV) {
+       return GV && "ownTooFew" === (null === VV || void 0 === VV ? void 0 : VV.kind) && 0 === VV.owned && 0 === VV.delegated
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L84-L103` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L60) · [Before (L84-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L84-L103)

```diff
-       let {
-         checked: LI,
-         setChecked: eI,
-         disabled: AI
-       } = II;
-       return (0, uI.jsx)("div", {
-         className: KI()("SwitchContainer", {
-           SwitchContainerDisabled: AI
-         }),
-         onClick: () => {
-           AI || eI(!LI)
-         },
-         children: (0, uI.jsx)(fI.e, {
-           checked: LI,
-           onChange: II => {
-             eI(II.target.checked)
- ... (4 more removed lines; see GitHub link above)
+       return "ownTooFew" === VV.kind && 0 === VV.owned && VV.delegated > 0
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L108-L209` → after: `L63-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L63-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L63-L67) · [Before (L108-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L108-L209)

```diff
-       d: () => uI
-     });
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(6925),
-       KI = eI(1438),
-       SI = eI(1533),
-       fI = eI(1336);
-     const GI = [...aI.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function uI(II) {
-       const {
-         disabled: LI,
-         hideWrapper: eI
-       } = II, {
-         t: AI
- ... (86 more removed lines; see GitHub link above)
+       c: () => iV,
+       f: () => fV,
+       i: () => kV,
+       j: () => lV
+     })
```

#### 5. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L211-L213` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L69-L71) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L211-L213)

```diff
-   7854: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => GI
+   10060: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => rV
```

#### 6. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L215-L219` → after: `L73-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L73-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L73-L94) · [Before (L215-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L215-L219)

```diff
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(1438),
-       KI = eI(1771),
-       SI = eI(1336);
+     var kV = FV(76),
+       iV = FV(10066),
+       lV = FV(10068),
+       fV = FV(10076),
+       KV = FV(10078),
+       yV = FV(7623),
+       IV = FV(1565),
+       dV = FV(1897),
+       XV = FV(1988),
+       MV = FV(10083),
+       LV = FV(1979),
+       jV = FV(10036),
+       RV = FV(1472),
+       eV = FV(4886),
+       gV = FV(10091),
+       YV = FV(10094),
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L223-L224` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L98-L100) · [Before (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L223-L224)

```diff
-         textKey: LI,
-         allowed: eI
+         noneSold: GV,
+         startOnCores: FV,
+         loadingLevels: kV
```

#### 8. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L228-L348` → after: `L104-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L104-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L104-L134) · [Before (L228-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L228-L348)

```diff
-       } = (0, aI.C)();
-       return (0, SI.jsxs)("li", {
-         className: XI()("PolicyListItem", eI ? "Allowed" : "NotAllowed"),
-         children: [(0, SI.jsx)(KI.d, {
-           name: eI ? "check" : "x"
-         }), (0, SI.jsx)("span", {
-           children: AI(LI)
-         })]
-       })
-     }
- 
-     function GI(II) {
-       let {
-         allowed: LI,
-         notAllowed: eI
-       } = II;
- ... (105 more removed lines; see GitHub link above)
+       } = (0, IV.D)(), {
+         plans: lV,
+         loadFailed: KV,
+         retry: yV,
+         purchaseUnderWay: dV,
+         subscribeHeld: MV,
+         notice: LV,
+         subscribePlan: jV
+       } = (0, fV.e)(tV.c);
+       return KV ? (0, AV.jsx)(qV.h, {
+         retry: yV
+       }) : 0 === (null === lV || void 0 === lV ? void 0 : lV.length) ? GV : null === lV && 0 === kV.length ? null === GV ? null : (0, AV.jsx)("div", {
+         className: "MemberCoresPageMessage",
+         children: (0, AV.jsx)(XV.c, {})
+       }) : (0, AV.jsxs)("section", {
+         className: "MemberCoresSection",
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L350-L457` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L136-L139) · [Before (L350-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L350-L457)

```diff
-           exitButton: !0,
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           children: (0, TI.jsx)(cI, {})
-         })]
-       })
-     }
-   },
-   7818: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => cI,
-       g: () => JI,
-       k: () => hI
-     });
-     eI(73);
-     var AI = eI(1309),
- ... (92 more removed lines; see GitHub link above)
+           startOnCores: FV,
+           onChoose: VV => {
+             jV(VV, "memberCores")
+           }
```

#### 10. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L465-L468` → after: `L153-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L153-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L153-L156) · [Before (L465-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L465-L468)

```diff
-         schematicData: AI,
-         updateSchematicData: XI,
-         publishFormEnabled: uI,
-         formEnabled: HI
+         management: GV,
+         renewalMoves: FV,
+         ownedCores: iV,
+         delegations: KV
```

#### 11. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L471-L621` → after: `L159-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L159-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L159-L181) · [Before (L471-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L471-L621)

```diff
-         t: JI
-       } = (0, yI.C)(), hI = !uI, pI = {
-         tpRequests: {
-           isEnabled: () => !AI.disableTpRequests,
-           fW: II => XI("disableTpRequests", !II)
-         },
-         spawnProtection: {
-           isEnabled: () => !AI.disableSpawnProtection,
-           fW: II => XI("disableSpawnProtection", !II)
-         },
-         spawnReset: {
-           isEnabled: () => !!AI.enableSpawnReset,
-           fW: II => XI("enableSpawnReset", II)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!AI.enableSmpMarketplace,
- ... (135 more removed lines; see GitHub link above)
+         t: yV,
+         selectedLanguage: dV
+       } = (0, IV.D)(), [XV, MV] = (0, kV.useState)(!1), {
+         plans: LV,
+         loadFailed: jV,
+         retry: RV
+       } = (0, fV.e)(tV.c), {
+         subscription: eV,
+         levels: gV,
+         movingTo: YV
+       } = FV, {
+         busy: wV,
+         change: oV
+       } = GV, OV = VV => (0, DV.d)(dV.code, VV, eV.info.currentPeriodEnd), TV = null === LV ? null : (0, lV.d)(LV, gV), UV = gV.every((VV => VV < iV)), JV = eV.actions.planChangedToday;
+       return (0, AV.jsxs)("section", {
+         className: "MemberCoresSection",
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L623-L626` → after: `L183-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L183-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L183-L193) · [Before (L623-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L623-L626)

```diff
-               children: (0, vI.jsx)(fI.g, {
-                 checked: AI.hideLobbyCode,
-                 setChecked: II => XI("hideLobbyCode", II),
-                 disabled: hI
+               analyticsClick: {
+                 id: "store.member_cores_renewal",
+                 value: "keep"
+               },
+               onClick: () => {
+                 oV({
+                   changeAtRenewalTo: null
+                 })
+               },
+               children: yV("memberCores:keepPlan", {
+                 cores: (0, cV.G)(iV)
```

#### 13. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L630-L638` → after: `L197-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L197-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L197-L204) · [Before (L630-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L630-L638)

```diff
-         }), (0, vI.jsx)(cI, {
-           icon: "layer-group",
-           title: JI("worldBuilder:pluginsSection"),
-           disabled: !HI,
-           children: (0, vI.jsx)(TI.d, {
-             callbacks: pI,
-             disabled: hI,
-             advancedMode: !0,
-             hideWrapper: !0
+         }), !XV && gV.length > 0 && 0 !== (null === TV || void 0 === TV ? void 0 : TV.length) && (0, AV.jsx)(mV.c, {
+           className: "MemberCoresRenewalLink",
+           disabled: wV || JV,
+           onClick: () => {
+             MV(!0)
+           },
+           children: UV ? yV("memberCores:moveDown") : yV("memberCores:changeAtRenewal", {
+             date: OV("memberCores:changeAtRenewal")
```

#### 14. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L640-L812` → after: `L206-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L206-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L206-L212) · [Before (L640-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L640-L812)

```diff
-         })]
-       })
-     }
-   },
-   7815: (II, LI, eI) => {
-     eI.d(LI, {
-       i: () => JL,
-       e: () => cL,
-       g: () => vL,
-       j: () => BL
-     });
-     var AI = eI(73),
-       XI = eI(1736),
-       aI = eI(1853),
-       KI = eI(2203),
-       SI = eI(1438),
- ... (157 more removed lines; see GitHub link above)
+         }), XV && jV && (0, AV.jsx)(qV.h, {
+           retry: RV
+         }), XV && !jV && (0, AV.jsx)(qV.d, {
+           plans: TV,
+           loadingLevels: gV,
+           actionLabel: () => yV("memberCores:moveOn", {
+             date: OV("memberCores:moveOn")
```

#### 15. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L814-L874` → after: `L214-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L214-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L214-L219) · [Before (L814-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L814-L874)

```diff
-           children: [(0, jI.jsx)("input", {
-             ...tI()
-           }), !gI && bI ? (0, jI.jsxs)(jI.Fragment, {
-             children: [(0, jI.jsxs)("div", {
-               className: "ThumbnailAspectPreviews",
-               children: [(0, jI.jsxs)("div", {
-                 className: "ThumbnailAspectPreview",
-                 children: [(0, jI.jsx)("div", {
-                   className: "ThumbnailAspectLabel",
-                   children: "1:1"
-                 }), (0, jI.jsx)("div", {
-                   className: "ThumbnailAspectFrame Square",
-                   children: (0, jI.jsx)("img", {
-                     src: bI,
-                     alt: "1:1 preview"
-                   })
- ... (45 more removed lines; see GitHub link above)
+           busy: wV,
+           notice: null,
+           closed: JV,
+           analyticsClick: {
+             id: "store.member_cores_renewal",
+             value: "move"
```

#### 16. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L876-L919` → after: `L221-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L221-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L221-L244) · [Before (L876-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L876-L919)

```diff
-           maxLength: yI.h
-         }), LL && (0, jI.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: TI("thumbnail:nameRequired", {
-             min: yI.i,
-             max: yI.h
-           })
-         }), (0, jI.jsxs)("label", {
-           className: "ThumbnailUploadCheckbox",
-           children: [(0, jI.jsx)(CI.e, {
-             checked: zI,
-             onChange: II => {
-               wI(II.target.checked)
-             }
-           }), TI("thumbnail:setAsThumbnailOnceApproved")]
-         }), iI && (0, jI.jsx)("div", {
- ... (28 more removed lines; see GitHub link above)
+           quiet: !0,
+           startOnCores: Math.max(...gV),
+           onChoose: VV => {
+             oV({
+               changeAtRenewalTo: VV.pkg.productId
+             }, (() => async function(VV, GV, FV, kV, iV) {
+               const lV = (0, cV.G)(VV.cores),
+                 fV = (0, cV.G)(GV),
+                 KV = FV.length > 0,
+                 yV = 1 === FV.length ? "memberCores:moveEnds_one" : "memberCores:moveEnds_other",
+                 dV = (0, aV.d)(((VV, GV) => (0, IV.A)(kV, VV, GV)), VV.pkg, "long");
+               return !0 === await BV.NotificationProvider.showPromptPopup({
+                 title: "memberCores:moveTitle",
+                 subtitle: KV ? yV : "memberCores:moveKeeps",
+                 textOpts: {
+                   title: {
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L921-L922` → after: `L246-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L246-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L246-L254) · [Before (L921-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L921-L922)

```diff
-                     key: "thumbnail:failedToUploadImage",
-                     reportCode: eI
+                     owned: fV,
+                     cores: lV,
+                     price: dV
+                   },
+                   confirmText: {
+                     cores: lV
+                   },
+                   cancelText: {
+                     cores: fV
```

#### 18. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1022-L1158` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L257-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L257-L267) · [Before (L1022-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1022-L1158)

```diff
-                 onThumbnailReady: async (II, LI, eI) => {
-                   await aI(II, LI, eI), HI(!0), zI.current = setTimeout(XI, YI)
-                 }
-               })]
-             }), (0, jI.jsxs)("div", {
-               className: "ThumbnailUploadPolicy",
-               children: [(0, jI.jsx)("h3", {
-                 className: "ThumbnailUploadPolicyTitle",
-                 children: KI("thumbnail:uploadPolicy")
-               }), (0, jI.jsx)(UI.e, {
-                 allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
-                 notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
-               }), (0, jI.jsxs)("label", {
-                 className: cI()("ThumbnailUploadCheckbox Policy", {
-                   ValidationError: BI && !vI
-                 }),
- ... (121 more removed lines; see GitHub link above)
+                 confirmText: "memberCores:moveConfirm",
+                 confirmTooltip: "",
+                 cancelText: "memberCores:keepPlan",
+                 cancelTooltip: "",
+                 tone: KV ? "destructive" : "neutral",
+                 unlockPointerKey: "memberCoresRenewalMove"
+               }).getResult()
+             }(VV, iV, (0, pV.d)(KV, VV.cores), dV.code, eV.info.currentPeriodEnd))).then((VV => {
+               MV(VV)
+             }))
+           }
```

#### 19. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1166-L1169` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L277) · [Before (L1166-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1166-L1169)

```diff
-         rejected: {
-           thumbnail: eI,
-           rejection: AI
-         }
+         whereToLook: FV
```

#### 20. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1173-L1208` → after: `L281-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L281-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L281-L294) · [Before (L1173-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1173-L1208)

```diff
-       } = (0, SI.C)(), aI = null !== (LI = (0, tI.b)(PI, AI.policyId)) && void 0 !== LI ? LI : PI["custom-game-bad-thumbnail"], KI = new Date(AI.at).toLocaleDateString();
-       return (0, jI.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, jI.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== eI.preview && (0, jI.jsx)("img", {
-             src: eI.preview,
-             alt: eI.name
-           }), null === eI.preview && (0, jI.jsx)(uI.d, {
-             name: "image-slash"
-           })]
-         }), (0, jI.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, jI.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: eI.name
- ... (20 more removed lines; see GitHub link above)
+       } = (0, IV.D)(), iV = null !== (GV = (0, wV.e)()) && void 0 !== GV ? GV : [];
+       return 0 !== iV.length || FV ? (0, AV.jsxs)("section", {
+         className: "MemberCoresSection",
+         children: [0 === iV.length && (0, AV.jsx)("div", {
+           className: "MemberCoresNote",
+           children: kV("memberCores:emptyNote")
+         }), iV.length > 0 && (0, AV.jsxs)(AV.Fragment, {
+           children: [(0, AV.jsx)("h2", {
+             className: "MemberCoresSectionTitle",
+             children: kV("memberCores:storePitch")
+           }), (0, AV.jsx)(gV.b, {
+             games: iV,
+             layout: "page",
+             analyticsValue: "page_game"
```

#### 21. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1211-L1224` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L297) · [Before (L1211-L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1211-L1224)

```diff
-       })
-     }
-     var oI = eI(1451);
- 
-     function IL(II) {
-       return null !== II.preview ? II.preview : II.approved ? `${oI.clientSideServerUrls.s3Url}/${(0,JI.f)(II.id)}` : null
-     }
- 
-     function LL(II) {
-       return null !== II.pendingKey ? {
-         pendingKey: II.pendingKey
-       } : {
-         thumbnailId: II.id
-       }
+       }) : null
```

#### 22. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1227-L1234` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L300-L301) · [Before (L1227-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1227-L1234)

```diff
-     function eL(II) {
-       var LI, eI;
-       let {
-         schematicData: KI,
-         updateSchematicData: GI,
-         publishFormEnabled: yI,
-         onClose: TI
-       } = II;
+     function rV() {
+       var VV, GV, FV, gV, tV;
```

#### 23. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1237-L1238` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L304) · [Before (L1237-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1237-L1238)

```diff
-       } = (0, SI.C)(), {
-         userContext: vI,
+       } = (0, IV.D)(), {
```

#### 24. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1240-L1336` → after: `L306-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L306-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L306-L323) · [Before (L1240-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1240-L1336)

```diff
-       } = (0, pI.d)(), dI = (0, hI.c)(), [CI, wI] = (0, AI.useState)([]), [mI, UI] = (0, AI.useState)([]), [sI, WI] = (0, AI.useState)(!0), [FI, lI] = (0, AI.useState)(!1), [nI, DI] = (0, AI.useState)(null !== (LI = KI.customThumbnailId) && void 0 !== LI ? LI : null), [OI, MI] =  … [truncated]
- 
-       function xI(II, LI) {
-         VI.current && (clearTimeout(VI.current), VI.current = null), MI(II), null !== II && LI && (VI.current = setTimeout((() => {
-           MI(null), VI.current = null
-         }), 5e3))
-       }(0, AI.useEffect)((() => () => {
-         clearTimeout(iI.current), clearTimeout(VI.current)
-       }), []);
-       const YI = (0, AI.useCallback)((() => {
-         WI(!0), BI.b.getOwnedThumbnails(vI).then((II => {
-           const LI = [],
-             eI = [];
-           for (const AI of II.thumbnails) AI.rejection ? LI.push({
-             thumbnail: AI,
-             rejection: AI.rejection
- ... (81 more removed lines; see GitHub link above)
+       } = (0, RV.e)(), {
+         data: pV,
+         failed: aV
+       } = (0, iV.j)(), BV = (0, KV.h)(lV.i, !0), mV = (0, fV.k)(BV), DV = (0, fV.g)(BV), CV = (0, EV.e)(), rV = (0, jV.e)(null !== (VV = null === CV || void 0 === CV ? void 0 : CV.gamePath) && void 0 !== VV ? VV : null), [ZV, WV] = (0, kV.useState)(!1), vV = null !== (GV = null = … [truncated]
+         className: "MemberCoresPageMessage",
+         children: (0, AV.jsx)("div", {
+           className: "MemberCoresPageMessageText",
+           children: qV("memberCores:noCores")
+         })
+       });
+       return (0, AV.jsxs)("div", {
+         className: "MemberCoresPage",
+         children: [(0, AV.jsx)("div", {
+           className: "MemberCoresPageBackground",
+           children: (0, AV.jsx)("div", {
+             className: "MemberCoresPageBackgroundTexture",
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1338-L1354` → after: `L325-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L325-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L325-L373) · [Before (L1338-L1354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1338-L1354)

```diff
-           }), (0, jI.jsxs)("div", {
-             className: "ThumbnailGrid",
-             children: [(0, jI.jsxs)(RI.b, {
-               level: 3,
-               surface: "raised",
-               className: cI()("ThumbnailGridItem ThumbnailGridItemDefault", {
-                 ThumbnailGridItemSelected: null === nI
-               }),
-               onClick: () => PI(null),
-               children: [(0, jI.jsx)(zI.d, {
-                 game: {
-                   schematicId: KI.schematicId,
-                   imageBlurhash: KI.imageBlurhash
-                 }
-               }), (0, jI.jsx)("div", {
-                 className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
- ... (1 more removed lines; see GitHub link above)
+           })
+         }), (0, AV.jsx)("div", {
+           className: "MemberCoresPageHeader",
+           children: (0, AV.jsx)(LV.c, {
+             onClick: rV,
+             children: null === CV ? qV("general:back") : qV("memberCores:backToGame", {
+               game: CV.gameName
+             })
+           })
+         }), (0, AV.jsxs)("div", {
+           className: "MemberCoresPageBody",
+           children: [(0, AV.jsx)("h1", {
+             className: "MemberCoresPageTitle FullyFancyText",
+             children: qV("memberCores:title")
+           }), xV && (0, AV.jsx)("div", {
+             className: "MemberCoresPageMessage",
+ ... (33 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1356-L1367` → after: `L375-L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L375-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L375-L381) · [Before (L1356-L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1356-L1367)

```diff
-             }), sI && (0, jI.jsx)(fI.e, {}), CI.map((II => {
-               var LI;
-               const eI = IL(II);
-               return (0, jI.jsxs)(RI.b, {
-                 level: 3,
-                 surface: "raised",
-                 className: cI()("ThumbnailGridItem", {
-                   ThumbnailGridItemSelected: II.approved && nI === II.id,
-                   ThumbnailGridItemPending: !II.approved
-                 }),
-                 onClick: () => {
-                   II.approved && PI(II.id)
+             }), NV && (0, AV.jsxs)("div", {
+               className: "MemberCoresReturn",
+               children: [(0, AV.jsx)(LV.h, {
+                 className: "MemberCoresButton MemberCoresReturnToJoin",
+                 analyticsClick: {
+                   id: "creator_purchase.back_to_join",
+                   value: CV.sku
```

#### 27. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1369-L1446` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L383-L385) · [Before (L1369-L1446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1369-L1446)

```diff
-                 children: [null !== eI && (0, jI.jsx)("img", {
-                   src: eI,
-                   alt: II.name
-                 }), (0, jI.jsx)(aI.N, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: LI => async function(II, LI) {
-                     II.stopPropagation();
-                     const eI = await XI.NotificationProvider.showCustomPopup({
-                         body: II => (0, jI.jsx)(qI, {
-                           imageUrl: IL(LI),
-                           thumbnailName: LI.name,
-                           onClose: LI => {
-                             LI && (EI.current = !0), II()
-                           }
-                         }),
-                         middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
- ... (62 more removed lines; see GitHub link above)
+                 onClick: rV,
+                 children: qV("memberCores:backToGame", {
+                   game: CV.gameName
```

#### 28. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1452-L1453` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L388-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L388-L391) · [Before (L1452-L1453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1452-L1453)

```diff
-                 className: "ThumbnailGridItemLabel",
-                 children: HI("thumbnail:uploadThumbnail")
+                 className: "MemberCoresNote",
+                 children: qV("memberCores:joinOnReturn", {
+                   membership: CV.membership
+                 })
```

#### 29. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1460-L1641` → after: `L431-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L431-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L431-L436) · [Before (L1460-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1460-L1641)

```diff
-     var AL = eI(2973),
-       XL = eI(7897),
-       aL = eI(7903),
-       KL = eI(7911);
- 
-     function SL(II) {
-       let {
-         schematicData: LI,
-         setTexturePack: eI,
-         initializeTexturePack: XI,
-         publishFormEnabled: aI
-       } = II;
-       const {
-         t: KI
-       } = (0, SI.C)(), [fI, GI] = (0, AI.useState)(null), [uI, yI] = (0, AI.useState)(null), [TI, HI] = (0, AI.useState)(!1), vI = (0, hI.c)(), JI = aI && !TI, BI = LI.customTexturePackKey;
- 
- ... (166 more removed lines; see GitHub link above)
+   },
+   10120: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV
+     });
+     var kV = FV(1565);
```

#### 30. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1643-L1679` → after: `L438-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L438-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L438-L447) · [Before (L1643-L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1643-L1679)

```diff
-     function cL(II) {
-       let {
-         editor: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, SI.C)(), {
-         schematicData: AI,
-         formEnabled: XI,
-         hasUnsavedChanges: KI,
-         publishSuspendedUntil: yI
-       } = LI, TI = (0, mI.h)(), HI = !0 === AI.gamePublished ? yI : null, vI = XI && KI && null === HI;
-       return (0, jI.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== HI && (0, jI.jsx)("div", {
-           className: "SchematicPageFooterNotice",
- ... (21 more removed lines; see GitHub link above)
+     function iV(VV, GV, FV) {
+       const iV = (0, kV.p)(VV, GV),
+         lV = FV.map((VV => {
+           let {
+             membershipName: GV,
+             game: FV
+           } = VV;
+           return null === FV ? GV : (0, kV.A)(iV, "memberCores:membershipInGame", {
+             membership: GV,
+             game: FV.name
```

#### 31. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1681-L1750` → after: `L449-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L449-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L449-L452) · [Before (L1681-L1750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1681-L1750)

```diff
-         })]
-       })
-     }
- 
-     function JL(II) {
-       let {
-         schematic: LI,
-         onSchematicUpdate: eI,
-         onClose: XI,
-         inSourceWorld: KI,
-         presetGameCategory: fI
-       } = II;
-       const {
-         t: GI
-       } = (0, SI.C)();
- 
- ... (54 more removed lines; see GitHub link above)
+         }));
+       return new Intl.ListFormat(iV, {
+         type: "conjunction"
+       }).format(lV)
```

#### 32. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1753` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L455) · [Before (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1753)

```diff
-   7842: (II, LI, eI) => {
+   7988: (VV, GV, FV) => {
```

#### 33. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1757-L1758` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L459) · [Before (L1757-L1758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1757-L1758)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
+     var kV = FV(1414),
```

#### 34. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1760-L1768` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L461-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L461-L467) · [Before (L1760-L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1760-L1768)

```diff
-       KI = eI(1438),
-       SI = eI(1771),
-       fI = eI(1853),
-       GI = eI(1745),
-       uI = eI(1864),
-       yI = eI(7847),
-       TI = eI(1743),
-       HI = eI(7859),
-       vI = eI(1336);
+       lV = FV(1897),
+       fV = FV(1988),
+       KV = FV(5241),
+       yV = FV(862),
+       IV = FV(5179),
+       dV = FV(6555),
+       XV = FV(1444);
```

#### 35. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1772-L1774` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L471) · [Before (L1772-L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1772-L1774)

```diff
-         editor: LI,
-         className: eI,
-         publishRefusal: XI = null
+         game: GV
```

#### 36. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1776-L1785` → after: `L473-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L473-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L473-L476) · [Before (L1776-L1785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1776-L1785)

```diff
-       const {
-         t: cI
-       } = (0, KI.C)(), {
-         schematicData: JI,
-         formEnabled: BI,
-         publishFormEnabled: hI,
-         publishSuspendedUntil: pI
-       } = LI, zI = !BI || !hI, dI = (0, HI.h)(), [CI, wI] = (0, AI.useState)(!1), mI = () => {
-         wI(!1)
-       };
+       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kV = (0, IV.h)(GV, FV),
+         MV = (0, KV.g)(kV),
+         LV = void 0 !== MV.blurhash;
```

#### 37. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1787-L1797` → after: `L478-L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L478-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L478-L483) · [Before (L1787-L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1787-L1797)

```diff
-         className: aI()("PublishButtonContainer", eI),
-         children: [LI.canEditSourceWorld && (0, vI.jsxs)(fI.f, {
-           onClick: LI.editSourceWorld,
-           disabled: !BI,
-           children: [(0, vI.jsx)(SI.d, {
-             name: "edit"
-           }), " ", cI("worldBuilder:editSourceWorld")]
-         }), !JI.gamePublished && (0, vI.jsx)(GI.c, {
-           tooltipInner: (0, vI.jsx)("div", {
-             className: "PublishButtonTooltip",
-             children: null !== XI && void 0 !== XI ? XI : cI("worldBuilder:publishAsGameDescription")
+         className: "SchematicImageContainer",
+         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
+           loaderType: "Secondary"
+         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
+           className: iV()("SchematicImage", dV.h, {
+             SchematicImageFadeIn: MV.fadeIn && !LV
```

#### 38. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1799-L1809` → after: `L485-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L485-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L485-L492) · [Before (L1799-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1799-L1809)

```diff
-           children: (0, vI.jsxs)(fI.k, {
-             onClick: () => {
-               if (!0 !== JI.isStarterAutoExport) return LI.saveSchematic(!0);
-               wI(!0)
-             },
-             disabled: zI || null !== XI || null !== pI,
-             children: [(0, vI.jsx)(SI.d, {
-               name: "rocket-launch"
-             }), " ", cI("worldBuilder:publishAsGame"), " ", (0, vI.jsx)(SI.d, {
-               name: "info-circle"
-             })]
+           style: (0, dV.g)(MV),
+           children: (0, XV.jsx)(dV.d, {
+             image: MV
+           })
+         }), MV.failed && (0, XV.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, XV.jsx)(lV.e, {
+             name: "face-dizzy"
```

#### 39. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1851-L1877` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L498) · [Before (L1851-L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1851-L1877)

```diff
-   7897: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI,
-       h: () => aI
-     });
-     var AI = eI(1451),
-       XI = eI(1905);
-     async function aI(II, LI) {
-       try {
-         return await XI.b.getGame(II, LI, !0)
-       } catch (eI) {
-         if ((0, XI.c)(eI)) throw eI;
-         return console.error("Failed to get game, asking again", eI), await XI.b.getGame(II, LI, !0)
-       }
-     }
-     async function KI(II) {
- ... (11 more removed lines; see GitHub link above)
+   10038: (VV, GV, FV) => {
```

#### 40. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1879-L1881` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L500) · [Before (L1879-L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1879-L1881)

```diff
-       b: () => SI,
-       f: () => fI,
-       h: () => GI
+       d: () => KV
```

#### 41. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1883-L1928` → after: `L502-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L502-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L502-L505) · [Before (L1883-L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1883-L1928)

```diff
-     var AI = eI(73),
-       XI = eI(1905),
-       aI = eI(1438),
-       KI = eI(1367);
- 
-     function SI() {
-       let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: LI
-       } = (0, KI.d)(), [eI, aI] = (0, AI.useState)((() => ({
-         loading: II && LI.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, AI.useEffect)((() => {
-           if (!II || !LI.isLoggedIn()) return void aI({
-             loading: !1,
- ... (30 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(2645),
+       fV = FV(1422);
```

#### 42. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1931-L1938` → after: `L508-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L508-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L508-L513) · [Before (L1931-L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1931-L1938)

```diff
-       const {
-         t: II,
-         selectedLanguage: LI
-       } = (0, aI.C)();
-       return (eI, AI) => II(eI, {
-         date: (0, aI.c)(LI.code, eI, AI, {
-           dateStyle: "medium",
-           timeStyle: "short"
+       const VV = (0, iV.o)();
+       (0, kV.useEffect)((() => {
+         lV.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), fV.f.close({
+           gameState: "landingPage"
```

#### 43. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1940-L1957` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L515) · [Before (L1940-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1940-L1957)

```diff
-       })
-     }
- 
-     function GI() {
-       const {
-         t: II,
-         selectedLanguage: LI
-       } = (0, aI.C)();
-       return eI => {
-         const AI = "worldBuilder:publishSuspended";
-         return II(AI, {
-           date: (0, aI.c)(LI.code, AI, eI, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
- ... (2 more removed lines; see GitHub link above)
+       }), [VV.key])
```

#### 44. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1960` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L518) · [Before (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1960)

```diff
-   7946: (II, LI, eI) => {
+   10036: (VV, GV, FV) => {
```

#### 45. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L1962-L2112` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L520) · [Before (L1962-L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L1962-L2112)

```diff
-       b: () => pI
-     });
-     var AI = eI(73),
-       XI = eI(139),
-       aI = eI(733),
-       KI = eI(707),
-       SI = eI(3838),
-       fI = eI(1957),
-       GI = eI(26),
-       uI = eI(2532),
-       yI = eI(1905),
-       TI = eI(3015),
-       HI = eI(1736),
-       vI = eI(2120),
-       cI = eI(1367),
-       JI = eI(1921),
- ... (135 more removed lines; see GitHub link above)
+       e: () => yV
```

#### 46. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2114-L2118` → after: `L522-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L522-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L522-L526) · [Before (L2114-L2118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L2114-L2118)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
-       aI = eI.n(XI),
-       KI = eI(6877),
-       SI = eI(1336);
+     var kV = FV(797),
+       iV = FV(2043),
+       lV = FV(7053),
+       fV = FV(10038),
+       KV = FV(1472);
```

#### 47. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2120-L2127` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L528-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L528-L530) · [Before (L2120-L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L2120-L2127)

```diff
-     function fI(II) {
-       let {
-         children: LI,
-         className: eI,
-         padDefaultFocus: XI = !1,
-         onScrolledToEnd: fI
-       } = II;
-       const GI = (0, AI.useRef)(null),
+     function yV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const GV = (0, iV.useNavigatePreserveSearch)(),
```

#### 48. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2129-L2142` → after: `L532-L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L532-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L532-L541) · [Before (L2129-L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L2129-L2142)

```diff
-           after: uI
-         } = (0, KI.g)(GI, "y");
-       return (0, AI.useEffect)((() => {
-         uI || null === fI || void 0 === fI || fI()
-       }), [uI, fI]), (0, SI.jsx)("div", {
-         ref: GI,
-         className: aI()("ScrollToEndText", eI, {
-           ScrollToEndTextMoreBelow: uI
-         }),
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         "data-pad-default-focus": XI || void 0,
-         children: LI
-       })
+           userContext: FV
+         } = (0, KV.e)();
+       (0, fV.d)();
+       const yV = () => {
+         const lV = (0, iV.getPreviousLocation)();
+         null !== VV ? GV(lV === VV ? -1 : VV) : null === lV || lV.startsWith("/play") ? GV((0, kV.h)({
+           name: FV.getPlayerName()
+         })) : GV(-1)
+       };
+       return (0, lV.e)(yV), yV
```

#### 49. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2144-L2145` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/147.js#L543) · [Before (L2144-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/147.js#L2144-L2145)

```diff
-   },
-   7831: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148];
+ export const ids = [148, 277];
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   38799: (II, LI, eI) => {
+   42647: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L6-L10) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L6)

```diff
-       c: () => fI
+       b: () => YV,
+       f: () => qV,
+       g: () => tV,
+       k: () => gV,
+       o: () => OV
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L12` → after: `L12-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L12-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L12-L146) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L8-L12)

```diff
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(73),
-       KI = eI(6877),
-       SI = eI(1336);
+     var kV = FV(76),
+       iV = FV(89),
+       lV = FV(4056),
+       fV = FV(42242),
+       KV = FV(12934),
+       yV = FV(2645),
+       IV = FV(5006),
+       dV = FV(1754),
+       XV = FV(21),
+       MV = FV(481),
+       LV = FV(1428),
+       jV = FV(1966),
+       RV = FV(12943),
+       eV = (FV(42217), FV(1444));
+     const gV = Object.entries(lV.g),
+       YV = 3e4;
+ ... (119 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L16-L17` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L150) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L16-L17)

```diff
-         locked: LI,
-         children: eI
+         index: GV
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L19-L29` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L152-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L152-L171) · [Before (L19-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L19-L29)

```diff
-       const AI = (0, aI.useRef)(null),
-         fI = (0, KI.g)(AI, "y");
-       return (0, SI.jsx)("div", {
-         ref: AI,
-         className: XI()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: fI.before,
-           CreateCustomLobbyBodyMoreBelow: fI.after
-         }),
-         "data-pad-ignore": LI || void 0,
-         children: eI
-       })
+       const FV = gV[GV];
+       if (void 0 === FV) return null;
+       const [, kV] = FV;
+       return (0, iV.createPortal)((0, eV.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, eV.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, eV.jsx)(kV, {
+             className: "ChatMessageBackground",
+             simple: !0
+           }), (0, eV.jsx)("div", {
+             className: "TextFromServer",
+             children: (0, eV.jsx)("div", {
+               className: "IndividualText",
+               children: "Bloxd: gg"
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L32-L49` → after: `L174-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L174-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L174-L199) · [Before (L32-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L32-L49)

```diff
-   42021: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       showFirstWorldSetupV2Popup: () => JI
-     });
-     eI(7831), eI(38784);
-     var AI = eI(6925),
-       XI = eI(73),
-       aI = eI(3015),
-       KI = eI(1438),
-       SI = eI(1736),
-       fI = eI(38799),
-       GI = eI(7835),
-       uI = eI(1853),
-       yI = eI(1559),
-       TI = eI(2940),
-       HI = eI(38790),
- ... (2 more removed lines; see GitHub link above)
+   42367: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => eV,
+       f: () => YV,
+       i: () => LV,
+       m: () => oV,
+       o: () => MV,
+       q: () => wV,
+       t: () => gV
+     });
+     var kV = FV(39246),
+       iV = FV(4327),
+       lV = FV(4334),
+       fV = FV(12809),
+       KV = FV(1966),
+       yV = FV(6679),
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L52-L64` → after: `L202-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L202-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L202-L233) · [Before (L52-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L52-L64)

```diff
-       const LI = {
-         requested: !1,
-         closed: !1
-       };
-       SI.NotificationProvider.showCustomPopup({
-         body: eI => (0, cI.jsx)(BI, {
-           flow: LI,
-           close: eI,
-           ...II
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           LI.closed = !0, LI.requested || (0, vI.k)("none")
+       var GV;
+       let {
+         show: FV
+       } = VV;
+       (0, KV.f)(iV.d, (0, iV.A)());
+       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
+       return (0, IV.useEffect)((() => {
+         var VV;
+         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
+       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
+         showing: FV,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === yV || void 0 === yV ? void 0 : yV.content
+       })
+     }
+     const jV = new Map;
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L71-L76` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L244-L245) · [Before (L71-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L71-L76)

```diff
-         flow: LI,
-         close: eI,
-         onCreating: SI,
-         onCreated: JI,
-         onFailedClosed: BI,
-         join: hI
+         children: GV,
+         placement: FV = "bottom"
```

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L79-L80` → after: `L296-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L296-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L296-L308) · [Before (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L79-L80)

```diff
-         t: pI
-       } = (0, KI.C)(), [zI, dI] = (0, XI.useState)(AI.q), [CI, wI] = (0, XI.useState)(!1), [mI, UI] = (0, XI.useState)(""), sI = (0, TI.c)();
+         loadingOverlayVisible: VV,
+         menuStack: GV
+       } = (0, jV.l)(["loadingOverlayVisible", "menuStack"]), FV = (0, IV.c)();
+       return VV || GV.length > 0 || FV
+     }
+ 
+     function AV(VV, GV, FV) {
+       const iV = (0, kV.useRef)(FV);
+       iV.current = FV;
+       const lV = (0, kV.useRef)({
+         card: VV,
+         ms: 0
+       });
```

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L82-L96` → after: `L310-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L310-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L310-L321) · [Before (L82-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L82-L96)

```diff
-         (0, vI.o)()
-       }), []);
-       const WI = II => ({
-         isEnabled: () => zI.plugins[II],
-         fW: LI => {
-           (0, vI.m)({
-             plugin: II,
-             enabled: LI
-           }), dI({
-             ...zI,
-             plugins: {
-               ...zI.plugins,
-               [II]: LI
-             }
-           })
+         if (GV || null === VV) return;
+         lV.current.card !== VV && (lV.current = {
+           card: VV,
+           ms: 0
+         });
+         const FV = lV.current,
+           kV = performance.now(),
+           fV = setTimeout((() => {
+             iV.current()
+           }), tV - FV.ms);
+         return () => {
+           clearTimeout(fV), FV.ms += performance.now() - kV
```

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L98` → after: `L323-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L323-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L323-L373) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L98)

```diff
-       });
+       }), [GV, VV])
+     }
+     const TV = (0, kV.memo)((function() {
+       const {
+         isTouchScreen: VV
+       } = (0, jV.l)(["isTouchScreen"]), GV = (0, eV.x)();
+       (0, fV.d)();
+       const FV = (0, yV.l)("showBasicMovementControls"),
+         [iV, IV] = (0, kV.useState)("movement"),
+         XV = "movement" === iV,
+         LV = GV && !1 !== FV;
+       (0, kV.useEffect)((() => {
+         "padActions" !== iV || LV || IV("done")
+       }), [iV, LV]);
+       const RV = qV();
+       AV("done" === iV ? null : iV, RV, (() => {
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L100-L106` → after: `L375-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L375-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L375-L388) · [Before (L100-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L100-L106)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, cI.jsx)(yI.c, {
-           children: pI("homePage:myWorld")
-         }), (0, cI.jsx)(fI.c, {
-           locked: CI,
-           children: (0, cI.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
+         className: "KeyControlDiv",
+         children: [(0, OV.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), VV && (0, OV.jsx)(RV.e, {
+           noaAction: "forward"
+         }), !VV && (0, OV.jsxs)(OV.Fragment, {
+           children: [(0, OV.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, OV.jsx)(RV.e, {
+               noaAction: "forward"
+             })
+           }), (0, OV.jsxs)("div", {
+             className: "WasdKeysBottomRow",
```

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L108-L139` → after: `L390-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L390-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L390-L394) · [Before (L108-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L108-L139)

```diff
-               value: zI.defaultGamemode,
-               onChange: II => {
-                 (0, AI.u)(II) && II !== zI.defaultGamemode && ((0, vI.m)({
-                   defaultGamemode: II
-                 }), dI({
-                   ...zI,
-                   defaultGamemode: II
-                 }))
-               },
-               showAll: !1,
-               disabled: CI
-             }), (0, cI.jsx)(HI.g, {
-               mapTypes: AI.e,
-               value: zI.mapType,
-               onChange: II => {
-                 (0, AI.y)(II) && II !== zI.mapType && ((0, vI.m)({
- ... (16 more removed lines; see GitHub link above)
+               noaAction: "left"
+             }), (0, OV.jsx)(RV.e, {
+               noaAction: "backward"
+             }), (0, OV.jsx)(RV.e, {
+               noaAction: "right"
```

#### 15. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L185-L197` → after: `L407-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L407-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L407-L434) · [Before (L185-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L185-L197)

```diff
-       } = (0, KI.C)(), XI = (II.advancedMode ? GI.map((LI => [LI, II.callbacks[LI]])) : aI.i.map((LI => [LI, II.callbacks[LI]]))).map((II => {
-         let [eI, AI] = II;
-         return (0, fI.jsx)(yI, {
-           plugin: eI,
-           callbacks: AI,
-           disabled: LI
-         }, eI)
-       }));
-       return eI ? (0, fI.jsx)("div", {
-         className: "PluginsGrid",
-         children: XI
-       }) : (0, fI.jsxs)("div", {
-         className: "BloxdForm",
+       } = (0, wV.D)(), kV = (0, yV.l)("useInventory");
+       return (0, OV.jsxs)("div", {
+         className: lV()("ControlsTutorialDiv", {
+           Covered: GV
+         }),
+         children: [(0, OV.jsx)(aV, {
+           header: FV("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+         }), !1 !== kV && (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialInventory"),
+           noaAction: "OpenInventory"
+         }), (0, OV.jsx)(aV, {
+           header: FV("controller:tutorialPause"),
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L199-L203` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L436) · [Before (L199-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L199-L203)

```diff
-           className: "SectionTitle",
-           children: AI("worldBuilder:pluginsSection")
-         }), (0, fI.jsx)(SI.b, {
-           level: 2,
-           className: "PluginsGrid SectionBody",
+           className: "KeyHeader",
```

#### 17. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L211-L216` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L446) · [Before (L211-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L211-L216)

```diff
-         plugin: LI,
-         callbacks: {
-           isEnabled: eI,
-           fW: AI
-         },
-         disabled: aI
+         showingMovementControls: GV
```

#### 18. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L219-L250` → after: `L449-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L449-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L449-L487) · [Before (L219-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L219-L250)

```diff
-         t: GI
-       } = (0, KI.C)(), uI = eI();
-       return (0, fI.jsxs)(SI.b, {
-         level: 2,
-         className: XI()("PluginCard", {
-           PluginCardEnabled: uI,
-           PluginCardDisabledForm: aI
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": aI || void 0,
-         onClick: () => {
-           aI || AI(!uI)
-         },
-         children: [(0, fI.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, fI.jsx)("img", {
- ... (16 more removed lines; see GitHub link above)
+         isTouchScreen: FV
+       } = (0, jV.l)(["isTouchScreen"]), iV = (0, eV.x)(), lV = (0, YV.b)("OpenShop"), [fV, KV] = (0, kV.useState)(!1), IV = `SeenShopControls|${(0,LV.g)("connectedGame",(VV=>VV.gameNameWithVariation))}`, RV = () => (!(0, eV.k)() || null !== (0, gV.e)("OpenShop")) && !MV.j.getItem … [truncated]
+         KV(!1)
+       }), 7e3));
+       (0, kV.useEffect)((() => {
+         let VV;
+         const GV = dV.i.subscribe("showShopTutorial", (() => {
+           RV() && (VV = wV())
+         }));
+         return () => {
+           clearTimeout(VV), dV.i.unsubscribe(GV)
+         }
+       }), [GV]);
+       const oV = (0, kV.useRef)();
+       return (0, yV.h)("currencyAmounts", (VV => {
+         if (RV()) {
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L254-L270` → after: `L519-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L519-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L519-L546) · [Before (L254-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L254-L270)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       HI = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
- ... (1 more removed lines; see GitHub link above)
+       "aurora-cyan": iV,
+       "aurora-green": lV,
+       "aurora-ridge": fV,
+       "aurora-violet": KV,
+       "bee-comb": yV,
+       "candy-cane": IV,
+       "halloween-bat-body": dV,
+       "halloween-bat-wing": XV,
+       "halloween-bat-wing-right": MV,
+       "halloween-hills-far": LV,
+       "halloween-hills-near": jV,
+       "halloween-manor": RV,
+       "halloween-manor-windows": eV,
+       "halloween-tree": gV,
+       "jingle-bell": YV,
+       "jingle-bow": wV,
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L272` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L548) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L272)

```diff
-   38790: (II, LI, eI) => {
+   42156: (VV, GV, FV) => {
```

#### 21. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L274-L275` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L550) · [Before (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L274-L275)

```diff
-       e: () => uI,
-       g: () => yI
+       b: () => hg
```

#### 22. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L277-L278` → after: `L552-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L552-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L552-L556) · [Before (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L277-L278)

```diff
-     var AI = eI(1533),
-       XI = (eI(73), eI(1309)),
+     FV(42147);
+     var kV = FV(2526),
+       iV = FV(1996),
+       lV = FV(76),
+       fV = FV(1414),
```

#### 23. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L280-L283` → after: `L558-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L558-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L558-L815) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L280-L283)

```diff
-       KI = eI(6925),
-       SI = eI(435),
-       fI = eI(1438),
-       GI = eI(1336);
+       yV = FV(42162),
+       IV = FV(1966),
+       dV = FV(2605),
+       XV = FV(1444);
+ 
+     function MV() {
+       const VV = 2e3,
+         [GV, FV] = (0, lV.useState)(null),
+         [kV, iV] = (0, lV.useState)(null),
+         fV = (0, lV.useRef)(null);
+       (0, IV.d)("showBottomMessage", (GV => {
+         let {
+           message: FV,
+           timeoutLength: kV = VV,
+           type: lV,
+           raised: KV
+ ... (242 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L287-L290` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L819) · [Before (L287-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L287-L290)

```diff
-         value: LI,
-         onChange: eI,
-         showAll: XI,
-         disabled: uI = !1
+         goals: GV
```

#### 25. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L294` → after: `L823-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L823-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L823-L826) · [Before (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L294)

```diff
-       } = (0, fI.C)();
+       } = (0, tV.D)(), {
+         steps: kV,
+         current: iV
+       } = GV, lV = kV.filter((VV => VV.done)).length, fV = kV[iV];
```

#### 26. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L296-L297` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L828-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L828-L829) · [Before (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L296-L297)

```diff
-         className: aI()("BloxdForm GamemodeForm", {
-           BasicOptions: !XI
+         className: KV()("StarterGoalsCard", {
+           AllDone: void 0 === fV
```

#### 27. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L299-L319` → after: `L831-L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L831-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L831-L855) · [Before (L299-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L299-L319)

```diff
-         children: [(0, GI.jsx)("div", {
-           className: "SectionTitle",
-           children: yI("classic:defaultGamemode")
-         }), (0, GI.jsx)(AI.b, {
-           level: 2,
-           className: "SectionBody",
-           children: KI.C.map((II => XI || (0, KI.u)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("WorldGamemode", {
-               Selected: LI === II
-             }),
-             disabled: uI,
-             onClick: () => {
-               eI(II)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         children: [(0, XV.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, XV.jsx)("span", {
+             children: FV("classicGame:starterGoalsTitle")
+           }), (0, XV.jsxs)("span", {
+             children: [lV, "/", kV.length]
+           })]
+         }), fV && (0, XV.jsxs)("div", {
+           className: "StarterGoalsStep",
+           children: [(0, XV.jsx)("div", {
+             className: "StarterGoalsIcon",
+             children: (0, XV.jsx)(CV.e, {
+               itemName: fV.icon,
+               amount: 0
+             })
+           }), (0, XV.jsxs)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L325-L330` → after: `L968-L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L968-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L968-L972) · [Before (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L325-L330)

```diff
-         mapTypes: LI,
-         value: eI,
-         onChange: XI,
-         showAll: uI,
-         disabled: yI = !1,
-         children: TI
+         idx: GV,
+         draggedInfo: FV,
+         specialItemInfo: kV,
+         craftFlyHoldbackInfo: iV,
+         ...lV
```

#### 29. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L332-L334` → after: `L974-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L974-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L974-L1027) · [Before (L332-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L332-L334)

```diff
-       const {
-         t: HI
-       } = (0, fI.C)();
+       const fV = GV === sV ? kV : null;
+       return (0, XV.jsx)(GG, {
+         idx: GV,
+         draggedHeld: bV(FV, GV),
+         specialHeld: bV(kV, GV),
+         craftHeld: bV(iV, GV),
+         specialName: null === fV || void 0 === fV ? void 0 : fV.name,
+         specialAmount: null === fV || void 0 === fV ? void 0 : fV.amount,
+         specialAttributes: null === fV || void 0 === fV ? void 0 : fV.attributes,
+         ...lV
+       })
+     }
+     const GG = (0, lV.memo)((function(VV) {
+       var GV, FV, kV;
+       let {
+         idx: iV,
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L336-L337` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1029-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L1029-L1033) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L336-L337)

```diff
-         className: aI()("BloxdForm MapTypeForm", {
-           BasicOptions: !uI
+         className: KV()("InvenItem", {
+           Highlighted: EV && uV,
+           Selected: wV,
+           HotbarHighlighted: oV,
+           HoverDisabled: OV
```

#### 31. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L339-L359` → after: `L1035-L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1035-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L1035-L1157) · [Before (L339-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L339-L359)

```diff
-         children: [(0, GI.jsx)("div", {
-           className: "SectionTitle",
-           children: HI("customLobby:mapType")
-         }), (0, GI.jsx)(AI.b, {
-           level: 2,
-           className: "SectionBody",
-           children: LI.map((II => uI || (0, KI.y)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("MapType", {
-               Selected: eI === II
-             }),
-             disabled: yI,
-             onClick: () => {
-               XI(II)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         onPointerEnter: () => {
+           null === lV || void 0 === lV || lV(!0)
+         },
+         onPointerLeave: () => {
+           null === lV || void 0 === lV || lV(!1)
+         },
+         onPointerDown: fV,
+         onPointerUp: yV,
+         "data-inven-idx": iV,
+         children: [EV && (0, XV.jsx)(CV.e, {
+           itemName: null !== (kV = cV) && void 0 !== kV ? kV : TV,
+           amount: UV,
+           enchantmentTier: mV,
+           bar: DV
+         }), EV && qV && (0, XV.jsx)("div", {
+           className: "InvenItemNewDot"
+ ... (107 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L363-L364` → after: `L21864-L21866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R21864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L21864-L21866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/148.js#L21864-L21866) · [Before (L363-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/148.js#L363-L364)

```diff
-   7831: () => {},
-   38784: () => {}
+   24135: VV => {
+     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L4)

```diff
-   38799: (II, LI, eI) => {
+   8022: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L6)

```diff
-       c: () => fI
+       e: () => MV,
+       g: () => XV,
+       k: () => LV
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L8` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L10-L12) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L8)

```diff
-     var AI = eI(1309),
+     var kV = FV(1649),
+       iV = (FV(8027), FV(1565)),
+       lV = FV(1414),
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L12` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L14-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L14-L17) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L10-L12)

```diff
-       aI = eI(73),
-       KI = eI(6877),
-       SI = eI(1336);
+       KV = FV(1878),
+       yV = (FV(76), FV(6816)),
+       IV = FV(1897),
+       dV = FV(1444);
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L16-L17` → after: `L21-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L21-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L21-L26) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L16-L17)

```diff
-         locked: LI,
-         children: eI
+         children: GV,
+         label: FV,
+         className: lV,
+         circleInfoText: yV,
+         disabled: XV,
+         onLabelClick: MV
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L19-L25` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L28-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L28-L34) · [Before (L19-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L19-L25)

```diff
-       const AI = (0, aI.useRef)(null),
-         fI = (0, KI.g)(AI, "y");
-       return (0, SI.jsx)("div", {
-         ref: AI,
-         className: XI()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: fI.before,
-           CreateCustomLobbyBodyMoreBelow: fI.after
+       const {
+         t: LV
+       } = (0, iV.D)(), jV = (0, dV.jsxs)(kV.e, {
+         level: 2,
+         surface: "panel",
+         className: fV()("Label", {
+           ClickableLabel: void 0 !== MV
```

#### 7. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L27-L28` → after: `L36-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L36-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L36-L52) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L27-L28)

```diff
-         "data-pad-ignore": LI || void 0,
-         children: eI
+         onClick: MV,
+         children: [LV(FV), yV && (0, dV.jsx)(IV.e, {
+           name: "circle-info"
+         })]
+       });
+       return (0, dV.jsxs)("div", {
+         className: fV()("LabeledInput", {
+           [lV]: lV,
+           DisabledLabelInput: XV
+         }),
+         children: [yV && (0, dV.jsx)(KV.i, {
+           tooltipInner: (0, dV.jsx)("div", {
+             className: "LabeledInputTooltip",
+             children: LV(yV)
+           }),
+           children: jV
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L53-L70` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L57-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L57-L70) · [Before (L53-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L53-L70)

```diff
-       const LI = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
-       SI.NotificationProvider.showCustomPopup({
-         body: eI => (0, JI.jsx)(hI, {
-           flow: LI,
-           close: eI,
-           ...II
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           LI.requestClose("x")
-         },
- ... (2 more removed lines; see GitHub link above)
+       let {
+         checked: GV,
+         setChecked: FV,
+         disabled: iV = !1,
+         ariaLabel: lV
+       } = VV;
+       return (0, dV.jsx)(kV.e, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": iV || void 0,
+         onClick: VV => {
+           iV || FV(!GV)
```

#### 9. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L72-L74` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L72-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L72-L79) · [Before (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L72-L74)

```diff
-         onClose: () => {
-           LI.closed = !0, LI.requested || (0, cI.k)("none")
-         }
+         children: (0, dV.jsx)(yV.e, {
+           checked: GV,
+           onChange: VV => {
+             FV(VV.target.checked)
+           },
+           disabled: iV,
+           ariaLabel: lV
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L80-L85` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L85-L87) · [Before (L80-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L80-L85)

```diff
-         flow: LI,
-         close: eI,
-         onCreating: SI,
-         onCreated: BI,
-         onFailedClosed: hI,
-         join: pI
+         checked: GV,
+         setChecked: FV,
+         disabled: kV
```

#### 11. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L87-L107` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L89-L91) · [Before (L87-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L87-L107)

```diff
-       const {
-         t: zI
-       } = (0, KI.C)(), [dI, CI] = (0, XI.useState)(AI.q), [wI, mI] = (0, XI.useState)(!1), [UI, sI] = (0, XI.useState)(!1), [WI, FI] = (0, XI.useState)(""), lI = (0, XI.useRef)(performance.now()), nI = (0, HI.c)();
-       (0, XI.useEffect)((() => {
-         (0, cI.o)()
-       }), []);
-       const DI = () => (performance.now() - lI.current) / 1e3,
-         OI = II => ({
-           isEnabled: () => dI.plugins[II],
-           fW: LI => {
-             (0, cI.m)({
-               plugin: II,
-               enabled: LI
-             }), CI({
-               ...dI,
-               plugins: {
- ... (5 more removed lines; see GitHub link above)
+       return (0, dV.jsx)("div", {
+         className: fV()("SwitchContainer", {
+           SwitchContainerDisabled: kV
```

#### 12. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L109-L197` → after: `L93-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L93-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L93-L102) · [Before (L109-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L109-L197)

```diff
-         MI = II => {
-           (0, cI.g)(II, DI()), LI.requested = !0, sI(!0), SI(!0), FI(""), (0, cI.n)(dI), aI.e.createPersonalWorld(dI).then((II => {
-             SI(!1);
-             const AI = BI(II);
-             !LI.closed && nI.current ? (eI(), pI(II)) : AI || (0, cI.k)("my")
-           }), (II => {
-             if (console.error("Failed to create personal world:", II), SI(!1), LI.requested = !1, LI.closed || !nI.current) return (0, cI.k)("none"), void hI(II);
-             FI(II.message), sI(!1)
-           }))
-         };
-       (0, XI.useLayoutEffect)((() => {
-         LI.requestClose = II => {
-           if (LI.requested || WI) return (0, cI.g)(II, DI()), void eI();
-           MI(II)
-         }
-       }));
- ... (73 more removed lines; see GitHub link above)
+         onClick: () => {
+           kV || FV(!GV)
+         },
+         children: (0, dV.jsx)(yV.e, {
+           checked: GV,
+           onChange: VV => {
+             FV(VV.target.checked)
+           },
+           disabled: !!kV
+         })
```

#### 13. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L201` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L106) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L201)

```diff
-   7835: (II, LI, eI) => {
+   8036: (VV, GV, FV) => {
```

#### 14. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L203` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L108) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L203)

```diff
-       d: () => uI
+       e: () => dV
```

#### 15. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L205` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L110) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L205)

```diff
-     var AI = eI(1309),
+     var kV = FV(1414),
```

#### 16. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L207-L211` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L112-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L112-L116) · [Before (L207-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L207-L211)

```diff
-       aI = eI(6925),
-       KI = eI(1438),
-       SI = eI(1533),
-       fI = eI(1336);
-     const GI = [...aI.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 17. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L219` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L124) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L219)

```diff
-       } = (0, KI.C)(), XI = (II.advancedMode ? GI.map((LI => [LI, II.callbacks[LI]])) : aI.i.map((LI => [LI, II.callbacks[LI]]))).map((II => {
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
```

#### 18. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L235` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L140) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L235)

```diff
-         }), (0, fI.jsx)(SI.b, {
+         }), (0, yV.jsx)(KV.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L248` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L153) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L248)

```diff
-           fW: AI
+           Um: kV
```

#### 20. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L254-L255` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L159-L160) · [Before (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L254-L255)

```diff
-       } = (0, KI.C)(), uI = eI();
-       return (0, fI.jsxs)(SI.b, {
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
```

#### 21. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L269` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L174) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L269)

```diff
-             src: `/textures/games/classic/customGames/${LI}.png`,
+             src: `/textures/games/classic/customGames/${GV}.png`,
```

#### 22. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L306` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L211) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L306)

```diff
-   38790: (II, LI, eI) => {
+   8060: (VV, GV, FV) => {
```

#### 23. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L308-L309` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L213) · [Before (L308-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L308-L309)

```diff
-       e: () => uI,
-       g: () => yI
+       c: () => IV
```

#### 24. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L311-L312` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L215) · [Before (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L311-L312)

```diff
-     var AI = eI(1533),
-       XI = (eI(73), eI(1309)),
+     var kV = FV(1414),
```

#### 25. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L314-L317` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L217-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L217-L219) · [Before (L314-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L314-L317)

```diff
-       KI = eI(6925),
-       SI = eI(435),
-       fI = eI(1438),
-       GI = eI(1336);
+       lV = FV(1565),
+       fV = FV(1897),
+       KV = FV(1444);
```

#### 26. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L321-L324` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L223-L224) · [Before (L321-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L321-L324)

```diff
-         value: LI,
-         onChange: eI,
-         showAll: XI,
-         disabled: uI = !1
+         textKey: GV,
+         allowed: FV
```

#### 27. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L328` → after: `L228-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L228-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L228-L419) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L328)

```diff
-       } = (0, fI.C)();
+       } = (0, lV.D)();
+       return (0, KV.jsxs)("li", {
+         className: iV()("PolicyListItem", FV ? "Allowed" : "NotAllowed"),
+         children: [(0, KV.jsx)(fV.e, {
+           name: FV ? "check" : "x"
+         }), (0, KV.jsx)("span", {
+           children: kV(GV)
+         })]
+       })
+     }
+ 
+     function IV(VV) {
+       let {
+         allowed: GV,
+         notAllowed: FV
+       } = VV;
+ ... (176 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L330-L331` → after: `L421-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L421-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L421-L444) · [Before (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L330-L331)

```diff
-         className: aI()("BloxdForm GamemodeForm", {
-           BasicOptions: !XI
+         className: "ManageStackedField",
+         children: [void 0 !== GV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: GV
+         }), iV, kV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldProblem",
+           children: kV
+         }), !kV && FV && (0, jV.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: FV
+         })]
+       })
+     }
+ 
+     function gV(VV) {
+       let {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L335-L336` → after: `L1312-L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1312-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1312-L1316) · [Before (L335-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L335-L336)

```diff
-           children: yI("classic:defaultGamemode")
-         }), (0, GI.jsx)(AI.b, {
+           children: [LV("thumbnail:gameThumbnail"), CV && (0, uV.jsx)("span", {
+             className: RV()("ThumbnailActionMsg", `ThumbnailActionMsg--${CV.type}`),
+             children: CV.text
+           })]
+         }), (0, uV.jsxs)(nV.e, {
```

#### 30. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L339-L342` → after: `L1319-L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1319-L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1319-L1500) · [Before (L339-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L339-L342)

```diff
-           children: KI.C.map((II => XI || (0, KI.u)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("WorldGamemode", {
-               Selected: LI === II
+           children: [AV.length > 0 && (0, uV.jsx)(bV, {
+             rejectedThumbnails: AV,
+             isAcknowledging: aV,
+             onAcknowledge: async function() {
+               BV(!0);
+               const VV = await Promise.allSettled(AV.map((VV => {
+                 let {
+                   thumbnail: GV
+                 } = VV;
+                 return gV.e.deleteSchematicThumbnail(jV, GG(GV))
+               })));
+               if (!OV.current) return;
+               BV(!1);
+               const GV = VV.filter((VV => "rejected" === VV.status));
+               GV.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", GV), SV({
+                 text: LV("thumbnail:failedToHideRejections"),
+ ... (166 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L346` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1503) · [Before (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L346)

```diff
-               eI(II)
+               eV && (IV(null), FV(null), XV(null))
```

#### 32. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L348-L352` → after: `L1505-L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1505-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1505-L1520) · [Before (L348-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L348-L352)

```diff
-             style: {
-               "--background-image": `url(${SI.D[II]})`
-             },
-             children: SI.B[II]
-           }, II) : null))
+             children: (0, uV.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(kG.r).map((VV => (0, uV.jsx)(lG.d, {
+             id: VV,
+             isSelected: VV === yV,
+             setSelected: wV,
+             disabled: !eV
+           }, VV)))]
+         }), yV === kG.r.CUSTOM && (0, uV.jsx)(fG.c, {
+           folderName: dV,
+           onTexturePackUpdated: wV,
+           disabled: !eV,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
```

#### 33. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L359-L364` → after: `L1532-L1577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1532-L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1532-L1577) · [Before (L359-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L359-L364)

```diff
-         mapTypes: LI,
-         value: eI,
-         onChange: XI,
-         showAll: uI,
-         disabled: yI = !1,
-         children: TI
+         gameCategory: FV,
+         setGameCategory: kV,
+         disabled: iV
+       } = VV;
+       const fV = null !== (GV = (0, IG.Db)(FV)) && void 0 !== GV ? GV : "other";
+       return (0, uV.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, uV.jsx)(dG.g, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: iV,
+           children: (0, uV.jsx)(XG.b, {
+             options: IG.lb.map((VV => ({
+               value: VV,
+               label: IG.jb[VV]
+             }))),
+ ... (30 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L368-L371` → after: `L1581-L1745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1581-L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1581-L1745) · [Before (L368-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L368-L371)

```diff
-       } = (0, fI.C)();
-       return (0, GI.jsxs)("div", {
-         className: aI()("BloxdForm MapTypeForm", {
-           BasicOptions: !uI
+       } = (0, KV.D)(), {
+         schematicData: iV,
+         updateSchematicData: lV,
+         publishFormEnabled: yV,
+         formEnabled: IV
+       } = GV;
+       return (0, uV.jsxs)(uV.Fragment, {
+         children: [(0, uV.jsxs)(MV.b, {
+           icon: "pen-to-square",
+           title: kV("worldBuilder:basicsSection"),
+           disabled: !IV,
+           children: [(0, uV.jsx)(MV.c, {
+             label: kV("general:name"),
+             caption: kV("worldBuilder:schematicNameTagsHint"),
+             children: (0, uV.jsx)(fV.c, {
+               className: "SchematicPageName",
+ ... (149 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L373-L384` → after: `L1747-L1799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1747-L1799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1747-L1799) · [Before (L373-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L373-L384)

```diff
-         children: [(0, GI.jsx)("div", {
-           className: "SectionTitle",
-           children: HI("customLobby:mapType")
-         }), (0, GI.jsx)(AI.b, {
-           level: 2,
-           className: "SectionBody",
-           children: LI.map((II => uI || (0, KI.y)(II) ? (0, GI.jsx)("button", {
-             type: "button",
-             className: aI()("MapType", {
-               Selected: eI === II
-             }),
-             disabled: yI,
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: kV,
+         unlockPointerKey: "schematicPagePopup"
+       })
+     }
+   },
+   8038: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => RV
+     });
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1565),
+       KV = FV(1897),
+       yV = FV(1979),
+ ... (37 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L386` → after: `L1801-L1802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1801-L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1801-L1802) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L386)

```diff
-               XI(II)
+               if (!0 !== eV.isStarterAutoExport) return GV.saveSchematic(!0);
+               qV(!0)
```

#### 37. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L388-L389` → after: `L1804-L2053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1804-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L1804-L2053) · [Before (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L388-L389)

```diff
-             style: {
-               "--background-image": `url(${SI.n[II]})`
+             disabled: oV || null !== iV || null !== wV,
+             children: [(0, jV.jsx)(KV.e, {
+               name: "rocket-launch"
+             }), " ", RV("worldBuilder:publishAsGame"), " ", (0, jV.jsx)(KV.e, {
+               name: "info-circle"
+             })]
+           })
+         }), !0 === eV.gamePublished && (0, jV.jsxs)(jV.Fragment, {
+           children: [(0, jV.jsx)(IV.i, {
+             tooltipInner: (0, jV.jsx)("div", {
+               className: "PublishButtonTooltip",
+               children: RV("worldBuilder:unpublishAsGameDescription")
+             }),
+             children: (0, jV.jsxs)(yV.N, {
+               onClick: GV.unpublishSchematic,
+               disabled: oV,
+ ... (234 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L391-L393` → after: `L2055-L2141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2055-L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L2055-L2141) · [Before (L391-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L391-L393)

```diff
-             children: SI.k[II]
-           }, II) : null))
-         }), TI]
+             confirmText: "general:ok"
+           });
+           setTimeout((() => {
+             aV("Enter")
+           }), 1e3)
+         }))
+       }
+       return {
+         schematicData: TV,
+         updateSchematicData: WV,
+         setTexturePack: mV,
+         initializeTexturePack: vV,
+         updateState: pV,
+         formEnabled: EV,
+         publishFormEnabled: rV,
+         hasUnsavedChanges: ZV,
+ ... (71 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L397-L398` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/149.js#L2145) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/149.js#L397-L398)

```diff
-   7831: () => {},
-   38784: () => {}
+   8027: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L4-L6)

```diff
-   9467: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => DL
+   38885: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => yV
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8-L32` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L8-L12) · [Before (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L8-L32)

```diff
-     eI(7778);
-     var AI = eI(73),
-       XI = eI(1929),
-       aI = eI(7766),
-       KI = eI(1438),
-       SI = eI(1771),
-       fI = eI(1864),
-       GI = eI(1853),
-       uI = eI(1360),
-       yI = eI(1367),
-       TI = eI(1114),
-       HI = eI(9473),
-       vI = eI(9478),
-       cI = eI(7758),
-       JI = eI(9494),
-       BI = (eI(9485), eI(9505)),
- ... (9 more removed lines; see GitHub link above)
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L36` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L16-L17) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L36)

```diff
-         canEdit: LI
+         locked: GV,
+         children: FV
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L55` → after: `L19-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L19-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L19-L28) · [Before (L38-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L38-L55)

```diff
-       const {
-         t: eI
-       } = (0, KI.C)();
-       return (0, UI.jsxs)(pI.b, {
-         level: 2,
-         surface: "panel",
-         className: "StudioMonetiseSection StudioMonetiseNoGames",
-         children: [(0, UI.jsx)(SI.d, {
-           name: "gamepad"
-         }), (0, UI.jsx)("p", {
-           children: eI(LI ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
-         }), LI && (0, UI.jsxs)(hI.LinkPreserveSearch, {
-           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
-           to: zI.x.myGames,
-           children: [eI("creatorMonetise:noGamesLink"), (0, UI.jsx)(SI.d, {
-             name: "arrow-right"
- ... (2 more removed lines; see GitHub link above)
+       const kV = (0, lV.useRef)(null),
+         yV = (0, fV.g)(kV, "y");
+       return (0, KV.jsx)("div", {
+         ref: kV,
+         className: iV()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: yV.before,
+           CreateCustomLobbyBodyMoreBelow: yV.after
+         }),
+         "data-pad-ignore": GV || void 0,
+         children: FV
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L60-L97` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L52-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L52-L65) · [Before (L60-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L60-L97)

```diff
-       let {
-         game: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, KI.C)(), AI = LI.products.filter((II => "membership" === II.kind)).length, XI = LI.products.filter(BI.d).length, aI = LI.products.filter(wI.x).length;
-       return (0, UI.jsx)("li", {
-         children: (0, UI.jsxs)(hI.LinkPreserveSearch, {
-           className: "StudioMonetiseGame",
-           to: (0, mI.f)(LI.schematicId),
-           children: [(0, UI.jsxs)("span", {
-             className: "StudioMonetiseGameText",
-             children: [(0, UI.jsx)("span", {
-               className: "StudioMonetiseGameTitle",
-               children: LI.published ? LI.name : eI("creatorMonetise:gameDraft", {
-                 name: LI.name
- ... (22 more removed lines; see GitHub link above)
+       const GV = {
+         requested: !1,
+         closed: !1
+       };
+       KV.NotificationProvider.showCustomPopup({
+         body: FV => (0, RV.jsx)(gV, {
+           flow: GV,
+           close: FV,
+           ...VV
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         onClose: () => {
+           GV.closed = !0, GV.requested || (0, jV.m)("none")
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L103-L105` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L71-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L71-L76) · [Before (L103-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L103-L105)

```diff
-         owner: LI,
-         justAccepted: eI,
-         state: AI
+         flow: GV,
+         close: FV,
+         onCreating: KV,
+         onCreated: eV,
+         onFailedClosed: gV,
+         join: YV
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L109-L140` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L80-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L80-L106) · [Before (L109-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L109-L140)

```diff
-       } = (0, KI.C)(), aI = null === LI, GI = "loaded" === AI.status ? AI.data : null, uI = null === GI ? 0 : (0, CI.c)(GI);
-       return (0, UI.jsxs)(UI.Fragment, {
-         children: [eI && (0, UI.jsxs)("div", {
-           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
-           children: [(0, UI.jsx)(SI.d, {
-             name: "circle-check"
-           }), XI("creatorMonetise:accepted")]
-         }), "monetiseRevoked" === (null === LI || void 0 === LI ? void 0 : LI.tab) && (0, UI.jsxs)("div", {
-           className: "StudioMonetiseNotice",
-           children: [(0, UI.jsx)(SI.d, {
-             name: "ban"
-           }), XI("creatorMonetise:offForCreator")]
-         }), "loading" === AI.status && (0, UI.jsx)("div", {
-           className: "StudioPageLoader",
-           children: (0, UI.jsx)(fI.e, {})
-         }), "error" === AI.status && (0, UI.jsx)("div", {
- ... (16 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), [oV, OV] = (0, iV.useState)(kV.u), [tV, qV] = (0, iV.useState)(!1), [AV, TV] = (0, iV.useState)(""), cV = (0, MV.d)();
+       (0, iV.useEffect)((() => {
+         (0, jV.w)()
+       }), []);
+       const pV = VV => ({
+         isEnabled: () => oV.plugins[VV],
+         Um: GV => {
+           (0, jV.p)({
+             plugin: VV,
+             enabled: GV
+           }), OV({
+             ...oV,
+             plugins: {
+               ...oV.plugins,
+               [VV]: GV
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L142-L145` → after: `L108-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L108-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L108-L139) · [Before (L142-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L142-L145)

```diff
-               name: "hourglass"
-             }), XI("creatorMonetise:reviewCap", {
-               ...dI.g,
-               count: uI
+               value: oV.defaultGamemode,
+               onChange: VV => {
+                 (0, kV.x)(VV) && VV !== oV.defaultGamemode && ((0, jV.p)({
+                   defaultGamemode: VV
+                 }), OV({
+                   ...oV,
+                   defaultGamemode: VV
+                 }))
+               },
+               showAll: !1,
+               disabled: tV
+             }), (0, RV.jsx)(LV.f, {
+               mapTypes: kV.i,
+               value: oV.mapType,
+               onChange: VV => {
+                 (0, kV.y)(VV) && VV !== oV.mapType && ((0, jV.p)({
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L147-L151` → after: `L141-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L141-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L141-L161) · [Before (L147-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L147-L151)

```diff
-           }), (0, UI.jsx)("ul", {
-             className: "StudioMonetiseGames",
-             children: GI.map((II => (0, UI.jsx)(FI, {
-               game: II
-             }, II.schematicId)))
+           })
+         }), (0, RV.jsxs)("div", {
+           className: "CreateCustomLobbyFooter",
+           children: [(0, RV.jsx)(dV.h, {
+             className: "CreateCustomLobbyButton",
+             padDefaultFocus: !0,
+             loading: tV,
+             onClick: () => {
+               GV.requested = !0, qV(!0), KV(!0), TV(""), (0, jV.s)(oV), lV.d.createPersonalWorld(oV).then((VV => {
+                 KV(!1);
+                 const kV = eV(VV);
+                 !GV.closed && cV.current ? (FV(), YV(VV)) : kV || (0, jV.m)("tX")
+               }), (VV => {
+                 if (console.error("Failed to create personal world:", VV), KV(!1), GV.requested = !1, GV.closed || !cV.current) return (0, jV.m)("none"), void gV(VV);
+                 TV(VV.message), qV(!1)
+               }))
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L156` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L166-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L166-L171) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L156)

```diff
-     var nI = eI(1309),
+   },
+   8036: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => dV
+     });
+     var kV = FV(1414),
```

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L158-L193` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L173-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L173-L177) · [Before (L158-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L158-L193)

```diff
-       OI = eI(1315),
-       MI = eI(2882),
-       NI = eI(4089),
-       ZI = eI(3143);
-     const jI = [{
-       id: "Products",
-       icon: (0, UI.jsx)("img", {
-         src: ZI.c[0],
-         alt: "",
-         draggable: !1
-       }),
-       titleKey: "creatorMonetise:productsTitle",
-       bodyKey: "creatorMonetise:productsBody"
-     }, {
-       id: "Memberships",
-       icon: (0, UI.jsx)(NI.g, {}),
- ... (20 more removed lines; see GitHub link above)
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```
