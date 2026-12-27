# Changed — Bundle Modifications Report (Part 031 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `31 / 129` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L30-L38` → after: `L61-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L61-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L61-L85) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L30-L38)

```diff
-       } = (0, Ri.H)(), Zi = (0, vi.jsxs)(ei.e, {
-         level: 2,
-         surface: "panel",
-         className: mi()("Label", {
-           ClickableLabel: void 0 !== Pi
-         }),
-         onClick: Pi,
-         children: [Di(Ui), Gi && (0, vi.jsx)(Ii.e, {
-           name: "circle-info"
+       } = (0, IZ.J)(), [NZ, gZ] = (0, aZ.useState)(!1), [CZ, vZ] = (0, aZ.useState)(""), uZ = NZ || null !== pZ && fZ.indexOf(pZ) >= QZ, qZ = (uZ || fZ.length <= QZ) && null !== sZ && fZ.length > sZ, hZ = CZ.trim().toLowerCase();
+       let oZ = uZ ? fZ : fZ.slice(0, QZ);
+       return qZ && "" !== hZ && (oZ = oZ.filter((ZZ => ZZ.toLowerCase().includes(hZ)))), (0, MZ.jsxs)(MZ.Fragment, {
+         children: [qZ && (0, MZ.jsx)(eZ.e, {
+           className: "LobbyManageFilter",
+           placeholderText: rZ("lobbyManage:findName"),
+           ariaLabel: rZ("lobbyManage:findName"),
+           onValueChange: ZZ => {
+             vZ(ZZ)
+           }
+         }), oZ.length > 0 && (0, MZ.jsx)("div", {
+           className: "PlayerRows",
+           children: oZ.map(((ZZ, fZ) => yZ(ZZ, oZ.length - fZ)))
+         }), !uZ && fZ.length > QZ && (0, MZ.jsx)("div", {
+           className: "LobbyManageMore",
+           children: (0, MZ.jsx)(zZ.i, {
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L58-L61` → after: `L92-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L92-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L92-L97) · [Before (L58-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L58-L61)

```diff
-         checked: ui,
-         setChecked: Ui,
-         disabled: Ri = !1,
-         ariaLabel: Wi
+         value: fZ,
+         placeholder: QZ,
+         ariaLabel: sZ,
+         maxLength: GZ,
+         wide: pZ = !1,
+         onSave: yZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L63-L75` → after: `L99-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L99-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L99-L133) · [Before (L63-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L63-L75)

```diff
-       return (0, vi.jsx)(ei.e, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": Ri || void 0,
-         onClick: ii => {
-           Ri || Ui(!ui)
-         },
-         children: (0, vi.jsx)(Gi.d, {
-           checked: ui,
-           onChange: ii => {
-             Ui(ii.target.checked)
+       const rZ = (0, aZ.useRef)(null),
+         [NZ, IZ] = (0, aZ.useState)(0),
+         CZ = (0, aZ.useRef)(!0),
+         KZ = (0, aZ.useRef)(null),
+         vZ = (0, aZ.useRef)({
+           value: fZ,
+           onSave: yZ
+         });
+       vZ.current = {
+         value: fZ,
+         onSave: yZ
+       };
+       const uZ = () => {
+         const ZZ = KZ.current;
+         KZ.current = null, null !== ZZ && ZZ !== vZ.current.value && vZ.current.onSave(ZZ).then((() => {
+           CZ.current && IZ((ZZ => ZZ + 1))
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L77-L78` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L135) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L77-L78)

```diff
-           disabled: Ri,
-           ariaLabel: Wi
+           onEnter: uZ
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L85-L87` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L150-L156) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L85-L87)

