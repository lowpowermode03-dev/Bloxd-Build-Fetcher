# Changed — Bundle Modifications Report (Part 026 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `26 / 199` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1328-L1465` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L37-L41) · [Before (L1328-L1465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L1328-L1465)

```diff
-         busy: dI,
-         handlers: {
-           onPointerDown: II => {
-             var LI;
-             if (!SI || zI.current || !II.target.closest(".HudPreviewHandle")) return;
-             const AI = eI.current.getBoundingClientRect(),
-               XI = {
-                 x: (II.clientX - AI.left) / GI,
-                 y: (II.clientY - AI.top) / GI
-               },
-               aI = (0, gI.H)(XI, TI, Le / GI),
-               KI = null !== HI ? jI.o.get(HI) : void 0,
-               fI = void 0 !== KI && null !== (0, gI.H)(XI, TI.filter((II => {
-                 let {
-                   id: LI
-                 } = II;
- ... (122 more removed lines; see GitHub link above)
+         manifest: VV.manifest,
+         files: (0, kV.v)(VV.files),
+         validation: GV,
+         ...FV && {
+           listing: FV
```

#### 4. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1477-L1483` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L47-L50) · [Before (L1477-L1483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L1477-L1483)

```diff
-       return II.map((II => {
-         let {
-           id: LI,
-           box: eI
-         } = II;
-         return `${LI}:${eI.left},${eI.top},${eI.right},${eI.bottom}`
-       })).join(";")
+       return Object.keys(VV.files).map((GV => ({
+         path: GV,
+         source: VV.files[GV]
+       })))
```

#### 5. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1487-L1521` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L55-L56) · [Before (L1487-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L1487-L1521)

```diff
-       const LI = [],
-         eI = LI => (0, sI.S)(LI) && !II.documentElement.classList.contains((0, KL.K)(LI));
-       for (const SI of II.querySelectorAll(`[${jI.g}]`)) {
-         if (SI.matches(".TouchInventoryKey.Hidden")) continue;
-         const II = eI(SI.getAttribute(jI.g)) ? SI.querySelector(".ScaleOnHover") : null,
-           AI = (null !== II && void 0 !== II ? II : SI).getBoundingClientRect();
-         (AI.width > 0 || AI.height > 0) && LI.push({
-           id: SI.getAttribute(jI.g),
-           box: (0, gI.h)(AI)
-         })
-       }
-       const AI = II => (0, gI.R)(LI.filter((LI => {
-           let {
-             id: eI
-           } = LI;
-           return II(eI)
- ... (19 more removed lines; see GitHub link above)
+       const GV = RV.then(VV);
+       return RV = GV.catch((() => {})), GV
```

#### 6. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1524-L1544` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L59-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L59-L62) · [Before (L1524-L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L1524-L1544)

```diff
-     function ze(II, LI, eI) {
-       const AI = LI.right - LI.left,
-         XI = LI.bottom - LI.top;
-       return qL(II, "cluster", (LI => {
-         const aI = eI => {
-             LI(eI);
-             const AI = [...II.querySelectorAll(`[${jI.g}]:not(.HudPreviewGhost)`)].filter((II => jI.c.has(II.getAttribute(jI.g)))).map((II => (0, gI.h)(II.getBoundingClientRect()))),
-               XI = (0, gI.R)(AI);
-             return XI ? {
-               w: XI.right - XI.left,
-               h: XI.bottom - XI.top
-             } : null
-           },
-           KI = II => !II || II.w <= AI && II.h <= XI,
-           SI = aI(1),
-           fI = aI(sI.g);
- ... (5 more removed lines; see GitHub link above)
+     function gV(VV, GV) {
+       return eV((async () => {
+         const FV = await qV(VV, GV);
+         return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
```

#### 7. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1566-L1648` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L67-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L67-L70) · [Before (L1566-L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L1566-L1648)

```diff
-       let {
-         layout: eI,
-         orientation: AI,
-         viewport: aI,
-         replicaKey: KI,
-         joystickFixed: SI,
-         newHud: fI = !1,
-         busy: GI
-       } = LI;
-       const [uI, yI] = (0, XI.useState)(null), [TI, HI] = (0, XI.useState)({
-         boxes: {},
-         pieces: []
-       }), [vI, cI] = (0, XI.useState)({
-         top: 0,
-         right: 0,
-         bottom: 0,
- ... (67 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const FV = await (0, IV.i)(!0);
+         return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1653-L1886` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L74) · [Before (L1653-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L1653-L1886)

```diff
-       var LI;
-       const {
-         layout: eI,
-         orientation: aI,
-         selected: KI,
-         onSelect: SI,
-         onMove: GI,
-         canMove: uI,
-         actionButtons: yI,
-         joystickFixed: TI,
-         presence: HI,
-         keyNames: vI,
-         maxHeight: JI,
-         apiRef: BI,
-         newHud: hI
-       } = II, {
- ... (218 more removed lines; see GitHub link above)
+       return eV((async () => {
```

#### 9. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L1888-L2175` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L76-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L76-L78) · [Before (L1888-L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L1888-L2175)

```diff
-         null === (II = nL.current) || void 0 === II || II.call(nL, SL)
-       }), [SL]);
-       const DL = (0, XI.useRef)(II.onMeasured);
-       (0, XI.useLayoutEffect)((() => {
-         DL.current = II.onMeasured
-       }));
-       const OL = (0, XI.useRef)({
-           layout: null,
-           input: "",
-           caps: {}
-         }),
-         ML = [he(xI), zI.width, zI.height, YI.top, YI.right, YI.bottom, YI.left, RI, iI].join("|");
-       (0, XI.useEffect)((() => {
-         const II = WL ? WL.split(",") : [],
-           LI = () => {
-             var LI;
- ... (272 more removed lines; see GitHub link above)
+         const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
+         return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2177-L2207` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L80-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L80-L82) · [Before (L2177-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2177-L2207)

```diff
-     const Ne = ".HudEditorScroll",
-       Ze = 150,
-       je = 1500;
-     const Qe = II => `${Math.round(100*II)}%`;
- 
-     function ie(II) {
-       let {
-         info: LI,
-         tuple: eI,
-         props: XI
-       } = II;
-       const {
-         t: aI
-       } = (0, AI.C)();
-       return (0, dI.jsx)(vI.i, {
-         name: aI("hudLayout:size"),
- ... (15 more removed lines; see GitHub link above)
+     async function oV() {
+       var VV;
+       return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
```

#### 11. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2210-L2346` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L85-L88) · [Before (L2210-L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2210-L2346)

```diff
-     function Ve(II) {
-       const {
-         t: LI
-       } = (0, AI.C)(), {
-         present: eI,
-         elements: aI,
-         selected: KI,
-         onSelect: SI,
-         onHidden: GI,
-         onReset: uI,
-         note: yI,
-         actionButtons: TI,
-         keyNames: HI,
-         locked: vI,
-         lockable: cI,
-         onLocked: JI
- ... (121 more removed lines; see GitHub link above)
+     function OV() {
+       return eV((async () => {
+         await lV.g.removeItem(XV)
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2356-L2357` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L92) · [Before (L2356-L2357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2356-L2357)

```diff
-       const [AI, XI, aI, KI] = II;
-       return "sides" === LI ? [AI, eI, aI, eI] : [eI, XI, eI, KI]
+       return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
```

#### 13. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2359-L2409` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L94-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L94-L96) · [Before (L2359-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2359-L2409)

```diff
-     const Re = [null, null, null, null],
-       qe = II => `${II}px`;
- 
-     function te(II) {
-       let {
-         safe: LI,
-         onPreview: eI,
-         onCommit: aI
-       } = II;
-       const {
-         t: KI
-       } = (0, AI.C)(), SI = (0, KL.C)(null !== LI && void 0 !== LI ? LI : Re, window.innerWidth, window.innerHeight, RL(document).map(Math.round)), fI = (0, XI.useRef)(null !== LI && void 0 !== LI ? LI : Re);
-       fI.current = null !== LI && void 0 !== LI ? LI : Re;
-       const GI = II => {
-         const LI = Math.min(Ye(II), "sides" === II ? Math.max(SI[1], SI[3]) : Math.max(SI[0], SI[2]));
-         return (0, dI.jsx)(vI.i, {
- ... (35 more removed lines; see GitHub link above)
+     async function qV(VV, GV) {
+       const FV = await lV.g.setItem(IV.e, VV);
+       return FV && JV(VV, GV), FV
```

#### 14. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2411-L2752` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L98-L99) · [Before (L2411-L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2411-L2752)

```diff
-     const ge = 50;
-     const Pe = {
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
-     function be(II) {
-       let {
-         onClose: LI
-       } = II;
- ... (326 more removed lines; see GitHub link above)
+     async function AV() {
+       await lV.g.removeItem(IV.e), (0, KV.i)(null)
```

#### 15. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2759-L2777` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L103) · [Before (L2759-L2777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2759-L2777)

```diff
-       const {
-         t: II
-       } = (0, AI.C)(), LI = (0, LA.n)(), eI = eA.g.filter((II => void 0 !== LI[II])).length;
-       return (0, dI.jsx)("div", {
-         className: "ControlsContainer QuickChatPhrasesSection",
-         children: (0, dI.jsxs)(fA, {
-           title: II("quickChat:settingsTitle"),
-           defaultOpen: !1,
-           children: [eA.g.map(((II, eI) => (0, dI.jsx)(aA, {
-             phraseKey: II,
-             number: eI + 1,
-             custom: LI[II]
-           }, II))), eI > 1 && (0, dI.jsx)(uI.N, {
-             className: "QuickChatPhrasesResetAll",
-             onClick: LA.h,
-             children: II("quickChat:resetAll")
- ... (3 more removed lines; see GitHub link above)
+       return eV(AV)
```

#### 16. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2781-L2953` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L107-L110) · [Before (L2781-L2953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2781-L2953)

```diff
-       let {
-         phraseKey: LI,
-         number: eI,
-         custom: aI
-       } = II;
-       const {
-         t: KI
-       } = (0, AI.C)(), SI = KI(LI), fI = null !== aI && void 0 !== aI ? aI : SI, yI = (0, XI.useRef)(null);
-       return (0, XI.useEffect)((() => {
-         const II = yI.current;
-         return () => {
-           var eI;
-           II && (null !== (eI = (0, LA.d)()[LI]) && void 0 !== eI ? eI : SI) === fI && (0, LA.l)(LI, II.value, SI)
-         }
-       }), [LI, SI, fI]), (0, dI.jsxs)(GI.b, {
-         level: 3,
- ... (157 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const GV = await (0, IV.i)(!0);
+         return !(null === GV || !VV(GV)) && (await AV(), !0)
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2956-L2984` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L113-L114) · [Before (L2956-L2984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2956-L2984)

```diff
-     function fA(II) {
-       let {
-         title: LI,
-         defaultOpen: eI,
-         children: AI
-       } = II;
-       const [aI, KI] = (0, XI.useState)(eI);
-       return (0, dI.jsxs)("div", {
-         className: fI()("ControlsSection", {
-           Collapsed: !aI
-         }),
-         children: [(0, dI.jsxs)("div", {
-           className: "ControlsSectionHeader",
-           "data-pad-focusable": !0,
-           onClick: () => {
-             KI(!aI)
- ... (13 more removed lines; see GitHub link above)
+     function pV(VV, GV) {
+       return "active" === aV(VV, GV).kind
```

#### 18. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2987-L3010` → after: `L117-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L117-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L117-L146) · [Before (L2987-L3010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L2987-L3010)

```diff
-     function GA(II) {
-       let {
-         noaAction: LI,
-         forceUpdate: eI,
-         clashesWith: SI,
-         showPadGlyph: yI
-       } = II;
-       const {
-         t: TI
-       } = (0, AI.C)(), HI = (0, BI.d)(LI), [vI, cI] = (0, XI.useState)(!1), [hI, pI] = (0, XI.useState)("controls:clickToEnterNewBinding"), [zI, CI] = (0, XI.useState)(null), [wI, mI] = (0, XI.useState)(null), UI = (0, XI.useRef)(null);
-       (0, XI.useEffect)((() => {
-         vI && UI.current && UI.current.focus()
-       }), [vI]);
-       const sI = aI.y[LI].filter((II => KI.l[II]));
-       let WI = null;
-       const FI = [],
- ... (8 more removed lines; see GitHub link above)
+     function aV(VV, GV) {
+       var FV;
+       if (null === VV) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, fV.p)(VV)) return {
+         kind: "active"
+       };
+       if (BV(VV)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3164-L3215` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L151) · [Before (L3164-L3215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L3164-L3215)

```diff
-       let {
-         label: LI,
-         value: eI,
-         swatches: AI,
-         customLabel: KI,
-         onChange: SI
-       } = II;
-       const fI = !AI.some((II => II.colour === eI));
-       return (0, aI.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, aI.jsx)("div", {
-           className: "SliderText",
-           children: LI
-         }), (0, aI.jsxs)("div", {
-           className: "SettingsSwatches",
-           role: "radiogroup",
- ... (36 more removed lines; see GitHub link above)
+       return !(0, iV.h)(VV.manifest.apiVersion)
```

#### 20. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3241-L3284` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L155) · [Before (L3241-L3284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L3241-L3284)

```diff
-       let {
-         label: LI,
-         onClick: eI,
-         checked: AI,
-         circleInfoText: XI,
-         className: SI,
-         disabled: fI,
-         note: uI
-       } = II;
-       return (0, JI.jsxs)("div", {
-         "aria-disabled": fI || void 0,
-         "data-pad-focusable": !0,
-         className: GI()("SettingBox CheckboxContainer", {
-           [SI]: SI,
-           SettingBoxDisabled: fI
-         }),
- ... (28 more removed lines; see GitHub link above)
+       return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
```

#### 21. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3287-L3363` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L158) · [Before (L3287-L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L3287-L3363)

```diff
-     function hI(II) {
-       let {
-         name: LI,
-         onChange: eI,
-         min: XI,
-         max: aI,
-         step: SI,
-         initValue: fI,
-         circleInfoText: uI,
-         format: yI,
-         formatLabel: TI = yI,
-         className: HI,
-         padStep: vI,
-         disabled: cI = !1,
-         selectableMax: BI,
-         cappedNote: hI,
- ... (61 more removed lines; see GitHub link above)
+     function DV(VV, GV) {
```

#### 22. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3365-L3572` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L160) · [Before (L3365-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L3365-L3572)

```diff
-       return (null !== (LI = String(II).split(".")[1]) && void 0 !== LI ? LI : "").length
-     }
- 
-     function dI(II) {
-       let {
-         value: LI,
-         min: eI,
-         max: aI,
-         step: KI,
-         onChange: SI,
-         orientation: fI,
-         reverse: GI,
-         setIsChanging: uI,
-         tooltip: yI,
-         labels: TI,
-         handleLabel: HI,
- ... (192 more removed lines; see GitHub link above)
+       return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
```

#### 23. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3577-L3617` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L164-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L164-L166) · [Before (L3577-L3617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L3577-L3617)

```diff
-       const [LI] = (0, XI.e)(), [eI, aI] = (0, AI.useState)(!1);
-       return (0, AI.useLayoutEffect)((() => {
-         if (!II) return;
-         const LI = document.querySelector(yI),
-           eI = document.querySelector(`.${TI}`),
-           AI = () => {
-             const AI = II.getBoundingClientRect(),
-               XI = LI ? LI.getBoundingClientRect().right : 0,
-               KI = eI ? eI.getBoundingClientRect().left : window.innerWidth,
-               SI = AI.left < XI + fI,
-               GI = AI.right > KI - fI;
-             aI(SI || GI)
-           };
-         AI();
-         const XI = new ResizeObserver(AI);
-         return XI.observe(II), LI && XI.observe(LI), eI && XI.observe(eI), () => {
- ... (25 more removed lines; see GitHub link above)
+       return eV((async () => {
+         const GV = await (0, IV.i)(!0);
+         (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
```

#### 24. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3621-L3622` → after: `L170-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L170-L173) · [Before (L3621-L3622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L3621-L3622)

```diff
-     function sI(II) {
-       return Array.from(II.querySelectorAll(`:scope > .${SI.j} .NotificationToast`))
+     function UV() {
+       return eV((async () => {
+         (0, KV.i)(null)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L3626-L3628` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/207.js#L177) · [Before (L3626-L3628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/207.js#L3626-L3628)

```diff
-       const eI = II.getBoundingClientRect(),
-         AI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
-       return eI.width > 0 && LI.left < eI.right - AI + fI && LI.right > eI.left - AI - fI
+       null !== VV && pV(VV, GV) && !(0, yV.shaderPackPresetTestStopsForcing)(VV) ? (0, KV.i)(null !== (0, fV.s)(VV) ? "builtIn" : "active") : (0, KV.i)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (81 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L2)

```diff
- export const ids = [208, 293];
+ export const ids = [208];
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L4-L35) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L4)

```diff
-   41928: (II, LI, eI) => {
+   13017: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => KV
+     });
+     var kV = FV(21),
+       iV = FV(1565),
+       lV = FV(10440),
+       fV = FV(1444);
+ 
+     function KV(VV) {
+       let {
+         note: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, iV.D)(), {
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L7-L8` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L38) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L7-L8)

```diff
-       e: () => HI,
-       i: () => cI
+       h: () => Kk
```

#### 4. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L40-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L40-L44) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L10)

```diff
-     var AI = eI(1309),
+     var kV = FV(1565),
+       iV = FV(76),
+       lV = FV(2619),
+       fV = FV(2626),
+       KV = FV(1414),
```

#### 5. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L12-L18` → after: `L46-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L46-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L46-L185) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L12-L18)

```diff
-       aI = eI(4328),
-       KI = eI(41942),
-       SI = eI(41970),
-       fI = eI(1438),
-       GI = eI(41934),
-       uI = eI(41964),
-       yI = eI(1336);
+       IV = FV(1649),
+       dV = FV(1979),
+       XV = FV(21),
+       MV = FV(116),
+       LV = FV(813),
+       jV = FV(10440),
+       RV = FV(4304),
+       eV = FV(2633),
+       gV = FV(2636),
+       YV = FV(13009),
+       wV = FV(13017),
+       oV = FV(481),
+       OV = FV(1444);
+     const tV = {
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+ ... (124 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L22-L23` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L189-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L189-L195) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L22-L23)

```diff
-         achievementKey: LI,
-         unlockedAt: eI
+         id: GV,
+         elements: FV,
+         actionButtons: iV,
+         keyNames: lV,
+         className: fV,
+         keepPlace: KV,
+         onHidden: yV
```

#### 7. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L26-L37` → after: `L198-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L198-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L198-L254) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L26-L37)

```diff
-         t: AI,
-         selectedLanguage: XI
-       } = (0, fI.C)(), SI = (0, aI.l)(LI), TI = KI.d.getDefinition(LI);
-       if (!SI || !TI) return null;
-       const HI = null === eI ? TI.title : `${TI.title}\n${AI("achievements:unlockedOn",{date:(0,uI.c)(XI.code,eI)})}`;
-       return (0, yI.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: HI,
-         children: (0, yI.jsx)(GI.d, {
-           scope: SI.scope,
-           id: SI.name,
-           locked: !1
+         t: IV
+       } = (0, kV.D)();
+       if (!uV.h[GV].hide) return (0, OV.jsx)(rV, {
+         className: fV,
+         keepPlace: KV
+       });
+       const XV = (0, cV.r)(FV, GV);
+       return (0, OV.jsx)(dV.W, {
+         className: fV,
+         ariaLabel: IV(XV ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, uV.v)(GV, iV, IV, lV)
+         }),
+         pressed: !XV,
+         onClick: () => {
+           yV(GV, !XV)
+         },
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L45-L46` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L261-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L261-L268) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L45-L46)

```diff
-         unlock: eI,
-         onPick: AI
+         id: GV,
+         actionButtons: FV,
+         keyNames: iV,
+         className: lV,
+         keepPlace: fV,
+         locked: KV,
+         lockable: yV,
+         onLocked: IV
```

#### 9. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L50-L59` → after: `L272-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L272-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L272-L288) · [Before (L50-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L50-L59)

```diff
-       } = (0, fI.C)(), aI = null === eI.achKey ? null : KI.d.getDefinition(eI.achKey);
-       if (null !== eI.achKey && !aI) return null;
-       const SI = null !== eI.achKey ? (0, yI.jsx)(TI, {
-         achievementKey: eI.achKey,
-         unlockedAt: eI.achUnlockedAt
-       }) : (0, yI.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: XI("achievements:secretTitle"),
-         children: (0, yI.jsx)(vI, {
-           scope: eI.achScope
+       } = (0, kV.D)();
+       return yV || KV ? (0, OV.jsx)(dV.W, {
+         className: lV,
+         ariaLabel: XV(KV ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+           name: (0, uV.v)(GV, FV, XV, iV)
+         }),
+         pressed: KV,
+         active: KV,
+         analyticsClick: {
+           id: "hud_layout.edit",
+           value: `${KV?"unlock":"lock"}:${GV}`
+         },
+         onClick: () => {
+           IV(GV, !KV)
+         },
+         children: (0, OV.jsx)(UV.e, {
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L61-L68` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L290-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L290-L293) · [Before (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L61-L68)

```diff
-       });
-       return AI ? (0, yI.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (LI = null === aI || void 0 === aI ? void 0 : aI.title) && void 0 !== LI ? LI : XI("achievements:secretTitle"),
-         onClick: AI,
-         children: SI
-       }) : SI
+       }) : (0, OV.jsx)(rV, {
+         className: lV,
+         keepPlace: fV
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L73` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L298-L301) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L73)

```diff
-         scope: LI
+         className: GV,
+         open: FV,
+         name: iV,
+         onToggle: lV
```

#### 12. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L75-L79` → after: `L303-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L303-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L303-L321) · [Before (L75-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L75-L79)