```diff
-         checked: ui,
-         setChecked: Ui,
-         disabled: ei
+         name: yZ,
+         place: NZ,
+         openedIn: gZ,
+         isYou: CZ,
+         manage: vZ,
+         hiddenNames: uZ,
+         zIndex: qZ
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L90-L99` → after: `L197-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L197-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L197-L203) · [Before (L90-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L90-L99)

```diff
-         className: mi()("SwitchContainer", {
-           SwitchContainerDisabled: ei
-         }),
-         onClick: () => {
-           ei || Ui(!ui)
-         },
-         children: (0, vi.jsx)(Gi.d, {
-           checked: ui,
-           onChange: ii => {
-             Ui(ii.target.checked)
+         className: "LobbyManagePlayerRow",
+         "data-lobby-manage-row": yZ,
+         children: (0, MZ.jsxs)(nZ.e, {
+           playerSocialPreview: lZ,
+           isFriend: mZ,
+           onFriendRemoved: ZZ => {
+             AZ.e.removeFriendFromState(ZZ)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L101` → after: `L205-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L205-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L205-L350) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L101)

```diff
-           disabled: !!ei
+           status: jZ,
+           opensProfileCard: !CZ && (0, JZ.i)(!0, yZ, uZ),
+           zIndex: qZ,
+           children: [null !== eZ && (0, MZ.jsxs)("div", {
+             className: "LobbyManageButtons",
+             children: ["ban" === eZ.kind && (0, MZ.jsxs)(hZ.M, {
+               className: "LobbyManageIconButton SmallTextLight",
+               analyticsClick: {
+                 id: "lobby_manage.ban",
+                 value: "row"
+               },
+               onClick: () => {
+                 dZ(null), xZ({
+                   type: "ban",
+                   name: yZ
+                 }, HZ)
+ ... (130 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L105-L116` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L354) · [Before (L105-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L105-L116)

```diff
-   },
-   8298: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => vi
-     });
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(7387),
-       mi = Ui(1470),
-       li = Ui(1557),
-       Gi = Ui(1366);
-     const Ii = [...Wi.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+     var PZ = QZ(6073);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L124-L143` → after: `L365-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L365-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L365-L477) · [Before (L124-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L124-L143)

```diff
-       } = (0, mi.H)(), Ri = (ii.advancedMode ? Ii.map((ui => [ui, ii.callbacks[ui]])) : Wi.i.map((ui => [ui, ii.callbacks[ui]]))).map((ii => {
-         let [Ui, ei] = ii;
-         return (0, Gi.jsx)(Si, {
-           plugin: Ui,
-           callbacks: ei,
-           disabled: ui
-         }, Ui)
-       }));
-       return Ui ? (0, Gi.jsx)("div", {
-         className: "PluginsGrid",
-         children: Ri
-       }) : (0, Gi.jsxs)("div", {
-         className: "BloxdForm",
-         children: [(0, Gi.jsx)("div", {
-           className: "SectionTitle",
-           children: ei("worldBuilder:pluginsSection")
- ... (4 more removed lines; see GitHub link above)
+       } = (0, IZ.J)(), gZ = (0, qZ.i)("players"), CZ = (0, qZ.i)("hiddenPlayerNames"), vZ = (0, aZ.useRef)(null), {
+         state: uZ
+       } = pZ, nZ = null === gZ.localId ? null : null !== (fZ = null === (QZ = gZ.byId[gZ.localId]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : null, [JZ] = (0, aZ.useState)((() => (0, oZ.q)(uZ, nZ))), cZ = (0, oZ.m)(JZ, uZ, nZ), [bZ, AZ] = (0, aZ.useState)(!1), W … [truncated]
+       (0, aZ.useEffect)((() => {
+         var ZZ, fZ;
+         if (null === yZ) return;
+         const QZ = null === (ZZ = vZ.current) || void 0 === ZZ ? void 0 : ZZ.querySelector(`[data-lobby-manage-row="${CSS.escape(yZ.name)}"]`);
+         null === QZ || void 0 === QZ || QZ.scrollIntoView({
+           block: "center"
+         }), null === QZ || void 0 === QZ || null === (fZ = QZ.querySelector(".ProfilePreview")) || void 0 === fZ || fZ.focus({
+           preventScroll: !0
+         }), rZ(yZ.seq)
+       }), [null === yZ || void 0 === yZ ? void 0 : yZ.seq]);
+       const LZ = ZZ => (fZ, QZ) => (0, MZ.jsx)(HZ, {
+         name: fZ,
+         place: (0, oZ.d)(uZ, fZ),
+ ... (97 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L150-L155` → after: `L499-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L499-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L499-L505) · [Before (L150-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L150-L155)

```diff
-         plugin: ui,
-         callbacks: {
-           isEnabled: Ui,
-           GV: ei
-         },
-         disabled: Wi
+         state: sZ,
+         lobbyName: GZ,
+         listed: pZ,
+         isListed: yZ,
+         zW: rZ,
+         qP: NZ,
+         statusOf: gZ
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L158-L159` → after: `L508-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L508-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L508-L573) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L158-L159)

```diff
-         t: Ii
-       } = (0, mi.H)(), vi = Ui();
+         t: CZ,
+         selectedLanguage: KZ
+       } = (0, IZ.J)(), vZ = (0, AZ.k)(), uZ = (0, qZ.i)("players"), hZ = null === uZ.localId ? null : null !== (fZ = null === (QZ = uZ.byId[uZ.localId]) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : null, oZ = (0, aZ.useMemo)((() => (0, OZ.l)(vZ.friends, GZ, sZ.her … [truncated]
+         let {
+           refused: fZ,
+           listed: QZ,
+           here: aZ,
+           friends: sZ,
+           excluded: GZ
+         } = ZZ;
+         const pZ = mZ(GZ),
+           yZ = ZZ => ZZ.filter((ZZ => {
+             const fZ = ZZ.toLowerCase();
+             return !pZ.has(fZ) && (pZ.add(fZ), !0)
+           }));
+         return {
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L161-L188` → after: `L575-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L575-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L575-L605) · [Before (L161-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L161-L188)

```diff
-         level: 2,
-         className: Ri()("PluginCard", {
-           PluginCardEnabled: vi,
-           PluginCardDisabledForm: Wi
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": Wi || void 0,
-         onClick: () => {
-           Wi || ei(!vi)
-         },
-         children: [(0, Gi.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Gi.jsx)("img", {
-             src: `/textures/games/classic/customGames/${ui}.png`,
-             alt: ui
-           })
- ... (12 more removed lines; see GitHub link above)
+         className: "LobbyManageBox",
+         children: [(0, MZ.jsx)(zZ.i, {
+           label: CZ("worldSocial:whitelist"),
+           meta: pZ.length
+         }), (0, MZ.jsx)(RZ.e, {
+           label: CZ("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: CZ("socialBar:enterPlayerName"),
+           onSubmit: async ZZ => {
+             const fZ = await NZ(ZZ);
+             return fZ.ok && eZ((fZ => [ZZ, ...fZ])), fZ
+           }
+         }), iZ.length > 0 && (0, MZ.jsx)("div", {
+           className: "PlayerRows",
+           children: iZ.map(((ZZ, fZ) => tZ(ZZ, iZ.length - fZ)))
+         }), (0, MZ.jsx)(dZ, {
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L223-L224` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L612-L613) · [Before (L223-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L223-L224)

```diff
-         textKey: ui,
-         allowed: Ui
+         manage: fZ,
+         listing: QZ
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L228-L235` → after: `L617-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L617-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L617-L670) · [Before (L228-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L228-L235)

```diff
-       } = (0, Wi.H)();
-       return (0, li.jsxs)("li", {
-         className: Ri()("PolicyListItem", Ui ? "Allowed" : "NotAllowed"),
-         children: [(0, li.jsx)(mi.e, {
-           name: Ui ? "check" : "x"
-         }), (0, li.jsx)("span", {
-           children: ei(ui)
-         })]
+       } = (0, IZ.J)(), GZ = (ZZ, QZ) => ((0, sZ.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: ZZ
+       }), fZ.send({
+         type: "setListing",
+         field: ZZ,
+         value: QZ
+       }, `listing:${ZZ}`)), pZ = ZZ => {
+         const QZ = fZ.statusOf(`listing:${ZZ}`);
+         return QZ && !QZ.ok && (0, MZ.jsx)("div", {
+           className: "LobbyManageFieldError",
+           children: (0, MZ.jsx)(XZ, {
+             status: QZ
+           })
+         })
+       };
+ ... (38 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L241-L242` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L676-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L676-L678) · [Before (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L241-L242)

```diff
-         allowed: ui,
-         notAllowed: Ui
+         value: fZ,
+         ariaLabel: QZ,
+         onSave: sZ
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L244-L252` → after: `L680-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L680-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L680-L715) · [Before (L244-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L244-L252)

```diff
-       return (0, li.jsxs)("ul", {
-         className: "PolicyList",
-         children: [ui.map((ii => (0, li.jsx)(Gi, {
-           textKey: ii,
-           allowed: !0
-         }, ii))), Ui.map((ii => (0, li.jsx)(Gi, {
-           textKey: ii,
-           allowed: !1
-         }, ii)))]
+       const GZ = (0, aZ.useRef)(null),
+         pZ = (0, aZ.useRef)({
+           value: fZ,
+           onSave: sZ
+         });
+       pZ.current = {
+         value: fZ,
+         onSave: sZ
+       };
+       const yZ = (0, aZ.useRef)(null),
+         rZ = (0, aZ.useRef)(!1),
+         NZ = ZZ => {
+           rZ.current && ZZ.value !== pZ.current.value && ZZ.value !== yZ.current && (yZ.current = ZZ.value, pZ.current.onSave(ZZ.value))
+         };
+       return (0, aZ.useEffect)((() => {
+         GZ.current && document.activeElement !== GZ.current && (GZ.current.value = fZ)
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L276` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L721) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L276)

```diff
-         onScrolledToEnd: ui
+         manage: fZ
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L278-L284` → after: `L723-L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L723-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L723-L733) · [Before (L278-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L278-L284)

```diff
-       return (0, Pi.jsx)(vi.e, {
-         className: "PublishingPolicyRows",
-         onScrolledToEnd: ui,
-         children: (0, Pi.jsx)(Si.d, {
-           allowed: Di,
-           notAllowed: Zi
-         })
+       const {
+         lobbyName: QZ,
+         shownLobbyName: aZ
+       } = (0, qZ.i)("connectedGame");
+       return fZ.state.you.canSetVisibility && null !== QZ ? (0, MZ.jsx)(Zf, {
+         manage: fZ,
+         lobbyName: QZ,
+         worldCode: null !== aZ && void 0 !== aZ ? aZ : QZ
+       }, QZ) : (0, MZ.jsx)(ff, {
+         manage: fZ,
+         lobbyName: null !== QZ && void 0 !== QZ ? QZ : ""
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L290` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L744-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L744-L746) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L290)

```diff
-         onAnswer: ui
+         manage: QZ,
+         lobbyName: GZ,
+         worldCode: pZ
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L292-L312` → after: `L748-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L748-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L748-L771) · [Before (L292-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L292-L312)

```diff
-       const [Ui, Ri] = (0, ei.useState)(!1), [Wi, li] = (0, ei.useState)(!1), Ii = (0, ei.useCallback)((() => {
-         li(!0)
-       }), []);
-       return (0, Pi.jsxs)(Gi.h, {
-         close: () => {
-           ui(!1)
-         },
-         className: "PublishingPolicyPopup",
-         title: "worldBuilder:publishingPolicy",
-         padStartsOn: "content",
-         confirm: {
-           text: "worldBuilder:publishAsGame",
-           disabled: !Ui,
-           onClick: () => {
-             ui(!0)
-           }
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: yZ
+       } = (0, IZ.J)(), {
+         settings: rZ,
+         loading: NZ,
+         change: gZ,
+         retry: CZ,
+         refresh: KZ
+       } = (0, VZ.m)(GZ), uZ = (0, AZ.k)(), {
+         state: qZ
+       } = QZ, oZ = (0, aZ.useRef)(rZ);
+       oZ.current = rZ;
+       const nZ = BZ(null !== (fZ = qZ.whitelist) && void 0 !== fZ ? fZ : []),
+         JZ = null !== qZ.whitelist;
+       (0, aZ.useEffect)((() => {
+         const ZZ = oZ.current;
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L314-L322` → after: `L773-L851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L773-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L773-L851) · [Before (L314-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L314-L322)

```diff
-         },
-         children: [(0, Pi.jsx)(Xi, {
-           onScrolledToEnd: Ii
-         }), (0, Pi.jsx)(mi.f, {
-           className: "PublishingPolicyAgree",
-           label: Wi ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
-           disabled: !Wi,
-           onLabelClick: () => {
-             Ri(!Ui)
+         }), QZ
+       }, bZ = (ZZ, fZ) => {
+         null !== fZ && "error" in fZ && QZ.showStatus(ZZ, {
+           ok: !1,
+           text: [yZ(fZ.error)]
+         })
+       }, WZ = async ZZ => {
+         if (null === rZ || ZZ === rZ.visibility) return;
+         (0, sZ.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: ZZ
+         });
+         const fZ = "whitelist" === ZZ ? (0, OZ.h)((0, OZ.l)(uZ.friends, GZ, qZ.here.map((ZZ => ZZ.name))), FZ.e.getRecentlyInvited(GZ), rZ.whitelist) : [],
+           QZ = await cZ({
+             setVisibility: ZZ
+           }, (fZ => ({
+ ... (63 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L324-L328` → after: `L853-L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L853-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L853-L879) · [Before (L324-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L324-L328)

```diff
-           children: (0, Pi.jsx)(mi.d, {
-             checked: Ui,
-             setChecked: Ri,
-             disabled: !Wi
-           })
+           qP: async ZZ => {
+             (0, sZ.reportAnalyticsClick)({
+               id: "lobby_manage.whitelist_add",
+               value: "field"
+             });
+             const fZ = await cZ({
+               whitelistAdd: [ZZ]
+             }, (fZ => (0, OZ.x)(fZ, [ZZ], !0)));
+             return null === fZ ? {
+               ok: !1,
+               error: yZ("worldSocial:changeFailed")
+             } : "error" in fZ ? {
+               ok: !1,
+               error: yZ(fZ.error)
+             } : (0, OZ.n)(fZ.notFound, ZZ) ? {
+               ok: !1,
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L333` → after: `L884-L889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L884-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L884-L889) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L333)

```diff
-     function zi() {
+     function ff(ZZ) {
+       var fZ;
+       let {
+         manage: QZ,
+         lobbyName: aZ
+       } = ZZ;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L336-L341` → after: `L892-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L892-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L892-L911) · [Before (L336-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L336-L341)

```diff
-       } = (0, Wi.H)(), [ui, Ui] = (0, ei.useState)(!1);
-       return (0, Pi.jsxs)(Pi.Fragment, {
-         children: [(0, Pi.jsxs)(Ii.U, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             Ui(!0)
+       } = (0, IZ.J)(), {
+         state: pZ
+       } = QZ, yZ = (0, rZ.g)(), NZ = null !== (fZ = pZ.whitelist) && void 0 !== fZ ? fZ : [];
+       return (0, MZ.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, MZ.jsxs)(PZ.e, {
+           className: "LobbyManageBox",
+           children: [(0, MZ.jsx)(zZ.i, {
+             label: GZ("worldSocial:whoCanJoin")
+           }), (0, MZ.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: GZ(`worldSocial:${pZ.visibility}`)
+           })]
+         }), "whitelist" === pZ.visibility && pZ.you.canEditWhitelist && (0, MZ.jsx)(lZ, {
+           state: pZ,
+           lobbyName: aZ,
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L343-L348` → after: `L913-L945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L913-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L913-L945) · [Before (L343-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L343-L348)

```diff
-           children: [(0, Pi.jsx)(li.e, {
-             name: "shield-halved"
-           }), " ", ii("worldBuilder:publishingPolicy")]
-         }), ui && (0, Pi.jsx)(Gi.h, {
-           close: () => {
-             Ui(!1)
+           zW: (ZZ, fZ) => {
+             (0, sZ.reportAnalyticsClick)(fZ ? {
+               id: "lobby_manage.whitelist_add",
+               value: "oC"
+             } : {
+               id: "lobby_manage.whitelist_remove"
+             });
+             const aZ = ZZ.toLowerCase();
+             yZ.hold(aZ, fZ, QZ.send(fZ ? {
+               type: "whitelistAdd",
+               names: [ZZ]
+             } : {
+               type: "whitelistRemove",
+               name: ZZ
+             }, `whitelist:${aZ}`))
+           },
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L350-L353` → after: `L947-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L947-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L947-L950) · [Before (L350-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L350-L353)

```diff
-           exitButton: !0,
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           children: (0, Pi.jsx)(Xi, {})
+           statusOf: ZZ => QZ.statusOf(`whitelist:${ZZ.toLowerCase()}`)
+         }), "public" === pZ.visibility && null !== pZ.listing && (0, MZ.jsx)(xZ, {
+           manage: QZ,
+           listing: pZ.listing
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L357-L413` → after: `L954-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L954-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L954-L958) · [Before (L357-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L357-L413)

```diff
-   },
-   8280: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Xi,
-       g: () => Qi,
-       h: () => Yi
-     });
-     Ui(80);
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(476),
-       mi = Ui(7387),
-       li = Ui(780),
-       Gi = Ui(8286),
-       Ii = Ui(5583),
-       vi = Ui(1845),
- ... (41 more removed lines; see GitHub link above)
+     var Qf = QZ(10927),
+       af = QZ(1794);
+     const sf = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const Gf = (0, aZ.memo)((function(ZZ) {
+       var fZ;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L415-L418` → after: `L960-L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L960-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L960-L966) · [Before (L415-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L415-L418)

```diff
-         label: ui,
-         caption: Ui,
-         problem: ei,
-         children: Ri
+         rule: QZ,
+         value: aZ,
+         status: sZ,
+         pending: GZ,
+         hiddenNames: pZ,
+         YF: yZ,
+         onAction: rZ
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L420-L430` → after: `L968-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L968-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L968-L988) · [Before (L420-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L420-L430)

```diff
-       return (0, Zi.jsxs)("div", {
-         className: "ManageStackedField",
-         children: [void 0 !== ui && (0, Zi.jsx)("div", {
-           className: "ManageStackedFieldLabel",
-           children: ui
-         }), Ri, ei && (0, Zi.jsx)("div", {
-           className: "ManageStackedFieldProblem",
-           children: ei
-         }), !ei && Ui && (0, Zi.jsx)("div", {
-           className: "ManageStackedFieldCaption",
-           children: Ui
+       const {
+         t: NZ
+       } = (0, IZ.J)(), gZ = ZZ => yZ(QZ, ZZ), CZ = (ZZ, fZ) => {
+         rZ(QZ, ZZ, fZ)
+       }, KZ = (0, SZ.b)(NZ, QZ.label, pZ), vZ = QZ.info ? (0, SZ.b)(NZ, QZ.info, pZ) : void 0, uZ = QZ.placeholder ? (0, SZ.b)(NZ, QZ.placeholder, pZ) : void 0, qZ = (null !== (fZ = QZ.options) && void 0 !== fZ ? fZ : []).map((ZZ => ({
+         value: ZZ.value,
+         label: (0, SZ.b)(NZ, ZZ.label, pZ)
+       }))), zZ = Math.max(0, ...qZ.map((ZZ => function(ZZ) {
+         let fZ = 0;
+         for (const QZ of ZZ) fZ += sf.test(QZ) ? 2 : 1;
+         return fZ
+       }(ZZ.label)))), oZ = sZ && (0, MZ.jsx)("div", {
+         className: "LobbyManageRuleStatus",
+         children: (0, MZ.jsx)(XZ, {
+           status: sZ
+         })
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L432-L453` → after: `L990-L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L990-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L990-L1058) · [Before (L432-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L432-L453)

```diff
-       })
-     }
- 
-     function zi(ii) {
-       let {
-         label: ui,
-         caption: Ui,
-         disabled: ei,
-         children: Wi
-       } = ii;
-       return (0, Zi.jsxs)("div", {
-         className: Ri()("ManageField", {
-           ManageFieldDisabled: ei
-         }),
-         children: [(0, Zi.jsxs)("div", {
-           className: "ManageFieldText",
- ... (6 more removed lines; see GitHub link above)
+       });
+       return "toggle" === QZ.kind ? (0, MZ.jsxs)(MZ.Fragment, {
+         children: [(0, MZ.jsx)(Qf.b, {
+           label: KZ,
+           checked: !0 === aZ,
+           circleInfoText: vZ,
+           disabled: GZ,
+           onClick: gZ
+         }), oZ]
+       }) : "choice" === QZ.kind && qZ.length <= 3 ? (0, MZ.jsxs)(MZ.Fragment, {
+         children: [(0, MZ.jsx)(Qf.f, {
+           label: KZ,
+           options: qZ,
+           value: String(aZ),
+           circleInfoText: vZ,
+           onChange: gZ
+ ... (53 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L455-L458` → after: `L1060-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1060-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1060-L1064) · [Before (L455-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L455-L458)

```diff
-         }), (0, Zi.jsx)("div", {
-           className: "ManageFieldControl",
-           children: Wi
-         })]
+         }), "names" === QZ.kind && (0, MZ.jsx)(pf, {
+           names: Array.isArray(aZ) ? aZ : [],
+           pending: GZ,
+           onAction: CZ
+         }), oZ]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L460` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1066) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L460)

```diff
-     }
+     }));
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L465-L468` → after: `L1070-L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1070-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1070-L1072) · [Before (L465-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L465-L468)

```diff
-         schematicData: ei,
-         updateSchematicData: Ri,
-         publishFormEnabled: vi,
-         formEnabled: Di
+         names: fZ,
+         pending: QZ,
+         onAction: sZ
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L472-L500` → after: `L1076-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1076-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1076-L1078) · [Before (L472-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L472-L500)

```diff
-       } = (0, Si.H)(), Yi = !vi, di = {
-         tpRequests: {
-           isEnabled: () => !ei.disableTpRequests,
-           GV: ii => Ri("disableTpRequests", !ii)
-         },
-         spawnProtection: {
-           isEnabled: () => !ei.disableSpawnProtection,
-           GV: ii => Ri("disableSpawnProtection", !ii)
-         },
-         spawnReset: {
-           isEnabled: () => !!ei.enableSpawnReset,
-           GV: ii => Ri("enableSpawnReset", ii)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!ei.enableSmpMarketplace,
-           GV: ii => Ri("enableSmpMarketplace", ii)
- ... (13 more removed lines; see GitHub link above)
+       } = (0, IZ.J)(), pZ = (0, aZ.useRef)(null), [yZ, rZ] = (0, aZ.useState)(""), NZ = () => {
+         const ZZ = yZ.trim();
+         "" !== ZZ && (sZ(ZZ, "add"), pZ.current && (pZ.current.value = ""), rZ(""))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L502-L635` → after: `L1080-L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1080-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1080-L1091) · [Before (L502-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L502-L635)

```diff
-       return (0, Zi.jsxs)(Zi.Fragment, {
-         children: [!1 === ei.schematicContainsSpawnBlock && (0, Zi.jsx)("div", {
-           className: "ManageWarningBanner",
-           children: Qi("worldBuilder:mustContainSpawnBlock")
-         }), (0, Zi.jsxs)("div", {
-           className: "ManageSettingsGrid",
-           children: [(0, Zi.jsxs)(Xi, {
-             icon: "globe",
-             title: Qi("worldBuilder:worldRulesSection"),
-             disabled: !Di,
-             children: [(0, Zi.jsx)(zi, {
-               label: Qi("classic:defaultGamemode"),
-               caption: Qi("classic:defaultGamemodeDescription"),
-               disabled: Yi,
-               children: (0, Zi.jsx)(Ii.e, {
-                 controlClassName: "ManageDropdown",
- ... (118 more removed lines; see GitHub link above)
+       return (0, MZ.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [fZ.map((ZZ => (0, MZ.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, MZ.jsx)("span", {
+             className: "LobbyManageNameText",
+             children: ZZ
+           }), (0, MZ.jsx)(hZ.g, {
+             className: "LobbyManageIconButton SmallTextLight",
+             ariaLabel: GZ("lobbyManage:removeName", {
+               name: ZZ
+             }),
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L637-L639` → after: `L1093-L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1093-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1093-L1116) · [Before (L637-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L637-L639)

```diff
-             advancedMode: !0,
-             hideWrapper: !0
-           })
+             onClick: () => {
+               sZ(ZZ, "remove")
+             },
+             children: (0, MZ.jsx)(KZ.d, {
+               name: "xmark"
+             })
+           })]
+         }, ZZ))), (0, MZ.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [(0, MZ.jsx)(eZ.e, {
+             domRef: pZ,
+             placeholderText: GZ("lobbyManage:namePlaceholder"),
+             ariaLabel: GZ("lobbyManage:namePlaceholder"),
+             maxLength: 32,
+             onValueChange: ZZ => {
+               rZ(ZZ)
+ ... (8 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L643-L686` → after: `L1120-L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1120-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1120-L1126) · [Before (L643-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L643-L686)

```diff
-   },
-   8273: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       h: () => Yu,
-       c: () => zu,
-       d: () => Qu,
-       j: () => du
-     });
-     var ei = Ui(80),
-       Ri = Ui(1803),
-       Wi = Ui(1939),
-       mi = Ui(2304),
-       li = Ui(1470),
-       Gi = Ui(1956),
-       Ii = Ui(1815),
-       vi = Ui(1845),
- ... (28 more removed lines; see GitHub link above)
+     const yf = [{
+       group: "gameplay",
+       title: "lobbyManage:gameplay"
+     }, {
+       group: "world",
+       title: "lobbyManage:world"
+     }];
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L689-L694` → after: `L1129-L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1129-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1129-L1135) · [Before (L689-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L689-L694)

```diff
-       const Ui = document.createElement("canvas"),
-         {
-           width: ei,
-           height: Ri
-         } = function(ii, ui) {
-           const Ui = Math.min(1, Vi / Math.max(ii, ui));
+       return yf.map((QZ => {
+         let {
+           group: aZ,
+           title: sZ
+         } = QZ;
+         const GZ = ZZ.filter((ZZ => ZZ.group === aZ && void 0 === ZZ.parent)).map((QZ => {
+           const aZ = !0 === fZ(QZ) ? ZZ.filter((ZZ => ZZ.parent === QZ.key)) : [];
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L696-L697` → after: `L1137-L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1137-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1137-L1138) · [Before (L696-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L696-L697)

```diff
-             width: Math.max(1, Math.round(ii * Ui)),
-             height: Math.max(1, Math.round(ui * Ui))
+             rule: QZ,
+             children: aZ
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L699-L711` → after: `L1140-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1140-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1140-L1146) · [Before (L699-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L699-L711)

```diff
-         }(ii.naturalWidth, ii.naturalHeight);
-       Ui.width = ei, Ui.height = Ri;
-       const Wi = Ui.getContext("2d");
-       if (!Wi) throw new Error(`No 2d context for a ${ei}x${Ri} canvas`);
-       Wi.imageSmoothingQuality = "high", Wi.drawImage(ii, 0, 0, ei, Ri);
-       let mi = .92,
-         li = Ui.toDataURL("image/jpeg", mi);
-       for (; .75 * li.length > ui && mi > .05;) mi -= .05, li = Ui.toDataURL("image/jpeg", mi);
-       if (!li.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${ei}x${Ri} canvas`);
-       return {
-         dataUrl: li,
-         finalQuality: mi
-       }
+         }));
+         return {
+           group: aZ,
+           title: sZ,
+           items: GZ
+         }
+       }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L713-L727` → after: `L1148-L1159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1148-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1148-L1159) · [Before (L713-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L713-L727)

```diff
-     async function xi(ii) {
-       const ui = await
-       function(ii) {
-         return new Promise(((ui, Ui) => {
-           const ei = new FileReader;
-           ei.onload = () => ui(ei.result), ei.onerror = () => {
-             var ii;
-             return Ui(null !== (ii = ei.error) && void 0 !== ii ? ii : new Error("Couldn't read the file"))
-           }, ei.readAsDataURL(ii)
-         }))
-       }(ii), Ui = await
-       function(ii) {
-         return new Promise(((ui, Ui) => {
-           const ei = new Image;
-           ei.onload = () => ui(ei), ei.onerror = () => Ui(new yi("Failed to load image")), ei.src = ii
+ 
+     function Nf(ZZ) {
+       return ZZ.flatMap((ZZ => {
+         let {
+           items: fZ
+         } = ZZ;
+         return fZ.flatMap((ZZ => {
+           let {
+             rule: fZ,
+             children: QZ
+           } = ZZ;
+           return [fZ, ...QZ]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L729-L741` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1161) · [Before (L729-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L729-L741)

```diff
-       }(ui);
-       if (0 === Ui.naturalWidth || 0 === Ui.naturalHeight) throw new yi(`Image has no size (${Ui.naturalWidth}x${Ui.naturalHeight})`);
-       if (Ui.naturalHeight > Ui.naturalWidth) throw new fi;
-       const ei = 1024 * ci,
-         {
-           dataUrl: Ri,
-           finalQuality: Wi
-         } = Fi(Ui, ei);
-       if (Math.ceil(.75 * Ri.length) > ei) throw new Ni;
-       return {
-         base64Jpg: Ri,
-         heavilyCompressed: Wi < oi
-       }
+       }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L747-L750` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1166-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1166-L1167) · [Before (L747-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L747-L750)

```diff
-         schematicId: Ui,
-         hasReadUploadPolicy: Ri,
-         onPolicyValidationError: Gi,
-         onThumbnailReady: Ii
+         manage: fZ,
+         rowsShown: QZ
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L754-L800` → after: `L1171-L1200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1171-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1171-L1200) · [Before (L754-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L754-L800)

```diff
-       } = (0, li.H)(), [Di, Zi] = (0, ei.useState)(null), [Qi, zi] = (0, ei.useState)(""), [Yi, di] = (0, ei.useState)(""), [si, Ti] = (0, ei.useState)(!0), [qi, gi] = (0, ei.useState)(!1), ri = (0, ei.useRef)(!1), [Vi, ci] = (0, ei.useState)(null), [oi, Fi] = (0, ei.useState)(!1 … [truncated]
-         getRootProps: Ji,
-         getInputProps: wi,
-         isDragActive: Bi
-       } = (0, Oi.b)({
-         accept: {
-           "image/*": Hi
-         },
-         multiple: !1,
-         onDropRejected: ii => {
-           ii.some((ii => ii.errors.some((ii => "file-invalid-type" === ii.code)))) && (bi(""), ci(Pi("feedback:fileTypeImages")))
-         },
-         onDrop: async ii => {
-           if (0 === ii.length) return;
-           const ui = ii[0],
-             Ui = bi(ui.name);
- ... (31 more removed lines; see GitHub link above)
+       } = (0, IZ.J)(), pZ = (0, qZ.i)("hiddenPlayerNames"), {
+         rules: yZ
+       } = fZ.state, NZ = (0, rZ.g)(), gZ = ZZ => {
+         const fZ = NZ.get(ZZ.key);
+         return void 0 === fZ ? ZZ.value : fZ
+       }, CZ = rf(yZ, gZ), [KZ] = (0, aZ.useState)((() => Nf(CZ).map((ZZ => ZZ.key)))), vZ = QZ === 1 / 0 ? null : new Set(KZ.slice(0, QZ)), uZ = ZZ => null === vZ || vZ.has(ZZ.key), {
+         hold: hZ
+       } = NZ, oZ = (0, aZ.useCallback)(((ZZ, QZ) => {
+         (0, sZ.reportAnalyticsClick)({
+           id: "lobby_manage.set_rule",
+           value: ZZ.key
+         });
+         const aZ = fZ.send({
+           type: "setRule",
+           key: ZZ.key,
+           value: QZ
+ ... (14 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L802-L846` → after: `L1202-L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1202-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1202-L1234) · [Before (L802-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L802-L846)

```diff
-         },
-         useFsAccessApi: !1
-       }), Li = Qi.length <= 30 ? Qi : `${Qi.slice(0,27)}...`, Ci = null !== (ui = null === Di || void 0 === Di ? void 0 : Di.base64Jpg) && void 0 !== ui ? ui : null, iu = Yi.trim(), uu = iu.length >= Si.l && iu.length <= Si.h, Uu = ai && !Di && !Vi, eu = ai && !uu;
-       return (0, Ki.jsxs)("div", {
-         className: "ThumbnailUploadContainer",
-         children: [(0, Ki.jsxs)("div", {
-           ...Ji({
-             className: Xi()("ThumbnailUploadDropzone", {
-               ActiveDrag: Bi,
-               ValidationError: Uu
-             })
-           }),
-           children: [(0, Ki.jsx)("input", {
-             ...wi()
-           }), !Bi && Ci ? (0, Ki.jsxs)(Ki.Fragment, {
-             children: [(0, Ki.jsxs)("div", {
- ... (29 more removed lines; see GitHub link above)
+         }, `rule:${ZZ.key}`, void 0 === aZ ? GZ("lobbyManage:setJustNow") : void 0)
+       }), [fZ, GZ]), JZ = ZZ => {
+         const QZ = `rule:${ZZ.key}`;
+         return (0, MZ.jsx)(Gf, {
+           rule: ZZ,
+           value: gZ(ZZ),
+           status: fZ.statusOf(QZ),
+           pending: fZ.isPending(QZ),
+           hiddenNames: pZ,
+           YF: oZ,
+           onAction: nZ
+         }, ZZ.key)
+       };
+       return (0, MZ.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: CZ.map((ZZ => {
+ ... (17 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L848-L1050` → after: `L1236-L1243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1236-L1243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1236-L1243) · [Before (L848-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L848-L1050)

```diff
-               }), (0, Ki.jsx)("div", {
-                 className: "ThumbnailUploadInstructions Preview",
-                 children: Pi("thumbnail:preview")
-               })]
-             })]
-           }) : (0, Ki.jsxs)(Ki.Fragment, {
-             children: [(0, Ki.jsx)("div", {
-               className: "ThumbnailUploadIcon",
-               children: (0, Ki.jsx)(vi.e, {
-                 name: "image"
-               })
-             }), (0, Ki.jsx)("div", {
-               className: "ThumbnailUploadInstructions",
-               children: Pi("thumbnail:dragImageHere")
-             })]
-           })]
- ... (187 more removed lines; see GitHub link above)
+               } = ZZ;
+               return 0 === QZ.length ? JZ(fZ) : (0, MZ.jsxs)("div", {
+                 className: "SettingBoxGroup",
+                 children: [JZ(fZ), QZ.filter(uZ).map(JZ)]
+               }, fZ.key)
+             }))]
+           }, fZ)
+         }))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1053` → after: `L1246-L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1246-L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1246-L1247) · [Before (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1053)

```diff
-     var bi = Ui(1557);
+     var If = QZ(39628),
+       Cf = QZ(39620);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1057-L1059` → after: `L1251-L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1251-L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1251-L1254) · [Before (L1057-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1057-L1059)

```diff
-         imageUrl: ui,
-         thumbnailName: Ui,
-         onClose: ei
+         sectionRef: fZ,
+         held: QZ,
+         heading: aZ,
+         children: sZ
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1061-L1095` → after: `L1256-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1256-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1256-L1267) · [Before (L1061-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1061-L1095)

```diff
-       const {
-         t: Ri
-       } = (0, li.H)();
-       return (0, Ki.jsxs)("div", {
-         className: "ThumbnailDeleteConfirm",
-         children: [(0, Ki.jsx)(ri.c, {
-           children: Ri("thumbnail:deleteThumbnail")
-         }), (0, Ki.jsxs)(bi.e, {
-           level: 3,
-           className: "ThumbnailDeleteConfirmImageContainer",
-           children: [null !== ui && (0, Ki.jsx)("img", {
-             className: "ThumbnailDeleteConfirmImage",
-             src: ui,
-             alt: Ui
-           }), (0, Ki.jsx)("div", {
-             className: "ThumbnailGridItemLabel",
- ... (19 more removed lines; see GitHub link above)
+       return (0, MZ.jsxs)("section", {
+         ref: fZ,
+         className: "ScrollSection",
+         "data-pad-initial-area": QZ || void 0,
+         children: [aZ && (0, MZ.jsx)("div", {
+           className: "ScrollSectionHeading",
+           "data-pad-focusable": QZ || void 0,
+           "data-pad-unavailable": QZ || void 0,
+           children: (0, MZ.jsx)(zZ.i, {
+             label: aZ
+           })
+         }), sZ]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1098-L1119` → after: `L1270-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1270-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1270-L1274) · [Before (L1098-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1098-L1119)

```diff
-     var wi = Ui(159);
-     const Bi = ["thumbnail:policyFollowGuidelines"],
-       Li = {
-         "custom-game-bad-thumbnail": {
-           policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
-           example: null,
-           fix: "thumbnail:rejectionBadThumbnailFix"
-         },
-         "thumbnail-random-irrelevant-content": {
-           policyRows: ["thumbnail:policyMustReflectGame"],
-           example: "thumbnail:rejectionIrrelevantExample",
-           fix: "thumbnail:rejectionIrrelevantFix"
-         },
-         "thumbnail-copyright-content": {
-           policyRows: ["thumbnail:policyCopyrightContent"],
-           example: "thumbnail:rejectionCopyrightExample",
- ... (6 more removed lines; see GitHub link above)
+     var vf = QZ(45070);
+     const uf = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1121-L1124` → after: `L1276-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1276-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1276-L1278) · [Before (L1121-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1121-L1124)

```diff
-         "thumbnail-sexual-content": {
-           policyRows: Bi,
-           example: "thumbnail:rejectionSexualExample",
-           fix: "thumbnail:rejectionSexualFix"
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1126-L1129` → after: `L1280-L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1280-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1280-L1282) · [Before (L1126-L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1126-L1129)

```diff
-         "thumbnail-substances-content": {
-           policyRows: Bi,
-           example: "thumbnail:rejectionSubstancesExample",
-           fix: "thumbnail:rejectionSubstancesFix"
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1131-L1134` → after: `L1284-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1284-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1284-L1286) · [Before (L1131-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1131-L1134)

```diff
-         "thumbnail-violent-gore-content": {
-           policyRows: Bi,
-           example: "thumbnail:rejectionViolenceExample",
-           fix: "thumbnail:rejectionViolenceFix"
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1136` → after: `L1288-L1315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1288-L1315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1288-L1315) · [Before (L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1136)

```diff
-       };
+       },
+       qf = 5,
+       zf = (0, aZ.memo)((function(ZZ) {
+         let {
+           page: fZ,
+           manage: QZ,
+           leaderboard: sZ,
+           focusRequest: GZ,
+           onFocused: pZ,
+           ruleRowsShown: yZ
+         } = ZZ;
+         return "leaderboard" === fZ ? (0, MZ.jsx)(aZ.Suspense, {
+           fallback: (0, MZ.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, MZ.jsx)(vZ.d, {})
+           }),
+ ... (12 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1140-L1142` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1319) · [Before (L1140-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1140-L1142)

```diff
-         rejectedThumbnails: ui,
-         isAcknowledging: Ui,
-         onAcknowledge: ei
+         page: fZ
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1146-L1159` → after: `L1323-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1323-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1323-L1327) · [Before (L1146-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1146-L1159)

```diff
-       } = (0, li.H)();
-       return (0, Ki.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, Ki.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: Ri("thumbnail:rejectedByModerators")
-         }), ui.map((ii => (0, Ki.jsx)(iu, {
-           rejected: ii
-         }, ii.thumbnail.id))), (0, Ki.jsx)(Wi.j, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: ei,
-           disabled: Ui,
-           children: Ui ? (0, Ki.jsx)(Gi.e, {}) : Ri("thumbnail:gotIt")
-         })]
+       } = (0, IZ.J)(), aZ = uf[fZ];
+       return (0, MZ.jsxs)(MZ.Fragment, {
+         children: [(0, MZ.jsx)(KZ.d, {
+           name: aZ.icon
+         }), " ", QZ(aZ.title)]
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1163` → after: `L1331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1331) · [Before (L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1163)

```diff
-     function iu(ii) {
+     function of(ZZ) {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1173-L1205` → after: `L1335-L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1335-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1335-L1420) · [Before (L1173-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1173-L1205)

```diff
-       } = (0, li.H)(), Wi = null !== (ui = (0, wi.e)(Li, ei.policyId)) && void 0 !== ui ? ui : Li["custom-game-bad-thumbnail"], mi = new Date(ei.at).toLocaleDateString();
-       return (0, Ki.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, Ki.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== Ui.preview && (0, Ki.jsx)("img", {
-             src: Ui.preview,
-             alt: Ui.name
-           }), null === Ui.preview && (0, Ki.jsx)(vi.e, {
-             name: "image-slash"
-           })]
-         }), (0, Ki.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, Ki.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: Ui.name
- ... (17 more removed lines; see GitHub link above)
+       } = (0, IZ.J)(), {
+         pages: GZ,
+         landing: pZ
+       } = ZZ, yZ = (0, aZ.useRef)(null), rZ = (0, aZ.useRef)(null), NZ = (0, aZ.useRef)(null), [KZ] = (0, aZ.useState)(null !== (fZ = null === pZ || void 0 === pZ ? void 0 : pZ.page) && void 0 !== fZ ? fZ : null), vZ = null !== KZ && GZ.includes(KZ) ? [KZ, ...GZ.filter((ZZ => ZZ  … [truncated]
+         const fZ = Nf(rf(ZZ.manage.state.rules, (ZZ => ZZ.value)));
+         return Math.max(1, Math.ceil(fZ.length / qf))
+       })), zZ = vZ.flatMap((ZZ => "rules" === ZZ ? Array(qZ).fill(ZZ) : [ZZ])), hZ = function(ZZ, fZ) {
+         const [QZ, sZ] = (0, aZ.useState)(ZZ), GZ = QZ >= fZ;
+         return GZ && QZ !== 1 / 0 && sZ(1 / 0), (0, aZ.useLayoutEffect)((() => {
+           if (GZ) return;
+           let ZZ = !0;
+           return (0, uZ.c)().then((() => {
+             ZZ && sZ((ZZ => ZZ + 1))
+           })), () => {
+             ZZ = !1
+           }
+ ... (70 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1210` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1423) · [Before (L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1210)

```diff
-         })]
+         })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1216-L1223` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1428-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1428-L1430) · [Before (L1216-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1216-L1223)

```diff
-       return null !== ii.preview ? ii.preview : ii.approved ? `${uu.clientSideServerUrls.s3Url}/${(0,Qi.c)(ii.id)}` : null
-     }
- 
-     function eu(ii) {
-       return null !== ii.pendingKey ? {
-         pendingKey: ii.pendingKey
-       } : {
-         thumbnailId: ii.id
+       return void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.page) ? null : {
+         page: ZZ.page,
+         seq: ZZ.seq
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1230-L1233` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1436) · [Before (L1230-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1230-L1233)

```diff
-         schematicData: mi,
-         updateSchematicData: Ii,
-         publishFormEnabled: Si,
-         onClose: Pi
+         leaderboard: fZ
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1235-L1240` → after: `L1438-L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1438-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1438-L1472) · [Before (L1235-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1235-L1240)

```diff
-       const {
-         t: Di
-       } = (0, li.H)(), {
-         userContext: Zi,
-         isUserContextUpdating: Qi
-       } = (0, di.d)(), Oi = (0, Yi.d)(), [ti, Ti] = (0, ei.useState)([]), [qi, gi] = (0, ei.useState)([]), [ri, ki] = (0, ei.useState)(!0), [ji, ni] = (0, ei.useState)(!1), [Vi, Hi] = (0, ei.useState)(null !== (ui = mi.customThumbnailId) && void 0 !== ui ? ui : null), [Ei, fi] =  … [truncated]
+       const QZ = (0, rZ.e)(),
+         NZ = (0, yZ.j)((0, GZ.d)()),
+         gZ = (0, pZ.k)(),
+         [IZ, CZ] = (0, aZ.useState)((() => nf(gZ))),
+         [KZ, vZ] = (0, aZ.useState)(null);
+       return (0, aZ.useEffect)((() => {
+         null === gZ && (0, sZ.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
+         })
+       }), []), (0, aZ.useEffect)((() => {
+         null !== gZ && (CZ((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.seq) === gZ.seq ? ZZ : nf(gZ))), void 0 !== gZ.focusName && "players" === gZ.page ? vZ({
+           name: gZ.focusName,
+           seq: gZ.seq
+         }) : (0, pZ.j)(gZ.seq))
+       }), [null === gZ || void 0 === gZ ? void 0 : gZ.seq]), null === QZ ? null : (0, MZ.jsx)(of, {
+ ... (19 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1242-L1273` → after: `L1474-L1523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1474-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1474-L1523) · [Before (L1242-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1242-L1273)

```diff
-       function ai(ii, ui) {
-         Fi.current && (clearTimeout(Fi.current), Fi.current = null), fi(ii), null !== ii && ui && (Fi.current = setTimeout((() => {
-           fi(null), Fi.current = null
-         }), 5e3))
-       }(0, ei.useEffect)((() => () => {
-         clearTimeout(oi.current), clearTimeout(Fi.current)
-       }), []);
-       const Ai = (0, ei.useCallback)((() => {
-         ki(!0), zi.d.getOwnedThumbnails(Zi).then((ii => {
-           const ui = [],
-             Ui = [];
-           for (const ei of ii.thumbnails) ei.rejection ? ui.push({
-             thumbnail: ei,
-             rejection: ei.rejection
-           }) : Ui.push(ei);
-           ui.sort(((ii, ui) => ui.rejection.at - ii.rejection.at)), Ui.sort(((ii, ui) => {
- ... (16 more removed lines; see GitHub link above)
+     function rZ(ZZ) {
+       const fZ = ++yZ;
+       return new Promise((QZ => {
+         const yZ = fZ => {
+             rZ(), clearTimeout(NZ), !1 === (null === fZ || void 0 === fZ ? void 0 : fZ.ok) && (0, aZ.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: ZZ.type
+             }), QZ(fZ)
+           },
+           rZ = sZ.c.subscribe("lobbyManage", (ZZ => {
+             const QZ = function(ZZ, fZ) {
+               var QZ;
+               return null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.results.find((ZZ => ZZ.requestId === fZ))) && void 0 !== QZ ? QZ : null
+             }(ZZ, fZ);
+             null !== QZ && yZ(QZ)
+           })),
+ ... (34 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1277-L1293` → after: `L1563-L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1563-L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1563-L1602) · [Before (L1277-L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1277-L1293)

```diff
-       function Bi() {
-         yi.current = Date.now(), oi.current = null;
-         const ii = ci.current;
-         ci.current = null, ai({
-           text: Di("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), zi.d.setSchematicThumbnail(Zi, mi.schematicId, ii).then((() => {
-           Oi.current && (ai({
-             text: Di("thumbnail:thumbnailUpdated"),
-             type: "success"
-           }, !0), Ni.current = ii, Ii("customThumbnailId", ii), Ii("customThumbnailBlurhash", void 0), Ii("customThumbnailVariants", void 0))
-         })).catch((ii => {
-           Oi.current && (ai({
-             text: ii.errorMessageForUser ? Di(ii.errorMessageForUser, ii.errorMessageTranslationParams) : Di("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), Hi(Ni.current))
- ... (1 more removed lines; see GitHub link above)
+     function GZ(ZZ, fZ, QZ) {
+       return fZ.map((fZ => {
+         if ("string" === typeof fZ) return fZ;
+         const aZ = "str" in fZ ? fZ.str : fZ;
+         return "string" === typeof aZ ? aZ : "entityName" in aZ ? aZ.entityName : "translationKey" in aZ ? ZZ(aZ.translationKey, (0, sZ.v)(aZ.params, QZ)) : ""
+       })).join("")
+     }
+ 
+     function pZ(ZZ, fZ, QZ, GZ, pZ) {
+       return pZ - GZ < 6e4 ? ZZ(`${QZ}JustNow`) : ZZ(QZ, {
+         time: (0, aZ.W)((0, sZ.r)(fZ, QZ), GZ, pZ)
+       })
+     }
+   },
+   42843: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+ ... (24 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1296-L1304` → after: `L1606-L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1606-L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1606-L1637) · [Before (L1296-L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1296-L1304)

```diff
-       function Li(ii) {
-         Hi(ii), ci.current = ii;
-         const ui = Date.now() - yi.current;
-         ui >= 1e3 ? Bi() : (ai({
-           text: Di("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), oi.current || (oi.current = setTimeout((() => {
-           Bi()
-         }), 1e3 - ui)))
+     function pZ(ZZ, fZ, QZ) {
+       const aZ = new Set([...ZZ.here, ...ZZ.away, ...ZZ.banned]),
+         sZ = GZ(fZ, QZ),
+         pZ = fZ => {
+           const QZ = sZ[fZ].filter((ZZ => !aZ.has(ZZ)));
+           for (const ZZ of QZ) aZ.add(ZZ);
+           return [...ZZ[fZ], ...QZ]
+         };
+       return {
+         here: pZ("here"),
+         away: pZ("away"),
+         banned: pZ("banned")
+       }
+     }
+ 
+     function yZ(ZZ, fZ) {
+ ... (16 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1460-L1463` → after: `L1640-L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1640-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1640-L1647) · [Before (L1460-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1460-L1463)

```diff
-     var Wu = Ui(3057),
-       mu = Ui(8353),
-       lu = Ui(8357),
-       Gu = Ui(8360);
+     const rZ = {
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1466-L1474` → after: `L1650-L1652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1650-L1652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1650-L1652) · [Before (L1466-L1474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1466-L1474)

```diff
-       let {
-         schematicData: ui,
-         setTexturePack: Ui,
-         initializeTexturePack: Ri,
-         publishFormEnabled: Wi
-       } = ii;
-       const {
-         t: mi
-       } = (0, li.H)(), [Gi, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(null), [Pi, Di] = (0, ei.useState)(!1), Zi = (0, Yi.d)(), Qi = Wi && !Pi, zi = ui.customTexturePackKey;
+       const fZ = ZZ.can.roles.filter((fZ => "none" !== fZ || "none" !== ZZ.role));
+       return fZ.some((fZ => fZ !== ZZ.role)) ? fZ : []
+     }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1476-L1478` → after: `L1654-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1654-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1654-L1669) · [Before (L1476-L1478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1476-L1478)

```diff
-       function di(ii) {
-         var ui;
-         Ii(ii.metaData.id), Si(null !== (ui = ii.metaData.fromFolderName) && void 0 !== ui ? ui : null), (ii.metaData.id !== Wu.m.CUSTOM || ii.metaData.fromFolderName) && Ui(ii)
+     function gZ(ZZ, fZ) {
+       if ("banned" === ZZ.section) return {
+         ...rZ,
+         unban: !0
+       };
+       if ("gone" === ZZ.section) return rZ;
+       const {
+         player: QZ
+       } = ZZ, aZ = "here" === ZZ.section, sZ = NZ(QZ), GZ = aZ && fZ && null !== QZ.gamemode && QZ.can.gamemode;
+       return {
+         gamemode: GZ,
+         roles: sZ,
+         fixedRole: 0 !== sZ.length || "none" === QZ.role && !GZ ? null : QZ.role,
+         kick: aZ && QZ.can.kick,
+         ban: QZ.can.ban,
+         unban: !1
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1481` → after: `L1691-L1755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1691-L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1691-L1755) · [Before (L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1481)

```diff
-         zi && (Di(!0), (0, mu.d)(zi).then((ii => {
+         const ZZ = pZ.nextDeadline();
+         if (null === ZZ) return;
+         const fZ = setTimeout((() => {
+           pZ.expire(Date.now()), QZ()
+         }), Math.max(0, ZZ - Date.now()));
+         return () => {
+           clearTimeout(fZ)
+         }
+       })), (0, aZ.useMemo)((() => null === ZZ ? null : {
+         state: ZZ,
+         send: (ZZ, fZ, aZ) => {
+           const sZ = pZ.send(ZZ, fZ, null !== aZ && void 0 !== aZ ? aZ : null);
+           return QZ(), sZ
+         },
+         statusOf: ZZ => pZ.statusOf(ZZ, Date.now()),
+         showStatus: (ZZ, fZ) => {
+ ... (49 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1483-L1522` → after: `L1757-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1757-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1757-L1822) · [Before (L1483-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1483-L1522)

```diff
-           Zi.current && (ii ? (Ii(ii.metaData.id), Si(null !== (ui = ii.metaData.fromFolderName) && void 0 !== ui ? ui : null), Ri(ii)) : console.error(`No texture pack at ${zi}`))
-         })).catch((ii => {
-           console.error("Error fetching texture pack: ", ii)
-         })).finally((() => {
-           Di(!1)
-         })))
-       }), [zi, Ri, Zi]), (0, Ki.jsxs)("div", {
-         className: "BloxdForm TexturePackSection",
-         children: [(0, Ki.jsx)("div", {
-           className: "SectionTitle",
-           children: mi("customTexturePack:customTexturePack")
-         }), (0, Ki.jsxs)("div", {
-           className: "TexturePackList",
-           children: [(0, Ki.jsx)(bi.e, {
-             level: 3,
-             className: Xi()("TexturePack", {
- ... (24 more removed lines; see GitHub link above)
+           const aZ = QZ.current,
+             sZ = NZ.current.get(ZZ);
+           void 0 !== sZ && (!0 !== (null === (fZ = zZ.current) || void 0 === fZ ? void 0 : fZ.call(zZ, sZ)) && (null === sZ.previousElementSibling ? aZ.scrollTop = 0 : sZ.scrollIntoView({
+             block: "start"
+           })), KZ.current = aZ.scrollTop)
+         },
+         nZ = () => {
+           null !== CZ.current && oZ(CZ.current)
+         },
+         JZ = () => {
+           const ZZ = QZ.current,
+             aZ = ZZ.getBoundingClientRect().top,
+             sZ = fZ.map((ZZ => {
+               var fZ, QZ;
+               return (null !== (fZ = null === (QZ = NZ.current.get(ZZ)) || void 0 === QZ ? void 0 : QZ.getBoundingClientRect().top) && void 0 !== fZ ? fZ : 1 / 0) - aZ
+             })),
+ ... (50 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1524-L1527` → after: `L1824-L1836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1824-L1836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1824-L1836) · [Before (L1524-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1524-L1527)

```diff
-     var vu = Ui(8396),
-       Su = Ui(476),
-       Pu = Ui(8286),
-       Du = Ui(5583);
+   },
+   42984: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => IZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(2253),
+       yZ = QZ(1909),
+       rZ = QZ(1923),
+       NZ = QZ(1829),
+       gZ = QZ(1395);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1532-L1534` → after: `L1840-L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1840-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1840-L1843) · [Before (L1532-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1532-L1534)

```diff
-         gameCategory: Ui,
-         setGameCategory: ei,
-         disabled: Ri
+         label: fZ,
+         icon: QZ,
+         placeholder: sZ,
+         onSubmit: IZ
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1536-L1568` → after: `L1845-L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1845-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1845-L1894) · [Before (L1536-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1536-L1568)

```diff
-       const mi = null !== (ui = (0, Su.Gb)(Ui)) && void 0 !== ui ? ui : "other";
-       return (0, Ki.jsxs)("div", {
-         className: "GameCategoryPicker",
-         children: [(0, Ki.jsx)(Pu.f, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: Ri,
-           children: (0, Ki.jsx)(Du.e, {
-             options: Su.rb.map((ii => ({
-               value: ii,
-               label: Su.pb[ii]
-             }))),
-             value: mi,
-             onChange: ii => {
-               ii.value !== mi && ei(Su.kb[ii.value][0])
-             }
- ... (17 more removed lines; see GitHub link above)
+       const CZ = (0, aZ.useRef)(null),
+         [KZ, vZ] = (0, aZ.useState)(""),
+         [uZ, qZ] = (0, aZ.useState)("Enter"),
+         [zZ, hZ] = (0, aZ.useState)(null);
+       (0, aZ.useEffect)((() => {
+         if ("Success" !== uZ && "Error" !== uZ) return;
+         const ZZ = setTimeout((() => {
+           "Success" === uZ && CZ.current && (CZ.current.value = "", vZ("")), qZ("Enter")
+         }), "Success" === uZ ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(ZZ)
+         }
+       }), [uZ]);
+       const oZ = () => {
+         const ZZ = KZ.trim();
+         "" !== ZZ && "Enter" === uZ && (qZ("Loading"), IZ(ZZ).then((ZZ => {
+ ... (34 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1572` → after: `L1898-L1915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1898-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1898-L1915) · [Before (L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1572)

```diff
-     var Xu = Ui(8309);
+   },
+   42967: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => IZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1360),
+       GZ = QZ.n(sZ),
+       pZ = QZ(1509),
+       yZ = QZ(1829),
+       rZ = QZ(1395);
+     const NZ = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+ ... (2 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1576-L1577` → after: `L1919-L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1919-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1919-L1920) · [Before (L1576-L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1576-L1577)

```diff
-         editor: ui,
-         onClose: Ui
+         visibility: fZ,
+         onPick: QZ
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1581-L1639` → after: `L1924-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1924-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1924-L1967) · [Before (L1581-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1581-L1639)

```diff
-       } = (0, li.H)(), {
-         schematicData: Ri,
-         updateSchematicData: Wi,
-         publishFormEnabled: Gi,
-         formEnabled: Ii
-       } = ui;
-       return (0, Ki.jsxs)(Ki.Fragment, {
-         children: [(0, Ki.jsxs)(Pi.d, {
-           icon: "pen-to-square",
-           title: ei("worldBuilder:basicsSection"),
-           disabled: !Ii,
-           children: [(0, Ki.jsx)(Pi.g, {
-             label: ei("general:name"),
-             caption: ei("worldBuilder:schematicNameTagsHint"),
-             children: (0, Ki.jsx)(mi.c, {
-               className: "SchematicPageName",
- ... (43 more removed lines; see GitHub link above)
+       } = (0, pZ.J)(), IZ = (0, aZ.useRef)([]);
+       return (0, rZ.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": sZ("worldSocial:whoCanJoin"),
+         children: gZ.map(((ZZ, aZ) => {
+           const pZ = ZZ === fZ;
+           return (0, rZ.jsxs)("button", {
+             ref: ZZ => {
+               IZ.current[aZ] = ZZ
+             },
+             type: "button",
+             className: GZ()("WorldSocialTile", {
+               WorldSocialTileSelected: pZ
+             }),
+             "aria-pressed": pZ,
+ ... (28 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1645` → after: `L1982-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1982-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1982-L1984) · [Before (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1645)

```diff
-         editor: ui
+         oC: fZ,
+         children: QZ,
+         ...yZ
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1649-L1679` → after: `L1988-L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1988-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L1988-L2014) · [Before (L1649-L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1649-L1679)

```diff
-       } = (0, li.H)(), {
-         schematicData: ei,
-         formEnabled: Ri,
-         hasUnsavedChanges: mi,
-         publishSuspendedUntil: Si
-       } = ui, Pi = (0, qi.l)(), Di = !0 === ei.gamePublished ? Si : null, Zi = Ri && mi && null === Di;
-       return (0, Ki.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== Di && (0, Ki.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: Pi(Di)
-         }), Ri && mi && null === Di && (0, Ki.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, Ki.jsx)("span", {
-             className: "SchematicPageFooterStatusDot"
-           }), Ui("worldBuilder:unsavedChanges")]
- ... (15 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
+       return (0, pZ.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           fZ.onChange(!fZ.on)
+         },
+         children: (0, pZ.jsx)(sZ.e, {
+           ...yZ,
+           opensProfileCard: !1,
+           children: (0, pZ.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             onClick: ZZ => {
+               ZZ.stopPropagation()
+             },
+             children: [QZ, (0, pZ.jsx)("label", {
+               className: "WhitelistTickRowTick",
+ ... (11 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1681` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2016) · [Before (L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1681)

```diff
-         })]
+         })
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1687-L1691` → after: `L2042-L2045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2042-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2042-L2045) · [Before (L1687-L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1687-L1691)

```diff
-         schematic: ui,
-         onSchematicUpdate: Ui,
-         onClose: Ri,
-         inSourceWorld: mi,
-         presetGameCategory: Gi
+         worldCode: fZ,
+         message: QZ,
+         discordInvite: sZ,
+         pending: hZ
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1695-L1703` → after: `L2049-L2058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2049-L2058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2049-L2058) · [Before (L1695-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1695-L1703)

```diff
-       } = (0, li.H)();
- 
-       function vi() {
-         null === Ri || void 0 === Ri || Ri()
-       }
-       const Si = (0, vu.b)(ui, {
-         onNavigateAway: vi,
-         inSourceWorld: mi,
-         presetGameCategory: Gi
+       } = (0, pZ.J)(), {
+         isTouchScreen: nZ
+       } = (0, NZ.p)(["isTouchScreen"]), [JZ] = (0, aZ.useState)(nZ), cZ = rZ.featureFlags.canUseInviteLinks || (0, IZ.c)(), bZ = (0, KZ.i)(cZ && null === QZ), [AZ, WZ] = (0, IZ.l)(), SZ = (0, aZ.useRef)(null);
+       if (null !== QZ) return (0, zZ.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, zZ.jsx)(uZ.d, {
+           name: "lock"
+         }), (0, zZ.jsx)("span", {
+           children: QZ
+         })]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1705-L1726` → after: `L2060-L2123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2060-L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2060-L2123) · [Before (L1705-L1726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1705-L1726)

```diff
-       return (0, ei.useEffect)((() => {
-         null === Ui || void 0 === Ui || Ui(Si.schematicData)
-       }), [Si.schematicData, Ui]), (0, Ki.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
-         children: [(0, Ki.jsxs)("div", {
-           className: "SchematicPageBody",
-           children: [(0, Ki.jsx)(Wi.b, {
-             onClick: vi,
-             children: Ii("worldBuilder:back")
-           }), (0, Ki.jsx)(Pi.d, {
-             icon: "rocket-launch",
-             title: Ii("worldBuilder:actionsSection"),
-             disabled: !Si.formEnabled,
-             children: (0, Ki.jsx)(Di.c, {
-               editor: Si
-             })
- ... (6 more removed lines; see GitHub link above)
+       const LZ = cZ ? bZ : fZ,
+         eZ = JZ && cZ && (0, IZ.e)(),
+         MZ = ZZ => {
+           null !== LZ && (0, IZ.h)(LZ, {
+             useShareSheet: ZZ,
+             shareText: oZ("socialBar:worldLinkShareText"),
+             onOutcome: ZZ => {
+               if ((0, gZ.reportAnalyticsClick)({
+                   id: "world_social.copy_link",
+                   value: "copied" !== ZZ || cZ ? ZZ : "code"
+                 }), "copied" === ZZ) WZ();
+               else if ("failed" === ZZ) {
+                 var fZ;
+                 null === (fZ = SZ.current) || void 0 === fZ || fZ.focus(), yZ.k.showMessage({
+                   translationKey: "partyBar:copyFailed"
+                 })
+ ... (48 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1733-L1737` → after: `L2159-L2166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2159-L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2159-L2166) · [Before (L1733-L1737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1733-L1737)

```diff
-         schematic: ui,
-         onSchematicUpdate: Ui,
-         onClose: ei,
-         inSourceWorld: Wi,
-         presetGameCategory: mi
+         player: fZ,
+         isFriend: QZ = !1,
+         status: aZ,
+         showLocation: rZ = void 0 === aZ,
+         oC: IZ,
+         onSendFriendRequest: CZ,
+         actions: KZ,
+         zIndex: vZ
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1739-L1749` → after: `L2168-L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2168-L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2168-L2199) · [Before (L1739-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1739-L1749)

```diff
-       Ri.NotificationProvider.showCustomPopup({
-         body: ii => (0, Ki.jsx)(Yu, {
-           schematic: ui,
-           onSchematicUpdate: Ui,
-           onClose: ii,
-           inSourceWorld: Wi,
-           presetGameCategory: mi
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: ei,
-         unlockPointerKey: "schematicPagePopup"
+       const {
+         t: uZ
+       } = (0, sZ.J)();
+       let qZ = aZ;
+       null !== IZ && void 0 !== IZ && IZ.on && (qZ = (0, gZ.jsxs)(gZ.Fragment, {
+         children: [null !== aZ && void 0 !== aZ ? aZ : (0, gZ.jsx)(yZ.e, {
+           socialPreview: fZ
+         }), (0, gZ.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", uZ("worldSocial:canJoin")]
+         })]
+       }));
+       const zZ = {
+         playerSocialPreview: fZ,
+         isFriend: QZ,
+         hideFriendBadge: !0,
+ ... (16 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1772-L1774` → after: `L2205-L2211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2205-L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2205-L2211) · [Before (L1772-L1774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1772-L1774)

```diff
-         editor: ui,
-         className: Ui,
-         publishRefusal: Ri = null
+         row: fZ,
+         oC: QZ,
+         canInvite: aZ,
+         pending: GZ,
+         invited: pZ,
+         onInvite: yZ,
+         zIndex: NZ
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1778-L1847` → after: `L2215-L2229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2215-L2229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2215-L2229) · [Before (L1778-L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1778-L1847)

```diff
-       } = (0, mi.H)(), {
-         schematicData: Qi,
-         formEnabled: zi,
-         publishFormEnabled: Yi,
-         publishSuspendedUntil: di
-       } = ui, si = !zi || !Yi, Oi = (0, Di.l)(), [ti, Ti] = (0, ei.useState)(!1), qi = () => {
-         Ti(!1)
-       };
-       return (0, Zi.jsxs)("div", {
-         className: Wi()("PublishButtonContainer", Ui),
-         children: [ui.canEditSourceWorld && (0, Zi.jsxs)(Gi.e, {
-           onClick: ui.editSourceWorld,
-           disabled: !zi,
-           children: [(0, Zi.jsx)(li.e, {
-             name: "edit"
-           }), " ", Xi("worldBuilder:editSourceWorld")]
- ... (54 more removed lines; see GitHub link above)
+       } = (0, sZ.J)(), KZ = "online" === fZ.place ? rZ.d : rZ.g;
+       return (0, gZ.jsx)(CZ, {
+         player: fZ.friend,
+         isFriend: !0,
+         status: "here" === fZ.place ? IZ("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+         oC: QZ,
+         zIndex: NZ,
+         actions: aZ && (0, gZ.jsx)(KZ, {
+           className: "WorldSocialInvite SmallTextLight",
+           disabled: GZ || pZ,
+           onClick: yZ,
+           ariaLabel: `${IZ("worldSocial:invite")} ${fZ.friend.name}`,
+           children: IZ(pZ ? "worldSocial:invited" : "worldSocial:invite")
+         })
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1851` → after: `L2233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2233) · [Before (L1851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1851)

```diff
-   8353: (ii, ui, Ui) => {
+   42946: (ZZ, fZ, QZ) => {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1853-L1854` → after: `L2235-L2237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2235-L2237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2235-L2237) · [Before (L1853-L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1853-L1854)

```diff
-       d: () => mi,
-       g: () => Wi
+       e: () => gZ,
+       i: () => rZ,
+       m: () => KZ
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1856-L1864` → after: `L2239-L2253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2239-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2239-L2253) · [Before (L1856-L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1856-L1864)

```diff
-     var ei = Ui(1478),
-       Ri = Ui(1996);
-     async function Wi(ii, ui) {
-       try {
-         return await Ri.d.getGame(ii, ui, !0)
-       } catch (Ui) {
-         if ((0, Ri.f)(Ui)) throw Ui;
-         return console.error("Failed to get game, asking again", Ui), await Ri.d.getGame(ii, ui, !0)
-       }
+     var aZ = QZ(74),
+       sZ = QZ(3127),
+       GZ = QZ(2671),
+       pZ = QZ(1428),
+       yZ = QZ(2158);
+ 
+     function rZ(ZZ) {
+       const fZ = {
+         lobbyName: ZZ,
+         answer: null,
+         response: sZ.c.getSocialSettings(ZZ)
+       };
+       return fZ.response.then((ZZ => {
+         fZ.answer = ZZ
+       })), fZ
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1866-L1874` → after: `L2255-L2258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2255-L2258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2255-L2258) · [Before (L1866-L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1866-L1874)

```diff
-     async function mi(ii) {
-       const ui = await fetch(`${ei.clientSideServerUrls.s3Url}/${ii}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === ui.status || 403 === ui.status) return null;
-       if (!ui.ok) throw new Error(`Failed to download the texture pack (${ui.status})`);
-       return await ui.json()
+     const NZ = new Map;
+ 
+     function gZ(ZZ) {
+       NZ.set(ZZ.lobbyName, ZZ)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1876-L1886` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2260) · [Before (L1876-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1876-L1886)

```diff
-   },
-   8319: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => li,
-       h: () => Gi,
-       l: () => Ii
-     });
-     var ei = Ui(80),
-       Ri = Ui(1996),
-       Wi = Ui(1470),
-       mi = Ui(1397);
+     const IZ = new Map;
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1889-L1913` → after: `L2263-L2284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2263-L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2263-L2284) · [Before (L1889-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1889-L1913)

```diff
-       let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: ui
-       } = (0, mi.d)(), [Ui, Wi] = (0, ei.useState)((() => ({
-         loading: ii && ui.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, ei.useEffect)((() => {
-           if (!ii || !ui.isLoggedIn()) return void Wi({
-             loading: !1,
-             eligibility: null
-           });
-           let Ui = !1;
-           return Ri.d.getCreatorEligibility(ui).then((ii => {
-             Ui || Wi({
-               loading: !1,
- ... (9 more removed lines; see GitHub link above)
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = pZ.userContextManager.peekCurrentUserContextOwner()) || void 0 === fZ ? void 0 : fZ.whamm) && void 0 !== ZZ ? ZZ : null
+     }
+ 
+     function KZ(ZZ) {
+       const [fZ] = (0, aZ.useState)((() => function(ZZ) {
+         var fZ;
+         const QZ = null !== (fZ = NZ.get(ZZ)) && void 0 !== fZ ? fZ : null;
+         return null !== QZ && void 0 !== QZ && QZ.answer && "error" in QZ.answer ? null : QZ
+       }(ZZ))), [QZ] = (0, aZ.useState)((() => function(ZZ, fZ) {
+         if (null !== fZ && void 0 !== fZ && fZ.answer && "settings" in fZ.answer) return {
+           settings: fZ.answer.settings,
+           cached: !1
+         };
+         const QZ = function(ZZ) {
+           var fZ;
+ ... (6 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1915-L1920` → after: `L2286-L2328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2286-L2328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2286-L2328) · [Before (L1915-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1915-L1920)

```diff
-         }), [ui, ii]), null === Ui.eligibility) return Ui;
-       const li = Date.now(),
-         {
-           thumbnailUploadWait: Gi,
-           publishSuspendedUntil: Ii
-         } = Ui.eligibility;
+         }(GZ.c.get("lobbyManage"));
+         if (QZ) return {
+           settings: QZ,
+           cached: !1
+         };
+         const aZ = IZ.get(ZZ),
+           sZ = CZ(),
+           pZ = aZ && null !== sZ && aZ.account === sZ && !aZ.settings.canManage ? aZ.settings : null;
+         return {
+           settings: pZ,
+           cached: null !== pZ
+         }
+       }(ZZ, fZ))), [pZ, rZ] = (0, aZ.useState)(QZ.settings), [gZ, KZ] = (0, aZ.useState)(null === QZ.settings || QZ.cached), [vZ, uZ] = (0, aZ.useState)(!0), qZ = (0, aZ.useRef)(pZ);
+       qZ.current = pZ;
+       const zZ = (0, aZ.useRef)(QZ.cached),
+         hZ = (0, aZ.useRef)(0),
+ ... (27 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1922-L1925` → after: `L2330-L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2330-L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2330-L2361) · [Before (L1922-L1925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1922-L1925)

```diff
-         loading: Ui.loading,
-         eligibility: {
-           thumbnailUploadWait: null !== Gi && Gi.until > li ? Gi : null,
-           publishSuspendedUntil: null !== Ii && Ii > li ? Ii : null
+         settings: pZ,
+         unconfirmed: gZ,
+         loading: vZ,
+         retry: AZ,
+         refresh: WZ,
+         change: async function(fZ, QZ) {
+           let {
+             quiet: aZ = !1,
+             onAnswer: GZ
+           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+           const pZ = qZ.current;
+           if (null === pZ) return !1;
+           const rZ = CZ();
+           SZ(QZ(pZ)), oZ.current > 0 && (nZ.current = !0), oZ.current++;
+           const NZ = await sZ.c.setSocialSettings(ZZ, fZ);
+           oZ.current--;
+ ... (16 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1930-L1940` → after: `L2374-L2388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2374-L2388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2374-L2388) · [Before (L1930-L1940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1930-L1940)

```diff
-     function Gi() {
-       const {
-         t: ii,
-         selectedLanguage: ui
-       } = (0, Wi.H)();
-       return (Ui, ei) => ii(Ui, {
-         date: (0, Wi.g)(ui.code, Ui, ei, {
-           dateStyle: "medium",
-           timeStyle: "short"
-         })
-       })
+     function sZ(ZZ, fZ, QZ) {
+       const sZ = [],
+         GZ = [],
+         pZ = [];
+       for (const yZ of ZZ) !yZ.isError && yZ.name && ("inGame" === yZ.location.status && yZ.location.inLobbyName === fZ || aZ(QZ, yZ.name) ? GZ.push({
+         friend: yZ,
+         place: "here"
+       }) : "offline" === yZ.location.status ? pZ.push({
+         friend: yZ,
+         place: "offline"
+       }) : sZ.push({
+         friend: yZ,
+         place: "online"
+       }));
+       return [...sZ, ...GZ, ...pZ]
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1943-L1957` → after: `L2391-L2395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2391-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2391-L2395) · [Before (L1943-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1943-L1957)

```diff
-     function Ii() {
-       const {
-         t: ii,
-         selectedLanguage: ui
-       } = (0, Wi.H)();
-       return Ui => {
-         const ei = "worldBuilder:publishSuspended";
-         return ii(ei, {
-           date: (0, Wi.g)(ui.code, ei, Ui, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
-         })
-       }
+     function GZ(ZZ, fZ, QZ) {
+       const sZ = [],
+         GZ = ZZ.flatMap((ZZ => "here" === ZZ.place ? [ZZ.friend.name] : []));
+       for (const pZ of [...GZ, ...fZ]) aZ(sZ, pZ) || aZ(QZ, pZ) || sZ.push(pZ);
+       return sZ
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L1981-L2003` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2399) · [Before (L1981-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L1981-L2003)

```diff
-       return {
-         schematicId: ii.schematicId,
-         name: ii.name,
-         description: ii.description,
-         gamePublished: ui,
-         gameCategory: ii.gameCategory,
-         defaultGamemode: ii.defaultGamemode,
-         voidDeathHeight: ii.voidDeathHeight,
-         disableKeepInventory: ii.disableKeepInventory,
-         disableTpRequests: ii.disableTpRequests,
-         disableLobbySpawn: ii.disableLobbySpawn,
-         disableMobs: ii.disableMobs,
-         disableSpawnProtection: ii.disableSpawnProtection,
-         disableFallDamage: ii.disableFallDamage,
-         worldBorder: ii.worldBorder,
-         hideLobbyCode: ii.hideLobbyCode,
- ... (7 more removed lines; see GitHub link above)
+       return null === ZZ || void 0 === ZZ || !ZZ.canManage || aZ(ZZ.whitelist, fZ) ? "none" : "whitelist" === ZZ.visibility ? "required" : "quiet"
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2007-L2013` → after: `L2403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2403) · [Before (L2007-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2007-L2013)

```diff
-       var ui, Ui;
-       let {
-         onNavigateAway: di,
-         inSourceWorld: si = !1,
-         canManage: Oi = !0,
-         presetGameCategory: ti = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       if (null === ZZ) return !0;
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2015-L2019` → after: `L2405-L2408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2405-L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2405-L2408) · [Before (L2015-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2015-L2019)

```diff
-         userContext: Ti
-       } = (0, Xi.d)(), qi = (0, Qi.useNavigatePreserveSearch)(), [gi, ri] = (0, ei.useState)({
-         ...ii,
-         gameCategory: null !== ti && void 0 !== ti ? ti : ii.gameCategory
-       }), [ki, ji] = (0, ei.useState)("Enter"), [ni, Vi] = (0, ei.useState)(void 0), [Hi, Ei] = (0, ei.useState)(!1), fi = (0, ei.useRef)(Yi(ii, ii.gamePublished)), Ni = (0, ei.useRef)(void 0), yi = "Enter" === ki, Ki = null !== (ui = null === (Ui = (0, zi.d)(Oi).eligibility) ||  … [truncated]
+         visibility: fZ
+       } = ZZ;
+       return "public" === fZ || "unlisted" === fZ || "whitelist" === fZ && ZZ.canManage
+     }
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2021-L2022` → after: `L2410-L2413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2410-L2413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2410-L2413) · [Before (L2021-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2021-L2022)

```diff
-       function Fi(ii, ui) {
-         ri((Ui => ({
+     function rZ(ZZ, fZ, QZ) {
+       if (QZ) {
+         const QZ = fZ.filter((fZ => !aZ(ZZ.whitelist, fZ)));
+         return {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2024-L2060` → after: `L2415-L2416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2415-L2416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2415-L2416) · [Before (L2024-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2024-L2060)

```diff
-           [ii]: ui
-         })))
-       }
-       const xi = (0, ei.useCallback)((ii => {
-         Ni.current = ii, Vi(ii)
-       }), []);
- 
-       function ai() {
-         return (0, Gi.z)((0, Wi.A)(gi.schematicId), gi)
-       }
- 
-       function Ai(ii, ui) {
-         ji("Loading");
-         const Ui = Yi(gi, ii),
-           ei = ni !== Ni.current ? ni : void 0;
-         Si.d.updateSchematic(Ti, Ui, ei, ui).then((ui => {
- ... (21 more removed lines; see GitHub link above)
+           whitelist: [...ZZ.whitelist, ...QZ]
+         }
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2063-L2106` → after: `L2419-L2420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2419-L2420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2419-L2420) · [Before (L2063-L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2063-L2106)

```diff
-         schematicData: gi,
-         updateSchematicData: Fi,
-         setTexturePack: Vi,
-         initializeTexturePack: xi,
-         updateState: ki,
-         formEnabled: yi,
-         publishFormEnabled: ci,
-         hasUnsavedChanges: oi,
-         publishSuspendedUntil: Ki,
-         canEditSourceWorld: !si,
-         saveSchematic: Ai,
-         unpublishSchematic: function() {
-           Di.NotificationProvider.showPromptPopup({
-             icon: "rocket-launch",
-             title: "worldBuilder:unpublishAsGameConfirmTitle",
-             subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
- ... (28 more removed lines; see GitHub link above)
+         ...ZZ,
+         whitelist: ZZ.whitelist.filter((ZZ => !aZ(fZ, ZZ)))
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2110` → after: `L2462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2462) · [Before (L2110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2110)

```diff
-   8311: (ii, ui, Ui) => {
+   8518: (ZZ, fZ, QZ) => {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2112` → after: `L2464-L2476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2464-L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2464-L2476) · [Before (L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2112)

```diff
-       e: () => Gi
+       B: () => NZ,
+       d: () => pZ,
+       e: () => sZ,
+       g: () => IZ,
+       i: () => CZ,
+       j: () => qZ,
+       m: () => rZ,
+       n: () => aZ,
+       p: () => KZ,
+       q: () => vZ,
+       s: () => uZ,
+       w: () => GZ,
+       x: () => yZ
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2114-L2118` → after: `L2478-L2505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2478-L2505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2478-L2505) · [Before (L2114-L2118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2114-L2118)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1320),
-       Wi = Ui.n(Ri),
-       mi = Ui(7335),
-       li = Ui(1366);
+     const aZ = ["public", "unlisted", "private"],
+       sZ = {
+         public: "Public",
+         unlisted: "Unlisted",
+         private: "Private"
+       },
+       GZ = 20,
+       pZ = {
+         adminLocked: "Lobby was locked by a Bloxd admin.",
+         banned: "Banned from lobby.",
+         private: "Lobby was locked by owner.",
+         notWhitelisted: "Only players on this world's whitelist can join."
+       },
+       yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
+       rZ = ["default", "customSchematic"],
+       NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
+ ... (12 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2121-L2142` → after: `L2508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2508) · [Before (L2121-L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2121-L2142)

```diff
-       let {
-         children: ui,
-         className: Ui,
-         padDefaultFocus: Ri = !1,
-         onScrolledToEnd: Gi
-       } = ii;
-       const Ii = (0, ei.useRef)(null),
-         {
-           after: vi
-         } = (0, mi.e)(Ii, "y");
-       return (0, ei.useEffect)((() => {
-         vi || null === Gi || void 0 === Gi || Gi()
-       }), [vi, Gi]), (0, li.jsx)("div", {
-         ref: Ii,
-         className: Wi()("ScrollToEndText", Ui, {
-           ScrollToEndTextMoreBelow: vi
- ... (6 more removed lines; see GitHub link above)
+       return gZ.includes(ZZ)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2144-L2145` → after: `L2510-L2515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2510-L2515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/152.js#L2510-L2515) · [Before (L2144-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/152.js#L2144-L2145)

```diff
-   },
-   8293: () => {}
+ 
+     function uZ(ZZ) {
+       return IZ.includes(ZZ)
+     }
+     const qZ = ["global", "perLobby", "none"]
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   38911: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => Gi
+   10199: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => gQ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L12` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L51) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L8-L12)

```diff
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(80),
-       mi = Ui(7335),
-       li = Ui(1366);
+     QZ(8472);
+     var aZ = QZ(74),
+       sZ = QZ(1979),
+       GZ = QZ(1509),
+       pZ = QZ(1829),
+       yZ = QZ(1923),
+       rZ = QZ(1909),
+       NZ = QZ(1415),
+       gZ = QZ(1422),
+       IZ = QZ(1167),
+       CZ = QZ(10207),
+       KZ = QZ(10212),
+       vZ = QZ(7784),
+       uZ = QZ(10220),
+       qZ = QZ(10165),
+       zZ = QZ(10172),
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L16-L17` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L56-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L56-L60) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L16-L17)

```diff
-         locked: ui,
-         children: Ui
+         game: aZ,
+         opening: sZ,
+         dimmed: rZ,
+         failed: NZ,
+         onOpen: gZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19-L28` → after: `L62-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L62-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L62-L104) · [Before (L19-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L19-L28)

```diff
-       const ei = (0, Wi.useRef)(null),
-         Gi = (0, mi.e)(ei, "y");
-       return (0, li.jsx)("div", {
-         ref: ei,
-         className: Ri()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Gi.before,
-           CreateCustomLobbyBodyMoreBelow: Gi.after
-         }),
-         "data-pad-ignore": ui || void 0,
-         children: Ui
+       const {
+         t: IZ
+       } = (0, GZ.J)();
+       return (0, MZ.jsxs)("li", {
+         children: [(0, MZ.jsxs)("button", {
+           type: "button",
+           className: "StudioMonetiseGame",
+           "aria-disabled": sZ || rZ,
+           "aria-busy": sZ,
+           onClick: gZ,
+           children: [(0, MZ.jsx)("span", {
+             className: "StudioMonetiseFoundThumbnail",
+             children: (0, MZ.jsx)(AZ.e, {
+               game: aZ
+             })
+           }), (0, MZ.jsxs)("span", {
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L31-L54` → after: `L107-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L107-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L107-L204) · [Before (L31-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L31-L54)

```diff
-   },
-   42121: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       showFirstWorldSetupV2Popup: () => Qi
-     });
-     Ui(8293), Ui(38891);
-     var ei = Ui(7387),
-       Ri = Ui(80),
-       Wi = Ui(3097),
-       mi = Ui(1470),
-       li = Ui(1803),
-       Gi = Ui(38911),
-       Ii = Ui(8298),
-       vi = Ui(1939),
-       Si = Ui(1590),
-       Pi = Ui(3028),
- ... (8 more removed lines; see GitHub link above)
+ 
+     function iZ(ZZ) {
+       let {
+         games: fZ
+       } = ZZ;
+       const {
+         userContext: QZ
+       } = (0, gZ.d)(), sZ = (0, bZ.useNavigatePreserveSearch)(), [GZ, pZ] = (0, aZ.useState)(null), [yZ, rZ] = (0, aZ.useState)(null), NZ = (0, eZ.b)();
+       return (0, MZ.jsx)(MZ.Fragment, {
+         children: fZ.map((ZZ => (0, MZ.jsx)(tZ, {
+           game: ZZ,
+           opening: GZ === ZZ.schematicId,
+           dimmed: null !== GZ && GZ !== ZZ.schematicId,
+           failed: yZ === ZZ.schematicId,
+           onOpen: () => {
+             (async ZZ => {
+ ... (82 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L56-L65` → after: `L206-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L206-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L206-L241) · [Before (L56-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L56-L65)

```diff
-       li.NotificationProvider.showCustomPopup({
-         body: Ui => (0, Xi.jsx)(zi, {
-           flow: ui,
-           close: Ui,
-           ...ii
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         onClose: () => {
-           ui.closed = !0, ui.requested || (0, Zi.l)("none")
-         }
+       return (0, aZ.useEffect)((() => {
+         KZ(IZ), null !== JZ.current && (JZ.current.value = IZ), "" === IZ ? (nZ.current++, hZ(null), qZ(!1)) : AZ(IZ)
+       }), [IZ]), (0, LZ.b)(bZ, uZ), (0, MZ.jsxs)(WZ.d, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetiseCreatorFinder",
+         children: [(0, MZ.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, MZ.jsx)(pZ.d, {
+             name: "magnifying-glass"
+           }), QZ("creatorMonetise:findTitle")]
+         }), (0, MZ.jsxs)("div", {
+           className: "StudioMonetiseCreatorFinderSearch",
+           children: [(0, MZ.jsx)(SZ.e, {
+             domRef: JZ,
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L71-L76` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L253) · [Before (L71-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L71-L76)

```diff
-         flow: ui,
-         close: Ui,
-         onCreating: li,
-         onCreated: Qi,
-         onFailedClosed: zi,
-         join: Yi
+         canEdit: fZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L80-L97` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L257-L260) · [Before (L80-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L80-L97)

```diff
-       } = (0, mi.H)(), [si, Oi] = (0, Ri.useState)(ei.t), [ti, Ti] = (0, Ri.useState)(!1), [qi, gi] = (0, Ri.useState)(""), ri = (0, Pi.d)();
-       (0, Ri.useEffect)((() => {
-         (0, Zi.q)()
-       }), []);
-       const ki = ii => ({
-         isEnabled: () => si.plugins[ii],
-         GV: ui => {
-           (0, Zi.m)({
-             plugin: ii,
-             enabled: ui
-           }), Oi({
-             ...si,
-             plugins: {
-               ...si.plugins,
-               [ii]: ui
-             }
- ... (2 more removed lines; see GitHub link above)
+       } = (0, GZ.J)(), aZ = (0, qZ.k)(), sZ = (0, MZ.jsxs)(MZ.Fragment, {
+         children: [QZ("creatorMonetise:noGamesLink"), (0, MZ.jsx)(pZ.d, {
+           name: "arrow-right"
+         })]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L99-L139` → after: `L262-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L262-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L262-L314) · [Before (L99-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L99-L139)

```diff
-       return (0, Xi.jsxs)("div", {
-         className: "CreateCustomLobby",
-         children: [(0, Xi.jsx)(Si.c, {
-           children: di("homePage:myWorld")
-         }), (0, Xi.jsx)(Gi.b, {
-           locked: ti,
-           children: (0, Xi.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, Xi.jsx)(Di.e, {
-               value: si.defaultGamemode,
-               onChange: ii => {
-                 (0, ei.v)(ii) && ii !== si.defaultGamemode && ((0, Zi.m)({
-                   defaultGamemode: ii
-                 }), Oi({
-                   ...si,
-                   defaultGamemode: ii
- ... (25 more removed lines; see GitHub link above)
+       return (0, MZ.jsxs)(WZ.d, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, MZ.jsx)(pZ.d, {
+           name: "gamepad"
+         }), (0, MZ.jsx)("p", {
+           children: QZ(fZ ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
+         }), fZ && aZ && (0, MZ.jsx)("span", {
+           className: "StudioMonetiseLink StudioMonetiseLinkOff StudioMonetiseNoGamesLink",
+           children: sZ
+         }), fZ && !aZ && (0, MZ.jsx)(bZ.LinkPreserveSearch, {
+           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
+           to: kZ.A.myGames,
+           children: sZ
+         })]
+ ... (37 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L142-L146` → after: `L529-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L529-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L529-L611) · [Before (L142-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L142-L146)

```diff
-         }), (0, Xi.jsxs)("div", {
-           className: "CreateCustomLobbyFooter",
-           children: [(0, Xi.jsx)(vi.j, {
-             className: "CreateCustomLobbyButton",
-             padDefaultFocus: !0,
+         })).finally((() => {
+           QZ(!1)
+         }))
+       }), [ZZ])]
+     }
+     const pf = 1500;
+ 
+     function yf(ZZ) {
+       const {
+         userContext: fZ,
+         isUserContextUpdating: QZ
+       } = (0, gZ.d)(), [sZ, GZ] = (0, aZ.useState)(0), [pZ, yZ] = (0, aZ.useState)(0);
+       (0, aZ.useEffect)((() => {
+         const ZZ = setTimeout((() => {
+           yZ(sZ)
+         }), pf);
+ ... (67 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L149-L156` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L614) · [Before (L149-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L149-L156)

```diff
-               ui.requested = !0, Ti(!0), li(!0), gi(""), (0, Zi.n)(si), Wi.e.createPersonalWorld(si).then((ii => {
-                 li(!1);
-                 const ei = Qi(ii);
-                 !ui.closed && ri.current ? (Ui(), Yi(ii)) : ei || (0, Zi.l)("OS")
-               }), (ii => {
-                 if (console.error("Failed to create personal world:", ii), li(!1), ui.requested = !1, ui.closed || !ri.current) return (0, Zi.l)("none"), void zi(ii);
-                 gi(ii.message), Ti(!1)
-               }))
+               yZ(aZ(NZ, gZ.from))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L158` → after: `L616-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L616-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L616-L808) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L158)

```diff
-             children: di("general:play")
+             children: sZ("creatorMonetise:onSaleMoreOfGame", {
+               game: jZ(fZ)
+             })
+           })
+         })
+       })),
+       Nf = (0, aZ.memo)((function(ZZ) {
+         let {
+           load: {
+             state: fZ,
+             loadMoreGames: QZ,
+             loadMoreOfGame: aZ
+           }
+         } = ZZ;
+         const {
+           t: sZ
+ ... (177 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L160-L161` → after: `L810-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L810-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L810-L820) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L160-L161)

```diff
-             className: "CreateCustomLobbyError AnimFadeInScaleUp",
-             children: qi
+             className: "StudioMonetiseAcceptRow",
+             children: (0, MZ.jsxs)(rZ.k, {
+               className: "StudioMonetiseAccept",
+               disabled: !zZ,
+               onClick: KZ ? void 0 : () => {
+                 gZ(!0)
+               },
+               children: [(0, MZ.jsx)(pZ.d, {
+                 name: 0 === uZ ? vZ.u.icon : "lock"
+               }), yZ(null !== hZ && void 0 !== hZ ? hZ : vZ.u.labelKey)]
+             })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L166-L177` → after: `L833-L847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L833-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L833-L847) · [Before (L166-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L166-L177)

```diff
-   },
-   8298: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => vi
-     });
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(7387),
-       mi = Ui(1470),
-       li = Ui(1557),
-       Gi = Ui(1366);
-     const Ii = [...Wi.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+     var Jf = QZ(1791),
+       bf = QZ(8533);
+     const Af = [{
+       icon: "store",
+       key: "creatorPayout:helpStores"
+     }, {
+       icon: "globe",
+       key: "creatorPayout:helpServers"
+     }, {
+       icon: "rocket-launch",
+       key: "creatorPayout:helpMarketing"
+     }, {
+       icon: "house",
+       key: "creatorPayout:helpTeam"
+     }];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L179` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L849) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L179)

```diff
-     function vi(ii) {
+     function Wf() {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L185-L204` → after: `L852-L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L852-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L852-L899) · [Before (L185-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L185-L204)

```diff
-       } = (0, mi.H)(), Ri = (ii.advancedMode ? Ii.map((ui => [ui, ii.callbacks[ui]])) : Wi.i.map((ui => [ui, ii.callbacks[ui]]))).map((ii => {
-         let [Ui, ei] = ii;
-         return (0, Gi.jsx)(Si, {
-           plugin: Ui,
-           callbacks: ei,
-           disabled: ui
-         }, Ui)
-       }));
-       return Ui ? (0, Gi.jsx)("div", {
-         className: "PluginsGrid",
-         children: Ri
-       }) : (0, Gi.jsxs)("div", {
-         className: "BloxdForm",
-         children: [(0, Gi.jsx)("div", {
-           className: "SectionTitle",
-           children: ei("worldBuilder:pluginsSection")
- ... (4 more removed lines; see GitHub link above)
+       } = (0, GZ.J)(), [fZ, QZ] = (0, aZ.useState)(!1), sZ = () => {
+         QZ(!1)
+       };
+       return (0, MZ.jsxs)(MZ.Fragment, {
+         children: [(0, MZ.jsx)("button", {
+           type: "button",
+           className: "CreatorPayoutHelpButton",
+           "aria-label": ZZ("creatorPayout:help"),
+           onClick: () => {
+             QZ(!0)
+           },
+           children: (0, MZ.jsx)(pZ.d, {
+             name: "circle-question"
+           })
+         }), fZ && (0, MZ.jsx)(Jf.f, {
+           close: sZ,
+ ... (32 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L211-L214` → after: `L956-L1000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L956-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L956-L1000) · [Before (L211-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L211-L214)

```diff
-         plugin: ui,
-         callbacks: {
-           isEnabled: Ui,
-           GV: ei
+         visible: QZ,
+         fading: aZ
+       } = fZ;
+       const {
+         milestones: sZ,
+         rolledOver: GZ,
+         barPosition: pZ
+       } = ZZ, yZ = sZ.length - 1, rZ = Math.max(0, yZ - (QZ - 1)), NZ = 0 === rZ ? 0 : sZ[rZ - 1].payoutUsd, gZ = 0 === rZ ? 0 : sZ[rZ - 1].barSuperGems, IZ = QZ + aZ, CZ = [];
+       for (let bZ = rZ, AZ = NZ; CZ.length < IZ; bZ++) {
+         var KZ, vZ;
+         const ZZ = bZ < sZ.length ? sZ[bZ] : null;
+         AZ = null !== (KZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.payoutUsd) && void 0 !== KZ ? KZ : Ef(AZ);
+         const fZ = bZ < yZ ? "reached" : bZ === yZ ? "next" : "ahead",
+           aZ = Math.max(0, CZ.length + 1 - QZ);
+         CZ.push({
+           usd: AZ,
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L216` → after: `L1002-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1002-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1002-L1015) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L216)

```diff
-         disabled: Wi
+         unlockedUsd: 0 === yZ ? 0 : sZ[yZ - 1].payoutUsd,
+         nextUsd: sZ[yZ].payoutUsd
+       }
+     }
+ 
+     function Df(ZZ) {
+       return ZZ < 1e4 ? ZZ.toLocaleString() : (0, Uf.d)(ZZ)
+     }
+     var Yf = QZ(10436),
+       Of = QZ(10421);
+ 
+     function Ff(ZZ) {
+       let {
+         line: fZ
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L220-L225` → after: `L1019-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1019-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1019-L1024) · [Before (L220-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L220-L225)

```diff
-       } = (0, mi.H)(), vi = Ui();
-       return (0, Gi.jsxs)(li.e, {
-         level: 2,
-         className: Ri()("PluginCard", {
-           PluginCardEnabled: vi,
-           PluginCardDisabledForm: Wi
+       } = (0, GZ.J)(), aZ = function(ZZ) {
+         return null !== ZZ.priceSuperGems && ZZ.barSuperGems < ZZ.priceSuperGems ? ZZ.priceSuperGems : null
+       }(fZ);
+       return (0, MZ.jsxs)("span", {
+         className: If()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== aZ && fZ.barSuperGems <= 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L227-L245` → after: `L1026-L1142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1026-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1026-L1142) · [Before (L227-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L227-L245)

```diff
-         "data-pad-focusable": !0,
-         "aria-disabled": Wi || void 0,
-         onClick: () => {
-           Wi || ei(!vi)
-         },
-         children: [(0, Gi.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Gi.jsx)("img", {
-             src: `/textures/games/classic/customGames/${ui}.png`,
-             alt: ui
-           })
-         }), (0, Gi.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, Gi.jsx)("div", {
-             className: "PluginCardTitle",
-             children: Ii(Pi[ui])
- ... (3 more removed lines; see GitHub link above)
+         children: [(0, MZ.jsx)(vf.g, {}), null !== aZ && (0, MZ.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: aZ.toLocaleString()
+         }), fZ.barSuperGems.toLocaleString(), null !== fZ.reason && (0, MZ.jsx)("span", {
+           className: "CreatorPayoutLineReason",
+           children: QZ(`creatorPayout:reason_${fZ.reason}`)
+         })]
+       })
+     }
+ 
+     function Tf(ZZ, fZ) {
+       var QZ, aZ;
+       switch (fZ.kind) {
+         case "adjustment":
+           return null !== (QZ = fZ.note) && void 0 !== QZ ? QZ : ZZ("creatorPayout:lineAdjustment");
+         case "superGemSale":
+ ... (101 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L254-L260` → after: `L1148-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1148-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1148-L1165) · [Before (L254-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L254-L260)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
+       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
+       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
+       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
+     };
+ 
+     function ZQ(ZZ) {
+       let {
+         part: fZ
+       } = ZZ;
+       return (0, MZ.jsx)("span", {
+         className: Bf[fZ]
+       })
+     }
+     var fQ = QZ(1932);
+     const QQ = 4,
+       aQ = {
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L263-L283` → after: `L1168-L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1168-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1168-L1205) · [Before (L263-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L263-L283)

```diff
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
-       }
-   },
-   38902: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => vi,
-       f: () => Si
-     });
-     var ei = Ui(1557),
-       Ri = (Ui(80), Ui(1320)),
- ... (5 more removed lines; see GitHub link above)
+         visible: 3,
+         fading: 1
+       };
+     const GQ = (0, aZ.memo)((function(ZZ) {
+       let {
+         usd: fZ,
+         barSuperGems: QZ,
+         state: sZ,
+         leftPercent: yZ,
+         distance: rZ
+       } = ZZ;
+       const {
+         t: NZ
+       } = (0, GZ.J)(), gZ = (0, aZ.useRef)(null), IZ = "next" === sZ;
+       return (0, fQ.e)(gZ, IZ), (0, MZ.jsxs)("li", {
+         ref: gZ,
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L287-L290` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1209) · [Before (L287-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L287-L290)

```diff
-         value: ui,
-         onChange: Ui,
-         showAll: Ri,
-         disabled: vi = !1
+         track: fZ
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L294-L308` → after: `L1213-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1213-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1213-L1240) · [Before (L294-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L294-L308)

```diff
-       } = (0, Gi.H)();
-       return (0, Ii.jsxs)("div", {
-         className: Wi()("BloxdForm GamemodeForm", {
-           BasicOptions: !Ri
-         }),
-         children: [(0, Ii.jsx)("div", {
-           className: "SectionTitle",
-           children: Si("classic:defaultGamemode")
-         }), (0, Ii.jsx)(ei.e, {
-           level: 2,
-           className: "SectionBody",
-           children: mi.D.map((ii => Ri || (0, mi.v)(ii) ? (0, Ii.jsx)("button", {
-             type: "button",
-             className: Wi()("WorldGamemode", {
-               Selected: ui === ii
+       } = (0, GZ.J)(), {
+         milestones: aZ,
+         fill: sZ,
+         filled: yZ,
+         startUsd: rZ,
+         fadeFrom: NZ,
+         nextUsd: gZ
+       } = fZ, IZ = aZ.length, CZ = {
+         transform: `translateX(${0===yZ?"-100%":`max(${100*(yZ-1)}%, -100% + ${QQ}px)`})`
+       };
+       return (0, MZ.jsx)("div", {
+         className: "CreatorPayoutTrack",
+         children: (0, MZ.jsxs)("div", {
+           className: "CreatorPayoutTrackRoad",
+           children: [yZ > 0 && (0, MZ.jsx)("div", {
+             className: "CreatorPayoutTrackGlow",
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L310-L313` → after: `L1242-L1299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1242-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1242-L1299) · [Before (L310-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L310-L313)

```diff
-             disabled: vi,
-             onClick: () => {
-               Ui(ii)
-             },
+             children: (0, MZ.jsxs)("div", {
+               className: "CreatorPayoutTrackFill",
+               style: CZ,
+               children: [sZ.rolledOver > 0 && (0, MZ.jsx)("span", {
+                 className: "CreatorPayoutFillRolledOver",
+                 style: {
+                   width: 100 * sZ.rolledOver + "%"
+                 }
+               }), sZ.memberCores > 0 && (0, MZ.jsx)("span", {
+                 className: "CreatorPayoutFillCores",
+                 style: {
+                   width: 100 * sZ.memberCores + "%"
+                 }
+               }), sZ.superGems > 0 && (0, MZ.jsx)("span", {
+                 className: "CreatorPayoutFillGems",
+                 style: {
+ ... (42 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L315-L318` → after: `L1301-L1362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1301-L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1301-L1362) · [Before (L315-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L315-L318)

```diff
-               "--background-image": `url(${li.I[ii]})`
-             },
-             children: li.E[ii]
-           }, ii) : null))
+               left: 100 * NZ + "%"
+             }
+           })]
+         })
+       })
+     }
+ 
+     function yQ(ZZ) {
+       let {
+         progress: fZ,
+         joined: QZ
+       } = ZZ;
+       const {
+         t: aZ
+       } = (0, GZ.J)(), sZ = Vf(fZ, (0, IZ.o)(NZ.p) ? sQ : aQ), {
+         fill: yZ,
+ ... (46 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L325` → after: `L1369-L1452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1369-L1452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1369-L1452) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L325)

```diff
-         mapTypes: ui,
+         isOwn: fZ,
+         joined: QZ,
+         state: aZ
+       } = ZZ;
+       const {
+         t: sZ
+       } = (0, GZ.J)();
+       let rZ = kf;
+       return QZ && (rZ = "loaded" === aZ.status ? aZ.data : null), (0, MZ.jsxs)(WZ.d, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, MZ.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+           children: [(0, MZ.jsxs)("h2", {
+ ... (68 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L327-L330` → after: `L1454-L1462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1454-L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1454-L1462) · [Before (L327-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L327-L330)

```diff
-         onChange: Ri,
-         showAll: vi,
-         disabled: Si = !1,
-         children: Pi
+         children: (0, MZ.jsx)(IQ, {
+           dbId: ZZ
+         }, `${fZ}|${ZZ}`)
+       })
+     }
+ 
+     function IQ(ZZ) {
+       let {
+         dbId: fZ
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L334` → after: `L1466-L1591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1466-L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1466-L1591) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L334)

```diff
-       } = (0, Gi.H)();
+       } = (0, GZ.J)(), sZ = (0, qZ.k)(), {
+         userContext: hZ
+       } = (0, gZ.d)(), oZ = (0, vZ.A)(fZ, {
+         refresh: !0
+       }), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), AZ = (0, aZ.useRef)(null), WZ = () => {
+         AZ.current ??= vZ.h.prefetch(hZ)
+       };
+       (0, aZ.useEffect)((() => () => {
+         var ZZ;
+         null === (ZZ = AZ.current) || void 0 === ZZ || ZZ.call(AZ)
+       }), []);
+       const SZ = void 0 === fZ,
+         LZ = SZ || sZ,
+         eZ = "loaded" === oZ.kind ? oZ.status.tab : null,
+         XZ = "loaded" === oZ.kind && "monetiseOnboarding" === eZ && null !== oZ.status.agreement,
+         dZ = "monetiseManage" === eZ || "monetiseRevoked" === eZ || XZ,
+ ... (110 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L336-L337` → after: `L1593-L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1593-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1593-L1664) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L336-L337)

```diff
-         className: Wi()("BloxdForm MapTypeForm", {
-           BasicOptions: !vi
+         className: "StudioPage StudioMonetise AnimFadeIn",
+         children: [ff, EZ && (0, MZ.jsxs)("div", {
+           className: "StudioPageHeader",
+           children: [(0, MZ.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: LZ ? QZ("creatorMonetise:tab") : (0, vZ.r)(QZ, Qf)
+           }), af && !sZ && (0, MZ.jsx)(rZ.g, {
+             ...sf,
+             children: pf
+           }), af && sZ && (0, MZ.jsxs)("div", {
+             className: "CreatorViewAgreement",
+             children: [(0, MZ.jsx)(rZ.g, {
+               disabled: !0,
+               children: pf
+             }), (0, MZ.jsx)("span", {
+               className: "CreatorViewNote",
+ ... (56 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L339-L359` → after: `L1666-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1666-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1666-L1669) · [Before (L339-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L339-L359)

```diff
-         children: [(0, Ii.jsx)("div", {
-           className: "SectionTitle",
-           children: Di("customLobby:mapType")
-         }), (0, Ii.jsx)(ei.e, {
-           level: 2,
-           className: "SectionBody",
-           children: ui.map((ii => vi || (0, mi.z)(ii) ? (0, Ii.jsx)("button", {
-             type: "button",
-             className: Wi()("MapType", {
-               Selected: Ui === ii
-             }),
-             disabled: Si,
-             onClick: () => {
-               Ri(ii)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         "data-pad-default-focus": sZ || void 0,
+         children: fZ
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L363-L364` → after: `L1673-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1673-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/153.js#L1673-L2019) · [Before (L363-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/153.js#L363-L364)

```diff
-   8293: () => {},
-   38891: () => {}
+   10445: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => sZ,
+       h: () => pZ
+     });
+     const aZ = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+ ... (331 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L19) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L4)

```diff
-   38911: (ii, ui, Ui) => {
+   8575: (ZZ, fZ) => {
+     fZ.e = function(ZZ, fZ) {
+       if (ZZ && fZ) {
+         var QZ = Array.isArray(fZ) ? fZ : fZ.split(","),
+           aZ = ZZ.name || "",
+           sZ = (ZZ.type || "").toLowerCase(),
+           GZ = sZ.replace(/\/.*$/, "");
+         return QZ.some((function(ZZ) {
+           var fZ = ZZ.trim().toLowerCase();
+           return "." === fZ.charAt(0) ? aZ.toLowerCase().endsWith(fZ) : fZ.endsWith("/*") ? GZ === fZ.replace(/\/.*$/, "") : sZ === fZ
+         }))
+       }
+       return !0
+     }
+   },
+   8552: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L6` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L21) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L6)

```diff
-       b: () => Gi
+       c: () => Kf
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L12` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L23-L25) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L12)

```diff
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(80),
-       mi = Ui(7335),
-       li = Ui(1366);
+     var aZ = QZ(74),
+       sZ = QZ(8558),
+       GZ = QZ.n(sZ);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L14-L29` → after: `L27-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L27-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L27-L52) · [Before (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L14-L29)

```diff
-     function Gi(ii) {
-       let {
-         locked: ui,
-         children: Ui
-       } = ii;
-       const ei = (0, Wi.useRef)(null),
-         Gi = (0, mi.e)(ei, "y");
-       return (0, li.jsx)("div", {
-         ref: ei,
-         className: Ri()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Gi.before,
-           CreateCustomLobbyBodyMoreBelow: Gi.after
-         }),
-         "data-pad-ignore": ui || void 0,
-         children: Ui
-       })
+     function pZ(ZZ, fZ, QZ, aZ) {
+       return new(QZ || (QZ = Promise))((function(sZ, GZ) {
+         function pZ(ZZ) {
+           try {
+             rZ(aZ.next(ZZ))
+           } catch (fZ) {
+             GZ(fZ)
+           }
+         }
+ 
+         function yZ(ZZ) {
+           try {
+             rZ(aZ.throw(ZZ))
+           } catch (fZ) {
+             GZ(fZ)
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L52-L70` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L55-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L55-L60) · [Before (L52-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L52-L70)

```diff
-     function zi(ii) {
-       const ui = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
-       li.NotificationProvider.showCustomPopup({
-         body: Ui => (0, Qi.jsx)(Yi, {
-           flow: ui,
-           close: Ui,
-           ...ii
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           ui.requestClose("x")
- ... (3 more removed lines; see GitHub link above)
+     function yZ(ZZ, fZ) {
+       var QZ, aZ, sZ, GZ, pZ = {
+         label: 0,
+         sent: function() {
+           if (1 & sZ[0]) throw sZ[1];
+           return sZ[1]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L72-L73` → after: `L62-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L62-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L62-L126) · [Before (L72-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L72-L73)

```diff
-         onClose: () => {
-           ui.closed = !0, ui.requested || (0, Xi.l)("none")
+         trys: [],
+         ops: []
+       };
+       return GZ = {
+         next: yZ(0),
+         throw: yZ(1),
+         return: yZ(2)
+       }, "function" === typeof Symbol && (GZ[Symbol.iterator] = function() {
+         return this
+       }), GZ;
+ 
+       function yZ(yZ) {
+         return function(rZ) {
+           return function(yZ) {
+             if (QZ) throw new TypeError("Generator is already executing.");
+             for (; GZ && (GZ = 0, yZ[0] && (pZ = 0)), pZ;) try {
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L75` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L128) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L75)

```diff
-       })
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L79-L106` → after: `L273-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L273-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L273-L293) · [Before (L79-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L79-L106)

```diff
-       let {
-         flow: ui,
-         close: Ui,
-         onCreating: li,
-         onCreated: zi,
-         onFailedClosed: Yi,
-         join: di
-       } = ii;
-       const {
-         t: si
-       } = (0, mi.H)(), [Oi, ti] = (0, Ri.useState)(ei.t), [Ti, qi] = (0, Ri.useState)(!1), [gi, ri] = (0, Ri.useState)(!1), [ki, ji] = (0, Ri.useState)(""), ni = (0, Ri.useRef)(performance.now()), Vi = (0, Di.d)();
-       (0, Ri.useEffect)((() => {
-         (0, Xi.q)()
-       }), []);
-       const Hi = () => (performance.now() - ni.current) / 1e3,
-         Ei = ii => ({
- ... (12 more removed lines; see GitHub link above)
+       return "object" === typeof ZZ && null !== ZZ
+     }
+ 
+     function vZ(ZZ) {
+       return hZ(ZZ.target.files).map((function(ZZ) {
+         return IZ(ZZ)
+       }))
+     }
+ 
+     function uZ(ZZ) {
+       return pZ(this, void 0, void 0, (function() {
+         return yZ(this, (function(fZ) {
+           switch (fZ.label) {
+             case 0:
+               return [4, Promise.all(ZZ.map((function(ZZ) {
+                 return ZZ.getFile()
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L108-L116` → after: `L295-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L295-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L295-L391) · [Before (L108-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L108-L116)

```diff
-         }),
-         fi = ii => {
-           (0, Xi.h)(ii, Hi()), ui.requested = !0, ri(!0), li(!0), ji(""), (0, Xi.n)(Oi), Wi.e.createPersonalWorld(Oi).then((ii => {
-             li(!1);
-             const ei = zi(ii);
-             !ui.closed && Vi.current ? (Ui(), di(ii)) : ei || (0, Xi.l)("OS")
-           }), (ii => {
-             if (console.error("Failed to create personal world:", ii), li(!1), ui.requested = !1, ui.closed || !Vi.current) return (0, Xi.l)("none"), void Yi(ii);
-             ji(ii.message), ri(!1)
+         }))
+       }))
+     }
+ 
+     function qZ(ZZ, fZ) {
+       return pZ(this, void 0, void 0, (function() {
+         var QZ;
+         return yZ(this, (function(aZ) {
+           switch (aZ.label) {
+             case 0:
+               return ZZ.items ? (QZ = hZ(ZZ.items).filter((function(ZZ) {
+                 return "file" === ZZ.kind
+               })), "drop" !== fZ ? [2, QZ] : [4, Promise.all(QZ.map(oZ))]) : [3, 2];
+             case 1:
+               return [2, zZ(nZ(aZ.sent()))];
+             case 2:
+ ... (81 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L118-L198` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L393-L394) · [Before (L118-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L118-L198)

```diff
-         };
-       (0, Ri.useLayoutEffect)((() => {
-         ui.requestClose = ii => {
-           if (ui.requested || ki) return (0, Xi.h)(ii, Hi()), void Ui();
-           fi(ii)
-         }
-       }));
-       const Ni = (0, Xi.f)(Oi, si);
-       return (0, Qi.jsxs)("div", {
-         className: "CreateCustomLobby FirstWorldSetup",
-         children: [(0, Qi.jsx)(Pi.c, {
-           children: si("homePage:myWorld")
-         }), (0, Qi.jsxs)("div", {
-           className: "FirstWorldSetupLead",
-           children: [(0, Qi.jsx)("div", {
-             className: "FirstWorldSetupSummary",
- ... (65 more removed lines; see GitHub link above)
+         }()
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L214-L240` → after: `L398-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L398-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L398-L409) · [Before (L214-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L214-L240)

```diff
-       const {
-         disabled: ui,
-         hideWrapper: Ui
-       } = ii, {
-         t: ei
-       } = (0, mi.H)(), Ri = (ii.advancedMode ? Ii.map((ui => [ui, ii.callbacks[ui]])) : Wi.i.map((ui => [ui, ii.callbacks[ui]]))).map((ii => {
-         let [Ui, ei] = ii;
-         return (0, Gi.jsx)(Si, {
-           plugin: Ui,
-           callbacks: ei,
-           disabled: ui
-         }, Ui)
-       }));
-       return Ui ? (0, Gi.jsx)("div", {
-         className: "PluginsGrid",
-         children: Ri
- ... (11 more removed lines; see GitHub link above)
+       return pZ(this, void 0, void 0, (function() {
+         return yZ(this, (function(fZ) {
+           return [2, new Promise((function(fZ, QZ) {
+             ZZ.file((function(QZ) {
+               var aZ = IZ(QZ, ZZ.fullPath);
+               fZ(aZ)
+             }), (function(ZZ) {
+               QZ(ZZ)
+             }))
+           }))]
+         }))
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L244-L285` → after: `L414-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L414-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L414-L431) · [Before (L244-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L244-L285)

```diff
-       let {
-         plugin: ui,
-         callbacks: {
-           isEnabled: Ui,
-           GV: ei
-         },
-         disabled: Wi
-       } = ii;
-       const {
-         t: Ii
-       } = (0, mi.H)(), vi = Ui();
-       return (0, Gi.jsxs)(li.e, {
-         level: 2,
-         className: Ri()("PluginCard", {
-           PluginCardEnabled: vi,
-           PluginCardDisabledForm: Wi
- ... (26 more removed lines; see GitHub link above)
+       return function(ZZ) {
+         if (Array.isArray(ZZ)) return EZ(ZZ)
+       }(ZZ) || function(ZZ) {
+         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
+       }(ZZ) || dZ(ZZ) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function LZ(ZZ, fZ) {
+       var QZ = Object.keys(ZZ);
+       if (Object.getOwnPropertySymbols) {
+         var aZ = Object.getOwnPropertySymbols(ZZ);
+         fZ && (aZ = aZ.filter((function(fZ) {
+           return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
+         }))), QZ.push.apply(QZ, aZ)
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L287-L294` → after: `L433-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L433-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L433-L516) · [Before (L287-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L287-L294)

```diff
-     const Pi = {
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
+ 
+     function eZ(ZZ) {
+       for (var fZ = 1; fZ < arguments.length; fZ++) {
+         var QZ = null != arguments[fZ] ? arguments[fZ] : {};
+         fZ % 2 ? LZ(Object(QZ), !0).forEach((function(fZ) {
+           MZ(ZZ, fZ, QZ[fZ])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : LZ(Object(QZ)).forEach((function(fZ) {
+           Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
+         }))
+       }
+       return ZZ
+     }
+ 
+     function MZ(ZZ, fZ, QZ) {
+       return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
+         value: QZ,
+ ... (68 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L297-L303` → after: `L519-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L519-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L519-L563) · [Before (L297-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L297-L303)

```diff
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
+         code: PZ,
+         message: "Too many files"
+       };
+ 
+     function YZ(ZZ, fZ) {
+       var QZ = "application/x-moz-file" === ZZ.type || (0, WZ.e)(ZZ, fZ);
+       return [QZ, QZ ? null : UZ(fZ)]
+     }
+ 
+     function OZ(ZZ, fZ, QZ) {
+       if (FZ(ZZ.size))
+         if (FZ(fZ) && FZ(QZ)) {
+           if (ZZ.size > QZ) return [!1, kZ(QZ)];
+           if (ZZ.size < fZ) return [!1, VZ(fZ)]
+         } else {
+           if (FZ(fZ) && ZZ.size < fZ) return [!1, VZ(fZ)];
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L305-L317` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L565) · [Before (L305-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L305-L317)

```diff
-   },
-   38902: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => vi,
-       f: () => Si
-     });
-     var ei = Ui(1557),
-       Ri = (Ui(80), Ui(1320)),
-       Wi = Ui.n(Ri),
-       mi = Ui(7387),
-       li = Ui(476),
-       Gi = Ui(1470),
-       Ii = Ui(1366);
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L320-L354` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L568) · [Before (L320-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L320-L354)

```diff
-       let {
-         value: ui,
-         onChange: Ui,
-         showAll: Ri,
-         disabled: vi = !1
-       } = ii;
-       const {
-         t: Si
-       } = (0, Gi.H)();
-       return (0, Ii.jsxs)("div", {
-         className: Wi()("BloxdForm GamemodeForm", {
-           BasicOptions: !Ri
-         }),
-         children: [(0, Ii.jsx)("div", {
-           className: "SectionTitle",
-           children: Si("classic:defaultGamemode")
- ... (19 more removed lines; see GitHub link above)
+       return "audio/*" === ZZ || "video/*" === ZZ || "image/*" === ZZ || "text/*" === ZZ || /\w+\/[-+.\w]+/g.test(ZZ)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L358-L359` → after: `L572-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L572-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L572-L653) · [Before (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L358-L359)

```diff
-       let {
-         mapTypes: ui,
+       return /^.*\.[\w]+$/.test(ZZ)
+     }
+     var jZ = ["children"],
+       BZ = ["open"],
+       Zf = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       ff = ["refKey", "onChange", "onClick"];
+ 
+     function Qf(ZZ) {
+       return function(ZZ) {
+         if (Array.isArray(ZZ)) return Gf(ZZ)
+       }(ZZ) || function(ZZ) {
+         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
+       }(ZZ) || sf(ZZ) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L361-L393` → after: `L655-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L655-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L655-L1075) · [Before (L361-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L361-L393)

```diff
-         onChange: Ri,
-         showAll: vi,
-         disabled: Si = !1,
-         children: Pi
-       } = ii;
-       const {
-         t: Di
-       } = (0, Gi.H)();
-       return (0, Ii.jsxs)("div", {
-         className: Wi()("BloxdForm MapTypeForm", {
-           BasicOptions: !vi
-         }),
-         children: [(0, Ii.jsx)("div", {
-           className: "SectionTitle",
-           children: Di("customLobby:mapType")
-         }), (0, Ii.jsx)(ei.e, {
- ... (17 more removed lines; see GitHub link above)
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : ZZ[fZ] = QZ, ZZ
+     }
+ 
+     function Nf(ZZ, fZ) {
+       if (null == ZZ) return {};
+       var QZ, aZ, sZ = function(ZZ, fZ) {
+         if (null == ZZ) return {};
+         var QZ, aZ, sZ = {},
+           GZ = Object.keys(ZZ);
+         for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || (sZ[QZ] = ZZ[QZ]);
+         return sZ
+       }(ZZ, fZ);
+       if (Object.getOwnPropertySymbols) {
+ ... (405 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L396-L398` → after: `L1078-L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1078-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/154.js#L1078-L1116) · [Before (L396-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/154.js#L396-L398)

```diff
-   },
-   8293: () => {},
-   38891: () => {}
+ 
+     function vf(ZZ, fZ) {
+       switch (fZ.type) {
+         case "focus":
+           return yf(yf({}, ZZ), {}, {
+             isFocused: !0
+           });
+         case "blur":
+           return yf(yf({}, ZZ), {}, {
+             isFocused: !1
+           });
+         case "openDialog":
+           return yf(yf({}, Cf), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L14` → after: `L5-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L5-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L5-L38) · [Before (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L14)

```diff
-   8348: (ii, ui) => {
-     ui.d = function(ii, ui) {
-       if (ii && ui) {
-         var Ui = Array.isArray(ui) ? ui : ui.split(","),
-           ei = ii.name || "",
-           Ri = (ii.type || "").toLowerCase(),
-           Wi = Ri.replace(/\/.*$/, "");
-         return Ui.some((function(ii) {
-           var ui = ii.trim().toLowerCase();
-           return "." === ui.charAt(0) ? ei.toLowerCase().endsWith(ui) : ui.endsWith("/*") ? Wi === ui.replace(/\/.*$/, "") : Ri === ui
-         }))
+   9788: function(ZZ, fZ, QZ) {
+     var aZ;
+     ! function() {
+       var sZ, GZ = 1e9,
+         pZ = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         yZ = !0,
+         rZ = "[DecimalError] ",
+         NZ = rZ + "Invalid argument: ",
+         gZ = rZ + "Exponent out of range: ",
+         IZ = Math.floor,
+ ... (18 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L27-L33` → after: `L41-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L41-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L41-L196) · [Before (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L27-L33)

```diff
-     function mi(ii, ui, Ui, ei) {
-       return new(Ui || (Ui = Promise))((function(Ri, Wi) {
-         function mi(ii) {
-           try {
-             Gi(ei.next(ii))
-           } catch (ui) {
-             Wi(ui)
+       function oZ(ZZ, fZ, QZ) {
+         if (ZZ !== ~~ZZ || ZZ < fZ || ZZ > QZ) throw Error(NZ + ZZ)
+       }
+ 
+       function nZ(ZZ) {
+         var fZ, QZ, aZ, sZ = ZZ.length - 1,
+           GZ = "",
+           pZ = ZZ[0];
+         if (sZ > 0) {
+           for (GZ += pZ, fZ = 1; fZ < sZ; fZ++)(QZ = 7 - (aZ = ZZ[fZ] + "").length) && (GZ += WZ(QZ)), GZ += aZ;
+           (QZ = 7 - (aZ = (pZ = ZZ[fZ]) + "").length) && (GZ += WZ(QZ))
+         } else if (0 === pZ) return "0";
+         for (; pZ % 10 === 0;) pZ /= 10;
+         return GZ + pZ
+       }
+       zZ.absoluteValue = zZ.abs = function() {
+ ... (140 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L37-L41` → after: `L221-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L221-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L221-L253) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L37-L41)

```diff
-         function li(ii) {
-           try {
-             Gi(ei.throw(ii))
-           } catch (ui) {
-             Wi(ui)
+         function fZ(ZZ, fZ, QZ, aZ) {
+           var sZ, GZ;
+           if (QZ != aZ) GZ = QZ > aZ ? 1 : -1;
+           else
+             for (sZ = GZ = 0; sZ < QZ; sZ++)
+               if (ZZ[sZ] != fZ[sZ]) {
+                 GZ = ZZ[sZ] > fZ[sZ] ? 1 : -1;
+                 break
+               } return GZ
+         }
+ 
+         function QZ(ZZ, fZ, QZ) {
+           for (var aZ = 0; QZ--;) ZZ[QZ] -= aZ, aZ = ZZ[QZ] < fZ[QZ] ? 1 : 0, ZZ[QZ] = aZ * vZ + ZZ[QZ] - fZ[QZ];
+           for (; !ZZ[0] && ZZ.length > 1;) ZZ.shift()
+         }
+         return function(aZ, sZ, GZ, pZ) {
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L45-L49` → after: `L259-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L259-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L259-L272) · [Before (L45-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L45-L49)

```diff
-         function Gi(ii) {
-           var ui;
-           ii.done ? Ri(ii.value) : (ui = ii.value, ui instanceof Ui ? ui : new Ui((function(ii) {
-             ii(ui)
-           }))).then(mi, li)
+       function cZ(ZZ, fZ) {
+         var QZ, aZ, GZ, pZ, rZ, NZ = 0,
+           IZ = 0,
+           KZ = ZZ.constructor,
+           vZ = KZ.precision;
+         if (bZ(ZZ) > 16) throw Error(gZ + bZ(ZZ));
+         if (!ZZ.s) return new KZ(sZ);
+         for (null == fZ ? (yZ = !1, rZ = vZ) : rZ = fZ, pZ = new KZ(.03125); ZZ.abs().gte(.1);) ZZ = ZZ.times(pZ), IZ += 5;
+         for (rZ += Math.log(CZ(2, IZ)) / Math.LN10 * 2 + 5 | 0, QZ = aZ = GZ = new KZ(sZ), KZ.precision = rZ;;) {
+           if (aZ = eZ(aZ.times(ZZ), rZ), QZ = QZ.times(++NZ), nZ((pZ = GZ.plus(JZ(aZ, QZ, rZ))).d).slice(0, rZ) === nZ(GZ.d).slice(0, rZ)) {
+             for (; IZ--;) GZ = eZ(GZ.times(GZ), rZ);
+             return KZ.precision = vZ, null == fZ ? (yZ = !0, eZ(GZ, vZ)) : GZ
+           }
+           GZ = pZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L51-L53` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L274) · [Before (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L51-L53)

```diff
-         Gi((ei = ei.apply(ii, ui || [])).next())
-       }))
-     }
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L55-L71` → after: `L276-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L276-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L276-L284) · [Before (L55-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L55-L71)

```diff
-     function li(ii, ui) {
-       var Ui, ei, Ri, Wi, mi = {
-         label: 0,
-         sent: function() {
-           if (1 & Ri[0]) throw Ri[1];
-           return Ri[1]
-         },
-         trys: [],
-         ops: []
-       };
-       return Wi = {
-         next: li(0),
-         throw: li(1),
-         return: li(2)
-       }, "function" === typeof Symbol && (Wi[Symbol.iterator] = function() {
-         return this
- ... (1 more removed lines; see GitHub link above)
+       function bZ(ZZ) {
+         for (var fZ = 7 * ZZ.e, QZ = ZZ.d[0]; QZ >= 10; QZ /= 10) fZ++;
+         return fZ
+       }
+ 
+       function AZ(ZZ, fZ, QZ) {
+         if (fZ > ZZ.LN10.sd()) throw yZ = !0, QZ && (ZZ.precision = QZ), Error(rZ + "LN10 precision limit exceeded");
+         return eZ(new ZZ(ZZ.LN10), fZ)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L74-L127` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L287-L288) · [Before (L74-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L74-L127)

```diff
-         return function(Gi) {
-           return function(li) {
-             if (Ui) throw new TypeError("Generator is already executing.");
-             for (; Wi && (Wi = 0, li[0] && (mi = 0)), mi;) try {
-               if (Ui = 1, ei && (Ri = 2 & li[0] ? ei.return : li[0] ? ei.throw || ((Ri = ei.return) && Ri.call(ei), 0) : ei.next) && !(Ri = Ri.call(ei, li[1])).done) return Ri;
-               switch (ei = 0, Ri && (li = [2 & li[0], Ri.value]), li[0]) {
-                 case 0:
-                 case 1:
-                   Ri = li;
-                   break;
-                 case 4:
-                   return mi.label++, {
-                     value: li[1],
-                     done: !1
-                   };
-                 case 5:
- ... (38 more removed lines; see GitHub link above)
+         for (var fZ = ""; ZZ--;) fZ += "0";
+         return fZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L132-L142` → after: `L291-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L291-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L291-L304) · [Before (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L132-L142)

```diff
-     function Gi(ii, ui) {
-       var Ui = "function" === typeof Symbol && ii[Symbol.iterator];
-       if (!Ui) return ii;
-       var ei, Ri, Wi = Ui.call(ii),
-         mi = [];
-       try {
-         for (;
-           (void 0 === ui || ui-- > 0) && !(ei = Wi.next()).done;) mi.push(ei.value)
-       } catch (li) {
-         Ri = {
-           error: li
+       function SZ(ZZ, fZ) {
+         var QZ, aZ, GZ, pZ, NZ, gZ, IZ, CZ, KZ, vZ = 1,
+           uZ = ZZ,
+           qZ = uZ.d,
+           zZ = uZ.constructor,
+           hZ = zZ.precision;
+         if (uZ.s < 1) throw Error(rZ + (uZ.s ? "NaN" : "-Infinity"));
+         if (uZ.eq(sZ)) return new zZ(0);
+         if (null == fZ ? (yZ = !1, CZ = hZ) : CZ = fZ, uZ.eq(10)) return null == fZ && (yZ = !0), AZ(zZ, CZ);
+         if (CZ += 10, zZ.precision = CZ, aZ = (QZ = nZ(qZ)).charAt(0), pZ = bZ(uZ), !(Math.abs(pZ) < 15e14)) return IZ = AZ(zZ, CZ + 2, hZ).times(pZ + ""), uZ = SZ(new zZ(aZ + "." + QZ.slice(1)), CZ - 10).plus(IZ), zZ.precision = hZ, null == fZ ? (yZ = !0, eZ(uZ, hZ)) : uZ;
+         for (; aZ < 7 && 1 != aZ || 1 == aZ && QZ.charAt(1) > 3;) aZ = (QZ = nZ((uZ = uZ.times(ZZ)).d)).charAt(0), vZ++;
+         for (pZ = bZ(uZ), aZ > 1 ? (uZ = new zZ("0." + QZ), pZ++) : uZ = new zZ(aZ + "." + QZ.slice(1)), gZ = NZ = uZ = JZ(uZ.minus(sZ), uZ.plus(sZ), CZ), KZ = eZ(uZ.times(uZ), CZ), GZ = 3;;) {
+           if (NZ = eZ(NZ.times(KZ), CZ), nZ((IZ = gZ.plus(JZ(NZ, new zZ(GZ), CZ))).d).slice(0, CZ) === nZ(gZ.d).slice(0, CZ)) return gZ = gZ.times(2), 0 !== pZ && (gZ = gZ.plus(AZ(zZ, CZ + 2, hZ).times(pZ + ""))), gZ = JZ(gZ, new zZ(vZ), CZ), zZ.precision = hZ, null == fZ ? (yZ = … [truncated]
+           gZ = IZ, GZ += 2
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L144-L242` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L306) · [Before (L144-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L144-L242)

```diff
-       } finally {
-         try {
-           ei && !ei.done && (Ui = Wi.return) && Ui.call(Wi)
-         } finally {
-           if (Ri) throw Ri.error
-         }
-       }
-       return mi
-     }
- 
-     function Ii(ii, ui, Ui) {
-       if (Ui || 2 === arguments.length)
-         for (var ei, Ri = 0, Wi = ui.length; Ri < Wi; Ri++) !ei && Ri in ui || (ei || (ei = Array.prototype.slice.call(ui, 0, Ri)), ei[Ri] = ui[Ri]);
-       return ii.concat(ei || Array.prototype.slice.call(ui))
-     }
-     Object.create;
- ... (83 more removed lines; see GitHub link above)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L244-L255` → after: `L308-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L308-L330) · [Before (L244-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L244-L255)

```diff
-     function Si(ii, ui) {
-       var Ui = function(ii) {
-         var ui = ii.name;
-         if (ui && -1 !== ui.lastIndexOf(".") && !ii.type) {
-           var Ui = ui.split(".").pop().toLowerCase(),
-             ei = vi.get(Ui);
-           ei && Object.defineProperty(ii, "type", {
-             value: ei,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
+       function LZ(ZZ, fZ) {
+         var QZ, aZ, sZ;
+         for ((QZ = fZ.indexOf(".")) > -1 && (fZ = fZ.replace(".", "")), (aZ = fZ.search(/e/i)) > 0 ? (QZ < 0 && (QZ = aZ), QZ += +fZ.slice(aZ + 1), fZ = fZ.substring(0, aZ)) : QZ < 0 && (QZ = fZ.length), aZ = 0; 48 === fZ.charCodeAt(aZ);) ++aZ;
+         for (sZ = fZ.length; 48 === fZ.charCodeAt(sZ - 1);) --sZ;
+         if (fZ = fZ.slice(aZ, sZ)) {
+           if (sZ -= aZ, QZ = QZ - aZ - 1, ZZ.e = IZ(QZ / 7), ZZ.d = [], aZ = (QZ + 1) % 7, QZ < 0 && (aZ += 7), aZ < sZ) {
+             for (aZ && ZZ.d.push(+fZ.slice(0, aZ)), sZ -= 7; aZ < sZ;) ZZ.d.push(+fZ.slice(aZ, aZ += 7));
+             aZ = 7 - (fZ = fZ.slice(aZ)).length
+           } else aZ -= sZ;
+           for (; aZ--;) fZ += "0";
+           if (ZZ.d.push(+fZ), yZ && (ZZ.e > qZ || ZZ.e < -qZ)) throw Error(gZ + QZ)
+         } else ZZ.s = 0, ZZ.e = 0, ZZ.d = [0];
+         return ZZ
+       }
+ 
+       function eZ(ZZ, fZ, QZ) {
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L272-L274` → after: `L347-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L347-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L347-L372) · [Before (L272-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L272-L274)

```diff
-     function Di(ii) {
-       return "object" === typeof ii && null !== ii
-     }
+       function MZ(ZZ, fZ) {
+         var QZ, aZ, sZ, GZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ = ZZ.constructor,
+           uZ = KZ.precision;
+         if (!ZZ.s || !fZ.s) return fZ.s ? fZ.s = -fZ.s : fZ = new KZ(ZZ), yZ ? eZ(fZ, uZ) : fZ;
+         if (NZ = ZZ.d, CZ = fZ.d, aZ = fZ.e, gZ = ZZ.e, NZ = NZ.slice(), pZ = gZ - aZ) {
+           for ((IZ = pZ < 0) ? (QZ = NZ, pZ = -pZ, rZ = CZ.length) : (QZ = CZ, aZ = gZ, rZ = NZ.length), pZ > (sZ = Math.max(Math.ceil(uZ / 7), rZ) + 2) && (pZ = sZ, QZ.length = 1), QZ.reverse(), sZ = pZ; sZ--;) QZ.push(0);
+           QZ.reverse()
+         } else {
+           for ((IZ = (sZ = NZ.length) < (rZ = CZ.length)) && (rZ = sZ), sZ = 0; sZ < rZ; sZ++)
+             if (NZ[sZ] != CZ[sZ]) {
+               IZ = NZ[sZ] < CZ[sZ];
+               break
+             } pZ = 0
+         }
+         for (IZ && (QZ = NZ, NZ = CZ, CZ = QZ, fZ.s = -fZ.s), rZ = NZ.length, sZ = CZ.length - rZ; sZ > 0; --sZ) NZ[rZ++] = 0;
+         for (sZ = CZ.length; sZ > pZ;) {
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L276-L280` → after: `L374-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L374-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L374-L379) · [Before (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L276-L280)

```diff
-     function Zi(ii) {
-       return Yi(ii.target.files).map((function(ii) {
-         return Si(ii)
-       }))
-     }
+       function XZ(ZZ, fZ, QZ) {
+         var aZ, sZ = bZ(ZZ),
+           GZ = nZ(ZZ.d),
+           pZ = GZ.length;
+         return fZ ? (QZ && (aZ = QZ - pZ) > 0 ? GZ = GZ.charAt(0) + "." + GZ.slice(1) + WZ(aZ) : pZ > 1 && (GZ = GZ.charAt(0) + "." + GZ.slice(1)), GZ = GZ + (sZ < 0 ? "e" : "e+") + sZ) : sZ < 0 ? (GZ = "0." + WZ(-sZ - 1) + GZ, QZ && (aZ = QZ - pZ) > 0 && (GZ += WZ(aZ))) : sZ >=  … [truncated]
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L282-L297` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L381-L383) · [Before (L282-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L282-L297)

```diff
-     function Xi(ii) {
-       return mi(this, void 0, void 0, (function() {
-         return li(this, (function(ui) {
-           switch (ui.label) {
-             case 0:
-               return [4, Promise.all(ii.map((function(ii) {
-                 return ii.getFile()
-               })))];
-             case 1:
-               return [2, ui.sent().map((function(ii) {
-                 return Si(ii)
-               }))]
-           }
-         }))
-       }))
-     }
+       function dZ(ZZ, fZ) {
+         if (ZZ.length > fZ) return ZZ.length = fZ, !0
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L299-L313` → after: `L385-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L385-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L385-L412) · [Before (L299-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L299-L313)

```diff
-     function Qi(ii, ui) {
-       return mi(this, void 0, void 0, (function() {
-         var Ui;
-         return li(this, (function(ei) {
-           switch (ei.label) {
-             case 0:
-               return ii.items ? (Ui = Yi(ii.items).filter((function(ii) {
-                 return "file" === ii.kind
-               })), "drop" !== ui ? [2, Ui] : [4, Promise.all(Ui.map(di))]) : [3, 2];
-             case 1:
-               return [2, zi(si(ei.sent()))];
-             case 2:
-               return [2, zi(Yi(ii.files).map((function(ii) {
-                 return Si(ii)
-               })))]
+       function EZ(ZZ) {
+         if (!ZZ || "object" !== typeof ZZ) throw Error(rZ + "Object expected");
+         var fZ, QZ, aZ, sZ = ["precision", 1, GZ, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
+         for (fZ = 0; fZ < sZ.length; fZ += 3)
+           if (void 0 !== (aZ = ZZ[QZ = sZ[fZ]])) {
+             if (!(IZ(aZ) === aZ && aZ >= sZ[fZ + 1] && aZ <= sZ[fZ + 2])) throw Error(NZ + QZ + ": " + aZ);
+             this[QZ] = aZ
+           } if (void 0 !== (aZ = ZZ[QZ = "LN10"])) {
+           if (aZ != Math.LN10) throw Error(NZ + QZ + ": " + aZ);
+           this[QZ] = new this(aZ)
+         }
+         return this
+       }
+       pZ = function ZZ(fZ) {
+         var QZ, aZ, sZ;
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L315-L317` → after: `L414-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L414-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L414-L435) · [Before (L315-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L315-L317)

```diff
-         }))
-       }))
-     }
+           if ("string" !== typeof ZZ) throw Error(NZ + ZZ);
+           if (45 === ZZ.charCodeAt(0) ? (ZZ = ZZ.slice(1), fZ.s = -1) : fZ.s = 1, !KZ.test(ZZ)) throw Error(NZ + ZZ);
+           LZ(fZ, ZZ)
+         }
+         if (GZ.prototype = zZ, GZ.ROUND_UP = 0, GZ.ROUND_DOWN = 1, GZ.ROUND_CEIL = 2, GZ.ROUND_FLOOR = 3, GZ.ROUND_HALF_UP = 4, GZ.ROUND_HALF_DOWN = 5, GZ.ROUND_HALF_EVEN = 6, GZ.ROUND_HALF_CEIL = 7, GZ.ROUND_HALF_FLOOR = 8, GZ.clone = ZZ, GZ.config = GZ.set = EZ, void 0 === fZ & … [truncated]
+           for (sZ = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], QZ = 0; QZ < sZ.length;) fZ.hasOwnProperty(aZ = sZ[QZ++]) || (fZ[aZ] = this[aZ]);
+         return GZ.config(fZ), GZ
+       }(pZ), pZ.default = pZ.Decimal = pZ, sZ = new pZ(1), void 0 === (aZ = function() {
+         return pZ
+       }.call(fZ, QZ, fZ, ZZ)) || (ZZ.exports = aZ)
+     }()
+   },
+   9383: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8860)(QZ(8696), "DataView");
+     ZZ.exports = aZ
+   },
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L320-L322` → after: `L438-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L438-L443) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L320-L322)

```diff
-       return ii.filter((function(ii) {
-         return -1 === Pi.indexOf(ii.name)
-       }))
+       var fZ = -1,
+         QZ = null == ZZ ? 0 : ZZ.length;
+       for (this.clear(); ++fZ < QZ;) {
+         var aZ = ZZ[fZ];
+         this.set(aZ[0], aZ[1])
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L326-L327` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L455-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L455-L457) · [Before (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L326-L327)

```diff
-       if (null === ii) return [];
-       for (var ui = [], Ui = 0; Ui < ii.length; Ui++) {
+       var fZ = -1,
+         QZ = null == ZZ ? 0 : ZZ.length;
+       for (this.clear(); ++fZ < QZ;) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L329` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L459) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L329)

```diff
-         ui.push(ei)
+         this.set(aZ[0], aZ[1])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L335-L337` → after: `L476-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L476-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L476-L481) · [Before (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L335-L337)

```diff
-       if ("function" !== typeof ii.webkitGetAsEntry) return Oi(ii);
-       var ui = ii.webkitGetAsEntry();
-       return ui && ui.isDirectory ? Ti(ui) : Oi(ii)
+       var fZ = -1,
+         QZ = null == ZZ ? 0 : ZZ.length;
+       for (this.clear(); ++fZ < QZ;) {
+         var aZ = ZZ[fZ];
+         this.set(aZ[0], aZ[1])
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L341-L343` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L499-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L499-L501) · [Before (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L341-L343)

```diff
-       return ii.reduce((function(ii, ui) {
-         return Ii(Ii([], Gi(ii), !1), Gi(Array.isArray(ui) ? si(ui) : [ui]), !1)
-       }), [])
+       var fZ = -1,
+         QZ = null == ZZ ? 0 : ZZ.length;
+       for (this.__data__ = new aZ; ++fZ < QZ;) this.add(ZZ[fZ])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L347-L350` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L514-L515) · [Before (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L347-L350)

```diff
-       var ui = ii.getAsFile();
-       if (!ui) return Promise.reject("".concat(ii, " is not a File"));
-       var Ui = Si(ui);
-       return Promise.resolve(Ui)
+       var fZ = this.__data__ = new aZ(ZZ);
+       this.size = fZ.size
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L352-L358` → after: `L517-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L517-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L517-L543) · [Before (L352-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L352-L358)

```diff
- 
-     function ti(ii) {
-       return mi(this, void 0, void 0, (function() {
-         return li(this, (function(ui) {
-           return [2, ii.isDirectory ? Ti(ii) : qi(ii)]
-         }))
-       }))
+     NZ.prototype.clear = sZ, NZ.prototype.delete = GZ, NZ.prototype.get = pZ, NZ.prototype.has = yZ, NZ.prototype.set = rZ, ZZ.exports = NZ
+   },
+   8743: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8696).Symbol;
+     ZZ.exports = aZ
+   },
+   9254: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8696).Uint8Array;
+     ZZ.exports = aZ
+   },
+   9399: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8860)(QZ(8696), "WeakMap");
+     ZZ.exports = aZ
+   },
+   9533: ZZ => {
+     ZZ.exports = function(ZZ, fZ, QZ) {
+ ... (11 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L360-L394` → after: `L545-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L545-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L545-L550) · [Before (L360-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L360-L394)

```diff
- 
-     function Ti(ii) {
-       var ui = ii.createReader();
-       return new Promise((function(ii, Ui) {
-         var ei = [];
-         ! function Ri() {
-           var Wi = this;
-           ui.readEntries((function(ui) {
-             return mi(Wi, void 0, void 0, (function() {
-               var Wi, mi, Gi;
-               return li(this, (function(li) {
-                 switch (li.label) {
-                   case 0:
-                     if (ui.length) return [3, 5];
-                     li.label = 1;
-                   case 1:
- ... (19 more removed lines; see GitHub link above)
+   },
+   9845: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length; ++QZ < aZ;)
+         if (!fZ(ZZ[QZ], QZ, ZZ)) return !1;
+       return !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L396-L409` → after: `L552-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L552-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L552-L559) · [Before (L396-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L396-L409)

```diff
- 
-     function qi(ii) {
-       return mi(this, void 0, void 0, (function() {
-         return li(this, (function(ui) {
-           return [2, new Promise((function(ui, Ui) {
-             ii.file((function(Ui) {
-               var ei = Si(Ui, ii.fullPath);
-               ui(ei)
-             }), (function(ii) {
-               Ui(ii)
-             }))
-           }))]
-         }))
-       }))
+   },
+   9289: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = 0, GZ = []; ++QZ < aZ;) {
+         var pZ = ZZ[QZ];
+         fZ(pZ, QZ, ZZ) && (GZ[sZ++] = pZ)
+       }
+       return GZ
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L411-L420` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L561-L565) · [Before (L411-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L411-L420)

```diff
-     var gi = Ui(8348);
- 
-     function ri(ii) {
-       return function(ii) {
-         if (Array.isArray(ii)) return Ei(ii)
-       }(ii) || function(ii) {
-         if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
-       }(ii) || Hi(ii) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+   },
+   9608: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9611);
+     ZZ.exports = function(ZZ, fZ) {
+       return !!(null == ZZ ? 0 : ZZ.length) && aZ(ZZ, fZ, 0) > -1
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L422-L430` → after: `L567-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L567-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L567-L591) · [Before (L422-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L422-L430)

```diff
- 
-     function ki(ii, ui) {
-       var Ui = Object.keys(ii);
-       if (Object.getOwnPropertySymbols) {
-         var ei = Object.getOwnPropertySymbols(ii);
-         ui && (ei = ei.filter((function(ui) {
-           return Object.getOwnPropertyDescriptor(ii, ui).enumerable
-         }))), Ui.push.apply(Ui, ei)
-       }
+   },
+   9635: ZZ => {
+     ZZ.exports = function(ZZ, fZ, QZ) {
+       for (var aZ = -1, sZ = null == ZZ ? 0 : ZZ.length; ++aZ < sZ;)
+         if (QZ(fZ, ZZ[aZ])) return !0;
+       return !1
+     }
+   },
+   9306: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9311),
+       sZ = QZ(9144),
+       GZ = QZ(8778),
+       pZ = QZ(9317),
+       yZ = QZ(9108),
+       rZ = QZ(9326),
+       NZ = Object.prototype.hasOwnProperty;
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L433-L442` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L594-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L594-L597) · [Before (L433-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L433-L442)

```diff
- 
-     function ji(ii) {
-       for (var ui = 1; ui < arguments.length; ui++) {
-         var Ui = null != arguments[ui] ? arguments[ui] : {};
-         ui % 2 ? ki(Object(Ui), !0).forEach((function(ui) {
-           ni(ii, ui, Ui[ui])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : ki(Object(Ui)).forEach((function(ui) {
-           Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
-         }))
-       }
+   },
+   9016: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = Array(aZ); ++QZ < aZ;) sZ[QZ] = fZ(ZZ[QZ], QZ, ZZ);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L445-L449` → after: `L600-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L600-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L600-L630) · [Before (L445-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L445-L449)

```diff
- 
-     function ni(ii, ui, Ui) {
-       return ui in ii ? Object.defineProperty(ii, ui, {
-         value: Ui,
-         enumerable: !0,
+   },
+   9135: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = fZ.length, sZ = ZZ.length; ++QZ < aZ;) ZZ[sZ + QZ] = fZ[QZ];
+       return ZZ
+     }
+   },
+   9247: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length; ++QZ < aZ;)
+         if (fZ(ZZ[QZ], QZ, ZZ)) return !0;
+       return !1
+     }
+   },
+   9687: ZZ => {
+     ZZ.exports = function(ZZ) {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L452` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L635) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L452)

```diff
-       }) : ii[ui] = Ui, ii
+       }) : ZZ[fZ] = QZ
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L454-L478` → after: `L637-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L637-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L637-L649) · [Before (L454-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L454-L478)

```diff
- 
-     function Vi(ii, ui) {
-       return function(ii) {
-         if (Array.isArray(ii)) return ii
-       }(ii) || function(ii, ui) {
-         var Ui = null == ii ? null : "undefined" !== typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
-         if (null == Ui) return;
-         var ei, Ri, Wi = [],
-           mi = !0,
-           li = !1;
-         try {
-           for (Ui = Ui.call(ii); !(mi = (ei = Ui.next()).done) && (Wi.push(ei.value), !ui || Wi.length !== ui); mi = !0);
-         } catch (Gi) {
-           li = !0, Ri = Gi
-         } finally {
-           try {
- ... (9 more removed lines; see GitHub link above)
+   },
+   9471: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9477),
+       sZ = QZ(9493)(aZ);
+     ZZ.exports = sZ
+   },
+   9847: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9471);
+     ZZ.exports = function(ZZ, fZ) {
+       var QZ = !0;
+       return aZ(ZZ, (function(ZZ, aZ, sZ) {
+         return QZ = !!fZ(ZZ, aZ, sZ)
+       })), QZ
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L480-L485` → after: `L651-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L651-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L651-L659) · [Before (L480-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L480-L485)

```diff
- 
-     function Hi(ii, ui) {
-       if (ii) {
-         if ("string" === typeof ii) return Ei(ii, ui);
-         var Ui = Object.prototype.toString.call(ii).slice(8, -1);
-         return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? Ei(ii, ui) : void 0
+   },
+   9756: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8735);
+     ZZ.exports = function(ZZ, fZ, QZ) {
+       for (var sZ = -1, GZ = ZZ.length; ++sZ < GZ;) {
+         var pZ = ZZ[sZ],
+           yZ = fZ(pZ);
+         if (null != yZ && (void 0 === rZ ? yZ === yZ && !aZ(yZ) : QZ(yZ, rZ))) var rZ = yZ,
+           NZ = pZ
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L494-L497` → after: `L663-L19343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L663-L19343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L663-L19343) · [Before (L494-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L494-L497)

```diff
-     var fi = "file-invalid-type",
-       Ni = "file-too-large",
-       yi = "file-too-small",
-       Ki = "too-many-files",
+   },
+   9617: ZZ => {
+     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
+       for (var sZ = ZZ.length, GZ = QZ + (aZ ? 1 : -1); aZ ? GZ-- : ++GZ < sZ;)
+         if (fZ(ZZ[GZ], GZ, ZZ)) return GZ;
+       return -1
+     }
+   },
+   9130: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9135),
+       sZ = QZ(9140);
+     ZZ.exports = function ZZ(fZ, QZ, GZ, pZ, yZ) {
+       var rZ = -1,
+         NZ = fZ.length;
+       for (GZ || (GZ = sZ), yZ || (yZ = []); ++rZ < NZ;) {
+         var gZ = fZ[rZ];
+ ... (18665 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L502-L503` → after: `L19346-L19347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19346-L19347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L19346-L19347) · [Before (L502-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L502-L503)

```diff
-           code: fi,
-           message: "File type must be ".concat(ui)
+           top: ZZ.top + window.scrollY - document.documentElement.clientTop,
+           left: ZZ.left + window.scrollX - document.documentElement.clientLeft
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L508-L509` → after: `L19438-L19441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19438-L19441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L19438-L19441) · [Before (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L508-L509)

```diff
-           code: Ni,
-           message: "File is larger than ".concat(ii, " ").concat(1 === ii ? "byte" : "bytes")
+           xmin: pZ,
+           xmax: yZ,
+           a: IZ,
+           b: (aZ - IZ * QZ) / fZ
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L514-L515` → after: `L19551-L19552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19551-L19552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L19551-L19552) · [Before (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L514-L515)

```diff
-           code: yi,
-           message: "File is smaller than ".concat(ii, " ").concat(1 === ii ? "byte" : "bytes")
+           x: ZZ + Math.cos(-yZ * aZ) * QZ,
+           y: fZ + Math.sin(-yZ * aZ) * QZ
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L518-L520` → after: `L19555-L19715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19555-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L19555-L19715) · [Before (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L518-L520)

```diff
-       xi = {
-         code: Ki,
-         message: "Too many files"
+       gZ = function(ZZ, fZ) {
+         var QZ = ZZ.x,
+           aZ = ZZ.y,
+           sZ = fZ.cx,
+           GZ = fZ.cy,
+           pZ = function(ZZ, fZ) {
+             var QZ = ZZ.x,
+               aZ = ZZ.y,
+               sZ = fZ.x,
+               GZ = fZ.y;
+             return Math.sqrt(Math.pow(QZ - sZ, 2) + Math.pow(aZ - GZ, 2))
+           }({
+             x: QZ,
+             y: aZ
+           }, {
+             x: sZ,
+ ... (145 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L524-L525` → after: `L19719-L19922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19719-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L19719-L19922) · [Before (L524-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L524-L525)

```diff
-       var Ui = "application/x-moz-file" === ii.type || (0, gi.d)(ii, ui);
-       return [Ui, Ui ? null : ci(ui)]
+       var QZ = [],
+         aZ = [];
+       return aZ = Array.isArray(fZ) ? fZ.map((function(ZZ) {
+         return bZ(ZZ)
+       })) : [bZ(fZ)], SZ(ZZ).forEach((function(ZZ) {
+         var fZ = sZ()(ZZ, "type.displayName") || sZ()(ZZ, "type.name"); - 1 !== aZ.indexOf(fZ) && QZ.push(ZZ)
+       })), QZ
+     }
+ 
+     function eZ(ZZ, fZ) {
+       var QZ = LZ(ZZ, fZ);
+       return QZ && QZ[0]
+     }
+     var MZ = function(ZZ) {
+         if (!ZZ || !ZZ.props) return !1;
+         var fZ = ZZ.props,
+ ... (188 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L529-L536` → after: `L19935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L19935) · [Before (L529-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L529-L536)

```diff
-       if (Mi(ii.size))
-         if (Mi(ui) && Mi(Ui)) {
-           if (ii.size > Ui) return [!1, oi(Ui)];
-           if (ii.size < ui) return [!1, Fi(ui)]
-         } else {
-           if (Mi(ui) && ii.size < ui) return [!1, Fi(ui)];
-           if (Mi(Ui) && ii.size > Ui) return [!1, oi(Ui)]
-         } return [!0, null]
+       return !0 === fZ ? sZ()(ZZ, QZ) : pZ()(fZ) ? sZ()(ZZ, fZ) : ZZ
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L540` → after: `L19951-L19955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L19951-L19955) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L540)

```diff
-       return void 0 !== ii && null !== ii
+       return pZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
+         return typeof ZZ
+       } : function(ZZ) {
+         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
+       }, pZ(ZZ)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L544` → after: `L20006-L20033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20006-L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20006-L20033) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L544)

```diff
-       return "function" === typeof ii.isPropagationStopped ? ii.isPropagationStopped() : "undefined" !== typeof ii.cancelBubble && ii.cancelBubble
+       if ("object" === typeof ZZ && null !== ZZ) {
+         var fZ = ZZ.$$typeof;
+         switch (fZ) {
+           case aZ:
+             switch (ZZ = ZZ.type) {
+               case GZ:
+               case yZ:
+               case pZ:
+               case CZ:
+               case KZ:
+                 return ZZ;
+               default:
+                 switch (ZZ = ZZ && ZZ.$$typeof) {
+                   case gZ:
+                   case NZ:
+                   case IZ:
+ ... (12 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L546-L550` → after: `L20035-L20036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20035-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20035-L20036) · [Before (L546-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L546-L550)

```diff
- 
-     function Ji(ii) {
-       return ii.dataTransfer ? Array.prototype.some.call(ii.dataTransfer.types, (function(ii) {
-         return "Files" === ii || "application/x-moz-file" === ii
-       })) : !!ii.target && !!ii.target.files
+     QZ = Symbol.for("react.module.reference"), fZ.isFragment = function(ZZ) {
+       return zZ(ZZ) === GZ
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L552` → after: `L20038-L20042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20038-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20038-L20042) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L552)

```diff
- 
+   },
+   9036: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ(9045)
+   },
+   8669: (ZZ, fZ, QZ) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L554` → after: `L20044-L20059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20044-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20044-L20059) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L554)

```diff
-       ii.preventDefault()
+       var fZ, QZ, sZ = "";
+       if ("string" == typeof ZZ || "number" == typeof ZZ) sZ += ZZ;
+       else if ("object" == typeof ZZ)
+         if (Array.isArray(ZZ)) {
+           var GZ = ZZ.length;
+           for (fZ = 0; fZ < GZ; fZ++) ZZ[fZ] && (QZ = aZ(ZZ[fZ])) && (sZ && (sZ += " "), sZ += QZ)
+         } else
+           for (QZ in ZZ) ZZ[QZ] && (sZ && (sZ += " "), sZ += QZ);
+       return sZ
+     }
+     QZ.d(fZ, {
+       e: () => sZ
+     });
+     const sZ = function() {
+       for (var ZZ, fZ, QZ = 0, sZ = "", GZ = arguments.length; QZ < GZ; QZ++)(ZZ = arguments[QZ]) && (fZ = aZ(ZZ)) && (sZ && (sZ += " "), sZ += fZ);
+       return sZ
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L558-L563` → after: `L20071-L20094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20071-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20071-L20094) · [Before (L558-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L558-L563)

```diff
-       for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
-       return function(ii) {
-         for (var Ui = arguments.length, ei = new Array(Ui > 1 ? Ui - 1 : 0), Ri = 1; Ri < Ui; Ri++) ei[Ri - 1] = arguments[Ri];
-         return ui.some((function(ui) {
-           return !bi(ii) && ui && ui.apply(void 0, [ii].concat(ei)), bi(ii)
-         }))
+       var ZZ, fZ, QZ = (0, sZ.d)().unknown(void 0),
+         pZ = QZ.domain,
+         yZ = QZ.range,
+         rZ = 0,
+         NZ = 1,
+         gZ = !1,
+         IZ = 0,
+         CZ = 0,
+         KZ = .5;
+ 
+       function vZ() {
+         var QZ = pZ().length,
+           aZ = NZ < rZ,
+           sZ = aZ ? NZ : rZ,
+           GZ = aZ ? rZ : NZ;
+         ZZ = (GZ - sZ) / Math.max(1, QZ - IZ + 2 * CZ), gZ && (ZZ = Math.floor(ZZ)), sZ += (GZ - sZ - ZZ * (QZ - IZ)) * KZ, fZ = ZZ * (1 - IZ), gZ && (sZ = Math.round(sZ), fZ = Math.round(fZ));
+ ... (8 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L568` → after: `L20122-L20125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20122-L20125) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L568)

```diff
-       return "audio/*" === ii || "video/*" === ii || "image/*" === ii || "text/*" === ii || /\w+\/[-+.\w]+/g.test(ii)
+       var fZ = ZZ.copy;
+       return ZZ.padding = ZZ.paddingOuter, delete ZZ.paddingInner, delete ZZ.paddingOuter, ZZ.copy = function() {
+         return pZ(fZ())
+       }, ZZ
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L571-L572` → after: `L20128-L20129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20128-L20129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20128-L20129) · [Before (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L571-L572)

```diff
-     function Ci(ii) {
-       return /^.*\.[\w]+$/.test(ii)
+     function yZ() {
+       return pZ(GZ.apply(null, arguments).paddingInner(1))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L574-L586` → after: `L20131-L20143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20131-L20143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20131-L20143) · [Before (L574-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L574-L586)

```diff
-     var iu = ["children"],
-       uu = ["open"],
-       Uu = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       eu = ["refKey", "onChange", "onClick"];
- 
-     function Ru(ii) {
-       return function(ii) {
-         if (Array.isArray(ii)) return lu(ii)
-       }(ii) || function(ii) {
-         if ("undefined" !== typeof Symbol && null != ii[Symbol.iterator] || null != ii["@@iterator"]) return Array.from(ii)
-       }(ii) || mu(ii) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+   },
+   9742: (ZZ, fZ, QZ) => {
+     function aZ(ZZ, fZ) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(ZZ);
+           break;
+         default:
+           this.range(fZ).domain(ZZ)
+       }
+       return this
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L590-L612` → after: `L20147-L20192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20147-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20147-L20192) · [Before (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L590-L612)

```diff
-       return function(ii) {
-         if (Array.isArray(ii)) return ii
-       }(ii) || function(ii, ui) {
-         var Ui = null == ii ? null : "undefined" !== typeof Symbol && ii[Symbol.iterator] || ii["@@iterator"];
-         if (null == Ui) return;
-         var ei, Ri, Wi = [],
-           mi = !0,
-           li = !1;
-         try {
-           for (Ui = Ui.call(ii); !(mi = (ei = Ui.next()).done) && (Wi.push(ei.value), !ui || Wi.length !== ui); mi = !0);
-         } catch (Gi) {
-           li = !0, Ri = Gi
-         } finally {
-           try {
-             mi || null == Ui.return || Ui.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof ZZ ? this.interpolator(ZZ) : this.range(ZZ);
+           break;
+         default:
+           this.domain(ZZ), "function" === typeof fZ ? this.interpolator(fZ) : this.range(fZ)
+       }
+       return this
+     }
+     QZ.d(fZ, {
+       e: () => sZ,
+       g: () => aZ
+     })
+   },
+ ... (30 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L616-L620` → after: `L20197-L20202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20197-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20197-L20202) · [Before (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L616-L620)

```diff
-       if (ii) {
-         if ("string" === typeof ii) return lu(ii, ui);
-         var Ui = Object.prototype.toString.call(ii).slice(8, -1);
-         return "Object" === Ui && ii.constructor && (Ui = ii.constructor.name), "Map" === Ui || "Set" === Ui ? Array.from(ii) : "Arguments" === Ui || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ui) ? lu(ii, ui) : void 0
-       }
+       let {
+         _intern: QZ,
+         _key: aZ
+       } = ZZ;
+       const sZ = aZ(fZ);
+       return QZ.has(sZ) ? QZ.get(sZ) : fZ
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L624-L626` → after: `L20206-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20206-L20211) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L624-L626)

```diff
-       (null == ui || ui > ii.length) && (ui = ii.length);
-       for (var Ui = 0, ei = new Array(ui); Ui < ui; Ui++) ei[Ui] = ii[Ui];
-       return ei
+       let {
+         _intern: QZ,
+         _key: aZ
+       } = ZZ;
+       const sZ = aZ(fZ);
+       return QZ.has(sZ) ? QZ.get(sZ) : (QZ.set(sZ, fZ), fZ)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L630-L637` → after: `L20215-L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20215-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20215-L20220) · [Before (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L630-L637)

```diff
-       var Ui = Object.keys(ii);
-       if (Object.getOwnPropertySymbols) {
-         var ei = Object.getOwnPropertySymbols(ii);
-         ui && (ei = ei.filter((function(ui) {
-           return Object.getOwnPropertyDescriptor(ii, ui).enumerable
-         }))), Ui.push.apply(Ui, ei)
-       }
-       return Ui
+       let {
+         _intern: QZ,
+         _key: aZ
+       } = ZZ;
+       const sZ = aZ(fZ);
+       return QZ.has(sZ) && (fZ = QZ.get(sZ), QZ.delete(sZ)), fZ
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L641-L649` → after: `L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20224) · [Before (L641-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L641-L649)

```diff
-       for (var ui = 1; ui < arguments.length; ui++) {
-         var Ui = null != arguments[ui] ? arguments[ui] : {};
-         ui % 2 ? Gu(Object(Ui), !0).forEach((function(ui) {
-           vu(ii, ui, Ui[ui])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : Gu(Object(Ui)).forEach((function(ui) {
-           Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
-         }))
-       }
-       return ii
+       return null !== ZZ && "object" === typeof ZZ ? ZZ.valueOf() : ZZ
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L652-L658` → after: `L20229-L20254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20229-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20229-L20254) · [Before (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L652-L658)

```diff
-     function vu(ii, ui, Ui) {
-       return ui in ii ? Object.defineProperty(ii, ui, {
-         value: Ui,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ii[ui] = Ui, ii
+     function gZ() {
+       var ZZ = new aZ,
+         fZ = [],
+         QZ = [],
+         sZ = NZ;
+ 
+       function GZ(aZ) {
+         let GZ = ZZ.get(aZ);
+         if (void 0 === GZ) {
+           if (sZ !== NZ) return sZ;
+           ZZ.set(aZ, GZ = fZ.push(aZ) - 1)
+         }
+         return QZ[GZ % QZ.length]
+       }
+       return GZ.domain = function(QZ) {
+         if (!arguments.length) return fZ.slice();
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L661-L667` → after: `L20263-L20269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20263-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20263-L20269) · [Before (L661-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L661-L667)

```diff
-     function Su(ii, ui) {
-       if (null == ii) return {};
-       var Ui, ei, Ri = function(ii, ui) {
-         if (null == ii) return {};
-         var Ui, ei, Ri = {},
-           Wi = Object.keys(ii);
-         for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || (Ri[Ui] = ii[Ui]);
+     function aZ(ZZ) {
+       return "object" === typeof ZZ && "length" in ZZ ? ZZ : Array.from(ZZ)
+     }
+   },
+   9697: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       return function() {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L676-L751` → after: `L20273-L20284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20273-L20284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20273-L20284) · [Before (L676-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L676-L751)

```diff
-     var Pu = (0, ei.forwardRef)((function(ii, ui) {
-       var Ui = ii.children,
-         Ri = Xu(Su(ii, iu)),
-         Wi = Ri.open,
-         mi = Su(Ri, uu);
-       return (0, ei.useImperativeHandle)(ui, (function() {
-         return {
-           open: Wi
-         }
-       }), [Wi]), ei.createElement(ei.Fragment, null, Ui(Iu(Iu({}, mi), {}, {
-         open: Wi
-       })))
-     }));
-     Pu.displayName = "Dropzone";
-     var Du = {
-       disabled: !1,
- ... (60 more removed lines; see GitHub link above)
+     QZ.d(fZ, {
+       b: () => aZ
+     })
+   },
+   9699: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => NZ
+     });
+     const aZ = Math.PI,
+       sZ = 2 * aZ,
+       GZ = 1e-6,
+       pZ = sZ - GZ;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L753-L792` → after: `L20286-L20296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20286-L20296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20286-L20296) · [Before (L753-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L753-L792)

```diff
-     function Xu() {
-       var ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         ui = Iu(Iu({}, Du), ii),
-         Ui = ui.accept,
-         Ri = ui.disabled,
-         Wi = ui.getFilesFromEvent,
-         mi = ui.maxSize,
-         li = ui.minSize,
-         Gi = ui.multiple,
-         Ii = ui.maxFiles,
-         vi = ui.onDragEnter,
-         Si = ui.onDragLeave,
-         Pi = ui.onDragOver,
-         Di = ui.onDrop,
-         Zi = ui.onDropAccepted,
-         Xi = ui.onDropRejected,
- ... (24 more removed lines; see GitHub link above)
+     function yZ(ZZ) {
+       this._ += ZZ[0];
+       for (let fZ = 1, QZ = ZZ.length; fZ < QZ; ++fZ) this._ += arguments[fZ] + ZZ[fZ]
+     }
+     class rZ {
+       constructor(ZZ) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ZZ ? yZ : function(ZZ) {
+           let fZ = Math.floor(ZZ);
+           if (!(fZ >= 0)) throw new Error(`invalid digits: ${ZZ}`);
+           if (fZ > 15) return yZ;
+           const QZ = 10 ** fZ;
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L794-L1066` → after: `L20298-L20299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20298-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20298-L20299) · [Before (L794-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L794-L1066)

```diff
-             return Mi(ii) ? [{
-               description: "Files",
-               accept: Object.entries(ii).filter((function(ii) {
-                 var ui = Vi(ii, 2),
-                   Ui = ui[0],
-                   ei = ui[1],
-                   Ri = !0;
-                 return Li(Ui) || (console.warn('Skipped "'.concat(Ui, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Ri = !1), Array.isArray(ei) && ei.every … [truncated]
-               })).reduce((function(ii, ui) {
-                 var Ui = Vi(ui, 2),
-                   ei = Ui[0],
-                   Ri = Ui[1];
-                 return ji(ji({}, ii), {}, ni({}, ei, Ri))
-               }), {})
-             }] : ii
-           }(Ui)
- ... (257 more removed lines; see GitHub link above)
+             this._ += ZZ[0];
+             for (let fZ = 1, aZ = ZZ.length; fZ < aZ; ++fZ) this._ += Math.round(arguments[fZ] * QZ) / QZ + ZZ[fZ]
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1068-L1076` → after: `L20301-L20358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20301-L20358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20301-L20358) · [Before (L1068-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L1068-L1076)

```diff
-         }), [Ki, Ui, Gi, tu, Ri]);
-       return Iu(Iu({}, oi), {}, {
-         isFocused: iu && !Ri,
-         getRootProps: Hu,
-         getInputProps: fu,
-         rootRef: yi,
-         inputRef: Ki,
-         open: ku(Tu)
-       })
+         }(ZZ)
+       }
+       moveTo(ZZ, fZ) {
+         this._append`M${this._x0=this._x1=+ZZ},${this._y0=this._y1=+fZ}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(ZZ, fZ) {
+         this._append`L${this._x1=+ZZ},${this._y1=+fZ}`
+       }
+       quadraticCurveTo(ZZ, fZ, QZ, aZ) {
+         this._append`Q${+ZZ},${+fZ},${this._x1=+QZ},${this._y1=+aZ}`
+       }
+       bezierCurveTo(ZZ, fZ, QZ, aZ, sZ, GZ) {
+         this._append`C${+ZZ},${+fZ},${+QZ},${+aZ},${this._x1=+sZ},${this._y1=+GZ}`
+ ... (42 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1080-L1111` → after: `L20384-L20388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R20384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L20384-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/155.js#L20384-L20388) · [Before (L1080-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/155.js#L1080-L1111)

```diff
-       switch (ui.type) {
-         case "focus":
-           return Iu(Iu({}, ii), {}, {
-             isFocused: !0
-           });
-         case "blur":
-           return Iu(Iu({}, ii), {}, {
-             isFocused: !1
-           });
-         case "openDialog":
-           return Iu(Iu({}, Zu), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return Iu(Iu({}, ii), {}, {
-             isFileDialogActive: !1
- ... (16 more removed lines; see GitHub link above)
+       if (!ZZ) {
+         if (aZ) throw new Error(sZ);
+         var QZ = "function" === typeof fZ ? fZ() : fZ,
+           GZ = QZ ? "".concat(sZ, ": ").concat(QZ) : sZ;
+         throw new Error(GZ)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L3)

```diff
- export const ids = [156];
+ export const ids = [156, 710];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L5-L19523` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L17) · [Before (L5-L19523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L5-L19523)

```diff
-   9542: function(ii, ui, Ui) {
-     var ei;
-     ! function() {
-       var Ri, Wi = 1e9,
-         mi = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         li = !0,
-         Gi = "[DecimalError] ",
-         Ii = Gi + "Invalid argument: ",
-         vi = Gi + "Exponent out of range: ",
-         Si = Math.floor,
- ... (19503 more removed lines; see GitHub link above)
+   10817: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => KZ
+     });
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(7695),
+       pZ = QZ(1970),
+       yZ = QZ(1909),
+       rZ = QZ(1509),
+       NZ = QZ(10819),
+       gZ = QZ(7761),
+       IZ = QZ(10787),
+       CZ = QZ(1395);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19525-L19533` → after: `L19-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L19-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L19-L42) · [Before (L19525-L19533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19525-L19533)

```diff
-     function mi(ii, ui, Ui) {
-       return (ui = function(ii) {
-         var ui = function(ii, ui) {
-           if ("object" != ei(ii) || !ii) return ii;
-           var Ui = ii[Symbol.toPrimitive];
-           if (void 0 !== Ui) {
-             var Ri = Ui.call(ii, ui || "default");
-             if ("object" != ei(Ri)) return Ri;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
+     function KZ() {
+       const {
+         t: ZZ
+       } = (0, rZ.J)(), fZ = (0, pZ.useNavigatePreserveSearch)(), {
+         label: QZ,
+         goBack: aZ
+       } = (0, gZ.l)();
+       return (0, CZ.jsxs)("div", {
+         className: sZ()("ShaderPackPublishPage AnimFadeIn", (0, GZ.n)()),
+         children: [(0, CZ.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, CZ.jsx)(yZ.b, {
+             onClick: aZ,
+             children: QZ
+           })
+         }), (0, CZ.jsx)("h1", {
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19535-L19543` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L44-L45) · [Before (L19535-L19543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19535-L19543)

```diff
-           return ("string" === ui ? String : Number)(ii)
-         }(ii, "string");
-         return "symbol" == ei(ui) ? ui : ui + ""
-       }(ui)) in ii ? Object.defineProperty(ii, ui, {
-         value: Ui,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ii[ui] = Ui, ii
+         })]
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19633` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L48) · [Before (L19633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19633)

```diff
-   8774: (ii, ui, Ui) => {
+   10787: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19635` → after: `L50-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L50-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L50-L62) · [Before (L19635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19635)

```diff
-       C: () => ni,
+       D: () => vZ,
+       F: () => AZ,
+       G: () => SZ,
+       I: () => CZ,
+       L: () => iZ,
+       O: () => EZ,
+       S: () => tZ,
+       T: () => NZ,
+       W: () => yZ,
+       Y: () => XZ,
+       _: () => dZ,
+       ab: () => qZ,
+       cb: () => WZ,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19637-L19641` → after: `L64-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L64-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L64-L68) · [Before (L19637-L19641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19637-L19641)

```diff
-       i: () => ki,
-       l: () => ji,
-       o: () => Ti,
-       q: () => ci,
-       s: () => Ei,
+       g: () => uZ,
+       j: () => cZ,
+       m: () => KZ,
+       p: () => LZ,
+       t: () => gZ,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19643` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L70) · [Before (L19643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19643)

```diff
-       w: () => oi,
+       x: () => HZ,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19646-L19662` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L73-L78) · [Before (L19646-L19662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19646-L19662)

```diff
-     var ei = Ui(8528),
-       Ri = Ui.n(ei),
-       Wi = Ui(8760),
-       mi = Ui.n(Wi),
-       li = Ui(8506),
-       Gi = Ui.n(li),
-       Ii = Ui(8590),
-       vi = Ui.n(Ii),
-       Si = Ui(8432),
-       Pi = Ui.n(Si),
-       Di = Ui(80),
-       Zi = Ui(8781),
-       Xi = Ui(8501),
-       Qi = Ui(8786),
-       zi = Ui(8793),
-       Yi = ["children"],
- ... (1 more removed lines; see GitHub link above)
+     var aZ = QZ(10789),
+       sZ = QZ(459),
+       GZ = QZ(7489),
+       pZ = QZ(7761);
+     const yZ = `${pZ.f}/publish`,
+       rZ = "/docs/shaders";
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19664-L19679` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L80-L81) · [Before (L19664-L19679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19664-L19679)

```diff
-     function si(ii, ui) {
-       if (null == ii) return {};
-       var Ui, ei, Ri = function(ii, ui) {
-         if (null == ii) return {};
-         var Ui = {};
-         for (var ei in ii)
-           if (Object.prototype.hasOwnProperty.call(ii, ei)) {
-             if (ui.indexOf(ei) >= 0) continue;
-             Ui[ei] = ii[ei]
-           } return Ui
-       }(ii, ui);
-       if (Object.getOwnPropertySymbols) {
-         var Wi = Object.getOwnPropertySymbols(ii);
-         for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
-       }
-       return Ri
+     function NZ(ZZ) {
+       return `${pZ.f}/${encodeURIComponent(ZZ)}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19683-L19687` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L85) · [Before (L19683-L19687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19683-L19687)

```diff
-       return Oi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
-         return typeof ii
-       } : function(ii) {
-         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
-       }, Oi(ii)
+       return ZZ.playerHasRank("developer") || ZZ.playerHasRank("admin")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19689-L19715` → after: `L87-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L87-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L87-L94) · [Before (L19689-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19689-L19715)

```diff
-     var ti = {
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
+     const IZ = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
+       CZ = {
+         terrain: "shaderPackListing:filterTerrain",
+         water: "shaderPackListing:filterWater",
+         models: "shaderPackListing:filterModels",
+         sky: "shaderPackListing:filterSky",
+         sunShadows: "shaderPackListing:filterShadows",
+         strict: "shaderPackListing:filterAllGames"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19719-L19725` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L98) · [Before (L19719-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19719-L19725)

```diff
-       var Ui = [],
-         ei = [];
-       return ei = Array.isArray(ui) ? ui.map((function(ii) {
-         return Ti(ii)
-       })) : [Ti(ui)], ri(ii).forEach((function(ii) {
-         var ui = Ri()(ii, "type.displayName") || Ri()(ii, "type.name"); - 1 !== ei.indexOf(ui) && Ui.push(ii)
-       })), Ui
+       return ZZ.withFeatures.includes(fZ) ? "with" : ZZ.withoutFeatures.includes(fZ) ? "without" : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19728-L19818` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L101-L102) · [Before (L19728-L19818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19728-L19818)

```diff
-     function ji(ii, ui) {
-       var Ui = ki(ii, ui);
-       return Ui && Ui[0]
-     }
-     var ni = function(ii) {
-         if (!ii || !ii.props) return !1;
-         var ui = ii.props,
-           Ui = ui.width,
-           ei = ui.height;
-         return !(!(0, Xi.E)(Ui) || Ui <= 0 || !(0, Xi.E)(ei) || ei <= 0)
-       },
-       Vi = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       Hi = function(ii) {
-         return ii && ii.type && Gi()(ii.type) && Vi.indexOf(ii.type) >= 0
-       },
-       Ei = function(ii) {
- ... (75 more removed lines; see GitHub link above)
+     function vZ(ZZ) {
+       return null === ZZ ? "with" : "with" === ZZ ? "without" : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19833-L19837` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L106) · [Before (L19833-L19837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19833-L19837)

```diff
-       return mi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
-         return typeof ii
-       } : function(ii) {
-         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
-       }, mi(ii)
+       return "with" === ZZ ? "only" : null === ZZ ? "include" : void 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19841-L19846` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L110-L114) · [Before (L19841-L19846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19841-L19846)

```diff
-       var Ui = Object.keys(ii);
-       if (Object.getOwnPropertySymbols) {
-         var ei = Object.getOwnPropertySymbols(ii);
-         ui && (ei = ei.filter((function(ui) {
-           return Object.getOwnPropertyDescriptor(ii, ui).enumerable
-         }))), Ui.push.apply(Ui, ei)
+       const QZ = KZ(ZZ, fZ),
+         aZ = ZZ => ZZ.filter((ZZ => ZZ !== fZ));
+       return {
+         withFeatures: null === QZ ? [...ZZ.withFeatures, fZ] : aZ(ZZ.withFeatures),
+         withoutFeatures: "with" === QZ ? [...ZZ.withoutFeatures, fZ] : aZ(ZZ.withoutFeatures)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19852-L19858` → after: `L126-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L126-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L126-L137) · [Before (L19852-L19858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19852-L19858)

```diff
-       for (var ui = 1; ui < arguments.length; ui++) {
-         var Ui = null != arguments[ui] ? arguments[ui] : {};
-         ui % 2 ? li(Object(Ui), !0).forEach((function(ui) {
-           Ii(ii, ui, Ui[ui])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : li(Object(Ui)).forEach((function(ui) {
-           Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ui, ui))
-         }))
+       var fZ, QZ, sZ;
+       const pZ = ZZ.get(zZ),
+         yZ = (null !== (fZ = ZZ.get(oZ)) && void 0 !== fZ ? fZ : bZ).split(","),
+         rZ = ZZ.get(JZ);
+       return {
+         section: "favourites" === pZ || "mine" === pZ ? pZ : "explore",
+         sort: null !== (QZ = aZ.z.find((fZ => fZ === ZZ.get(hZ)))) && void 0 !== QZ ? QZ : cZ,
+         withFeatures: IZ.filter((ZZ => yZ.includes(ZZ) && !yZ.includes(`-${ZZ}`))),
+         withoutFeatures: IZ.filter((ZZ => yZ.includes(`-${ZZ}`))),
+         searchQuery: (null === (sZ = ZZ.get(nZ)) || void 0 === sZ ? void 0 : sZ.slice(0, aZ.L)) || null,
+         pageNumber: (0, GZ.h)(ZZ.get(GZ.e)),
+         banned: "only" === rZ ? "with" : "include" === rZ ? null : "without"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19863-L19881` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L141-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L141-L144) · [Before (L19863-L19881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19863-L19881)

```diff
-     function Ii(ii, ui, Ui) {
-       return (ui = function(ii) {
-         var ui = function(ii, ui) {
-           if ("object" != mi(ii) || !ii) return ii;
-           var Ui = ii[Symbol.toPrimitive];
-           if (void 0 !== Ui) {
-             var ei = Ui.call(ii, ui || "default");
-             if ("object" != mi(ei)) return ei;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ui ? String : Number)(ii)
-         }(ii, "string");
-         return "symbol" == mi(ui) ? ui : ui + ""
-       }(ui)) in ii ? Object.defineProperty(ii, ui, {
-         value: Ui,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function WZ(ZZ, fZ) {
+       var QZ;
+       const aZ = MZ(fZ);
+       (0, GZ.i)(ZZ, zZ, "explore" === fZ.section ? null : fZ.section), (0, GZ.i)(ZZ, hZ, fZ.sort === cZ ? null : fZ.sort), (0, GZ.i)(ZZ, oZ, aZ === bZ ? null : aZ), (0, GZ.i)(ZZ, nZ, fZ.searchQuery), (0, GZ.i)(ZZ, JZ, null !== (QZ = uZ(fZ.banned)) && void 0 !== QZ ? QZ : null), ( … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19883-L19922` → after: `L146-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L146-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L146-L157) · [Before (L19883-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19883-L19922)

```diff
-     var vi = function(ii) {
-       var ui = ii.children,
-         Ui = ii.formattedGraphicalItems,
-         mi = ii.legendWidth,
-         li = ii.legendContent,
-         Ii = (0, Wi.l)(ui, ei.e);
-       if (!Ii) return null;
-       var vi, Si = ei.e.defaultProps,
-         Pi = void 0 !== Si ? Gi(Gi({}, Si), Ii.props) : {};
-       return vi = Ii.props && Ii.props.payload ? Ii.props && Ii.props.payload : "children" === li ? (Ui || []).reduce((function(ii, ui) {
-         var Ui = ui.item,
-           ei = ui.props,
-           Ri = ei.sectors || ei.data || [];
-         return ii.concat(Ri.map((function(ii) {
-           return {
-             type: Ii.props.iconType || Ui.props.legendType,
- ... (24 more removed lines; see GitHub link above)
+ 
+     function SZ(ZZ) {
+       const fZ = new URLSearchParams;
+       return WZ(fZ, {
+         section: "explore",
+         sort: cZ,
+         withFeatures: "strict" === ZZ ? [ZZ] : [ZZ, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${pZ.f}?${fZ.toString()}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19934-L19935` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L160-L161) · [Before (L19934-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19934-L19935)

```diff
-     function li(ii, ui, Ui) {
-       return !0 === ui ? Ri()(ii, Ui) : mi()(ui) ? Ri()(ii, ui) : ii
+     function LZ(ZZ) {
+       return MZ(ZZ) === bZ
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19951-L19955` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L165) · [Before (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19951-L19955)

```diff
-       return mi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
-         return typeof ii
-       } : function(ii) {
-         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
-       }, mi(ii)
+       return null !== ZZ.searchQuery || "with" === ZZ.banned || MZ(ZZ) !== bZ
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19957-L19974` → after: `L167-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L167-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L167-L177) · [Before (L19957-L19974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19957-L19974)

```diff
-     var li = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       Gi = ["points", "pathLength"],
-       Ii = {
-         svg: ["viewBox", "children"],
-         polygon: Gi,
-         polyline: Gi
-       },
-       vi = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       Si = function(ii, ui) {
-         if (!ii || "function" === typeof ii || "boolean" === typeof ii) return null;
-         var Ui = ii;
-         if ((0, ei.isValidElement)(ii) && (Ui = ii.props), !Wi()(Ui)) return null;
-         var Ri = {};
-         return Object.keys(Ui).forEach((function(ii) {
-           vi.includes(ii) && (Ri[ii] = ui || function(ui) {
-             return Ui[ii](Ui, ui)
- ... (2 more removed lines; see GitHub link above)
+ 
+     function MZ(ZZ) {
+       return IZ.flatMap((fZ => {
+         const QZ = KZ(ZZ, fZ);
+         return "with" === QZ ? [fZ] : "without" === QZ ? [`-${fZ}`] : []
+       })).join(",")
+     }
+     const XZ = {
+         popular: "shaderPackListing:sortPopular",
+         updated: "shaderPackListing:sortUpdated",
+         newest: "shaderPackListing:sortNewest"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L19976-L20003` → after: `L179-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L179-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L179-L185) · [Before (L19976-L20003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L19976-L20003)

```diff
-       Pi = function(ii, ui, Ui) {
-         if (!Wi()(ii) || "object" !== mi(ii)) return null;
-         var ei = null;
-         return Object.keys(ii).forEach((function(Ri) {
-           var Wi = ii[Ri];
-           vi.includes(Ri) && "function" === typeof Wi && (ei || (ei = {}), ei[Ri] = function(ii, ui, Ui) {
-             return function(ei) {
-               return ii(ui, Ui, ei), null
-             }
-           }(Wi, ui, Ui))
-         })), ei
-       }
-   },
-   8784: (ii, ui) => {
-     var Ui, ei = Symbol.for("react.element"),
-       Ri = Symbol.for("react.portal"),
- ... (12 more removed lines; see GitHub link above)
+       dZ = {
+         forest: "shaderPackListing:viewForest",
+         desert: "shaderPackListing:viewDesert",
+         water: "shaderPackListing:viewWater",
+         night: "shaderPackListing:viewNight",
+         cave: "shaderPackListing:viewCave"
+       };
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20006-L20033` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L188) · [Before (L20006-L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20006-L20033)

```diff
-       if ("object" === typeof ii && null !== ii) {
-         var ui = ii.$$typeof;
-         switch (ui) {
-           case ei:
-             switch (ii = ii.type) {
-               case Wi:
-               case li:
-               case mi:
-               case Pi:
-               case Di:
-                 return ii;
-               default:
-                 switch (ii = ii && ii.$$typeof) {
-                   case vi:
-                   case Ii:
-                   case Si:
- ... (12 more removed lines; see GitHub link above)
+       return Math.round(100 * Math.max(0, 1 - 1 / ZZ))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20035-L20036` → after: `L190-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L190-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L190-L226) · [Before (L20035-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20035-L20036)

```diff
-     Ui = Symbol.for("react.module.reference"), ui.isFragment = function(ii) {
-       return zi(ii) === Wi
+ 
+     function tZ(ZZ, fZ, QZ, sZ) {
+       const GZ = [];
+       ZZ.isBanned && GZ.push({
+         tone: "warning",
+         text: sZ("shaderPackListing:ownerBanned"),
+         detail: null
+       });
+       const {
+         pending: pZ
+       } = ZZ;
+       if (null === ZZ.brokenError || pZ && !pZ.error || GZ.push({
+           tone: "warning",
+           text: sZ("shaderPackListing:ownerBroken"),
+           detail: ZZ.brokenError
+         }), null !== pZ && void 0 !== pZ && pZ.error) GZ.push({
+ ... (21 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20038-L20042` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L228) · [Before (L20038-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20038-L20042)

```diff
-   },
-   8781: (ii, ui, Ui) => {
-     ii.exports = Ui(8784)
-   },
-   8421: (ii, ui, Ui) => {
+ 
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20044-L20052` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L230) · [Before (L20044-L20052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20044-L20052)

```diff
-       var ui, Ui, Ri = "";
-       if ("string" == typeof ii || "number" == typeof ii) Ri += ii;
-       else if ("object" == typeof ii)
-         if (Array.isArray(ii)) {
-           var Wi = ii.length;
-           for (ui = 0; ui < Wi; ui++) ii[ui] && (Ui = ei(ii[ui])) && (Ri && (Ri += " "), Ri += Ui)
-         } else
-           for (Ui in ii) ii[Ui] && (Ri && (Ri += " "), Ri += Ui);
-       return Ri
+       return Math.max(1, Math.round(ZZ / 1024))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20057-L20059` → after: `L242-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L242-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L242-L247) · [Before (L20057-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20057-L20059)

```diff
-     const Ri = function() {
-       for (var ii, ui, Ui = 0, Ri = "", Wi = arguments.length; Ui < Wi; Ui++)(ii = arguments[Ui]) && (ui = ei(ii)) && (Ri && (Ri += " "), Ri += ui);
-       return Ri
+     var aZ = QZ(34);
+     const sZ = "shaderPack";
+     async function GZ() {
+       var ZZ;
+       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20062` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L250) · [Before (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20062)

```diff
-   9476: (ii, ui, Ui) => {
+   10789: (ZZ, fZ, QZ) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20064-L20065` → after: `L252-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L252-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L252-L270) · [Before (L20064-L20065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20064-L20065)

```diff
-       e: () => Wi,
-       i: () => li
+       D: () => yZ,
+       F: () => pZ,
+       I: () => aZ,
+       J: () => CZ,
+       L: () => gZ,
+       P: () => JZ,
+       T: () => IZ,
+       X: () => NZ,
+       b: () => uZ,
+       f: () => zZ,
+       h: () => qZ,
+       j: () => KZ,
+       l: () => nZ,
+       m: () => vZ,
+       q: () => bZ,
+       t: () => rZ,
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20067-L20079` → after: `L272-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L272-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L272-L290) · [Before (L20067-L20079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20067-L20079)

```diff
-     var ei = Ui(9482),
-       Ri = Ui(9485);
- 
-     function Wi() {
-       var ii, ui, Ui = (0, Ri.e)().unknown(void 0),
-         mi = Ui.domain,
-         li = Ui.range,
-         Gi = 0,
-         Ii = 1,
-         vi = !1,
-         Si = 0,
-         Pi = 0,
-         Di = .5;
+     const aZ = ["forest", "desert", "water", "night", "cave"];
+     const sZ = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       GZ = ["popular", "updated", "newest"],
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20081-L20118` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L292-L293) · [Before (L20081-L20118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20081-L20118)

```diff
-       function Zi() {
-         var Ui = mi().length,
-           ei = Ii < Gi,
-           Ri = ei ? Ii : Gi,
-           Wi = ei ? Gi : Ii;
-         ii = (Wi - Ri) / Math.max(1, Ui - Si + 2 * Pi), vi && (ii = Math.floor(ii)), Ri += (Wi - Ri - ii * (Ui - Si)) * Di, ui = ii * (1 - Si), vi && (Ri = Math.round(Ri), ui = Math.round(ui));
-         var Zi = function(ii, ui, Ui) {
-           ii = +ii, ui = +ui, Ui = (Ri = arguments.length) < 2 ? (ui = ii, ii = 0, 1) : Ri < 3 ? 1 : +Ui;
-           for (var ei = -1, Ri = 0 | Math.max(0, Math.ceil((ui - ii) / Ui)), Wi = new Array(Ri); ++ei < Ri;) Wi[ei] = ii + ei * Ui;
-           return Wi
-         }(Ui).map((function(ui) {
-           return Ri + ii * ui
-         }));
-         return li(ei ? Zi.reverse() : Zi)
-       }
-       return delete Ui.unknown, Ui.domain = function(ii) {
- ... (22 more removed lines; see GitHub link above)
+     function NZ(ZZ, fZ) {
+       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20122-L20125` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L300-L302) · [Before (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20122-L20125)

```diff
-       var ui = ii.copy;
-       return ii.padding = ii.paddingOuter, delete ii.paddingInner, delete ii.paddingOuter, ii.copy = function() {
-         return mi(ui())
-       }, ii
+       const fZ = ZZ,
+         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
+       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20134-L20141` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L306-L311) · [Before (L20134-L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20134-L20141)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(ii);
-           break;
-         default:
-           this.range(ui).domain(ii)
+       return {
+         apiVersion: fZ.apiVersion,
+         name: ZZ.name,
+         author: ZZ.ownerName,
+         description: ZZ.description || null,
+         keepCircleShadows: !0 === fZ.keepCircleShadows
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20146-L20192` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L317-L318) · [Before (L20146-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20146-L20192)

```diff
-     function Ri(ii, ui) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof ii ? this.interpolator(ii) : this.range(ii);
-           break;
-         default:
-           this.domain(ii), "function" === typeof ui ? this.interpolator(ui) : this.range(ui)
-       }
-       return this
-     }
-     Ui.d(ui, {
-       d: () => Ri,
-       f: () => ei
-     })
- ... (31 more removed lines; see GitHub link above)
+     function zZ(ZZ) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20194` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L320-L321) · [Before (L20194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20194)

```diff
-     Set;
+     const hZ = "Screenshot generation failed.",
+       oZ = "Its screenshots couldn't be generated:";
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20196-L20202` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L323-L325) · [Before (L20196-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20196-L20202)

```diff
-     function Ri(ii, ui) {
-       let {
-         _intern: Ui,
-         _key: ei
-       } = ii;
-       const Ri = ei(ui);
-       return Ui.has(Ri) ? Ui.get(Ri) : ui
+     function nZ(ZZ) {
+       var fZ;
+       return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20206-L20211` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L329) · [Before (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20206-L20211)

```diff
-       let {
-         _intern: Ui,
-         _key: ei
-       } = ii;
-       const Ri = ei(ui);
-       return Ui.has(Ri) ? Ui.get(Ri) : (Ui.set(Ri, ui), ui)
+       return `shaderPacks/${ZZ}/${fZ}.json`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20214-L20220` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L332-L333) · [Before (L20214-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20214-L20220)

```diff
-     function mi(ii, ui) {
-       let {
-         _intern: Ui,
-         _key: ei
-       } = ii;
-       const Ri = ei(ui);
-       return Ui.has(Ri) && (ui = Ui.get(Ri), Ui.delete(Ri)), ui
+     function cZ(ZZ, fZ, QZ, aZ) {
+       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20223-L20224` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L336-L337) · [Before (L20223-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20223-L20224)

```diff
-     function li(ii) {
-       return null !== ii && "object" === typeof ii ? ii.valueOf() : ii
+     function bZ(ZZ, fZ, QZ, aZ) {
+       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20226-L20227` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L339-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L339-L341) · [Before (L20226-L20227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20226-L20227)

```diff
-     var Gi = Ui(9482);
-     const Ii = Symbol("implicit");
+   },
+   8564: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8567);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20229-L20233` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L343) · [Before (L20229-L20233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20229-L20233)

```diff
-     function vi() {
-       var ii = new ei,
-         ui = [],
-         Ui = [],
-         Ri = Ii;
+     function sZ() {}
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20235-L20239` → after: `L345-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L345-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L345-L350) · [Before (L20235-L20239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20235-L20239)

```diff
-       function Wi(ei) {
-         let Wi = ii.get(ei);
-         if (void 0 === Wi) {
-           if (Ri !== Ii) return Ri;
-           ii.set(ei, Wi = ui.push(ei) - 1)
+     function GZ() {}
+     GZ.resetWarningCache = sZ, ZZ.exports = function() {
+       function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
+         if (pZ !== aZ) {
+           var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw yZ.name = "Invariant Violation", yZ
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20263-L20269` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L354) · [Before (L20263-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20263-L20269)

```diff
-     function ei(ii) {
-       return "object" === typeof ii && "length" in ii ? ii : Array.from(ii)
-     }
-   },
-   9424: (ii, ui, Ui) => {
-     function ei(ii) {
-       return function() {
+       function fZ() {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20277-L20374` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L384-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L384-L385) · [Before (L20277-L20374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20277-L20374)

```diff
-   9430: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Ii
-     });
-     const ei = Math.PI,
-       Ri = 2 * ei,
-       Wi = 1e-6,
-       mi = Ri - Wi;
- 
-     function li(ii) {
-       this._ += ii[0];
-       for (let ui = 1, Ui = ii.length; ui < Ui; ++ui) this._ += arguments[ui] + ii[ui]
-     }
-     class Gi {
-       constructor(ii) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ii ? li : function(ii) {
- ... (82 more removed lines; see GitHub link above)
+   8558: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ(8564)()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20376-L20390` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/156.js#L387-L388) · [Before (L20376-L20390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/156.js#L20376-L20390)

```diff
-   9289: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Wi
-     });
-     var ei = !0,
-       Ri = "Invariant failed";
- 
-     function Wi(ii, ui) {
-       if (!ii) {
-         if (ei) throw new Error(Ri);
-         var Ui = "function" === typeof ui ? ui() : ui,
-           Wi = Ui ? "".concat(Ri, ": ").concat(Ui) : Ri;
-         throw new Error(Wi)
-       }
-     }
+   8567: ZZ => {
+     ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 710];
+ export const ids = [157];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L6` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L446) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L6)

```diff
-   10579: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       default: () => vi
+   10941: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       return aZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
+         return typeof ZZ
+       } : function(ZZ) {
+         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
+       }, aZ(ZZ)
+     }
+     Object.defineProperty(fZ, "__esModule", {
+       value: !0
+     }), fZ.default = void 0;
+     var sZ = IZ(QZ(1360)),
+       GZ = function(ZZ, fZ) {
+         if (!fZ && ZZ && ZZ.__esModule) return ZZ;
+         if (null === ZZ || "object" !== aZ(ZZ) && "function" !== typeof ZZ) return {
+           default: ZZ
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8-L42` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/157.js#L448-L449) · [Before (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/157.js#L8-L42)

```diff
-     var ei = Ui(2013),
-       Ri = Ui(1939),
-       Wi = Ui(1470),
-       mi = Ui(10586),
-       li = Ui(10554),
-       Gi = Ui(8208),
-       Ii = Ui(1366);
- 
-     function vi() {
-       const {
-         t: ii
-       } = (0, Wi.H)(), ui = (0, ei.useNavigatePreserveSearch)();
-       return (0, li.d)(), (0, Ii.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, Ii.jsx)("div", {
-           className: "ShaderPackPublishBack",
- ... (19 more removed lines; see GitHub link above)
+     var cZ = JZ;
+     fZ.default = cZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L44-L55` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L451-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/157.js#L451-L457) · [Before (L44-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/157.js#L44-L55)

```diff
-   10660: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Ri,
-       g: () => Wi
-     });
-     var ei = Ui(45);
-     const Ri = "shaderPack";
-     async function Wi() {
-       var ii;
-       let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
-     }
+   10935: (ZZ, fZ, QZ) => {
+     var aZ;
+     fZ.d = void 0;
+     var sZ = ((aZ = QZ(10941)) && aZ.__esModule ? aZ : {
+       default: aZ
+     }).default;
+     fZ.d = sZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L57-L58` → after: `L459-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L459-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/157.js#L459-L469) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/157.js#L57-L58)

```diff
-   8339: (ii, ui, Ui) => {
-     var ei = Ui(8345);
+   10955: (ZZ, fZ) => {
+     Object.defineProperty(fZ, "__esModule", {
+       value: !0
+     }), fZ.capitalize = function(ZZ) {
+       return ZZ.charAt(0).toUpperCase() + ZZ.substr(1)
+     }, fZ.clamp = function(ZZ, fZ, QZ) {
+       return Math.min(Math.max(ZZ, fZ), QZ)
+     }
+   },
+   8564: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8567);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L101-L102` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/157.js#L512-L513) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/157.js#L101-L102)

```diff
-   8330: (ii, ui, Ui) => {
-     ii.exports = Ui(8339)()
+   8558: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ(8564)()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L104` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/157.js#L515) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/157.js#L104)

```diff
-   8345: ii => {
+   8567: ZZ => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L11` → after: `L5-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L5-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L5-L16) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L11)

```diff
-   10704: (ii, ui, Ui) => {
-     function ei(ii) {
-       return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
-         return typeof ii
-       } : function(ii) {
-         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
-       }, ei(ii)
-     }
+   42155: (ZZ, fZ) => {
+     var QZ = "anchor",
+       aZ = [9875],
+       sZ = "f13d",
+       GZ = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     fZ.b = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [576, 512, aZ, sZ, GZ]
+     }, fZ.f = fZ.b
+   },
+   11254: (ZZ, fZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L448-L459` → after: `L20-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L20-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L20-L118) · [Before (L448-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L448-L459)

```diff
-     var ti = Oi;
-     ui.default = ti
-   },
-   10698: (ii, ui, Ui) => {
-     var ei;
-     ui.e = void 0;
-     var Ri = ((ei = Ui(10704)) && ei.__esModule ? ei : {
-       default: ei
-     }).default;
-     ui.e = Ri
-   },
-   10716: (ii, ui) => {
+     var QZ = "bolt",
+       aZ = [9889, "zap"],
+       sZ = "f0e7",
+       GZ = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     fZ.definition = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [448, 512, aZ, sZ, GZ]
+     }, fZ.faBolt = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
+   },
+   11350: (ZZ, fZ) => {
+     var QZ = "circle",
+       aZ = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       sZ = "f111",
+       GZ = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     fZ.b = {
+ ... (83 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L462-L465` → after: `L121-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L121-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L121-L204) · [Before (L462-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L462-L465)

```diff
-     }), ui.capitalize = function(ii) {
-       return ii.charAt(0).toUpperCase() + ii.substr(1)
-     }, ui.clamp = function(ii, ui, Ui) {
-       return Math.min(Math.max(ii, ui), Ui)
+     });
+     var QZ = "plus",
+       aZ = [10133, 61543, "add"],
+       sZ = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     fZ.definition = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [448, 512, aZ, "2b", sZ]
+     }, fZ.faPlus = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = "2b", fZ.svgPathData = sZ, fZ.aliases = aZ
+   },
+   12317: (ZZ, fZ) => {
+     var QZ = "snowflake",
+       aZ = [10052, 10054],
+       sZ = "f2dc",
+       GZ = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     fZ.b = {
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L467-L469` → after: `L206-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L206-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L206-L294) · [Before (L467-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L467-L469)

```diff
-   },
-   8339: (ii, ui, Ui) => {
-     var ei = Ui(8345);
+     QZ.isEventKey = function(ZZ, fZ) {
+       if (ZZ && "object" === typeof ZZ) {
+         var QZ = ZZ.which || ZZ.keyCode || ZZ.charCode;
+         if (null === QZ || void 0 === QZ) return !1;
+         if ("string" === typeof fZ) {
+           var GZ;
+           if (GZ = aZ[fZ.toLowerCase()]) return GZ === QZ;
+           if (GZ = sZ[fZ.toLowerCase()]) return GZ === QZ
+         } else if ("number" === typeof fZ) return fZ === QZ;
+         return !1
+       }
+     };
+     var aZ = (fZ = ZZ.exports = QZ).code = fZ.codes = {
+         backspace: 8,
+         tab: 9,
+         enter: 13,
+ ... (73 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L512-L515` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L337-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L337-L340) · [Before (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L512-L515)

```diff
-   8330: (ii, ui, Ui) => {
-     ii.exports = Ui(8339)()
-   },
-   8345: ii => {
+   8558: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ(8564)()
+   },
+   8567: ZZ => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L518-L520` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L343-L345) · [Before (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L518-L520)

```diff
-   10707: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       default: () => qi
+   42942: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => pZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L522-L533` → after: `L347-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L347-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L347-L364) · [Before (L522-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L522-L533)

```diff
-     var ei = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function ii(ii, ui) {
-           var Ui = -1;
-           return ii.some((function(ii, ei) {
-             return ii[0] === ui && (Ui = ei, !0)
-           })), Ui
-         }
-         return function() {
-           function ui() {
-             this.__entries__ = []
+     var aZ = QZ(74);
+     const sZ = aZ.useLayoutEffect;
+     const GZ = function(ZZ) {
+       var fZ = (0, aZ.useRef)(ZZ);
+       return sZ((function() {
+         fZ.current = ZZ
+       })), fZ
+     };
+     var pZ = function(ZZ) {
+       var fZ = GZ(ZZ);
+       (0, aZ.useEffect)((function() {
+         var ZZ = function(ZZ) {
+           var QZ;
+           if (null != fZ.current && (QZ = fZ.current(ZZ)), ZZ.defaultPrevented && (ZZ.returnValue = ""), "string" === typeof QZ) return ZZ.returnValue = QZ, QZ
+         };
+         return window.addEventListener("beforeunload", ZZ),
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L535-L570` → after: `L366-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L366-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L366-L476) · [Before (L535-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L535-L570)

```diff
-           return Object.defineProperty(ui.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
-             },
-             enumerable: !0,
-             configurable: !0
-           }), ui.prototype.get = function(ui) {
-             var Ui = ii(this.__entries__, ui),
-               ei = this.__entries__[Ui];
-             return ei && ei[1]
-           }, ui.prototype.set = function(ui, Ui) {
-             var ei = ii(this.__entries__, ui);
-             ~ei ? this.__entries__[ei][1] = Ui : this.__entries__.push([ui, Ui])
-           }, ui.prototype.delete = function(ui) {
-             var Ui = this.__entries__,
-               ei = ii(Ui, ui);
- ... (20 more removed lines; see GitHub link above)
+       }), [])
+     }
+   },
+   42869: ZZ => {
+     var fZ, QZ = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       aZ = /OS X/.test(QZ),
+       sZ = /Opera/.test(QZ),
+       GZ = !/like Gecko/.test(QZ) && !sZ,
+       pZ = ZZ.exports = {
+         0: aZ ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+ ... (95 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L572-L799` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/158.js#L478-L482) · [Before (L572-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/158.js#L572-L799)

```diff
-     var li = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
-       Gi = "undefined" !== typeof MutationObserver,
-       Ii = function() {
-         function ii() {
-           this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(ii, ui) {
-             var Ui = !1,
-               ei = !1,
-               Ri = 0;
- 
-             function Wi() {
-               Ui && (Ui = !1, ii()), ei && Gi()
-             }
- 
-             function li() {
-               mi(Wi)
-             }
- ... (212 more removed lines; see GitHub link above)
+     for (fZ = 58; fZ < 65; ++fZ) pZ[fZ] = String.fromCharCode(fZ);
+     for (fZ = 48; fZ < 58; ++fZ) pZ[fZ] = fZ - 48 + "";
+     for (fZ = 65; fZ < 91; ++fZ) pZ[fZ] = String.fromCharCode(fZ);
+     for (fZ = 96; fZ < 106; ++fZ) pZ[fZ] = "<num-" + (fZ - 96) + ">";
+     for (fZ = 112; fZ < 136; ++fZ) pZ[fZ] = "F" + (fZ - 111)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/159.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/159.js#L3)

```diff
- export const ids = [159];
+ export const ids = [159, 160];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L5-L14` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/159.js#L4-L28) · [Before (L5-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/159.js#L5-L14)

```diff
-   41658: (ii, ui) => {
-     var Ui = "anchor",
-       ei = [9875],
-       Ri = "f13d",
-       Wi = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     ui.d = {
-       prefix: "fas",
-       iconName: Ui,
-       icon: [576, 512, ei, Ri, Wi]
-     }, ui.e = ui.d
+   8580: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => pZ,
+       f: () => GZ
+     });
+     var aZ = QZ(1514),
+       sZ = QZ(1957);
+     async function GZ(ZZ, fZ) {
+       try {
+         return await sZ.c.getGame(ZZ, fZ, !0)
+       } catch (QZ) {
+         if ((0, sZ.e)(QZ)) throw QZ;
+         return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
+       }
+     }
+     async function pZ(ZZ) {
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L16-L28` → after: `L30-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L30-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/159.js#L30-L129) · [Before (L16-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/159.js#L16-L28)

```diff
-   11019: (ii, ui) => {
-     Object.defineProperty(ui, "__esModule", {
-       value: !0
-     });
-     var Ui = "bolt",
-       ei = [9889, "zap"],
-       Ri = "f0e7",
-       Wi = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     ui.definition = {
-       prefix: "fas",
-       iconName: Ui,
-       icon: [448, 512, ei, Ri, Wi]
-     }, ui.faBolt = ui.definition, ui.prefix = "fas", ui.iconName = Ui, ui.width = 448, ui.height = 512, ui.ligatures = ei, ui.unicode = Ri, ui.svgPathData = Wi, ui.aliases = ei
+   13607: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => CZ,
+       g: () => rZ,
+       i: () => NZ,
+       l: () => IZ,
+       p: () => KZ
+     });
+     var aZ = QZ(459),
+       sZ = QZ(1552),
+       GZ = QZ(2374);
+     const pZ = 5e3;
+ 
+     function yZ(ZZ) {
+       return ZZ.code !== aZ.n.REQUEST_TO_MATCHMAKING || !0 === ZZ.debugResult.GZ ? null : void 0 !== ZZ.debugResult.error ? (0, GZ.b)(ZZ.debugResult.error) ? "unreachable" : null : ZZ.message === aZ.o || ZZ.message === aZ.k ? "noServer" : null
+     }
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L30-L39` → after: `L131-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L131-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/159.js#L131-L142) · [Before (L30-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/159.js#L30-L39)

```diff
-   11119: (ii, ui) => {
-     var Ui = "circle",
-       ei = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Ri = "f111",
-       Wi = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     ui.e = {
-       prefix: "fas",
-       iconName: Ui,
-       icon: [512, 512, ei, Ri, Wi]
-     }, ui.f = ui.e
+   44920: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       gamePackSource: () => sZ
+     });
+     var aZ = QZ(8580);
+ 
+     function sZ(ZZ) {
+       return {
+         packKey: async fZ => (await (0, aZ.f)(ZZ, fZ)).customTexturePackKey,
+         fetchPack: aZ.d
+       }
+     }
```