```diff
-       return (0, yI.jsx)(GI.d, {
-         scope: LI,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: fV
+       } = (0, kV.D)();
+       return (0, OV.jsx)(dV.W, {
+         className: GV,
+         ariaLabel: fV(FV ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: iV
+         }),
+         pressed: FV,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: FV ? "close" : "open"
+         },
+         onClick: () => {
+           lV(!FV)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L84` → after: `L326-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L326-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L326-L351) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L84)

```diff
-       return KI.d.getKnownKeys(II)
+       const GV = VV.closest("[data-hud-row]"),
+         FV = null === GV || void 0 === GV ? void 0 : GV.querySelector(".HudElementRowName");
+       GV && FV && function(VV, GV) {
+         var FV;
+         VV.contains(document.activeElement) && GV.focus({
+           preventScroll: !0
+         }), null === (FV = (0, EV.f)()) || void 0 === FV || FV.handOverPadFocus(VV, GV)
+       }(GV, FV)
+     }
+ 
+     function HV() {
+       const {
+         t: VV
+       } = (0, kV.D)();
+       return (0, OV.jsx)(dV.W, {
+         className: "HudFixJoystickButton",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L89-L92` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L379-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L379-L385) · [Before (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L89-L92)

```diff
-         showcase: LI,
-         compact: eI = !1,
-         showsEmptySlots: AI = !1,
-         onPick: aI
+         id: GV,
+         slot: FV,
+         icon: kV,
+         label: lV,
+         hidden: fV,
+         className: KV,
+         face: IV
```

#### 15. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L94-L97` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L387-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L387-L392) · [Before (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L94-L97)

```diff
-       const fI = cI(LI);
-       return (0, yI.jsx)("div", {
-         className: XI()("AchievementShowcaseBanner", {
-           Compact: eI
+       const dV = (0, iV.useRef)(null);
+       return (0, iV.useLayoutEffect)((() => {
+         IV && dV.current && (0, dG.r)(dV.current, IV)
+       }), [IV]), (0, OV.jsxs)("div", {
+         className: yV()("TouchKeyHit", `TouchSlot${FV}`, KV, {
+           HudPreviewGhost: fV.has(GV)
```

#### 16. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L99-L124` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L394-L407) · [Before (L99-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L99-L124)

```diff
-         children: Array.from({
-           length: AI ? SI.i : fI.length
-         }, ((II, LI) => {
-           const AI = LI < fI.length ? fI[LI] : null,
-             SI = null === AI ? null : KI.d.getDefinition(AI),
-             GI = (0, yI.jsxs)(yI.Fragment, {
-               children: [null !== AI && (0, yI.jsx)(TI, {
-                 achievementKey: AI,
-                 unlockedAt: null
-               }), !eI && SI && (0, yI.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: SI.title
-               })]
-             });
-           return aI && null !== AI && SI ? (0, yI.jsx)("button", {
-             type: "button",
- ... (10 more removed lines; see GitHub link above)
+         ...MG(GV),
+         children: [IV && (0, OV.jsx)("div", {
+           ref: dV,
+           className: yV()("TouchKey", {
+             Labelled: IV.classList.contains("Labelled")
+           })
+         }), !IV && (0, OV.jsxs)("div", {
+           className: yV()("TouchKey", {
+             Labelled: void 0 !== lV
+           }),
+           children: [kV && (0, OV.jsx)(UV.e, {
+             name: kV
+           }), void 0 !== lV && (0, OV.jsx)("span", {
+             className: "TouchKeyLabel",
```

#### 17. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L126-L127` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L409-L410) · [Before (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L126-L127)

```diff
-           }, null !== AI && void 0 !== AI ? AI : `empty${LI}`)
-         }))
+           })]
+         })]
```

#### 18. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L152-L154` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L416-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L416-L417) · [Before (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L152-L154)

```diff
-         player: LI,
-         own: eI,
-         openOnKey: AI
+         item: GV,
+         selected: FV
```

#### 19. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L156-L164` → after: `L419-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L419-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L419-L426) · [Before (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L156-L164)

```diff
-       const XI = (0, HI.usePlayerAchievements)({
-         ...(0, HI.getPlayerAchievementsRequest)(LI),
-         achAll: !0
-       });
-       return (0, vI.jsx)(JI, {
-         name: LI.name,
-         state: XI,
-         own: eI,
-         openOnKey: AI
+       const kV = (0, iV.useRef)(null);
+       return (0, iV.useLayoutEffect)((() => {
+         kV.current && (0, dG.r)(kV.current, GV)
+       }), [GV]), (0, OV.jsx)("div", {
+         ref: kV,
+         className: yV()("InvenItem", {
+           Selected: FV
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L170-L173` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L439-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L439-L442) · [Before (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L170-L173)

```diff
-         name: LI,
-         state: eI,
-         own: AI = null,
-         openOnKey: XI = null
+         id: GV,
+         hidden: FV,
+         parked: kV,
+         unslotted: iV
```

#### 21. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L175-L194` → after: `L444-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L444-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L444-L460) · [Before (L175-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L175-L194)

```diff
-       const {
-         t: SI
-       } = (0, aI.C)(), GI = (0, uI.e)(), HI = "loaded" === eI.status ? eI.response : null, cI = (0, fI.h)(HI, AI), {
-         snapshot: JI
-       } = cI, BI = {
-         claims: cI.claims,
-         saveShowcase: cI.saveShowcase,
-         rarities: GI,
-         friends: null
-       };
-       return (0, vI.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, vI.jsx)(TI.c, {
-           children: SI("achievements:playerAchievements", {
-             name: LI
-           })
- ... (4 more removed lines; see GitHub link above)
+       return (0, OV.jsx)("div", {
+         className: yV()("TopRightIcon", fG.r[GV], {
+           HudPreviewGhost: FV.has(GV),
+           [lG.b]: void 0 !== kV,
+           [lG.c]: iV
+         }),
+         style: void 0 === kV ? void 0 : {
+           "--parked": kV
+         },
+         children: (0, OV.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...MG(GV),
+           children: (0, OV.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, OV.jsx)(UV.e, {
+               name: RG[GV]
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L196-L206` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L462) · [Before (L196-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L196-L206)

```diff
-         }), "loading" === eI.status && (0, vI.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === eI.status || HI && !JI) && (0, vI.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: SI("achievements:loadFailed")
-         }), JI && (0, vI.jsx)(yI.b, {
-           snapshot: JI,
-           context: BI,
-           openOnKey: XI,
-           tabsInMenuBar: !1
-         })]
+         })
```

#### 23. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L219-L220` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L468-L470) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L219-L220)

```diff
-         claim: LI,
-         onClaim: eI
+         portraitPhone: GV,
+         hidden: FV,
+         moved: kV
```

#### 24. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L222-L253` → after: `L472-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L472-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L472-L498) · [Before (L222-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L222-L253)

```diff
-       const {
-         t: AI,
-         selectedLanguage: XI
-       } = (0, aI.C)(), KI = XI.code, SI = (0, wI.h)(LI.keys.join()), fI = LI.keys.length, GI = fI > 0, uI = (0, pI.N)(AI, KI, LI.xp);
-       let yI = null;
-       if (LI.inGames > 0) {
-         const II = {
-           count: LI.inGames.toLocaleString(KI)
-         };
-         yI = null === LI.inGameScope ? AI(GI ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", II) : AI(GI ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...II,
-           game: (0, pI.x)(AI, LI.inGameScope)
-         })
-       }
-       return (0, vI.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
- ... (16 more removed lines; see GitHub link above)
+       const iV = [...cV.B].reverse(),
+         lV = iV.filter((VV => FV.has(VV) && !kV.has(VV))),
+         fV = (0, XG.d)();
+       return (0, OV.jsx)("div", {
+         className: yV()("TopRightIcons TouchInGame", {
+           Column: GV
+         }),
+         children: iV.map((VV => {
+           const GV = lV.indexOf(VV);
+           return [(0, OV.jsx)(eG, {
+             id: VV,
+             hidden: FV,
+             parked: GV < 0 ? void 0 : GV,
+             unslotted: FV.has(VV) && kV.has(VV)
+           }, VV), "settings" === VV && fV && (0, OV.jsx)("div", {
+             className: "TopRightIcon TopRightPlayerList",
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L259-L260` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L504-L506) · [Before (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L259-L260)

```diff
-         player: LI,
-         isOwnProfile: eI
+         social: GV,
+         hidden: FV,
+         moved: kV
```

#### 26. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L262-L276` → after: `L508-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L508-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L508-L578) · [Before (L262-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L262-L276)

```diff
-       const AI = (0, HI.usePlayerAchievements)((0, HI.getPlayerAchievementsRequest)(LI));
-       return (0, vI.jsx)(sI, {
-         state: AI,
-         isOwnProfile: eI,
-         onClaim: SI.e,
-         onSeeAll: II => {
-           ! function(II, LI) {
-             let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             GI.NotificationProvider.showCustomPopup({
-               body: (0, vI.jsx)(cI, {
-                 player: II,
-                 own: LI,
-                 openOnKey: eI
-               }),
-               middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
+       const iV = cV.R.filter((VV => GV || "social" !== VV)),
+         lV = iV.filter((VV => FV.has(VV) && !kV.has(VV)));
+       return (0, OV.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...MG("menuRow"),
+         children: iV.map((VV => {
+           const GV = lV.indexOf(VV);
+           return (0, OV.jsxs)("div", {
+             className: yV()("SecondaryButton LeftMenuButton", fG.r[VV], {
+               HudPreviewGhost: FV.has(VV),
+               [lG.b]: GV >= 0
+             }),
+             style: GV < 0 ? void 0 : {
+               "--parked": GV
+             },
+             ...MG(VV),
+ ... (55 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L278-L279` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L580-L581) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L278-L279)

```diff
-           }(LI, eI ? fI.d : null, II)
-         }
+           })
+         })
```

#### 28. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L286-L289` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L603) · [Before (L286-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L286-L289)

```diff
-         state: eI,
-         isOwnProfile: AI,
-         onClaim: XI,
-         onSeeAll: KI
+         ghost: GV
```

#### 29. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L293-L315` → after: `L607-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L607-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L607-L646) · [Before (L293-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L293-L315)

```diff
-       } = (0, aI.C)(), fI = (0, zI.b)(), GI = "loaded" === eI.status ? eI.response.achView : void 0;
-       if (null === GI || GI && !(0, dI.p)(GI, AI)) return null;
-       const uI = "loaded" === eI.status && AI ? eI.response.achOwnClaimable : null;
-       return (0, vI.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, vI.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: SI("achievements:tab")
-         }), "loading" === eI.status && (0, vI.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === eI.status && (0, vI.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: SI("achievements:loadFailed")
-         }), GI && ((null !== (LI = GI.achXp) && void 0 !== LI ? LI : 0) > 0 || (0, dI.o)(GI) ? (0, vI.jsx)(WI, {
-           view: GI,
-           isOwnProfile: AI,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, kV.D)();
+       return (0, OV.jsx)("div", {
+         className: yV()("EffectInfosWrapper", {
+           HudPreviewGhost: GV
+         }),
+         ...MG("effects"),
+         children: oG.map((VV => {
+           let {
+             icon: GV,
+             labelKey: kV,
+             level: iV,
+             leftMs: lV
+           } = VV;
+           return (0, OV.jsxs)("div", {
+             className: "EffectInfo",
+             children: [(0, OV.jsx)("span", {
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L322-L326` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L676-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L676-L684) · [Before (L322-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L322-L326)

```diff
-         view: eI,
-         isOwnProfile: SI,
-         claim: fI,
-         onClaim: GI,
-         onSeeAll: uI
+         presence: GV,
+         portraitPhone: FV,
+         hidden: iV,
+         actionButtons: lV,
+         joystickFixed: fV,
+         keysAbove: KV,
+         auraBar: dV,
+         moved: XV,
+         newHud: LV = !1
```

#### 31. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L329-L331` → after: `L687-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L687-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L687-L704) · [Before (L329-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L329-L331)

```diff
-         t: yI,
-         selectedLanguage: TI
-       } = (0, aI.C)(), [HI, cI] = (0, AI.useState)(!1), JI = (0, hI.i)(eI.achShowcase), zI = (0, dI.l)(eI), CI = (0, dI.i)(zI.length), wI = (0, dI.e)(eI);
+         t: jV
+       } = (0, kV.D)(), {
+         faces: RV,
+         items: eV
+       } = GV, gV = VV => ({
+         HudPreviewGhost: (0, uV.K)(VV, LV).some((VV => iV.has(VV)))
+       }), YV = (0, OV.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, OV.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, OV.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, OV.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: jV("hudLayout:previewGameName")
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L333-L348` → after: `L706-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L706-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L706-L714) · [Before (L333-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L333-L348)

```diff
-         className: "PlayerProfileAchievementsBody",
-         children: [XI.b && (0, vI.jsx)(KI.e, {
-           level: (0, XI.e)(null !== (LI = eI.achXp) && void 0 !== LI ? LI : 0),
-           totalXp: SI ? eI.achXp : void 0
-         }), fI && (0, vI.jsx)(mI, {
-           claim: fI,
-           onClaim: GI
-         }), (JI.length > 0 || SI) && (0, vI.jsxs)("div", {
-           className: "PlayerProfileAchievementsPennant",
-           children: [(0, vI.jsx)(hI.d, {
-             showcase: JI,
-             showsEmptySlots: SI,
-             onPick: uI
-           }), SI && 0 === JI.length && (0, vI.jsx)("div", {
-             className: "PlayerProfileAchievementsNote",
-             children: yI("achievements:showcaseHint")
+         className: yV()("InGameUi HudPreviewInGameUi", {
+           [tG.d]: LV
+         }),
+         children: [LV && (0, OV.jsxs)("div", {
+           className: qG.m,
+           children: [YV, (0, OV.jsx)(YG, {
+             social: MV.featureFlags.useSocialFeatures,
+             hidden: iV,
+             moved: XV
```

#### 33. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L350-L360` → after: `L716-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L716-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L716-L787) · [Before (L350-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L350-L360)

```diff
-         }), zI.length > 0 && (0, vI.jsx)("div", {
-           className: "PlayerProfileAchievementsSets",
-           children: (HI ? zI : zI.slice(0, CI)).map((II => (0, vI.jsxs)("div", {
-             className: "PlayerProfileAchievementsSet",
-             children: [(0, vI.jsx)("span", {
-               className: "PlayerProfileAchievementsSetName",
-               children: (0, pI.x)(yI, II.achScope)
-             }), (0, vI.jsx)(BI.b, {
-               value: II.achUnlocked,
-               target: II.achTotal,
-               compact: !0
+         }), !LV && (0, OV.jsx)("div", {
+           className: "InGameHeaderContainer Touchscreen",
+           children: YV
+         }), (0, OV.jsx)("div", {
+           className: "TopLeftElements",
+           children: (0, OV.jsx)("div", {
+             className: "InGameHeaderAndChat",
+             children: (0, OV.jsxs)("div", {
+               className: yV()("Chat", {
+                 MinTouchText: LV
+               }),
+               children: [(0, OV.jsx)("div", {
+                 className: "ChatMessages HideScrollbar",
+                 children: [jV("hudLayout:previewChatLine"), jV("hudLayout:previewChatJoined", {
+                   name: "Arthur"
+                 }), jV("hudLayout:previewChatJoined", {
+ ... (56 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L373-L393` → after: `L790-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L790-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L790-L1029) · [Before (L373-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L373-L393)

```diff
-         }), wI.length > 0 && (0, vI.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, vI.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: yI("achievements:latest")
-           }), wI.map(((II, LI) => {
-             var eI;
-             return (0, vI.jsx)(hI.e, {
-               unlock: II,
-               onPick: () => {
-                 uI(II.achKey)
-               }
-             }, null !== (eI = II.achKey) && void 0 !== eI ? eI : `secret${LI}`)
-           }))]
-         }), (0, vI.jsx)("button", {
-           type: "button",
- ... (5 more removed lines; see GitHub link above)
+         }), (0, OV.jsx)("div", {
+           className: "HudPreviewCrosshair"
+         }), (0, OV.jsx)("div", {
+           className: "TouchInteractHit HudPreviewInteract",
+           children: (0, OV.jsxs)("div", {
+             className: "TouchInteractKey",
+             ...MG("interact"),
+             children: [(0, OV.jsx)("div", {
+               className: "TouchInteractIcon",
+               children: (0, OV.jsx)(UV.e, {
+                 name: "hand-back-point-up"
+               })
+             }), (0, OV.jsx)("div", {
+               children: jV("hudLayout:previewInteract")
+             })]
+           })
+ ... (224 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L397-L409` → after: `L1033-L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L1033-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L1033-L1047) · [Before (L397-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L397-L409)

```diff
-   },
-   41982: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => TI,
-       g: () => fI,
-       i: () => yI,
-       l: () => GI,
-       o: () => KI,
-       p: () => SI
-     });
-     var AI = eI(41942),
-       XI = eI(4335),
-       aI = eI(4328);
+     var BG = FV(1463),
+       mG = FV(6914),
+       DG = FV(6929);
+     const CG = "HudPreviewDoc",
+       UG = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         bagOnly: "TouchHotbarBagOnly",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       JG = new Set([CG, ...Object.values(UG), ...Object.values(DG.d)]),
+       EG = new Set(cV.x.map(fG.F)),
+       uG = new Set(fG.l),
+       rG = 'style, link[rel="stylesheet"]';
```

#### 36. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L411-L412` → after: `L1049-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L1049-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L1049-L1104) · [Before (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L411-L412)

```diff
-     function KI(II) {
-       return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
+     function ZG(VV, GV, FV, kV) {
+       const iV = new Map,
+         lV = new Set,
+         fV = new URL(VV.baseURI).origin,
+         KV = GV => {
+           var FV;
+           if ("LINK" !== GV.nodeName) return !0;
+           const kV = null === (FV = GV.getAttribute("href")) || void 0 === FV ? void 0 : FV.trim();
+           if (!kV) return !1;
+           try {
+             return new URL(kV, VV.baseURI).origin === fV
+           } catch {
+             return !1
+           }
+         };
+       let yV = null;
+ ... (40 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L415-L417` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L1107-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L1107-L1111) · [Before (L415-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L415-L417)

```diff
-     function SI(II, LI) {
-       var eI;
-       return LI || (null !== (eI = II.achXp) && void 0 !== eI ? eI : 0) > 0 || KI(II)
+     function WG(VV, GV, FV) {
+       const kV = [...VV.documentElement.classList].filter((VV => !JG.has(VV) && !uG.has(VV))),
+         iV = [...GV.documentElement.classList].filter((VV => uG.has(VV))),
+         lV = [CG, UG.hotbar, UG.hasShop, UG.hasBag, ...Object.values(DG.d)];
+       "above" === FV ? lV.push(UG.keysAbove) : "bagOnly" === FV && lV.push(UG.bagOnly), GV.documentElement.className = [...kV, ...lV, ...iV].join(" ")
```

#### 38. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L420-L436` → after: `L1116-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L1116-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L1116-L1133) · [Before (L420-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L420-L436)

```diff
-     function fI(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AI.d;
-       const KI = [],
-         SI = [];
-       let fI = 0;
-       for (const AI of II) {
-         const II = eI.getDefinition(AI);
-         II && eI.givesClaimAt(AI, LI) && (eI.isClaimableIn(AI, []) ? (KI.push(AI), fI += (0, XI.bb)(II)) : SI.push((0, aI.l)(AI).scope))
-       }
-       if (0 === KI.length && 0 === SI.length) return null;
-       const GI = new Set(SI);
-       return {
-         keys: KI,
-         xp: fI,
-         inGames: SI.length,
-         inGameScope: 1 === GI.size ? [...GI][0] : null
- ... (1 more removed lines; see GitHub link above)
+     function PG(VV, GV, FV, kV, iV) {
+       let lV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const fV = (0, cV.y)(FV, kV, "joystick"),
+         KV = (0, fG.J)((0, fG.Q)(FV, kV, iV), kV),
+         yV = KV.classes.filter((VV => !EG.has(VV))),
+         IV = GV.documentElement,
+         dV = FV.hudLayouts[kV].hudSafe,
+         XV = (0, fG.M)(dV, window.innerWidth, window.innerHeight, HG(), dV ? (0, fG.R)(GV) : 0);
+       (0, fG.T)({
+         ...KV,
+         classes: yV
+       }, {
+         vars: IV,
+         safe: IV,
+         classes: IV
+       }), IV.style.setProperty("--preview-joystick-shift-left", `${XV[3]}px`), IV.style.setProperty("--preview-joystick-shift-bottom", `${XV[2]}px`), IV.style.setProperty("--preview-joystick-scale", String(fV[2])), (0, mG.f)(IV, GV, FV, kV, lV);
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L439-L440` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L1136-L1137) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L439-L440)

```diff
-     function GI(II) {
-       return II.achSets.filter((II => II.achScope !== XI.eb && II.achUnlocked > 0)).sort(((II, LI) => LI.achUnlocked - II.achUnlocked || LI.achUnlocked / LI.achTotal - II.achUnlocked / II.achTotal))
+     function HG() {
+       return (0, fG.P)(XV.e.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 40. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L445` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L1141) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L445)

```diff
-       return II > uI + 1 ? uI : II
+       return (0, fG.A)(HG(), (0, fG.R)(VV))
```

#### 41. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L448-L449` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L1144-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L1144-L1154) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L448-L449)

```diff
-     function TI(II) {
-       return II.achRecent.filter((LI => null === LI.achKey || !II.achShowcase.includes(LI.achKey)))
+     function xG(VV, GV, FV) {
+       const kV = VV.documentElement.style,
+         iV = (0, fG.O)(GV),
+         lV = kV.getPropertyValue(iV);
+       try {
+         return FV((VV => {
+           kV.setProperty(iV, String(VV))
+         }))
+       } finally {
+         "" === lV ? kV.removeProperty(iV) : kV.setProperty(iV, lV)
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L471` → after: `L1157-L2987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L1157-L2987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L1157-L2987) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L471)

```diff
-     function BI(II) {
+     function sG(VV, GV) {
+       const [FV, kV] = xG(VV, "hotbar", (GV => {
+         const FV = FV => {
+           var kV, iV;
+           return GV(FV), null !== (kV = null === (iV = VV.querySelector(".HotBarGameItemsContainer")) || void 0 === iV ? void 0 : iV.getBoundingClientRect().width) && void 0 !== kV ? kV : 0
+         };
+         return [FV(1), FV(cV.d)]
+       }));
+       return FV <= 0 ? cV.d : Math.min(cV.d, Math.max(1, Math.floor(kV / FV / GV + 1e-6) * GV))
+     }
+     const NG = 3,
+       zG = .5,
+       bG = VV => VV.right - VV.left;
+     const hG = (VV, GV) => Math.abs((0, NV.b)(VV).x - (0, NV.b)(GV).x) + Math.abs((0, NV.b)(VV).y - (0, NV.b)(GV).y) + Math.abs(bG(VV) - bG(GV));
+ 
+     function QG(VV, GV, FV, kV, iV) {
+ ... (1815 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L473-L480` → after: `L2989-L2992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R2989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L2989-L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L2989-L2992) · [Before (L473-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L473-L480)

```diff
-         tabs: LI,
-         value: eI,
-         onChange: AI,
-         ariaLabel: BI,
-         reselectable: hI,
-         rowRef: pI,
-         swipeable: zI = !1,
-         dropdown: dI = !1
+         noaAction: GV,
+         forceUpdate: FV,
+         clashesWith: KV,
+         showPadGlyph: XV
```

#### 44. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L482-L508` → after: `L2994-L3140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R2994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L2994-L3140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L2994-L3140) · [Before (L482-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L482-L508)

```diff
-       const CI = (0, aI.useRef)(null),
-         wI = null !== pI && void 0 !== pI ? pI : CI,
-         {
-           tabs: mI,
-           body: UI,
-           pageTabs: sI
-         } = (0, aI.useContext)(fI.h);
-       (0, GI.d)(UI, zI && null !== mI, (II => {
-         const XI = LI.findIndex((II => II.value === eI)),
-           aI = LI[XI + II];
-         void 0 !== aI && AI(aI.value)
-       }));
-       const WI = (0, vI.m)(TI.q),
-         FI = LI.length > 1 && (WI || dI || sI),
-         lI = sI && LI.length < 2;
-       if ((0, HI.d)(wI, {
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: MV
+       } = (0, kV.D)(), LV = (0, gV.b)(GV), [jV, RV] = (0, iV.useState)(!1), [YV, wV] = (0, iV.useState)("controls:clickToEnterNewBinding"), [oV, tV] = (0, iV.useState)(null), [qV, AV] = (0, iV.useState)(null), TV = (0, iV.useRef)(null);
+       (0, iV.useEffect)((() => {
+         jV && TV.current && TV.current.focus()
+       }), [jV]);
+       const cV = lV.y[GV].filter((VV => fV.h[VV]));
+       let pV = null;
+       const aV = [],
+         BV = KV.flatMap((VV => {
+           var GV, FV;
+           return null !== (GV = null === (FV = lV.f.find((GV => GV.id === VV))) || void 0 === FV ? void 0 : FV.actions) && void 0 !== GV ? GV : []
+         }));
+       for (const kV of BV) {
+         if (kV === GV) continue;
+         const VV = lV.y[kV];
+ ... (131 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L510-L513` → after: `L3142-L3143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3142-L3143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3142-L3143) · [Before (L510-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L510-L513)

```diff
-             className: "MenuBarTabIcon",
-             children: (0, JI.jsx)(SI.e, {
-               icon: II.icon
-             })
+             className: "FeaturedSettingsEntryTitle",
+             children: kV
```

#### 46. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L515-L516` → after: `L3145-L3146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3145-L3146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3145-L3146) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L515-L516)

```diff
-             className: "MenuBarTabLabel",
-             children: II.label
+             className: "FeaturedSettingsEntrySub",
+             children: fV
```

#### 47. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L518-L541` → after: `L3148-L3150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3148-L3150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3148-L3150) · [Before (L518-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L518-L541)

```diff
-         }),
-         ariaLabel: II.label
-       })));
-       return (0, KI.createPortal)((0, JI.jsxs)("div", {
-         ref: wI,
-         className: XI()({
-           MenuBarTabsDropdown: FI,
-           MenuBarTabs: !FI
-         }),
-         children: [FI && (0, JI.jsx)(uI.c, {
-           options: nI,
-           value: eI,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: II => {
-             AI(II.value)
- ... (8 more removed lines; see GitHub link above)
+         }), (0, lV.jsx)("span", {
+           className: "FeaturedSettingsEntryChevron",
+           children: "\u25be"
```

#### 48. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L543-L544` → after: `L3152-L3153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3152-L3153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3152-L3153) · [Before (L543-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L543-L544)

```diff
-       }), mI)
-     }
+       })
+     }))
```

#### 49. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L546` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3155) · [Before (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L546)

```diff
-   39018: (II, LI, eI) => {
+   13107: (VV, GV, FV) => {
```

#### 50. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L550` → after: `L3159-L3161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3159-L3161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3159-L3161) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L550)

```diff
-     var AI = eI(73);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1444);
```

#### 51. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L554-L571` → after: `L3165-L3215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3165-L3215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3165-L3215) · [Before (L554-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L554-L571)

```diff
-         attached: LI = !0,
-         onWheel: eI
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const XI = (0, AI.useRef)(eI);
-       XI.current = eI, (0, AI.useEffect)((() => {
-         if (!LI) return;
-         const eI = II.current;
- 
-         function AI(II) {
-           var LI;
-           null === (LI = XI.current) || void 0 === LI || LI.call(XI), Math.abs(II.deltaY) <= Math.abs(II.deltaX) || eI.scrollWidth <= eI.clientWidth || (II.preventDefault(), eI.scrollLeft += II.deltaY)
-         }
-         return eI.addEventListener("wheel", AI, {
-           passive: !1
-         }), () => {
-           eI.removeEventListener("wheel", AI)
- ... (2 more removed lines; see GitHub link above)
+         label: GV,
+         value: FV,
+         swatches: kV,
+         customLabel: fV,
+         onChange: KV
+       } = VV;
+       const yV = !kV.some((VV => VV.colour === FV));
+       return (0, lV.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, lV.jsx)("div", {
+           className: "SliderText",
+           children: GV
+         }), (0, lV.jsxs)("div", {
+           className: "SettingsSwatches",
+           role: "radiogroup",
+           "aria-label": GV,
+ ... (35 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L574` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3218) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L574)

```diff
-   38995: (II, LI, eI) => {
+   10440: (VV, GV, FV) => {
```

#### 53. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L576-L579` → after: `L3220-L3223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3220-L3223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3220-L3223) · [Before (L576-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L576-L579)

```diff
-       b: () => KI,
-       f: () => SI,
-       h: () => aI,
-       k: () => fI
+       d: () => gV,
+       e: () => qV,
+       g: () => YV,
+       h: () => tV
```

#### 54. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L581-L587` → after: `L3225-L3258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3225-L3258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3225-L3258) · [Before (L581-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L581-L587)

```diff
-     var AI = eI(73),
-       XI = eI(97);
-     const aI = (0, AI.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
+     var kV = FV(76),
+       iV = FV(10446),
+       lV = FV(6816),
+       fV = FV(1878),
+       KV = FV(5086),
+       yV = FV(1414),
+       IV = FV.n(yV),
+       dV = FV(21),
+       XV = FV(2208),
+       MV = FV(1863),
+       LV = FV(2423),
+       jV = FV(10435),
+       RV = FV(10465),
+       eV = FV(1444);
+ 
+     function gV(VV) {
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L589-L593` → after: `L3260-L3285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3260-L3285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3260-L3285) · [Before (L589-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L589-L593)

```diff
-         pageTabs: !1
-       }),
-       KI = (0, AI.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
+         children: [(0, eV.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, eV.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, eV.jsx)(lV.e, {
+               className: "SettingsCheckbox",
+               checked: kV,
+               disabled: yV,
+               onChange: () => {}
+             })
+           }), (0, eV.jsxs)("div", {
+             className: "CheckboxText",
+             children: [GV, iV && (0, eV.jsx)("span", {
+               onClick: VV => VV.stopPropagation(),
+               children: (0, eV.jsx)(fV.e, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (10 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L597` → after: `L3289-L3306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3289-L3306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3289-L3306) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L597)

```diff
-         children: LI
+         name: GV,
+         onChange: FV,
+         min: iV,
+         max: lV,
+         step: KV,
+         initValue: yV,
+         circleInfoText: dV,
+         format: XV,
+         formatLabel: MV = XV,
+         className: LV,
+         padStep: jV,
+         disabled: RV = !1,
+         selectableMax: gV,
+         cappedNote: YV,
+         cappedNoteOnPush: wV = !1,
+         note: oV,
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L599-L600` → after: `L3308-L3359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3308-L3359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3308-L3359) · [Before (L599-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L599-L600)

```diff
-       const eI = (0, AI.useContext)(aI).page;
-       return null === eI ? null : (0, XI.createPortal)(LI, eI)
+       const [AV, TV] = (0, kV.useState)(yV), cV = (0, kV.useRef)(yV), [pV, aV] = (0, kV.useState)(!1);
+       (0, kV.useEffect)((() => {
+         yV !== cV.current && aV(!1), cV.current = yV, TV(yV)
+       }), [yV]), (0, kV.useEffect)((() => {
+         aV(!1)
+       }), [gV]);
+       const BV = void 0 !== gV && gV < lV,
+         mV = BV ? {
+           "--slider-selectable": (gV - iV) / (lV - iV)
+         } : void 0,
+         DV = BV && YV && (!wV || pV) ? YV : oV,
+         CV = (0, eV.jsxs)("div", {
+           className: "SliderText",
+           children: [`${GV}: ${MV?MV(AV):AV}`, dV && (0, eV.jsx)(fV.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: dV
+ ... (36 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L604-L609` → after: `L3364-L3365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3364-L3365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3364-L3365) · [Before (L604-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L604-L609)

```diff
-       const LI = (0, AI.useContext)(KI);
-       (0, AI.useLayoutEffect)((() => {
-         if (II) return LI((II => II + 1)), () => {
-           LI((II => II - 1))
-         }
-       }), [II, LI])
+       var GV;
+       return (null !== (GV = String(VV).split(".")[1]) && void 0 !== GV ? GV : "").length
```

#### 59. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L621` → after: `L3370-L3385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3370-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3370-L3385) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L621)

```diff
-         icon: LI
+         value: GV,
+         min: FV,
+         max: lV,
+         step: fV,
+         onChange: KV,
+         orientation: yV,
+         reverse: IV,
+         setIsChanging: dV,
+         tooltip: XV,
+         labels: MV,
+         handleLabel: LV,
+         format: gV,
+         onChangeStart: YV,
+         onChangeComplete: OV,
+         padStep: tV,
+         disabled: qV = !1
```

#### 60. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L623-L645` → after: `L3387-L3404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3387-L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3387-L3404) · [Before (L623-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L623-L645)

```diff
-       return "string" === typeof LI ? (0, XI.jsx)(AI.d, {
-         name: LI
-       }) : (0, XI.jsx)(LI, {})
-     }
-   },
-   10203: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => aI,
-       d: () => yI
-     });
-     var AI = eI(73);
-     const XI = "data-tab-swipe-ignore",
-       aI = {
-         [XI]: ""
-       },
-       KI = 60,
- ... (7 more removed lines; see GitHub link above)
+       const AV = (0, kV.useRef)(null),
+         TV = (0, kV.useRef)(null);
+       (0, kV.useLayoutEffect)((() => {
+         var VV, GV, FV;
+         const kV = null !== (VV = null === (GV = AV.current) || void 0 === GV ? void 0 : GV.querySelector(".rangeslider")) && void 0 !== VV ? VV : null;
+         null === kV || void 0 === kV || kV.setAttribute("data-pad-slider", ""), null === kV || void 0 === kV || kV.setAttribute("data-pad-focusable", ""), null === kV || void 0 === kV || null === (FV = kV.querySelector(".rangeslider__handle")) || void 0 === FV || FV.setAttribute( … [truncated]
+       }), []), (0, kV.useLayoutEffect)((() => {
+         var VV, GV;
+         qV ? null === (VV = TV.current) || void 0 === VV || VV.setAttribute("aria-disabled", "true") : null === (GV = TV.current) || void 0 === GV || GV.removeAttribute("aria-disabled")
+       }), [qV]);
+       const cV = Math.max(oV(fV), oV(FV)),
+         pV = VV => {
+           if (VV >= lV) return lV;
+           if (VV <= FV) return FV;
+           const GV = Number((Math.round((VV - FV) / fV) * fV + FV).toFixed(cV));
+           return Math.min(lV, Math.max(FV, GV))
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L648-L649` → after: `L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3407) · [Before (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L648-L649)

```diff
-         if (!LI || null === eI) return;
-         let AI = null;
+         if (!VV) return;
```

#### 62. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L651-L658` → after: `L3409-L3425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3409-L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3409-L3425) · [Before (L651-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L651-L658)

```diff
-             AI = null;
-             const LI = II.touches[0];
-             1 !== II.touches.length || !(II.target instanceof Element) || LI.clientX < GI || LI.clientX > window.innerWidth - GI || null !== II.target.closest(uI) || (AI = {
-               x: LI.clientX,
-               y: LI.clientY,
-               time: II.timeStamp,
-               target: II.target
-             })
+           var GV;
+           wV.has(VV.key) && (null === (GV = aV.current) || void 0 === GV || GV.call(aV))
+         };
+         return VV.addEventListener("keyup", GV), () => {
+           VV.removeEventListener("keyup", GV)
+         }
+       }), []);
+       const BV = (0, kV.useRef)(null),
+         mV = (0, kV.useRef)((() => {}));
+       mV.current = () => {
+         null === dV || void 0 === dV || dV(!1), null === OV || void 0 === OV || OV()
+       }, (0, kV.useLayoutEffect)((() => {
+         const VV = BV.current,
+           GV = AV.current;
+         let FV = !1;
+         const kV = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L661-L672` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3428) · [Before (L661-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L661-L672)

```diff
-             const LI = AI;
-             if (AI = null, null === LI || II.touches.length > 0 || II.timeStamp - LI.time > fI) return;
-             const aI = II.changedTouches[0],
-               GI = aI.clientX - LI.x,
-               uI = aI.clientY - LI.y;
-             Math.abs(GI) >= KI && Math.abs(GI) >= SI * Math.abs(uI) && ! function(II, LI) {
-               for (let eI = II; null !== eI && eI !== LI; eI = eI.parentElement)
-                 if (eI.scrollWidth > eI.clientWidth + 1) {
-                   const II = getComputedStyle(eI).overflowX;
-                   if ("auto" === II || "scroll" === II) return !0
-                 } return !1
-             }(LI.target, eI) && XI.current(GI < 0 ? 1 : -1)
+             FV = Array.from(VV.touches).some((VV => VV.target instanceof Node && GV.contains(VV.target))), "touchcancel" !== VV.type || FV || kV()
```

#### 64. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L675` → after: `L3431-L3434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3431-L3434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3431-L3434) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L675)

```diff
-             AI = null
+             FV || document.hasFocus() || kV()
+           },
+           fV = VV => {
+             FV || VV.buttons !== 1 << [0, 2, 1][VV.button] || kV()
```

#### 65. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L677-L684` → after: `L3436-L3454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3436-L3454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3436-L3454) · [Before (L677-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L677-L684)

```diff
-         return eI.addEventListener("touchstart", aI, {
-           passive: !0
-         }), eI.addEventListener("touchend", yI, {
-           passive: !0
-         }), eI.addEventListener("touchcancel", TI, {
-           passive: !0
-         }), () => {
-           eI.removeEventListener("touchstart", aI), eI.removeEventListener("touchend", yI), eI.removeEventListener("touchcancel", TI)
+         return GV.addEventListener("touchstart", iV, !0), GV.addEventListener("touchend", iV, !0), GV.addEventListener("touchcancel", iV, !0), window.addEventListener("blur", lV), document.addEventListener("mousedown", fV, !0), () => {
+           GV.removeEventListener("touchstart", iV, !0), GV.removeEventListener("touchend", iV, !0), GV.removeEventListener("touchcancel", iV, !0), window.removeEventListener("blur", lV), document.removeEventListener("mousedown", fV, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const DV = (0, kV.useRef)(!1);
+       return (0, jV.f)(TV, {
+         adjust: VV => {
+           if (qV) return;
+           const kV = null !== tV && void 0 !== tV ? tV : Math.max(fV, Math.round((lV - FV) / 20 / fV) * fV),
+             iV = pV(GV + VV * kV * (IV ? -1 : 1));
+           iV !== GV && (null === YV || void 0 === YV || YV(), KV(iV), null === OV || void 0 === OV || OV())
+         },
+         setFraction: VV => {
+           if (qV) return;
+           const kV = pV(FV + (IV ? 1 - VV : VV) * (lV - FV));
+           kV !== GV && (DV.current || (DV.current = !0, null === YV || void 0 === YV || YV()), KV(kV))
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L686` → after: `L3456-L3530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3456-L3530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3456-L3530) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L686)

```diff
-       }), [II, LI])
+       }), (0, eV.jsx)("div", {
+         ref: AV,
+         style: {
+           display: "contents"
+         },
+         ...RV.d,
+         children: (0, eV.jsx)(iV.c, {
+           ref: BV,
+           value: GV,
+           min: FV,
+           max: lV,
+           step: fV,
+           onChange: (VV, GV) => {
+             if ("keydown" !== GV.type) {
+               if ("mousemove" === GV.type && 0 === GV.buttons) return void BV.current.handleEnd();
+               if (BV.current.state.limit <= 0) return
+ ... (59 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L689` → after: `L3533-L3635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3533-L3635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3533-L3635) · [Before (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L689)

```diff
-   12827: (II, LI, eI) => {
+   12776: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => gV,
+       e: () => eV,
+       h: () => dV,
+       i: () => YV,
+       j: () => wV,
+       l: () => MV
+     });
+     var kV = FV(2325),
+       iV = FV(2429);
+     const lV = VV => VV >= 56320 && VV <= 57343,
+       fV = VV => VV >= 55296 && VV <= 56319,
+       KV = (VV, GV) => GV >= 2 && lV(VV.charCodeAt(GV - 1)) && fV(VV.charCodeAt(GV - 2)) ? GV - 2 : Math.max(0, GV - 1),
+       yV = (VV, GV) => {
+         let FV;
+ ... (87 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L694-L701` → after: `L3640-L3695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3640-L3695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3640-L3695) · [Before (L694-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L694-L701)

```diff
-     var AI = eI(26),
-       XI = eI(1713),
-       aI = eI(121);
-     const KI = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+     var kV = FV(76),
+       iV = FV(1966),
+       lV = FV(2642),
+       fV = FV(1920),
+       KV = FV(1943),
+       yV = FV(1444);
+     const IV = () => {
+         const VV = (0, fV.q)();
+         if ((0, kV.useEffect)((() => {
+             (0, fV.m)()
+           }), []), !VV) return null;
+         const {
+           ControllerCategory: GV
+         } = VV;
+         return (0, yV.jsx)(KV.e, {
+           children: (0, yV.jsx)(GV, {})
+ ... (40 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L703-L706` → after: `L3697-L3713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3697-L3713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3697-L3713) · [Before (L703-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L703-L706)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       dV = (VV, GV, FV) => ({
+         bubbles: !0,
+         cancelable: !0,
+         composed: !0,
+         view: window,
+         clientX: VV.x,
+         clientY: VV.y,
+         screenX: VV.x,
+         screenY: VV.y,
+         button: GV,
+         buttons: FV,
+         pointerId: 1,
+         pointerType: "mouse",
+         isPrimary: !0
+       }),
+       XV = (VV, GV) => {
+ ... (1 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L708-L711` → after: `L3715-L3718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3715-L3718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3715-L3718) · [Before (L708-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L708-L711)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       MV = function(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const kV = 0 === FV ? 1 : 2;
+         XV(VV, new PointerEvent("pointerdown", dV(GV, FV, kV))), XV(VV, new MouseEvent("mousedown", dV(GV, FV, kV)))
```

#### 71. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L713-L716` → after: `L3720-L3722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3720-L3722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3720-L3722) · [Before (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L713-L716)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       LV = function(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         XV(VV, new PointerEvent("pointerup", dV(GV, FV, 0))), XV(VV, new MouseEvent("mouseup", dV(GV, FV, 0)))
```

#### 72. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L718-L721` → after: `L3724-L3726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3724-L3726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3724-L3726) · [Before (L718-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L718-L721)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       jV = function(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         MV(VV, GV, FV), LV(VV, GV, FV), XV(VV, 0 === FV ? new MouseEvent("click", dV(GV, 0, 0)) : new MouseEvent("contextmenu", dV(GV, 2, 0)))
```

#### 73. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L723-L726` → after: `L3728-L3767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3728-L3767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3728-L3767) · [Before (L723-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L723-L726)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       RV = function(VV, GV, FV) {
+         let {
+           leaveBelow: kV = null,
+           enterBelow: iV = null
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         if (VV !== GV) {
+           if (null !== VV && void 0 !== VV && VV.isConnected) {
+             const iV = {
+               ...dV(FV, 0, 0),
+               relatedTarget: GV
+             };
+             XV(VV, new PointerEvent("pointerout", iV)), XV(VV, new MouseEvent("mouseout", iV));
+             const lV = VV => !!GV && VV.contains(GV) || !!kV && VV.contains(kV);
+             for (let GV = VV; GV && !lV(GV); GV = GV.parentElement) XV(GV, new PointerEvent("pointerleave", {
+               ...iV,
+               bubbles: !1
+ ... (24 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L728-L731` → after: `L3769-L3770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3769-L3770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3769-L3770) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L728-L731)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       eV = VV => {
+         kV.i.wX(lV.e, VV)
```

#### 75. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L733-L736` → after: `L3772-L3776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3772-L3776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3772-L3776) · [Before (L733-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L733-L736)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       gV = VV => {
+         if (yV(VV)) return void eV(VV);
+         const GV = VV.hasAttribute("data-pad-focusable") ? VV.querySelector("a[href]") : null,
+           FV = null !== GV && void 0 !== GV ? GV : VV;
+         jV(FV, IV(FV))
```

#### 76. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L738-L752` → after: `L3778-L3783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3778-L3783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3778-L3783) · [Before (L738-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L738-L752)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
-       }
-     };
- 
-     function SI() {
-       return (0, aI.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const fI = new class {
-       constructor(II) {
-         this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(II, LI) {
+       YV = ".Dropdown-root.is-open",
+       wV = VV => {
+         const GV = VV.querySelector(".Dropdown-control");
+         return gV(GV), GV
+       },
+       oV = VV => {
```

#### 77. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L754-L763` → after: `L3785-L3794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3785-L3794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3785-L3794) · [Before (L754-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L754-L763)

```diff
-         if (!this.deps.enabled()) return;
-         const AI = KI[II],
-           XI = null !== LI && void 0 !== LI ? LI : AI.pattern;
-         if (null === XI) return void console.warn("No vibration pattern for", II);
-         const aI = this.deps.now();
-         aI - this.lastAnyAt < 40 && AI.priority < this.playingPriority || aI - (null !== (eI = this.lastAt.get(II)) && void 0 !== eI ? eI : -1 / 0) < AI.minGapMs || aI < this.playingUntil && AI.priority < this.playingPriority || (this.lastAt.set(II, aI), this.lastAnyAt = aI, this … [truncated]
-       }
-     }({
-       vibrate: II => {
-         navigator.vibrate([...II])
+         const FV = null !== (GV = VV.closest(YV)) && void 0 !== GV ? GV : VV.querySelector(YV);
+         return FV ? wV(FV) : null
+       },
+       OV = VV => {
+         for (const GV of document.querySelectorAll(YV)) GV.contains(VV) || wV(GV)
+       },
+       tV = VV => null !== VV.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       qV = VV => {
+         const GV = VV ? document.elementFromPoint(VV.x, VV.y) : null;
+         return !(null === GV || void 0 === GV || !GV.closest("[data-pad-repeat]"))
```

#### 78. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L765-L767` → after: `L3796-L3807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3796-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3796-L3807) · [Before (L765-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L765-L767)

```diff
-       now: () => performance.now(),
-       enabled: () => SI() && AI.e.get("isTouchScreen") && AI.e.get("clientEscMenuOptions").vibration && !(0, XI.g)()
-     })
+       AV = VV => {
+         var GV;
+         return null !== (GV = [...VV.querySelectorAll("[data-pad-back]")].find(KV.p)) && void 0 !== GV ? GV : null
+       },
+       TV = VV => {
+         const GV = AV(VV);
+         return !!GV && (gV(GV), !0)
+       },
+       cV = VV => {
+         var GV, FV, kV, iV;
+         return null !== (GV = null !== (FV = null !== (kV = VV.getAttribute("data-pad-key")) && void 0 !== kV ? kV : VV.getAttribute("href")) && void 0 !== FV ? FV : null === (iV = VV.querySelector("a[href]")) || void 0 === iV ? void 0 : iV.getAttribute("href")) && void 0 !== GV  … [truncated]
+       }
```

#### 79. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L769` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3809) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L769)

```diff
-   39339: (II, LI, eI) => {
+   10435: (VV, GV, FV) => {
```

#### 80. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L771` → after: `L3811-L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3811-L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3811-L3812) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L771)

```diff
-       d: () => AI
+       e: () => lV,
+       f: () => fV
```

#### 81. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L773` → after: `L3814-L3838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3814-L3838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/208.js#L3814-L3838) · [Before (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/208.js#L773)

```diff
-     const AI = 10
+     var kV = FV(76);
+     const iV = new WeakMap,
+       lV = VV => {
+         var GV;
+         const FV = VV.closest("[data-pad-slider]");
+         return FV && null !== (GV = iV.get(FV)) && void 0 !== GV ? GV : null
+       },
+       fV = (VV, GV) => {
+         const FV = (0, kV.useRef)(GV);
+         FV.current = GV, (0, kV.useEffect)((() => {
+           if (VV.current) return ((VV, GV) => (iV.set(VV, GV), () => {
+             iV.get(VV) === GV && iV.delete(VV)
+           }))(VV.current, {
+             adjust: VV => {
+               FV.current.adjust(VV)
+             },
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209];
+ export const ids = [209, 292];
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4-L12` → after: `L4-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/209.js#L4-L773) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/209.js#L4-L12)

```diff
-   10209: (II, LI, eI) => {
-     eI.d(LI, {
-       encodeBinaryMessageWithMetricsCookies: () => XI
-     });
-     var AI = eI(3333);
- 
-     function XI(II) {
-       return AI.i.toBuffer(II)
-     }
+   41930: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => eV,
+       g: () => LV,
+       i: () => RV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(4497),
+       fV = FV(41940),
+       KV = FV(41970),
+       yV = FV(1565),
+       IV = FV(41933),
+       dV = FV(41961),
+       XV = FV(1444);
+ 
+ ... (754 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/210.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/210.js#L4-L8)

```diff
-   10242: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       BloxdDiscordSDK: () => JI,
-       DiscordLoginCancelledError: () => cI,
-       discordPopupTimeoutMs: () => vI
+   10470: (VV, GV, FV) => {
+     FV.d(GV, {
+       encodeBinaryMessageWithMetricsCookies: () => iV
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/210.js#L8) · [Before (L10-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/210.js#L10-L141)

```diff
-     var AI = eI(707),
-       XI = eI(426),
-       aI = eI(1374),
-       KI = eI(1386),
-       SI = eI.n(KI),
-       fI = eI(1451),
-       GI = eI(42),
-       uI = eI(725),
-       yI = eI(2425),
-       TI = eI(1736),
-       HI = eI(1454);
-     const vI = 6e5;
-     class cI extends Error {
-       constructor() {
-         super(...arguments), this.name = aI.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var kV = FV(3447);
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/210.js#L11) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/210.js#L144)

```diff
-       return II instanceof AI.d && 435 === II.httpCode && !(0, yI.e)(II)
+       return kV.j.toBuffer(VV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/211.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/211.js#L4-L7)

```diff
-   10254: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => KI,
-       d: () => SI
+   10496: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       BloxdDiscordSDK: () => eV,
+       DiscordLoginCancelledError: () => RV,
+       discordPopupTimeoutMs: () => jV
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L9-L14` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L10-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/211.js#L10-L140) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/211.js#L9-L14)

```diff
-     var AI = eI(121);
-     const XI = "AW-16469618203",
-       aI = !(0, AI.isMobileApp)();
- 
-     function KI() {
-       aI && window.gtag("config", XI)
+     var kV = FV(453),
+       iV = FV(790),
+       lV = FV(1475),
+       fV = FV(1493),
+       KV = FV.n(fV),
+       yV = FV(1572),
+       IV = FV(36),
+       dV = FV(472),
+       XV = FV(2546),
+       MV = FV(1863),
+       LV = FV(1578);
+     const jV = 6e5;
+     class RV extends Error {
+       constructor() {
+         super(...arguments), this.name = lV.discordLoginCancelledErrorName
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L17-L180` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/211.js#L143-L144) · [Before (L17-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/211.js#L17-L180)

```diff
-     function SI() {
-       aI && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${XI}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10246: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       BloxdFirebaseSdk: () => HI
-     });
-     var AI = eI(1160),
-       XI = eI(5639),
-       aI = eI(10254),
-       KI = eI(131),
-       SI = eI(121),
-       fI = eI(2225),
- ... (148 more removed lines; see GitHub link above)
+     function gV(VV) {
+       return VV instanceof kV.e && 435 === VV.httpCode && !(0, XV.c)(VV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L4-L23) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L4)

```diff
-   10263: (II, LI, eI) => {
+   10505: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       e: () => KV
+     });
+     var kV = FV(116);
+     const iV = "AW-16469618203",
+       lV = !(0, kV.isMobileApp)();
+ 
+     function fV() {
+       lV && window.gtag("config", iV)
+     }
+ 
+     function KV() {
+       lV && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L25) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => wI
+       BloxdFirebaseSdk: () => LV
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L8-L18` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L27-L33) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L8-L18)

```diff
-     var AI = eI(10265),
-       XI = eI(426),
-       aI = eI(725),
-       KI = eI(2294),
-       SI = eI(1713),
-       fI = eI(26),
-       GI = eI(1454),
-       uI = eI(146),
-       yI = eI(1438),
-       TI = eI(1493),
-       HI = eI(3030);
+     var kV = FV(1227),
+       iV = FV(5778),
+       lV = FV(10505),
+       fV = FV(130),
+       KV = FV(116),
+       yV = FV(2366),
+       IV = FV(2877);
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L20-L92` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L35-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L35-L43) · [Before (L20-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L20-L92)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (57 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var XV = FV(2461),
+       MV = FV(2394);
```

#### 5. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L94-L102` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L45-L46) · [Before (L94-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L94-L102)

```diff
-       constructor(II, LI, eI) {
-         this.fetchCount = II, this.subscribeToCount = LI, this.onChange = eI, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((II => {
-           this.set(II)
-         })).catch((II => {
-           console.error("Failed to follow the Discord Activity's participants:", II)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L104-L105` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L48) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L104-L105)

```diff
-           const II = await this.fetchCount();
-           null === this.count && (this.count = II)
+           return await LV.setupInternal()
```

#### 7. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L107` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L50) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", II)
+           return console.error("Failed to setup Firebase SDK:", VV), null
```

#### 8. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L110-L133` → after: `L53-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L53-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L53-L107) · [Before (L110-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(II) {
-         II !== this.count && (this.count = II, this.onChange())
-       }
-     }
-     var pI = eI(2432);
-     class zI {
-       constructor(II) {
-         this.discordSdk = II
-       }
-       async getSkus() {
-         const {
-           skus: II
-         } = await (0, pI.d)("getSkus", this.discordSdk.commands.getSkus()), LI = TI.i.get().getCurrentLanguageCode();
- ... (8 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const VV = await Promise.all([FV.e(338), FV.e(337)]).then((() => FV(43882))),
+           GV = await Promise.all([FV.e(338), FV.e(339)]).then((() => FV(43918))),
+           jV = await Promise.all([FV.e(338), FV.e(340)]).then((() => FV(43925))),
+           RV = VV.initializeApp({
+             ...dV,
+             measurementId: iV.bloxdGa4MeasurementId
+           });
+         (0, iV.setUpGtag)(), window.gtag("config", iV.bloxdGa4MeasurementId), (0, iV.markBloxdGa4Configured)(), (0, lV.d)();
+         const eV = GV.getAnalytics(RV),
+           gV = {
+             portal: fV.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         GV.setUserProperties(eV, gV);
+         const YV = jV.initializeAuth(RV, {
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L135-L155` → after: `L109-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L109-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L109-L128) · [Before (L135-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L135-L155)

```diff
-         }))
-       }
-       async getEntitlements() {
-         return (await (0, pI.d)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
-       }
-       startPurchase(II) {
-         return (0, pI.d)("startPurchase", this.discordSdk.commands.startPurchase({
-           sku_id: II
-         }))
-       }
-       async onEntitlementCreated(II) {
-         const LI = LI => {
-           let {
-             entitlement: eI
-           } = LI;
-           II(eI)
- ... (5 more removed lines; see GitHub link above)
+           onIdTokenChanged(VV) {
+             jV.onIdTokenChanged(YV, VV)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(VV) {
+             var GV;
+             const FV = await jV.signInWithPopup(YV, tV[VV]);
+             return null !== (GV = null === FV || void 0 === FV ? void 0 : FV.user) && void 0 !== GV ? GV : null
+           }
+           async getCurrentUser(VV) {
+             return await qV(VV)
+           }
+           async getCurrentUserEmail(VV) {
+             return await AV(VV)
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L157-L202` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L130-L136) · [Before (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L157-L202)

```diff
-       }
-     }
-     var dI = function(II) {
-         return II.APPLICATION_COMMANDS = "applications.commands", II.IDENTIFY = "identify", II.GUILDS = "guilds", II.READ_DM_CHANNELS = "dm_channels.read", II.WRITE_ACTIVITIES = "rpc.activities.write", II
-       }(dI || {}),
-       CI = function(II) {
-         return II[II.PLAYING = 0] = "PLAYING", II
-       }(CI || {});
-     class wI {
-       constructor(II) {
-         this.discordSdk = II, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new hI((async () => {
-           const {
-             participants: II
-           } = await (0, pI.d)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return II.length
-         }), (II => (0, pI.d)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (LI => {
- ... (30 more removed lines; see GitHub link above)
+         async function cV(VV, GV) {
+           const FV = await yV.appBridge.request(`${VV}.${GV}`, {});
+           if (null === FV) return null;
+           const kV = "google" === VV ? jV.GoogleAuthProvider.credential(FV.idToken) : oV.credential({
+             idToken: FV.idToken
+           });
+           return (await jV.signInWithCredential(YV, kV)).user
```

#### 11. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L204-L242` → after: `L138-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L138-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L138-L155) · [Before (L204-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(II) {
-         const LI = ++this.activityUpdateId,
-           {
-             primary: eI,
-             secondary: AI
-           } = "homePage" === II ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await JI();
-         var XI, aI;
-         LI === this.activityUpdateId && (this.presence = {
-           details: eI,
-           state: AI,
-           partyCap: (XI = "homePage" === II, aI = (0, SI.j)((0, SI.d)()), XI || aI ? BI.e : null)
-         }, await this.sendPresence())
- ... (23 more removed lines; see GitHub link above)
+         class pV extends LV {
+           setUserProperties(VV) {
+             GV.setUserProperties(eV, VV)
+           }
+           onIdTokenChanged(VV) {
+             jV.onIdTokenChanged(YV, VV)
+           }
+           canSignIn(VV) {
+             return null !== (0, IV.c)(VV)
+           }
+           async signInWithPopup(VV) {
+             const GV = (0, IV.c)(VV);
+             if (null === GV) return console.warn(`The app can't sign in with ${VV}; check canSignIn first`), null;
+             try {
+               return await cV(GV, "signIn")
+             } catch (FV) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L245-L253` → after: `L158-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L158-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L158-L177) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L245-L253)

```diff
-         })).catch((LI => {
-           console.error(`Failed to update Discord activity rich presence with description="${II}":`, LI)
-         }))
-       }
-       async invite(II, LI) {
-         try {
-           return await (0, pI.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (AI) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", AI)
+           async getCurrentUser(VV) {
+             const GV = await qV(VV);
+             if (null !== GV) return GV;
+             const FV = (0, IV.c)(VV);
+             if (null === FV) return null;
+             try {
+               return await cV(FV, "getCurrentUser")
+             } catch (kV) {
+               return console.error(`Failed to get the current ${VV} user from the app:`, kV), null
+             }
+           }
+           async getCurrentUserEmail(VV) {
+             return await AV(VV)
+           }
+           async signOut(VV) {
+             const GV = (0, IV.c)(VV);
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L255-L388` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/212.js#L179) · [Before (L255-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/212.js#L255-L388)

```diff
-         const {
-           success: eI
-         } = await (0, pI.d)("shareLink", this.discordSdk.commands.shareLink({
-           message: LI,
-           custom_id: null !== II && void 0 !== II ? II : void 0
-         }));
-         return eI ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: II,
-           guildId: LI
-         } = this.getCurrentChannelAndGuild();
- ... (118 more removed lines; see GitHub link above)
+         return (0, KV.isMobileApp)() ? (await yV.appBridge.ready, new pV) : new TV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L4-L11)

```diff
-   10265: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => Ma,
-       c: () => ke,
-       e: () => cK,
-       h: () => ge
-     });
-     var AI = {};
+   10512: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L6-L49) · [Before (L13-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L13-L200)

```diff
-       e: () => jA,
-       m: () => VA,
-       i: () => iA,
-       n: () => sA,
-       q: () => UA,
-       u: () => GX,
-       x: () => nA,
-       v: () => DA,
-       B: () => TX,
-       F: () => AX,
-       G: () => yX,
-       K: () => WA,
-       O: () => FA,
-       S: () => aX,
-       U: () => fX,
-       V: () => uX,
- ... (172 more removed lines; see GitHub link above)
+       BloxdDiscordActivitySdk: () => qV
+     });
+     var kV = FV(10517),
+       iV = FV(790),
+       lV = FV(472),
+       fV = FV(2423),
+       KV = FV(1837),
+       yV = FV(21),
+       IV = FV(1578),
+       dV = FV(146),
+       XV = FV(1565),
+       MV = FV(1623),
+       LV = FV(3122);
+     const jV = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L51-L55) · [Before (L202-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L202-L344)

```diff
-       vI = fI.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class cI extends Error {
-       constructor(II) {
-         var LI;
-         super(), LI = this, this.issues = [], this.addIssue = II => {
-           this.issues = [...this.issues, II]
-         }, this.addIssues = function() {
-           let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           LI.issues = [...LI.issues, ...II]
-         };
-         const eI = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, eI) : this.__proto__ = eI, this.name = "ZodError", this.issues = II
-       }
-       get errors() {
-         return this.issues
-       }
- ... (127 more removed lines; see GitHub link above)
+       RV = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 4. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L57-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L57-L82) · [Before (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L346-L349)

```diff
-       if (void 0 !== XI.message) return {
-         ...XI,
-         path: aI,
-         message: XI.message
+     async function eV() {
+       const VV = (0, KV.b)(),
+         {
+           verb: GV,
+           title: FV
+         } = await async function(VV) {
+           var GV;
+           const FV = "Playing";
+           if ((0, lV.E)(VV)) return {
+             verb: FV,
+             title: "Bloxd"
+           };
+           const kV = (0, dV.q)(VV);
+           var iV;
+           if (null !== kV) return {
+             verb: null !== (iV = RV[VV]) && void 0 !== iV ? iV : jV[kV.type],
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L84-L89) · [Before (L351-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L351-L360)

```diff
-       let SI = "";
-       const fI = AI.filter((II => !!II)).slice().reverse();
-       for (const GI of fI) SI = GI(KI, {
-         data: LI,
-         defaultError: SI
-       }).message;
-       return {
-         ...XI,
-         path: aI,
-         message: SI
+       const kV = `${GV} in ${FV}`;
+       return (0, lV.E)(VV.lobbyName) ? {
+         primary: kV
+       } : {
+         primary: kV,
+         secondary: `Lobby ${VV.lobbyName}`
```

#### 6. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L94-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L94-L107) · [Before (L375-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       mD() {
-         "valid" === this.value && (this.value = "mD")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(II, LI) {
-         const eI = [];
-         for (const AI of LI) {
-           if ("aborted" === AI.status) return CI;
-           "mD" === AI.status && II.mD(), eI.push(AI.value)
-         }
-         return {
- ... (2 more removed lines; see GitHub link above)
+       constructor(VV, GV, FV) {
+         this.fetchCount = VV, this.subscribeToCount = GV, this.onChange = FV, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((VV => {
+           this.set(VV)
+         })).catch((VV => {
+           console.error("Failed to follow the Discord Activity's participants:", VV)
+         }));
+         try {
+           const VV = await this.fetchCount();
+           null === this.count && (this.count = VV)
+         } catch (VV) {
+           console.error("Failed to get the Discord Activity's participants:", VV)
```

#### 7. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L110-L111) · [Before (L395-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L395-L405)

```diff
-       static async mergeObjectAsync(II, LI) {
-         const eI = [];
-         for (const AI of LI) {
-           const II = await AI.key,
-             LI = await AI.value;
-           eI.push({
-             key: II,
-             value: LI
-           })
-         }
-         return dI.mergeObjectSync(II, eI)
+       getCount() {
+         return this.count
```

#### 8. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L113-L114) · [Before (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L407-L421)

```diff
-       static mergeObjectSync(II, LI) {
-         const eI = {};
-         for (const AI of LI) {
-           const {
-             key: LI,
-             value: XI
-           } = AI;
-           if ("aborted" === LI.status) return CI;
-           if ("aborted" === XI.status) return CI;
-           "mD" === LI.status && II.mD(), "mD" === XI.status && II.mD(), "__proto__" === LI.value || "undefined" === typeof XI.value && !AI.alwaysSet || (eI[LI.value] = XI.value)
-         }
-         return {
-           status: II.value,
-           value: eI
-         }
+       set(VV) {
+         VV !== this.count && (this.count = VV, this.onChange())
```

#### 9. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L117) · [Before (L424-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L424-L455)

```diff
-     const CI = Object.freeze({
-         status: "aborted"
-       }),
-       wI = II => ({
-         status: "mD",
-         value: II
-       }),
-       mI = II => ({
-         status: "valid",
-         value: II
-       }),
-       UI = II => "aborted" === II.status,
-       sI = II => "mD" === II.status,
-       WI = II => "valid" === II.status,
-       FI = II => "undefined" !== typeof Promise && II instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var wV = FV(2551);
```

#### 10. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L119-L120) · [Before (L457-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L457-L476)

```diff
-       constructor(II, LI, eI, AI) {
-         this._cachedPath = [], this.parent = II, this.data = LI, this._path = eI, this._key = AI
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const ZI = (II, LI) => {
-       if (WI(LI)) return {
-         success: !0,
-         data: LI.value
-       };
-       if (!II.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(VV) {
+         this.discordSdk = VV
```

#### 11. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L122-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L122-L129) · [Before (L478-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L478-L497)

```diff
-     };
- 
-     function jI(II) {
-       if (!II) return {};
-       const {
-         errorMap: LI,
-         invalid_type_error: eI,
-         required_error: AI,
-         description: XI
-       } = II;
-       if (LI && (eI || AI)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (LI) return {
-         errorMap: LI,
-         description: XI
-       };
-       return {
- ... (4 more removed lines; see GitHub link above)
+       async getSkus() {
+         const {
+           skus: VV
+         } = await (0, wV.h)("getSkus", this.discordSdk.commands.getSkus()), GV = MV.f.get().getCurrentLanguageCode();
+         return VV.map((VV => {
+           let {
+             id: FV,
+             price: iV
```

#### 12. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L131-L133) · [Before (L499-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L499-L506)

```diff
-           return "invalid_enum_value" === LI.code ? {
-             message: null !== SI && void 0 !== SI ? SI : XI.defaultError
-           } : "undefined" === typeof XI.data ? {
-             message: null !== (aI = null !== SI && void 0 !== SI ? SI : AI) && void 0 !== aI ? aI : XI.defaultError
-           } : "invalid_type" !== LI.code ? {
-             message: XI.defaultError
-           } : {
-             message: null !== (KI = null !== SI && void 0 !== SI ? SI : eI) && void 0 !== KI ? KI : XI.defaultError
+           return {
+             id: FV,
+             displayPrice: kV.g.formatPrice(iV, GV)
```

#### 13. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L135) · [Before (L508-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L508-L514)

```diff
-         },
-         description: XI
-       }
-     }
-     class QI {
-       constructor(II) {
-         this.spa = this.safeParseAsync, this._def = II, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L137-L138) · [Before (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, wV.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L140-L143) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L519-L520)

```diff
-       _getType(II) {
-         return HI(II.data)
+       startPurchase(VV) {
+         return (0, wV.h)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: VV
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L145-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L145-L155) · [Before (L522-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L522-L529)

```diff
-       _getOrReturnCtx(II, LI) {
-         return LI || {
-           common: II.parent.common,
-           data: II.data,
-           parsedType: HI(II.data),
-           schemaErrorMap: this._def.errorMap,
-           path: II.path,
-           parent: II.parent
+       async onEntitlementCreated(VV) {
+         const GV = GV => {
+           let {
+             entitlement: FV
+           } = GV;
+           VV(FV)
+         };
+         return await (0, wV.h)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", GV)), () => {
+           (0, wV.h)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", GV)).catch((VV => {
+             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", VV)
+           }))
```

#### 17. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L158-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L158-L202) · [Before (L532-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L532-L542)

```diff
-       _processInputParams(II) {
-         return {
-           status: new dI,
-           ctx: {
-             common: II.parent.common,
-             data: II.data,
-             parsedType: HI(II.data),
-             schemaErrorMap: this._def.errorMap,
-             path: II.path,
-             parent: II.parent
-           }
+     }
+     var OV = function(VV) {
+         return VV.APPLICATION_COMMANDS = "applications.commands", VV.IDENTIFY = "identify", VV.GUILDS = "guilds", VV.READ_DM_CHANNELS = "dm_channels.read", VV.WRITE_ACTIVITIES = "rpc.activities.write", VV
+       }(OV || {}),
+       tV = function(VV) {
+         return VV[VV.PLAYING = 0] = "PLAYING", VV
+       }(tV || {});
+     class qV {
+       constructor(VV) {
+         this.discordSdk = VV, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new YV((async () => {
+           const {
+             participants: VV
+           } = await (0, wV.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return VV.length
+         }), (VV => (0, wV.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (GV => {
+           let {
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L205-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L205-L236) · [Before (L545-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L545-L565)

```diff
-       _parseSync(II) {
-         const LI = this._parse(II);
-         if (FI(LI)) throw new Error("Synchronous parse encountered promise.");
-         return LI
-       }
-       _parseAsync(II) {
-         const LI = this._parse(II);
-         return Promise.resolve(LI)
-       }
-       parse(II, LI) {
-         const eI = this.safeParse(II, LI);
-         if (eI.success) return eI.data;
-         throw eI.error
-       }
-       safeParse(II, LI) {
-         var eI;
- ... (5 more removed lines; see GitHub link above)
+       async updateActivityDescription(VV) {
+         const GV = ++this.activityUpdateId,
+           {
+             primary: FV,
+             secondary: kV
+           } = "homePage" === VV ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await eV();
+         var iV, lV;
+         GV === this.activityUpdateId && (this.presence = {
+           details: FV,
+           state: kV,
+           partyCap: (iV = "homePage" === VV, lV = (0, KV.e)((0, KV.b)()), iV || lV ? gV.c : null)
+         }, await this.sendPresence())
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L238-L239) · [Before (L567-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L567-L590)

```diff
-             path: (null === LI || void 0 === LI ? void 0 : LI.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: II,
-             parsedType: HI(II)
-           },
-           XI = this._parseSync({
-             data: II,
-             path: AI.path,
-             parent: AI
-           });
-         return ZI(AI, XI)
-       }
-       async parseAsync(II, LI) {
-         const eI = await this.safeParseAsync(II, LI);
-         if (eI.success) return eI.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L241-L243) · [Before (L592-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L592-L663)

```diff
-             path: (null === LI || void 0 === LI ? void 0 : LI.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: II,
-             parsedType: HI(II)
-           },
-           AI = this._parse({
-             data: II,
-             path: eI.path,
-             parent: eI
-           }),
-           XI = await (FI(AI) ? AI : Promise.resolve(AI));
-         return ZI(eI, XI)
-       }
-       refine(II, LI) {
-         const eI = II => "string" === typeof LI || "undefined" === typeof LI ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === kV ? void 0 : {
+               size: kV
+             }
```

#### 21. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L245-L247) · [Before (L665-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L665-L707)

```diff
-         })
-       }
-       default (II) {
-         const LI = "function" === typeof II ? II : () => II;
-         return new QL({
-           ...jI(this._def),
-           innerType: this,
-           defaultValue: LI,
-           typeName: tL.ZodDefault
-         })
-       }
-       brand() {
-         return new xL({
-           typeName: tL.ZodBranded,
-           type: this,
-           ...jI(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((GV => {
+           console.error(`Failed to update Discord activity rich presence with description="${VV}":`, GV)
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L249-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L249-L251) · [Before (L709-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L709-L822)

```diff
-     }
-     const iI = /^c[^\s-]{8,}$/i,
-       VI = /^[0-9a-z]+$/,
-       EI = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       xI = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       YI = /^[a-z0-9_-]{21}$/i,
-       rI = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       RI = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let qI;
-     const tI = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       gI = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       PI = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       bI = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       kI = new RegExp(`^${bI}$`);
- 
-     function oI(II) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(VV, GV) {
+         try {
+           return await (0, wV.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L253) · [Before (L824-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L824-L894)

```diff
-           eI = this._getOrReturnCtx(II, eI), zI(eI, {
-             validation: "url",
-             code: vI.invalid_string,
-             message: XI.message
-           }), LI.mD()
-         } else if ("regex" === XI.kind) {
-           XI.regex.lastIndex = 0;
-           XI.regex.test(II.data) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
-             validation: "regex",
-             code: vI.invalid_string,
-             message: XI.message
-           }), LI.mD())
-         } else if ("trim" === XI.kind) II.data = II.data.trim();
-         else if ("includes" === XI.kind) II.data.includes(XI.value, XI.position) || (eI = this._getOrReturnCtx(II, eI), zI(eI, {
-           code: vI.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", kV)
```

#### 24. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L263-L264) · [Before (L897-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L897-L1157)

```diff
-       _regex(II, LI, eI) {
-         return this.refinement((LI => II.test(LI)), {
-           validation: LI,
-           code: vI.invalid_string,
-           ...DI.errToObj(eI)
-         })
-       }
-       _addCheck(II) {
-         return new eL({
-           ...this._def,
-           checks: [...this._def.checks, II]
-         })
-       }
-       email(II) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L266-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L266-L281) · [Before (L1159-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1159-L1167)

```diff
-       _parse(II) {
-         this._def.coerce && (II.data = Number(II.data));
-         if (this._getType(II) !== TI.number) {
-           const LI = this._getOrReturnCtx(II);
-           return zI(LI, {
-             code: vI.invalid_type,
-             expected: TI.number,
-             received: LI.parsedType
-           }), CI
+       getCurrentChannelType() {
+         const {
+           channelId: VV,
+           guildId: GV
+         } = this.getCurrentChannelAndGuild();
+         return null !== GV ? iV.e.GUILD : null !== VV ? iV.e.DM : null
+       }
+       getRequiredScopeForCurrentChannel() {
+         const VV = this.getCurrentChannelType(),
+           GV = [OV.APPLICATION_COMMANDS, OV.IDENTIFY, OV.GUILDS, OV.WRITE_ACTIVITIES];
+         switch (VV) {
+           case iV.e.DM:
+           case iV.e.GUILD:
+             return [...GV];
+           default:
+             throw new Error(`Unknown Discord channel type: ${VV}`)
```

#### 26. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L283-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L283-L288) · [Before (L1169-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1169-L1203)

```diff
-         let LI;
-         const eI = new dI;
-         for (const AI of this._def.checks)
-           if ("int" === AI.kind) fI.isInteger(II.data) || (LI = this._getOrReturnCtx(II, LI), zI(LI, {
-             code: vI.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: AI.message
-           }), eI.mD());
-           else if ("min" === AI.kind) {
-           (AI.inclusive ? II.data < AI.value : II.data <= AI.value) && (LI = this._getOrReturnCtx(II, LI), zI(LI, {
-             code: vI.too_small,
-             minimum: AI.value,
-             type: "number",
-             inclusive: AI.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: VV,
+           guildId: GV
+         } = this.discordSdk;
```

#### 27. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L290-L291) · [Before (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1205-L1206)

```diff
-           status: eI.value,
-           value: II.data
+           channelId: null !== VV && void 0 !== VV ? VV : null,
+           guildId: null !== GV && void 0 !== GV ? GV : null
```

#### 28. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L294-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L294-L305) · [Before (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1209-L1210)

```diff
-       gte(II, LI) {
-         return this.setLimit("min", II, !0, DI.toString(LI))
+       async askDiscordUserForAuthorization() {
+         const VV = this.getRequiredScopeForCurrentChannel(),
+           {
+             code: GV
+           } = await (0, wV.h)("authorize", this.discordSdk.commands.authorize({
+             client_id: IV.d.discordClientID,
+             response_type: "code",
+             state: "",
+             prompt: "none",
+             scope: VV
+           }));
+         return GV
```

#### 29. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L307-L308) · [Before (L1212-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1212-L1213)

```diff
-       gt(II, LI) {
-         return this.setLimit("min", II, !1, DI.toString(LI))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L310-L311) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1215-L1216)

```diff
-       lte(II, LI) {
-         return this.setLimit("max", II, !0, DI.toString(LI))
+       setCachedAccessToken(VV) {
+         this.cachedAccessToken = VV
```

#### 31. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L313-L314) · [Before (L1218-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1218-L1219)

```diff
-       lt(II, LI) {
-         return this.setLimit("max", II, !1, DI.toString(LI))
+       isAuthenticatedWith(VV) {
+         return this.authenticatedAccessToken === VV
```

#### 32. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1221-L1230` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L316-L317) · [Before (L1221-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1221-L1230)

```diff
-       setLimit(II, LI, eI, AI) {
-         return new XL({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: II,
-             value: LI,
-             inclusive: eI,
-             message: DI.toString(AI)
-           }]
-         })
+       registerGuild(VV, GV) {
+         this.guildNameCache[VV] = GV
```

#### 33. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1232-L1236` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L319-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L319-L324) · [Before (L1232-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1232-L1236)

```diff
-       _addCheck(II) {
-         return new XL({
-           ...this._def,
-           checks: [...this._def.checks, II]
-         })
+       async authenticate(VV) {
+         await (0, wV.h)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: VV
+         }));
+         const GV = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = VV, GV && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1238-L1242` → after: `L326-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L326-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L326-L334) · [Before (L1238-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1238-L1242)

```diff
-       int(II) {
-         return this._addCheck({
-           kind: "int",
-           message: DI.toString(II)
-         })
+       async getUserLocale() {
+         try {
+           const {
+             locale: VV
+           } = await (0, wV.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return VV
+         } catch (VV) {
+           return console.error("Failed to get user locale from Discord:", VV), null
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1244-L1250` → after: `L336-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L336-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L336-L339) · [Before (L1244-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1244-L1250)

```diff
-       positive(II) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: DI.toString(II)
-         })
+       async getChannelName(VV) {
+         return (0, wV.h)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: VV
+         })).then((VV => VV.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1252-L1257` → after: `L341-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L341-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L341-L346) · [Before (L1252-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1252-L1257)

```diff
-       negative(II) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: DI.toString(II)
+       async getDiscordContextFromChannelId(VV) {
+         const GV = await this.getChannelName(VV);
+         return iV.i.from({
+           type: iV.e.DM,
+           channelId: VV,
+           channelName: GV
```

#### 37. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1260-L1265` → after: `L349-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L349-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L349-L354) · [Before (L1260-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1260-L1265)

```diff
-       nonpositive(II) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: DI.toString(II)
+       getDiscordContextFromGuildId(VV) {
+         const GV = this.guildNameCache[VV];
+         return (0, lV.E)(GV) ? null : iV.g.from({
+           type: iV.e.GUILD,
+           guildId: VV,
+           guildName: GV
```

#### 38. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1268-L1274` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L357-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L357-L367) · [Before (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1268-L1274)

```diff
-       nonnegative(II) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: DI.toString(II)
-         })
+       async getCurrentDiscordContext() {
+         const {
+           channelId: VV,
+           guildId: GV
+         } = this.getCurrentChannelAndGuild();
+         return null !== GV ? this.getDiscordContextFromGuildId(GV) : null !== VV ? this.getDiscordContextFromChannelId(VV) : null
+       }
+       async openExternalLink(VV) {
+         await (0, wV.h)("openExternalLink", this.discordSdk.commands.openExternalLink({
+           url: VV
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1276-L1281` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L369-L370) · [Before (L1276-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1276-L1281)

```diff
-       multipleOf(II, LI) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: II,
-           message: DI.toString(LI)
-         })
+       exit(VV) {
+         console.log("Exiting Discord Activity:", VV), this.discordSdk.close(kV.k.CLOSE_NORMAL, VV)
```

#### 40. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1283-L1287` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L372-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L372-L373) · [Before (L1283-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1283-L1287)

```diff
-       finite(II) {
-         return this._addCheck({
-           kind: "finite",
-           message: DI.toString(II)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === kV.c.MOBILE
```

#### 41. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1289-L1299` → after: `L375-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L375-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/213.js#L375-L387) · [Before (L1289-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/213.js#L1289-L1299)

```diff
-       safe(II) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: DI.toString(II)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: DI.toString(II)
+       applyDiscordSafeAreaNotch() {
+         const VV = getComputedStyle(document.documentElement),
+           GV = (GV, FV) => {
+             const kV = parseFloat(VV.getPropertyValue(`--discord-safe-area-inset-${GV}`));
+             return isNaN(kV) || 0 === FV ? 0 : kV / FV * 100
+           };
+         yV.e.set({
+           notchSize: {
+             top: GV("top", window.innerHeight),
+             right: Math.max(GV("right", window.innerWidth), 7),
+             bottom: 0,
+             left: GV("left", window.innerWidth)
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L4)

```diff
-   10271: (II, LI, eI) => {
+   10517: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => ul,
+       c: () => hF,
+       g: () => wf,
+       k: () => NF
+     });
+     var kV = {};
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6-L7` → after: `L13-L5253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L13-L5253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L13-L5253) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => yI,
-       MsnSdkAdaptor: () => cI
+       e: () => rk,
+       j: () => vk,
+       i: () => Wk,
+       k: () => pk,
+       o: () => ck,
+       q: () => di,
+       t: () => Dk,
+       s: () => Ck,
+       u: () => Li,
+       v: () => ii,
+       w: () => Mi,
+       z: () => ak,
+       D: () => Bk,
+       F: () => fi,
+       I: () => Ii,
+       K: () => Xi,
+ ... (5225 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L9-L15` → after: `L5255-L5264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5255-L5264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5255-L5264) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L9-L15)

```diff
-     var AI = eI(1704),
-       XI = eI(1420),
-       aI = eI(6325),
-       KI = eI(725),
-       SI = eI(2271);
-     const fI = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let GI = null;
+     const ni = IF({
+         code: zG(),
+         message: NG().optional()
+       }),
+       xi = IF({
+         evt: NG().nullable(),
+         nonce: NG().nullable(),
+         data: lF().nullable(),
+         cmd: NG()
+       }).passthrough();
```

#### 4. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L17-L21` → after: `L5266-L5425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5266-L5425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5266-L5425) · [Before (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L17-L21)

```diff
-     function uI() {
-       return GI ??= async function() {
-         await (0, XI.b)(fI, {}, !1);
-         for (let II = 0; II < 50 && !window.$msstart; II++) await (0, KI.L)(100)
-       }(), GI
+     function si(VV) {
+       const GV = xi.parse(VV);
+       return null != GV.evt ? GV.evt === ji ? gi.parse(GV) : function(VV) {
+         const GV = VV.evt;
+         if (!(GV in Ri)) throw new Error(`Unrecognized event type ${VV.evt}`);
+         return oi[GV].payload.parse(VV)
+       }(wi.parse(GV)) : function(VV) {
+         return Object.assign(Object.assign({}, VV), {
+           data: Hi(VV)
+         })
+       }(Pi.passthrough().parse(GV))
+     }
+ 
+     function Ni(VV, GV, FV) {
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const iV = ak.extend({
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L24-L30` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5433-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5433-L5558) · [Before (L24-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L24-L30)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, SI.b)()) return new yI;
-         try {
-           await Promise.race([uI(), (0, KI.L)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+       getTransfer(VV) {
+         var GV;
+         switch (VV.cmd) {
+           case pk.SUBSCRIBE:
+           case pk.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (GV = VV.transfer) && void 0 !== GV ? GV : void 0
+         }
+       }
+       constructor(VV, GV) {
+         var FV;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new XV, this.pendingCommands = new Map, this.sendCommand = VV => {
+             var GV;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const FV = Ul();
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L32` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5560) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", II), null
+           return -1
```

#### 7. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L34` → after: `L5562-L5578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5562-L5578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5562-L5578) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L34)

```diff
-         return window.$msstart ? new yI : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return -1
+       }
+       handshake() {
+         var VV;
+         const GV = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           FV = this.parseMajorMobileVersion();
+         (this.platform === hF.DESKTOP || FV >= 250) && (GV.sdk_version = this.sdkVersion), null === (VV = this.source) || void 0 === VV || VV.postMessage([Jl.HANDSHAKE, GV], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(Ri.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L36-L38` → after: `L5580-L5606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5580-L5606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5580-L5606) · [Before (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L36-L38)

```diff
-       async getSignedInUser() {
-         const II = (0, SI.b)();
-         if (null !== II) return II;
+       overrideConsoleLogging() {
+         if (this.configuration.disableConsoleLogOverride) return;
+         const VV = (VV, GV) => {
+           this.commands.captureLog({
+             level: VV,
+             message: GV
+           })
+         };
+         al.forEach((GV => {
+           ! function(VV, GV, FV) {
+             const kV = VV[GV],
+               iV = VV;
+             kV && (VV[GV] = function() {
+               const VV = [].slice.call(arguments),
+                 lV = "" + VV.join(" ");
+               FV(GV, lV), kV.apply(iV, VV)
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L40-L42` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5608) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L40-L42)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, KI.L)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           kV = si(VV)
```

#### 10. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L44` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5610-L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5610-L5619) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L44)

```diff
-           return "USER_NOT_CONSENTED" !== (null === LI || void 0 === LI ? void 0 : LI.code) && console.error("Failed to get the signed-in MSN Play player:", LI), null
+           return console.error("Failed to parse", VV), void console.error(iV)
+         }
+         if ("DISPATCH" === kV.cmd) this.eventBus.emit(kV.evt, kV.data);
+         else {
+           if (kV.evt === ji) {
+             if (null != kV.nonce) return null === (GV = this.pendingCommands.get(kV.nonce)) || void 0 === GV || GV.reject(kV.data), void this.pendingCommands.delete(kV.nonce);
+             this.eventBus.emit("error", new pl(kV.data.code, kV.data.message))
+           }
+           if (null == kV.nonce) return void console.error("Missing nonce", VV);
+           null === (FV = this.pendingCommands.get(kV.nonce)) || void 0 === FV || FV.resolve(kV), this.pendingCommands.delete(kV.nonce)
```

#### 11. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L47-L49` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5622-L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5622-L5623) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L47-L49)

```diff
-       async signIn() {
-         var II;
-         return null !== (II = (0, SI.b)()) && void 0 !== II ? II : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 12. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L51-L55` → after: `L5625-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5625-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5625-L5799) · [Before (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L51-L55)

```diff
-       async iap() {
-         var II;
-         await uI();
-         const LI = null === (II = window.$msstart) || void 0 === II ? void 0 : II.iap;
-         if (void 0 === LI) throw new Error("MSN Play's SDK has no in-app purchases");
+     }
+     var rl, Zl = 1e9,
+       Wl = !0,
+       vl = "[DecimalError] ",
+       Sl = vl + "Invalid argument: ",
+       Pl = vl + "Exponent out of range: ",
+       Hl = Math.floor,
+       nl = Math.pow,
+       xl = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       sl = 1e7,
+       Nl = 9007199254740991,
+       zl = Hl(1286742750677284.5),
+       bl = {};
+ 
+     function hl(VV, GV) {
+       var FV, kV, iV, lV, fV, KV, yV, IV, dV = VV.constructor,
+ ... (159 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L59-L107` → after: `L5886-L6242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5886-L6242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L5886-L6242) · [Before (L59-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L59-L107)

```diff
-     const TI = 20,
-       HI = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (33 more removed lines; see GitHub link above)
+ 
+     function kf(VV) {
+       for (var GV = 7 * VV.e, FV = VV.d[0]; FV >= 10; FV /= 10) GV++;
+       return GV
+     }
+ 
+     function lf(VV, GV, FV) {
+       if (GV > VV.LN10.sd()) throw Wl = !0, FV && (VV.precision = FV), Error(vl + "LN10 precision limit exceeded");
+       return If(new VV(VV.LN10), GV)
+     }
+ 
+     function ff(VV) {
+       for (var GV = ""; VV--;) GV += "0";
+       return GV
+     }
+ 
+ ... (341 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L110-L112` → after: `L6248-L6292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6248-L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6248-L6292) · [Before (L110-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L110-L112)

```diff
-     class cI extends AI.d {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     Yf || (Yf = 1, function(VV, GV) {
+       var FV = "__lodash_hash_undefined__",
+         kV = 9007199254740991,
+         lV = "[object Arguments]",
+         fV = "[object Array]",
+         KV = "[object Boolean]",
+         yV = "[object Date]",
+         IV = "[object Error]",
+         dV = "[object Function]",
+         XV = "[object Map]",
+         MV = "[object Number]",
+         LV = "[object Object]",
+         jV = "[object Promise]",
+         RV = "[object RegExp]",
+         eV = "[object Set]",
+         gV = "[object String]",
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L114-L115` → after: `L6294-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6294-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6294-L6298) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L114-L115)

```diff
-       static async setup() {
-         return await uI(), new cI
+ 
+       function WV(VV, GV) {
+         for (var FV = -1, kV = VV ? VV.length : 0; ++FV < kV;)
+           if (GV(VV[FV], FV, VV)) return !0;
+         return !1
```

#### 16. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L117-L118` → after: `L6300-L6306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6300-L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6300-L6306) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L117-L118)

```diff
-       playVideoAd(II, LI) {
-         this.playVideoOrRewarded("video", II, II)
+ 
+       function vV(VV) {
+         var GV = !1;
+         if (null != VV && "function" != typeof VV.toString) try {
+           GV = !!(VV + "")
+         } catch (FV) {}
+         return GV
```

#### 17. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L120-L121` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6308-L6314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6308-L6314) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L120-L121)

```diff
-       playRewarded(II, LI) {
-         this.playVideoOrRewarded("rewarded", II, LI)
+ 
+       function SV(VV) {
+         var GV = -1,
+           FV = Array(VV.size);
+         return VV.forEach((function(VV, kV) {
+           FV[++GV] = [kV, VV]
+         })), FV
```

#### 18. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L123-L126` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6316-L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6316-L6320) · [Before (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L123-L126)

```diff
-       canShowBloxdAd(II) {
-         for (const LI in vI)
-           if (II.adId in vI[LI]) return !1;
-         return !0
+ 
+       function PV(VV, GV) {
+         return function(FV) {
+           return VV(GV(FV))
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L128-L142` → after: `L6322-L6575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6322-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6322-L6575) · [Before (L128-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L128-L142)

```diff
-       async renderBanner(II) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,aI.b)(II)}: msn placement is already showing so not requesting`);
-         const LI = vI[II.adType][II.adId];
-         if ((0, KI.G)(LI)) return void console.warn(`AD ${(0,aI.b)(II)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const eI = [];
-         for (const AI of LI)
-           for (const II of HI[AI])
-             if (II.width <= window.innerWidth - 40 && II.height <= window.innerHeight - 40) {
-               const LI = {
-                 placement: AI,
-                 width: II.width,
-                 height: II.height
-               };
-               if (!eI.some((II => BI(LI, II)))) {
-                 eI.push(LI);
+ 
+       function HV(VV) {
+         var GV = -1,
+           FV = Array(VV.size);
+         return VV.forEach((function(VV) {
+           FV[++GV] = VV
+         })), FV
+       }
+       var nV = Array.prototype,
+         xV = Function.prototype,
+         sV = Object.prototype,
+         NV = CV["__core-js_shared__"],
+         zV = function() {
+           var VV = /[^.]+$/.exec(NV && NV.keys && NV.keys.IE_PROTO || "");
+           return VV ? "Symbol(src)_1." + VV : ""
+         }(),
+ ... (238 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L145-L154` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6578-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6578-L6639) · [Before (L145-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L145-L154)

```diff
-             } if (eI.length > 0) {
-           console.log(`AD ${(0,aI.b)(II)}: Attempting to show msn units: `, eI);
-           const LI = eI.map((II => `${II.placement}:${II.width}x${II.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, aI.b)(II),
-             renderPromise: window.$msstart.showDisplayAdsAsync(LI).then((() => {
-               console.log(`AD ${(0,aI.b)(II)}: Successfully request msn banner ad`)
-             })).catch((LI => {
-               console.log(`AD ${(0,aI.b)(II)}: Error while requesting msn banner ad`, LI)
-             }))
+               RV || (RV = "constructor" == MV)
+             }
+             if (jV && !RV) {
+               var wV = VV.constructor,
+                 oV = GV.constructor;
+               wV == oV || !("constructor" in VV) || !("constructor" in GV) || "function" == typeof wV && wV instanceof wV && "function" == typeof oV && oV instanceof oV || (jV = !1)
+             }
+             return lV.delete(VV), lV.delete(GV), jV
+           }(VV, GV, FV, kV, iV, dV))
+         }(VV, GV, UG, FV, kV, iV))
+       }
+ 
+       function JG(VV) {
+         return !(!iF(VV) || (GV = VV, zV && zV in GV)) && (FF(VV) || vV(VV) ? VG : pV).test(zG(VV));
+         var GV
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L156` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6641-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6641-L6651) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L156)

```diff
-         } else console.warn(`AD ${(0,aI.b)(II)}: couldn't find an msn unit that fit screen size`)
+         }(VV) : function(VV) {
+           return HG(VV) ? (GV = NG(VV), function(VV) {
+             return null == VV ? void 0 : VV[GV]
+           }) : function(VV) {
+             return function(GV) {
+               return DG(GV, VV)
+             }
+           }(VV);
+           var GV
+         }(VV);
+         var GV, FV
```

#### 22. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L158-L159` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6653-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6653-L6662) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L158-L159)

```diff
-       async clearBanner(II) {
-         null !== this.currentlyShowingBannerPlacement && (0, aI.b)(II) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,aI.b)(II)}: Attempting to clear msn banner ads for banner`, II), await this.clearAllBannerAds())
+ 
+       function uG(VV) {
+         if (! function(VV) {
+             var GV = VV && VV.constructor,
+               FV = "function" == typeof GV && GV.prototype || sV;
+             return VV === FV
+           }(VV)) return KG(VV);
+         var GV = [];
+         for (var FV in Object(VV)) hV.call(VV, FV) && "constructor" != FV && GV.push(FV);
+         return GV
```

#### 23. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L161-L168` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6664-L6784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6664-L6784) · [Before (L161-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L161-L168)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (II) {
-           console.log("AD: Error while clearing all msn banner ads", II)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+ 
+       function rG(VV) {
+         return VF(VV) ? VV : sG(VV)
+       }
+ 
+       function ZG(VV, GV, FV, kV, iV, lV) {
+         var fV = 2 & iV,
+           KV = VV.length,
+           yV = GV.length;
+         if (KV != yV && !(fV && yV > KV)) return !1;
+         var IV = lV.get(VV);
+         if (IV && lV.get(GV)) return IV == GV;
+         var dV = -1,
+           XV = !0,
+           MV = 1 & iV ? new TG : void 0;
+         for (lV.set(VV, GV), lV.set(GV, VV); ++dV < KV;) {
+ ... (105 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L171-L173` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6788-L6797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6788-L6797) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L171-L173)

```diff
-       playVideoOrRewarded(II, LI, eI) {
-         const AI = LI => {
-           console.error(`AD: Error while playing MSN ${II} ad: `, LI), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), eI()
+ 
+       function bG(VV, GV) {
+         if ("function" != typeof VV || GV && "function" != typeof GV) throw new TypeError("Expected a function");
+         var FV = function() {
+           var kV = arguments,
+             iV = GV ? GV.apply(this, kV) : kV[0],
+             lV = FV.cache;
+           if (lV.has(iV)) return lV.get(iV);
+           var fV = VV.apply(this, kV);
+           return FV.cache = lV.set(iV, fV), fV
```

#### 25. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L175-L189` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6799) · [Before (L175-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L175-L189)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const eI = async () => {
-             try {
-               const eI = await window.$msstart.loadAdsAsync("rewarded" === II),
-                 AI = await window.$msstart.showAdsAsync(eI.instanceId);
-               this.clearAllBannerAds(), await AI.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${II} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), LI()
-             } catch (eI) {
-               AI(eI)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), eI()
-         } else AI(`AD: Can't play MSN ${II} ad because sdk is not loaded`)
+         return FV.cache = new(bG.Cache || AG), FV
```

#### 26. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L193-L203` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6802-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6802-L6803) · [Before (L193-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L193-L203)

```diff
-     function JI(II) {
-       let LI, eI;
-       switch (II.placement) {
-         case "top":
-           LI = (window.innerWidth - II.width) / 2, eI = TI;
-           break;
-         case "right":
-           LI = window.innerWidth - II.width - TI, eI = window.innerHeight / 2 - II.height / 2 - 10;
-           break;
-         case "left":
-           LI = TI, eI = window.innerHeight / 2 - II.height / 2 - 10
+       function hG(VV, GV) {
+         return VV === GV || VV !== VV && GV !== GV
```

#### 27. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L205-L209` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6805-L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6805-L6809) · [Before (L205-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L205-L209)

```diff
-       return {
-         x1: LI,
-         y1: eI,
-         x2: LI + II.width,
-         y2: eI + II.height
+ 
+       function QG(VV) {
+         return function(VV) {
+           return lF(VV) && GF(VV)
+         }(VV) && hV.call(VV, "callee") && (!lG.call(VV, "callee") || QV.call(VV) == lV)
```

#### 28. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L211` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6811-L6812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6811-L6812) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L211)

```diff
-     }
+       bG.Cache = AG;
+       var VF = Array.isArray;
```

#### 29. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L213-L217` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6814-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/214.js#L6814-L6867) · [Before (L213-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/214.js#L213-L217)

```diff
-     function BI(II, LI) {
-       const eI = JI(II),
-         AI = JI(LI);
-       return !(eI.x2 <= AI.x1 || AI.x2 <= eI.x1 || eI.y2 <= AI.y1 || AI.y2 <= eI.y1)
-     }
+       function GF(VV) {
+         return null != VV && kF(VV.length) && !FF(VV)
+       }
+ 
+       function FF(VV) {
+         var GV = iF(VV) ? QV.call(VV) : "";
+         return GV == dV || "[object GeneratorFunction]" == GV
+       }
+ 
+       function kF(VV) {
+         return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= kV
+       }
+ 
+       function iF(VV) {
+         var GV = typeof VV;
+         return !!VV && ("object" == GV || "function" == GV)
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/215.js#L4)

```diff
-   10278: (II, LI, eI) => {
+   10519: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/215.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/215.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => aI
+       BloxdMsnAccountSdk: () => XV,
+       MsnSdkAdaptor: () => RV
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L8-L13` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/215.js#L9-L24) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/215.js#L8-L13)

```diff
-     var AI = eI(1704),
-       XI = eI(1420);
-     class aI extends AI.d {
-       constructor(II) {
-         super(), this.setOnEndCb = II, this.name = "gamedistribution"
-       }
+     var kV = FV(1835),
+       iV = FV(1526),
+       lV = FV(6499),
+       fV = FV(472),
+       KV = FV(2404);
+     const yV = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let IV = null;
+ 
+     function dV() {
+       return IV ??= async function() {
+         await (0, iV.e)(yV, {}, !1);
+         for (let VV = 0; VV < 50 && !window.$msstart; VV++) await (0, fV.J)(100)
+       }(), IV
+     }
+     class XV {
+       constructor() {}
```

#### 4. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L15-L46` → after: `L26-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L26-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/215.js#L26-L183) · [Before (L15-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/215.js#L15-L46)

```diff
-         let II;
-         let LI;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: eI => {
-             const AI = () => {
-               LI && (window.adCompleteSoResume(), LI = !1), II && (II(), II = null)
-             };
-             switch (eI.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), LI = !1, II ? (II(), II = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), LI = !0;
- ... (16 more removed lines; see GitHub link above)
+         if (null !== (0, KV.d)()) return new XV;
+         try {
+           await Promise.race([dV(), (0, fV.J)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
+         } catch (VV) {
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", VV), null
+         }
+         return window.$msstart ? new XV : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+       }
+       async getSignedInUser() {
+         const VV = (0, KV.d)();
+         if (null !== VV) return VV;
+         try {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, fV.J)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+ ... (142 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L48-L65` → after: `L185-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L185-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/215.js#L185-L216) · [Before (L48-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/215.js#L48-L65)

```diff
-           }
-         }, await (0, XI.b)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new aI((LI => {
-           II = LI
-         }))
-       }
-       playVideoAd(II, LI) {
-         this.setOnEndCb(II), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(II) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(II.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, II.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: II.divId
- ... (2 more removed lines; see GitHub link above)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), FV()
+         } else kV(`AD: Can't play MSN ${VV} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function eV(VV) {
+       let GV, FV;
+       switch (VV.placement) {
+         case "top":
+           GV = (window.innerWidth - VV.width) / 2, FV = MV;
+           break;
+         case "right":
+           GV = window.innerWidth - VV.width - MV, FV = window.innerHeight / 2 - VV.height / 2 - 10;
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/216.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/216.js#L4)

```diff
-   10287: (II, LI, eI) => {
+   10521: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/216.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/216.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => aI
+       GameDistributionSdkAdaptor: () => lV
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L24` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/216.js#L8-L12) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/216.js#L8-L24)

```diff
-     var AI = eI(1704),
-       XI = eI(1420);
-     class aI extends AI.d {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const II = document.getElementsByClassName("ads-popup");
-         for (const LI of II) LI instanceof HTMLElement && (LI.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(1835),
+       iV = FV(1526);
+     class lV extends kV.c {
+       constructor(VV) {
+         super(), this.setOnEndCb = VV, this.name = "gamedistribution"
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L27` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L15-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/216.js#L15-L53) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/216.js#L27)

```diff
-         return await (0, XI.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, XI.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new aI
+         let VV;
+         let GV;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: FV => {
+             const kV = () => {
+               GV && (window.adCompleteSoResume(), GV = !1), VV && (VV(), VV = null)
+             };
+             switch (FV.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), GV = !1, VV ? (VV(), VV = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), GV = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L30-L36` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/216.js#L56) · [Before (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/216.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), II()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.setOnEndCb(VV), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L38-L43` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/216.js#L58-L59) · [Before (L38-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/216.js#L38-L43)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L45-L51` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/216.js#L61-L64) · [Before (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/216.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       renderBanner(VV) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(VV.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, VV.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: VV.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((VV => console.info(VV)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L4)

```diff
-   10292: (II, LI, eI) => {
+   10528: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L6)

```diff
-       AdMobSdkAdaptor: () => MI
+       CoolMathGamesSdkAdaptor: () => lV
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L31` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L8-L16) · [Before (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L8-L31)

```diff
-     var AI = eI(1704),
-       XI = eI(26),
-       aI = eI(7041),
-       KI = eI(2225),
-       SI = eI(2260),
-       fI = eI(894),
-       GI = eI(10297),
-       uI = eI(1893),
-       yI = eI(1897),
-       TI = eI(1895);
- 
-     function HI(II, LI, eI) {
-       try {
-         (0, yI.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: II,
- ... (8 more removed lines; see GitHub link above)
+     var kV = FV(1835),
+       iV = FV(1526);
+     class lV extends kV.c {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L33-L88` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L18-L21) · [Before (L33-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L33-L88)

```diff
-     }
-     const vI = new Set(["busy", "unsupported", "notInApp"]);
-     const cI = [];
-     let JI = !1;
- 
-     function BI(II) {
-       const LI = cI.find((LI => LI.requestName === II));
-       void 0 === LI || LI.opened || (LI.opened = !0, HI("app_ad_opened", performance.now() - LI.requestedAtMs))
-     }
- 
-     function hI(II, LI, eI, AI, XI) {
-       const aI = performance.now();
-       queueMicrotask((() => {
-         ! function(II, LI, eI, AI, XI, aI) {
-           HI("app_ad_requested", eI, II), JI || (JI = !0, (0, KI.observeAppRequestProgress)(BI));
-           const fI = {
- ... (40 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const VV = document.getElementsByClassName("ads-popup");
+         for (const GV of VV) GV instanceof HTMLElement && (GV.style.position = "fixed")
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L90-L91` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L23-L24) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L90-L91)

```diff
-       requested(II, LI) {
-         LI ? this.report(II, "load", "superseded", null) : this.lastEventAtMs.set(II, performance.now())
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L93-L94` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L26-L27) · [Before (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L93-L94)

```diff
-       closed(II, LI) {
-         LI && this.report(II, "load", "closed", null)
+       static async setup() {
+         return await (0, iV.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, iV.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new lV
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L96-L113` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L29-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L29-L36) · [Before (L96-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L96-L113)

```diff
-       answered(II, LI, eI, AI) {
-         let {
-           answersLoad: XI,
-           up: aI,
-           my: KI
-         } = LI;
-         if (!aI && !XI) return;
-         let SI = "refresh";
-         aI ? XI ? SI = "load" : KI && (SI = "hidden") : SI = "late";
-         const fI = function(II, LI) {
-           var eI, AI;
-           if (II) return "filled";
-           if (null === LI) return "other";
-           if (mI.has(LI)) return "kept_dropped";
-           const XI = null === (eI = UI.exec(LI)) || void 0 === eI || null === (AI = eI[1]) || void 0 === AI ? void 0 : AI.replaceAll("-", "_");
-           return void 0 !== XI && sI.has(XI) ? XI : "other"
- ... (2 more removed lines; see GitHub link above)
+       playVideoAd(VV, GV) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), VV()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 8. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L115-L136` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L38-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L38-L42) · [Before (L115-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L115-L136)

```diff
-       report(II, LI, AI, XI) {
-         const aI = this.slotByPlacement.get(II);
-         var KI, SI;
-         if (wI && void 0 !== aI) try {
-           var GI;
-           const HI = performance.now();
-           (0, yI.reportClientAnalyticsEvent)({
-             type: "milestone",
-             milestone: "app_banner_answer",
-             durationMs: (0, TI.c)(HI - (null !== (GI = this.lastEventAtMs.get(II)) && void 0 !== GI ? GI : HI), fI.hb),
-             elementValue: `${aI}:${LI}:${AI}`,
-             ...(0, uI.c)()
-           }), null !== XI && "kept_dropped" !== AI && (KI = `${aI}_${AI}`, SI = XI, Promise.resolve().then((() => eI(2337))).then((II => {
-             let {
-               reportClientError: LI
-             } = II;
- ... (6 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 9. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L139-L172` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L45-L51) · [Before (L139-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L139-L172)

```diff
-     }
-     var FI = eI(5609),
-       lI = eI(441),
-       nI = eI(5907);
- 
-     function DI(II, LI, eI, AI) {
-       const XI = (II + LI - eI) / 2,
-         aI = eI >= AI ? (AI - eI) / 2 : lI.d.clamp(XI, 0, AI - eI);
-       return lI.d.clamp(aI, Math.min(II, LI - eI), Math.max(II, LI - eI))
-     }
-     const OI = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
-           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
- ... (18 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L174-L386` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/217.js#L53) · [Before (L174-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/217.js#L174-L386)

```diff
-     };
-     class MI extends AI.d {
-       constructor(II) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const LI = this.unsettledInterstitials[0];
-           var eI;
-           "ads.showInterstitial" !== II || void 0 === LI || LI.opened || (LI.opened = !0, null === (eI = LI.onCovers) || void 0 === eI || eI.call(LI))
-         })), KI.appBridge.on("ads.bannerStatus", (II => {
-           let {
-             placementId: LI,
-             shown: eI,
-             error: AI
-           } = II;
-           const XI = this.loadsAwaitingAnswer.delete(LI),
-             aI = this.isPlacementUp(LI);
-           if (this.answers.answered(LI, {
- ... (197 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   10307: (II, LI, eI) => {
+   10536: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/218.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/218.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => aI
+       AdMobSdkAdaptor: () => UV
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L12` → after: `L8-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L8-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/218.js#L8-L196) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/218.js#L8-L12)

```diff
-     var AI = eI(1704),
-       XI = eI(1420);
-     class aI extends AI.d {
-       constructor() {
-         super(), this.name = "adsense"
+     var kV = FV(1835),
+       iV = FV(21),
+       lV = FV(7234),
+       fV = FV(2366),
+       KV = FV(2394),
+       yV = FV(940),
+       IV = FV(10541),
+       dV = FV(2005),
+       XV = FV(2013),
+       MV = FV(2008);
+ 
+     function LV(VV, GV, FV) {
+       try {
+         (0, XV.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: VV,
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L15-L48` → after: `L199-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L199-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/218.js#L199-L325) · [Before (L15-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/218.js#L15-L48)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(II) {
-           window.adsbygoogle.push(II)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, XI.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new aI
-       }
-       playVideoAd(II, LI) {
-         console.log("playPreroll requested");
- ... (18 more removed lines; see GitHub link above)
+         const VV = "mobileIos" === oV.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${VV}`), new UV(VV)
+       }
+       muteGameDuring(VV) {
+         return this.fullScreenAdsInFlight++, iV.e.set({
+           soundOnFromAd: !1
+         }), VV.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (iV.e.set({
+             soundOnFromAd: !0
+           }), lV.b.recoverAudio())
+         }))
+       }
+       playRewarded(VV, GV) {
+         const FV = this.adUnitIds.rewarded,
+           kV = fV.appBridge.request("ads.showRewarded", {
+             placementId: FV
+ ... (111 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   10313: (II, LI, eI) => {
+   10553: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L6)

```diff
-       AditudeSdkAdaptor: () => KI
+       AdsenseForGamesSdkAdaptor: () => lV
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L14` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L8-L10) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L8-L14)

```diff
-     var AI = eI(1704),
-       XI = eI(1420);
-     const aI = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class KI extends AI.d {
+     var kV = FV(1835),
+       iV = FV(1526);
+     class lV extends kV.c {
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L16` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L12) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "adsense"
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L19-L21` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L15-L27) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, XI.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new KI
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(VV) {
+           window.adsbygoogle.push(VV)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, iV.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new lV
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L24-L42` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L30) · [Before (L24-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L24-L42)

```diff
-         this.playVideoOrRewarded("video", II, II)
-       }
-       playRewarded(II, LI) {
-         this.playVideoOrRewarded("rewarded", II, LI)
-       }
-       renderBanner(II) {
-         const LI = this.getBaseDivId(II.adId, II.width, II.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: II.divId,
-             baseDivId: LI
-           }])
-         }))
-       }
-       getBaseDivId(II, LI, eI) {
-         return `pb-slot-bloxdio-${LI}-${eI}${II>1?`-${II}`:""}`
- ... (3 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
```

#### 7. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L44-L45` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L32-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L32-L41) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L44-L45)

```diff
-         const KI = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", XI = !0
+         const kV = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), FV = !0, VV()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === GV ? "start" : "next",
+           name: GV,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(kV), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
```

#### 8. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L47-L76` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L43-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L43-L47) · [Before (L47-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L47-L76)

```diff
-           SI = (II, LI) => {
-             console.error(`AD: Error while playing Aditude video ad: ${II}:`, LI), KI(), eI()
-           };
-         if (console.log(`AD: Requesting Aditude ${II} ad`), void 0 === (null === (AI = window.tude) || void 0 === AI ? void 0 : AI.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${II} ad playing`), void SI("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: aI[II],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((eI => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), eI.on("playerClose", ((eI, AI) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${II} ad`), KI(), LI()
-               })).on("adPrefetchError", ((II, LI) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), SI("Prefetch error", LI)
- ... (14 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+           adBreakDone: GV => {
+             console.log("adBreakDone called", GV), clearTimeout(kV), FV || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), VV())
```

#### 9. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L78` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/219.js#L49) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/219.js#L78)

```diff
-         }))
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L5-L3041` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/220.js#L4-L80) · [Before (L5-L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/220.js#L5-L3041)

```diff
-   10352: (II, LI, eI) => {
-     var AI = eI(10356);
-     LI.c = {
-       prefix: AI.prefix,
-       iconName: AI.iconName,
-       icon: [AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData]
-     }, LI.e = LI.c, AI.prefix, AI.iconName, AI.width, AI.height, AI.aliases, AI.unicode, AI.svgPathData, AI.aliases
-   },
-   10358: (II, LI) => {
-     var eI = "alarm-clock",
-       AI = [9200],
-       XI = "f34e",
-       aI = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     LI.c = {
-       prefix: "fas",
-       iconName: eI,
- ... (3021 more removed lines; see GitHub link above)
+   10556: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       AditudeSdkAdaptor: () => fV
+     });
+     var kV = FV(1835),
+       iV = FV(1526);
+     const lV = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class fV extends kV.c {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L4-L8` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L5-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L5-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L4-L8)

```diff
-   12001: (II, LI) => {
-     var eI = "youtube",
-       AI = [61802],
-       XI = "f167",
-       aI = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+   10582: (VV, GV, FV) => {
+     var kV = FV(10590);
```

#### 2. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L10` → after: `L8-L2174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L8-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L8-L2174) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L10)

```diff
-       prefix: "fab",
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.g = GV.d, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   10598: (VV, GV) => {
+     var FV = "alarm-clock",
+       kV = [9200],
+       iV = "f34e",
+       lV = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.g = GV.d
+   },
+ ... (2151 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L15-L19` → after: `L2442-L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2442-L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2442-L2591) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L15-L19)

```diff
-   41545: (II, LI) => {
-     var eI = "anchor",
-       AI = [9875],
-       XI = "f13d",
-       aI = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+   11783: (VV, GV) => {
+     var FV = "sparkle",
+       kV = [],
+       iV = "e5d6",
+       lV = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.d
+   },
+   11793: (VV, GV) => {
+     var FV = "square-dashed",
+       kV = [],
+       iV = "e269",
+       lV = "M160 64c0-17.7 14.3-32 32-32l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32zm-40.2-3.5c2.2 17.5-10.3 33.5-27.8 35.7-14.4 1.8-25.9 13.3-27.7 27.7-2.2 17.5-18.2 30-35.7 27.8S-1.4 133.6 .7 116C6.2 72.6 40.6 38.2 84 32.7 101.6 30.6 117.6 43 119.8 60. … [truncated]
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L24` → after: `L2629-L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2629-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2629-L2637) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L24)

```diff
-     }, LI.e = LI.b
+     }, GV.g = GV.c
+   },
+   11886: (VV, GV, FV) => {
+     var kV = FV(11890);
+     GV.b = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.b, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
```

#### 5. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L26` → after: `L2639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2639) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L26)

```diff
-   10503: (II, LI) => {
+   11890: (VV, GV) => {
```

#### 6. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L30-L33` → after: `L2643-L2646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2643-L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2643-L2646) · [Before (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L30-L33)

```diff
-     var eI = "bolt",
-       AI = [9889, "zap"],
-       XI = "f0e7",
-       aI = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     var FV = "trash-can",
+       kV = [61460, "trash-alt"],
+       iV = "f2ed",
+       lV = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L38` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2651) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L38)

```diff
-     }, LI.faBolt = LI.definition, LI.prefix = "fas", LI.iconName = eI, LI.width = 448, LI.height = 512, LI.ligatures = AI, LI.unicode = XI, LI.svgPathData = aI, LI.aliases = AI
+     }, GV.faTrashCan = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 8. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L40-L45` → after: `L2653-L2658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2653-L2658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2653-L2658) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L40-L45)

```diff
-   10599: (II, LI) => {
-     var eI = "circle",
-       AI = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       XI = "f111",
-       aI = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     LI.d = {
+   11894: (VV, GV) => {
+     var FV = "tree-christmas",
+       kV = [127876],
+       iV = "f7db",
+       lV = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
+     GV.b = {
```

#### 9. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L49` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2662) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L49)

```diff
-     }, LI.f = LI.d
+     }, GV.e = GV.b
```

#### 10. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L51-L56` → after: `L2664-L2672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2664-L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2664-L2672) · [Before (L51-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L51-L56)

```diff
-   41549: (II, LI) => {
-     var eI = "cloud",
-       AI = [9729],
-       XI = "f0c2",
-       aI = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     LI.d = {
+   11063: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "triangle-exclamation",
+       kV = [9888, "exclamation-triangle", "warning"],
+       iV = "f071",
+       lV = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
+     GV.definition = {
```

#### 11. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L59-L60` → after: `L2675-L2676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2675-L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2675-L2676) · [Before (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L59-L60)

```diff
-       icon: [576, 512, AI, XI, aI]
-     }, LI.f = LI.d
+       icon: [512, 512, kV, iV, lV]
+     }, GV.faTriangleExclamation = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 512, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 12. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L62-L67` → after: `L2678-L2683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2678-L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2678-L2683) · [Before (L62-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L62-L67)

```diff
-   41555: (II, LI) => {
-     var eI = "club",
-       AI = [9827],
-       XI = "f327",
-       aI = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     LI.c = {
+   11903: (VV, GV) => {
+     var FV = "trophy",
+       kV = [127942],
+       iV = "f091",
+       lV = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     GV.d = {
```

#### 13. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L71` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2687) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L71)

```diff
-     }, LI.g = LI.c
+     }, GV.f = GV.d
```

#### 14. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L73-L78` → after: `L2689-L2694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2689-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2689-L2694) · [Before (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L73-L78)

```diff
-   41564: (II, LI) => {
-     var eI = "diamond",
-       AI = [9830],
-       XI = "f219",
-       aI = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
-     LI.d = {
+   11909: (VV, GV) => {
+     var FV = "truck",
+       kV = [128666, 9951],
+       iV = "f0d1",
+       lV = "M0 96C0 60.7 28.7 32 64 32l288 0c35.3 0 64 28.7 64 64l0 32 50.7 0c17 0 33.3 6.7 45.3 18.7L557.3 192c12 12 18.7 28.3 18.7 45.3L576 384c0 35.3-28.7 64-64 64l-3.3 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64l-102.6 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64L64 44 … [truncated]
+     GV.e = {
```

#### 15. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L81-L82` → after: `L2697-L2698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2697-L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2697-L2698) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L81-L82)

```diff
-       icon: [512, 512, AI, XI, aI]
-     }, LI.g = LI.d
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
```

#### 16. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L84-L88` → after: `L2700-L2704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2700-L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2700-L2704) · [Before (L84-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L84-L88)

```diff
-   10931: (II, LI) => {
-     var eI = "flag",
-       AI = [127988, 61725],
-       XI = "f024",
-       aI = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+   11915: (VV, GV) => {
+     var FV = "up-from-bracket",
+       kV = [],
+       iV = "e590",
+       lV = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L93` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2709) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L93)

```diff
-     }, LI.c = LI.b
+     }, GV.e = GV.b
```

#### 18. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L95-L99` → after: `L2711-L2715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2711-L2715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2711-L2715) · [Before (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L95-L99)

```diff
-   11060: (II, LI) => {
-     var eI = "heart",
-       AI = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       XI = "f004",
-       aI = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+   11920: (VV, GV) => {
+     var FV = "upload",
+       kV = [],
+       iV = "f093",
+       lV = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L103` → after: `L2719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2719) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L103)

```diff
-       icon: [512, 512, AI, XI, aI]
+       icon: [448, 512, kV, iV, lV]
```

#### 20. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L106-L110` → after: `L2722-L2726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2722-L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2722-L2726) · [Before (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L106-L110)

```diff
-   41571: (II, LI) => {
-     var eI = "hexagon",
-       AI = [11043],
-       XI = "f312",
-       aI = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+   11929: (VV, GV) => {
+     var FV = "user",
+       kV = [128100, 62144, 62470, "user-alt", "user-large"],
+       iV = "f007",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
```

#### 21. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L114-L115` → after: `L2730-L2731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2730-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2730-L2731) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L114-L115)

```diff
-       icon: [576, 512, AI, XI, aI]
-     }, LI.g = LI.d
+       icon: [448, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 22. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L117-L122` → after: `L2733-L2738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2733-L2738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2733-L2738) · [Before (L117-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L117-L122)

```diff
-   11277: (II, LI) => {
-     var eI = "moon",
-       AI = [127769, 9214],
-       XI = "f186",
-       aI = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     LI.d = {
+   11933: (VV, GV) => {
+     var FV = "user-astronaut",
+       kV = [],
+       iV = "f4fb",
+       lV = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
+     GV.b = {
```

#### 23. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L125-L126` → after: `L2741-L2742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2741-L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2741-L2742) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L125-L126)

```diff
-       icon: [512, 512, AI, XI, aI]
-     }, LI.f = LI.d
+       icon: [448, 512, kV, iV, lV]
+     }, GV.c = GV.b
```

#### 24. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L128-L129` → after: `L2744-L2745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2744-L2745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2744-L2745) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L128-L129)

```diff
-   11379: (II, LI) => {
-     var eI = "person-military-pointing",
+   11941: (VV, GV) => {
+     var FV = "user-check",
```

#### 25. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L131-L132` → after: `L2747-L2748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2747-L2748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2747-L2748) · [Before (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L131-L132)

```diff
-       XI = "e54a",
-       aI = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+       iV = "f4fc",
+       lV = "M286 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L78 512c-16.4 0-29.7-13.3-29.7-29.7 0-98.5 79.8-178.3 178.3-178.3l59.4 0zM585.7 105.9c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5L522.1 274.9c-4.2 5.7-10.7 9.4-17.7 9.8s-14-2.2-18.9-7.3l-46.4-48c-9.2- … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L136` → after: `L2752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2752) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L136)

```diff
-       icon: [512, 512, AI, XI, aI]
+       icon: [640, 512, kV, iV, lV]
```

#### 27. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L139` → after: `L2755-L2774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2755-L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2755-L2774) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L139)

```diff
-   10356: (II, LI) => {
+   11943: (VV, GV) => {
+     var FV = "user-clock",
+       kV = [],
+       iV = "f4fd",
+       lV = "M224 8a120 120 0 1 1 0 240 120 120 0 1 1 0-240zM194.3 304l59.4 0c3.9 0 7.9 .1 11.8 .4-16.2 28.2-25.5 60.8-25.5 95.6 0 41.8 13.4 80.5 36 112L45.7 512C29.3 512 16 498.7 16 482.3 16 383.8 95.8 304 194.3 304zM288 400a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-80c-8.8 0 … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
+   },
+   11950: (VV, GV, FV) => {
+     var kV = FV(11953);
+     GV.b = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L143-L145` → after: `L2778-L2781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2778-L2781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2778-L2781) · [Before (L143-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L143-L145)

```diff
-     var eI = "plus",
-       AI = [10133, 61543, "add"],
-       XI = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     var FV = "user-group",
+       kV = [128101, "user-friends"],
+       iV = "f500",
+       lV = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L149-L150` → after: `L2785-L2786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2785-L2786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2785-L2786) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L149-L150)

```diff
-       icon: [448, 512, AI, "2b", XI]
-     }, LI.faPlus = LI.definition, LI.prefix = "fas", LI.iconName = eI, LI.width = 448, LI.height = 512, LI.ligatures = AI, LI.unicode = "2b", LI.svgPathData = XI, LI.aliases = AI
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faUserGroup = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 30. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L152-L157` → after: `L2788-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2788-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2788-L2796) · [Before (L152-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L152-L157)

```diff
-   11551: (II, LI) => {
-     var eI = "snowflake",
-       AI = [10052, 10054],
-       XI = "f2dc",
-       aI = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     LI.e = {
+   11955: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "user-group-crown",
+       kV = ["users-crown"],
+       iV = "f6a5",
+       lV = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
+     GV.definition = {
```

#### 31. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L160-L161` → after: `L2799-L2800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2799-L2800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2799-L2800) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L160-L161)

```diff
-       icon: [512, 512, AI, XI, aI]
-     }, LI.h = LI.e
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faUserGroupCrown = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 32. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L163-L168` → after: `L2802-L2807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2802-L2807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2802-L2807) · [Before (L163-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L163-L168)

```diff
-   41575: (II, LI) => {
-     var eI = "spade",
-       AI = [9824],
-       XI = "f2f4",
-       aI = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
-     LI.e = {
+   11959: (VV, GV) => {
+     var FV = "user-magnifying-glass",
+       kV = [],
+       iV = "e5c5",
+       lV = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
+     GV.c = {
```

#### 33. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L171-L172` → after: `L2810-L2811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2810-L2811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2810-L2811) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L171-L172)

```diff
-       icon: [512, 512, AI, XI, aI]
-     }, LI.f = LI.e
+       icon: [576, 512, kV, iV, lV]
+     }, GV.d = GV.c
```

#### 34. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L174-L175` → after: `L2813-L2814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2813-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2813-L2814) · [Before (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L174-L175)

```diff
-   11569: (II, LI) => {
-     var eI = "sparkle",
+   11961: (VV, GV) => {
+     var FV = "user-minus",
```

#### 35. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L177-L178` → after: `L2816-L2817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2816-L2817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2816-L2817) · [Before (L177-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L177-L178)

```diff
-       XI = "e5d6",
-       aI = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+       iV = "f503",
+       lV = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM256 248a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm344-96c13.3 0 24 10.7 24 24s-10.7 24-24 24l-144 0c-13.3 0-24-10.7-24-24s10.7-2 … [truncated]
```

#### 36. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L182-L183` → after: `L2821-L2822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2821-L2822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2821-L2822) · [Before (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L182-L183)

```diff
-       icon: [512, 512, AI, XI, aI]
-     }, LI.f = LI.e
+       icon: [640, 512, kV, iV, lV]
+     }, GV.g = GV.e
```

#### 37. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L185-L190` → after: `L2824-L2840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2824-L2840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2824-L2840) · [Before (L185-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L185-L190)

```diff
-   41577: (II, LI) => {
-     var eI = "square",
-       AI = [9632, 9723, 9724, 61590],
-       XI = "f0c8",
-       aI = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     LI.d = {
+   11968: (VV, GV) => {
+     var FV = "user-plus",
+       kV = [],
+       iV = "f234",
+       lV = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM528 80c13.3 0 24 10.7 24 24l0 48 48 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-48 0 0 48c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-48-4 … [truncated]
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [640, 512, kV, iV, lV]
+     }, GV.d = GV.b
+   },
+   11973: (VV, GV) => {
+     var FV = "user-secret",
+       kV = [128373],
+       iV = "f21b",
+       lV = "M171-16c-36.4 0-57.8 58.3-68.3 112L72 96c-13.3 0-24 10.7-24 24s10.7 24 24 24l24 0 0 32c0 17 3.3 33.2 9.3 48l-9.3 0 0 0-20.5 0c-15.2 0-27.5 12.3-27.5 27.5 0 3 .5 5.9 1.4 8.7l28.9 86.6C40.2 379.6 16 428.1 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L194` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2844) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L194)

```diff
-     }, LI.f = LI.d
+     }, GV.e = GV.b
```

#### 39. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L196-L200` → after: `L2846-L2850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2846-L2850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2846-L2850) · [Before (L196-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L196-L200)

```diff
-   11586: (II, LI) => {
-     var eI = "star",
-       AI = [11088, 61446],
-       XI = "f005",
-       aI = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+   11981: (VV, GV) => {
+     var FV = "user-slash",
+       kV = [62714, "user-alt-slash", "user-large-slash"],
+       iV = "f506",
+       lV = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L311.5 245.7c55-10.9 96.5-59.5 96.5-117.7 0-66.3-53.7-120-120-120-58.2 0-106.8 41.5-117.7 96.5L41-24.9zM235.6 305.4C147.9 316.6 80 391.5 80 482.3 80 498.7 93.3 512 109.7 512 … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L205` → after: `L2855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2855) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L205)

```diff
-     }, LI.h = LI.e
+     }, GV.i = GV.e
```

#### 41. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L207-L211` → after: `L2857-L2862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2857-L2862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2857-L2862) · [Before (L207-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L207-L211)

```diff
-   41585: (II, LI) => {
-     var eI = [9728],
-       AI = "f185",
-       XI = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     LI.c = {
+   11983: (VV, GV) => {
+     var FV = "user-unlock",
+       kV = [],
+       iV = "e058",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l259.6 0c-.9-5.2-1.3-10.6-1.3-16.1l0-96c0-28.5 12.4-54 32-71.5l0-4.3c-24.6-12.8-52.6-20.1-82.3-20.1l-59.4 0zM496 304l48 0c0-44.2-35.8-80-80-80s-80 35.8-80 8 … [truncated]
+     GV.d = {
```

#### 42. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L213` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2864) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L213)

```diff
-       iconName: "sun",
+       iconName: FV,
```

#### 43. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L215` → after: `L2866-L2874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2866-L2874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2866-L2874) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L215)

```diff
-     }, LI.g = LI.c
+     }, GV.h = GV.d
+   },
+   11987: (VV, GV, FV) => {
+     var kV = FV(11955);
+     GV.e = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
```

#### 44. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L217-L221` → after: `L2876-L2880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2876-L2880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2876-L2880) · [Before (L217-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L217-L221)

```diff
-   41587: (II, LI) => {
-     var eI = "triangle",
-       AI = [9650],
-       XI = "f2ec",
-       aI = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+   11990: (VV, GV) => {
+     var FV = "users-gear",
+       kV = ["users-cog"],
+       iV = "f509",
+       lV = "M320 224a104 104 0 1 0 0-208 104 104 0 1 0 0 208zM96 232a72 72 0 1 0 0-144 72 72 0 1 0 0 144zM0 416l0 32c0 17.7 14.3 32 32 32l86.7 0c-4.3-9.8-6.7-20.6-6.7-32l0-16c0-53.2 20-101.8 52.9-138.6-11.7-3.5-24.1-5.4-36.9-5.4-70.7 0-128 57.3-128 128zM616 160a72 72 0 1 0 -144 0 … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L225` → after: `L2884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2884) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L225)

```diff
-       icon: [512, 512, AI, XI, aI]
+       icon: [640, 512, kV, iV, lV]
```

#### 46. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L228-L233` → after: `L2887-L2917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2887-L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2887-L2917) · [Before (L228-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L228-L233)

```diff
-   11681: (II, LI) => {
-     var eI = "trophy",
-       AI = [127942],
-       XI = "f091",
-       aI = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     LI.c = {
+   11999: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "video",
+       kV = ["video-camera"],
+       iV = "f03d",
+       lV = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faVideo = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
+   },
+   12001: (VV, GV, FV) => {
+     var kV = FV(11999);
+ ... (15 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L237` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2921) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L237)

```diff
-     }, LI.d = LI.c
+     }, GV.faVolume = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 512, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 48. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L239-L244` → after: `L2923-L2939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2923-L2939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2923-L2939) · [Before (L239-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L239-L244)

```diff
-   11703: (II, LI) => {
-     var eI = "user",
-       AI = [128100, 62144, 62470, "user-alt", "user-large"],
-       XI = "f007",
-       aI = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
-     LI.c = {
+   12014: (VV, GV, FV) => {
+     var kV = FV(12020);
+     GV.d = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.e = GV.d, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   12020: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "volume-low",
+       kV = [128264, "volume-down"],
+       iV = "f027",
+       lV = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L248` → after: `L2943-L2981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2943-L2981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2943-L2981) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L248)

```diff
-     }, LI.f = LI.c
+     }, GV.faVolumeLow = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
+   },
+   12026: (VV, GV, FV) => {
+     var kV = FV(12005);
+     GV.e = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   12032: (VV, GV) => {
+     var FV = "volume-slash",
+       kV = [128263],
+       iV = "f2e2",
+       lV = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-249-249 0-187.3c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L179.8 114 41-24.9zM90.2 160L80 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 134.1 119.2c6.4  … [truncated]
+     GV.d = {
+ ... (23 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L250` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2983) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L250)

```diff
-   11841: (II, LI) => {
+   12049: (VV, GV) => {
```

#### 51. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L264` → after: `L2997-L3013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R2997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L2997-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L2997-L3013) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L264)

```diff
-   11858: (II, LI) => {
+   12055: (VV, GV, FV) => {
+     var kV = FV(12049);
+     GV.d = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.e = GV.d, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   12060: (VV, GV, FV) => {
+     var kV = FV(12049);
+     GV.c = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.c, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L269` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R3018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L3018) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L269)

```diff
-     LI.e = {
+     GV.d = {
```

#### 53. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L273` → after: `L3022-L3042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R3022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L3022-L3042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L3022-L3042) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L273)

```diff
-     }, LI.f = LI.e
+     }, GV.f = GV.d
+   },
+   12073: (VV, GV) => {
+     var FV = [120],
+       kV = "M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 2 … [truncated]
+     GV.b = {
+       prefix: "fas",
+       iconName: "x",
+       icon: [384, 512, FV, "58", kV]
+     }, GV.f = GV.b
+   },
+   12080: (VV, GV) => {
+     var FV = "xmark",
+       kV = [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"],
+       iV = "f00d",
+       lV = "M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L275-L276` → after: `L3044-L3045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R3044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L3044-L3045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/221.js#L3044-L3045) · [Before (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/221.js#L275-L276)

```diff
-   11866: (II, LI, eI) => {
-     var AI = eI(10503);
+   12082: (VV, GV, FV) => {
+     var kV = FV(10735);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L4-L131` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L4-L13) · [Before (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L4-L131)

```diff
-   12680: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => BI,
-       f: () => cI,
-       g: () => JI,
-       h: () => vI,
-       l: () => HI,
-       m: () => TI
-     });
-     eI(73);
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(757),
-       KI = eI(3202),
-       SI = eI(1438),
-       fI = eI(4895),
- ... (112 more removed lines; see GitHub link above)
+   12210: (VV, GV) => {
+     var FV = "youtube",
+       kV = [61802],
+       iV = "f167",
+       lV = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     GV.d = {
+       prefix: "fab",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 2. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L133-L324` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L15-L24) · [Before (L133-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L133-L324)

```diff
-   12677: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => lI,
-       g: () => sI,
-       j: () => WI
-     });
-     var AI = eI(73),
-       XI = eI(6826),
-       aI = eI(1367),
-       KI = eI(1840),
-       SI = eI(29),
-       fI = eI(6265),
-       GI = eI(3202),
-       uI = eI(757),
-       yI = eI(2532),
-       TI = eI(2593),
- ... (176 more removed lines; see GitHub link above)
+   41553: (VV, GV) => {
+     var FV = "anchor",
+       kV = [9875],
+       iV = "f13d",
+       lV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
```

#### 3. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L326-L329` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L26-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L26-L28) · [Before (L326-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L326-L329)

```diff
-   12625: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => KI,
-       g: () => aI
+   10735: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 4. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L331-L334` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L30-L38) · [Before (L331-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L331-L334)

```diff
-     var AI = eI(2510);
-     const XI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       aI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && XI.test(II.keycode),
-       KI = II => "Space" === II ? "_" : AI.l[II]
+     var FV = "bolt",
+       kV = [9889, "zap"],
+       iV = "f0e7",
+       lV = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.faBolt = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 5. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L336-L344` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L40-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L40-L49) · [Before (L336-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L336-L344)

```diff
-   12694: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => XI
-     });
-     var AI = eI(26);
- 
-     function XI() {
-       return !AI.e.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+   10825: (VV, GV) => {
+     var FV = "circle",
+       kV = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       iV = "f111",
+       lV = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.c = GV.b
```

#### 6. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L346-L512` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L51-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L51-L60) · [Before (L346-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L346-L512)

```diff
-   12724: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => yI,
-       h: () => cI,
-       j: () => vI,
-       k: () => pI,
-       m: () => JI,
-       n: () => hI,
-       r: () => BI
-     });
-     var AI = eI(73),
-       XI = eI(4129),
-       aI = eI(29),
-       KI = eI(26),
-       SI = eI(12729),
-       fI = eI(12717),
- ... (151 more removed lines; see GitHub link above)
+   41556: (VV, GV) => {
+     var FV = "cloud",
+       kV = [9729],
+       iV = "f0c2",
+       lV = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     GV.c = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.c
```

#### 7. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L514-L550` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L62-L71) · [Before (L514-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L514-L550)

```diff
-   12686: (II, LI, eI) => {
-     eI.d(LI, {
-       A: () => TI,
-       E: () => HI,
-       d: () => aI,
-       g: () => SI,
-       h: () => GI,
-       k: () => fI,
-       m: () => KI,
-       n: () => XI,
-       r: () => AI,
-       t: () => vI,
-       x: () => yI,
-       z: () => uI
-     });
-     const AI = 14,
- ... (21 more removed lines; see GitHub link above)
+   41559: (VV, GV) => {
+     var FV = "club",
+       kV = [9827],
+       iV = "f327",
+       lV = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     GV.c = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.c
```

#### 8. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L552-L650` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L73-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L73-L82) · [Before (L552-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L552-L650)

```diff
-   12709: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => yI,
-       f: () => HI,
-       g: () => vI
-     });
-     var AI = eI(73),
-       XI = eI(26),
-       aI = eI(12717),
-       KI = eI(12724),
-       SI = eI(4850),
-       fI = eI(12680),
-       GI = eI(12729),
-       uI = eI(1615);
-     const yI = 150,
-       TI = 1e3;
- ... (83 more removed lines; see GitHub link above)
+   41562: (VV, GV) => {
+     var FV = "diamond",
+       kV = [9830],
+       iV = "f219",
+       lV = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.b
```

#### 9. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L652-L666` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L84-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L84-L93) · [Before (L652-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L652-L666)

```diff
-   12768: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => KI
-     });
-     var AI = eI(73),
-       XI = eI(12656),
-       aI = eI(4126);
- 
-     function KI() {
-       const II = (0, aI.j)("shopInfo"),
-         [, LI] = (0, AI.useState)((() => (0, XI.e)(II)));
-       return (0, aI.g)("shopInfo", (II => {
-         LI((0, XI.e)(II))
-       })), !(0, XI.e)(II)
-     }
+   11174: (VV, GV) => {
+     var FV = "flag",
+       kV = [127988, 61725],
+       iV = "f024",
+       lV = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 10. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L668-L710` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L95-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L95-L104) · [Before (L668-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L668-L710)

```diff
-   12617: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => aI,
-       i: () => KI,
-       l: () => SI,
-       o: () => XI
-     });
-     var AI = eI(12625);
-     const XI = II => {
-         const LI = [];
-         II.holdingGun && LI.push({
-           kind: "reload"
-         }), II.touchscreenActionButton && LI.push({
-           kind: "touchButton",
-           label: II.touchscreenActionButton
-         });
- ... (27 more removed lines; see GitHub link above)
+   11293: (VV, GV) => {
+     var FV = "heart",
+       kV = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       iV = "f004",
+       lV = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.d
```

#### 11. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L712-L758` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L106-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L106-L115) · [Before (L712-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L712-L758)

```diff
-   12610: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => uI,
-       e: () => HI,
-       g: () => yI,
-       j: () => vI
-     });
-     var AI = eI(73),
-       XI = eI(29),
-       aI = eI(1840),
-       KI = eI(12617),
-       SI = eI(12633);
-     let fI = null;
-     const GI = () => fI,
-       uI = II => {
-         (0, KI.l)(fI, II) || (fI = II, XI.i.zy(SI.f, fI))
- ... (31 more removed lines; see GitHub link above)
+   41566: (VV, GV) => {
+     var FV = "hexagon",
+       kV = [11043],
+       iV = "f312",
+       lV = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     GV.c = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.d = GV.c
```

#### 12. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L760-L791` → after: `L117-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L117-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L117-L126) · [Before (L760-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L760-L791)

```diff
-   12547: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => KI,
-       e: () => aI,
-       f: () => fI,
-       g: () => SI
-     });
-     var AI = eI(1840),
-       XI = eI(1794);
-     const aI = "controllerInventoryCursorChanged",
-       KI = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
- ... (16 more removed lines; see GitHub link above)
+   11505: (VV, GV) => {
+     var FV = "moon",
+       kV = [127769, 9214],
+       iV = "f186",
+       lV = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.i = GV.e
```

#### 13. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L793-L827` → after: `L128-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L128-L137) · [Before (L793-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L793-L827)

```diff
-   12544: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => TI,
-       h: () => SI,
-       l: () => fI,
-       m: () => KI,
-       n: () => aI,
-       q: () => uI,
-       r: () => yI
-     });
-     let AI = null;
-     const XI = new Set,
-       aI = II => (AI = II, () => {
-         if (AI === II) {
-           AI = null;
-           for (const II of XI) II()
- ... (19 more removed lines; see GitHub link above)
+   11588: (VV, GV) => {
+     var FV = "person-military-pointing",
+       kV = [],
+       iV = "e54a",
+       lV = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     GV.c = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.c
```

#### 14. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L829-L832` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L139-L141) · [Before (L829-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L829-L832)

```diff
-   12554: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => aI,
-       e: () => KI
+   10590: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 15. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L834-L852` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L143-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/222.js#L143-L150) · [Before (L834-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/222.js#L834-L852)

```diff
-     var AI = eI(73);
-     const XI = new WeakMap,
-       aI = II => {
-         var LI, eI;
-         return null !== (LI = null === (eI = XI.get(II)) || void 0 === eI ? void 0 : eI.current) && void 0 !== LI ? LI : null
-       },
-       KI = (II, LI) => {
-         const eI = (0, AI.useRef)(LI);
-         eI.current = LI;
-         const aI = (0, AI.useRef)(null);
-         (0, AI.useEffect)((() => {
-           const LI = II.current,
-             AI = aI.current;
-           LI !== AI && (AI && XI.get(AI) === eI && XI.delete(AI), aI.current = LI, LI && XI.set(LI, eI))
-         })), (0, AI.useEffect)((() => () => {
-           const II = aI.current;
- ... (3 more removed lines; see GitHub link above)
+     var FV = "plus",
+       kV = [10133, 61543, "add"],
+       iV = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, "2b", iV]
+     }, GV.faPlus = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = "2b", GV.svgPathData = iV, GV.aliases = kV
```
