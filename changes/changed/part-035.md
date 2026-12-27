# Changed — Bundle Modifications Report (Part 035 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `35 / 129` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 5. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L94-L116` → after: `L57-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L57-L74) · [Before (L94-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L94-L116)

```diff
-       const [qi, gi] = (0, ei.useState)(Gi), ri = (0, ei.useRef)(Gi), [ki, ji] = (0, ei.useState)(!1);
-       (0, ei.useEffect)((() => {
-         Gi !== ri.current && ji(!1), ri.current = Gi, gi(Gi)
-       }), [Gi]), (0, ei.useEffect)((() => {
-         ji(!1)
-       }), [zi]);
-       const ni = void 0 !== zi && zi < Wi,
-         Vi = ni ? {
-           "--slider-selectable": (zi - Ri) / (Wi - Ri)
-         } : void 0,
-         Hi = ni && Yi && (!di || ki) ? Yi : si,
-         Ei = (0, Qi.jsxs)("div", {
-           className: "SliderText",
-           children: [`${ui}: ${Pi?Pi(qi):qi}`, vi && (0, Qi.jsx)(mi.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: vi
- ... (7 more removed lines; see GitHub link above)
+       if (!(0, yZ.k)(pZ)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const NZ = (0, sZ.v)(QZ.files);
+       if ("string" === typeof NZ) return console.error(`A listed shader pack breaks the pack rules: ${NZ}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const CZ = await (0, IZ.i)(fZ, NZ);
+       if (!1 === (null === CZ || void 0 === CZ ? void 0 : CZ.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const KZ = {
+         manifest: (0, aZ.m)(ZZ, {
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L118-L151` → after: `L76-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L76-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L76-L84) · [Before (L118-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L118-L151)

```diff
-         style: Vi,
-         children: [void 0 === Ti && Ei, void 0 !== Ti && (0, Qi.jsxs)("div", {
-           className: "SliderHeader",
-           children: [Ei, Ti]
-         }), (0, Qi.jsx)("div", {
-           className: "SliderDiv",
-           children: (0, Qi.jsx)(Oi, {
-             value: qi,
-             min: Ri,
-             max: Wi,
-             step: li,
-             onChange: ii => {
-               if (ni && ii > zi && ji(!0), ni && ii >= zi && qi === zi) return;
-               const ui = ni ? Math.min(ii, zi) : ii;
-               ni && ui < zi && ji(!1), ri.current = ui, gi(ui), Ui(ui)
-             },
- ... (18 more removed lines; see GitHub link above)
+         files: NZ
+       };
+       return {
+         kind: "loaded",
+         stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
+           packId: ZZ.packId,
+           sourceHash: ZZ.sourceHash
+         })
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L153-L194` → after: `L86-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L86-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L86-L105) · [Before (L153-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L153-L194)

```diff
- 
-     function Oi(ii) {
-       let {
-         value: ui,
-         min: Ui,
-         max: Wi,
-         step: mi,
-         onChange: li,
-         orientation: Gi,
-         reverse: Ii,
-         setIsChanging: vi,
-         tooltip: Si,
-         labels: Pi,
-         handleLabel: Di,
-         format: zi,
-         onChangeStart: Yi,
- ... (26 more removed lines; see GitHub link above)
+   },
+   55050: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       followListingUpdates: () => vZ
+     });
+     var aZ = QZ(155),
+       sZ = QZ(20),
+       GZ = QZ(1957),
+       pZ = QZ(1428),
+       yZ = QZ(10843),
+       rZ = QZ(8598),
+       NZ = QZ(6251),
+       gZ = QZ(44397),
+       IZ = QZ(10893),
+       CZ = QZ(10897);
+     const KZ = ["apiVersion", "invalid", "errors"];
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L196-L220` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L107-L108) · [Before (L196-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L196-L220)

```diff
-           di.has(ii.key) && (null === (ui = ji.current) || void 0 === ui || ui.call(ji))
-         };
-         return ii.addEventListener("keyup", ui), () => {
-           ii.removeEventListener("keyup", ui)
-         }
-       }), []);
-       const ni = (0, ei.useRef)(null),
-         Vi = (0, ei.useRef)((() => {}));
-       Vi.current = () => {
-         null === vi || void 0 === vi || vi(!1), null === Oi || void 0 === Oi || Oi()
-       }, (0, ei.useLayoutEffect)((() => {
-         const ii = ni.current,
-           ui = qi.current;
-         let Ui = !1;
-         const ei = () => {
-             ii.state.active && ii.handleEnd()
- ... (9 more removed lines; see GitHub link above)
+           if (void 0 === QZ || "unlisted" === QZ.status) return {
+             kind: "none"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L222-L271` → after: `L110-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L110-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L110-L134) · [Before (L222-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L222-L271)

```diff
-         return ui.addEventListener("touchstart", Ri, !0), ui.addEventListener("touchend", Ri, !0), ui.addEventListener("touchcancel", Ri, !0), window.addEventListener("blur", Wi), document.addEventListener("mousedown", mi, !0), () => {
-           ui.removeEventListener("touchstart", Ri, !0), ui.removeEventListener("touchend", Ri, !0), ui.removeEventListener("touchcancel", Ri, !0), window.removeEventListener("blur", Wi), document.removeEventListener("mousedown", mi, !0), document.removeEventListener("mousemove",  … [truncated]
-         }
-       }), []);
-       const Hi = (0, ei.useRef)(!1);
-       return (0, Zi.e)(gi, {
-         adjust: ii => {
-           if (Ti) return;
-           const ei = null !== ti && void 0 !== ti ? ti : Math.max(mi, Math.round((Wi - Ui) / 20 / mi) * mi),
-             Ri = ki(ui + ii * ei * (Ii ? -1 : 1));
-           Ri !== ui && (null === Yi || void 0 === Yi || Yi(), li(Ri), null === Oi || void 0 === Oi || Oi())
-         },
-         setFraction: ii => {
-           if (Ti) return;
-           const ei = ki(Ui + (Ii ? 1 - ii : ii) * (Wi - Ui));
-           ei !== ui && (Hi.current || (Hi.current = !0, null === Yi || void 0 === Yi || Yi()), li(ei))
- ... (34 more removed lines; see GitHub link above)
+           if ("banned" === QZ.status) return {
+             kind: "remove"
+           };
+           if (!(0, rZ.k)(QZ.apiVersion)) return {
+             kind: "none"
+           };
+           const {
+             sourceHash: sZ,
+             name: GZ,
+             ownerName: pZ,
+             description: yZ
+           } = QZ;
+           return sZ !== fZ.sourceHash && sZ !== fZ.rejectedSourceHash ? {
+             kind: "update",
+             sourceHash: sZ,
+             name: GZ,
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L273-L316` → after: `L136-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L136-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L136-L182) · [Before (L273-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L273-L316)

```diff
-         })
-       })
-     }
-     async function ti() {
-       const ii = Pi.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== vi.c.get("gameState") || (0, Si.q)() ? "confirm" : "cancel"
-       });
-       !0 === await ii.getResult() && (0, Di.reloadBloxd)()
-     }
- ... (28 more removed lines; see GitHub link above)
+         }(ZZ, fZ, (0, aZ.e)(vZ, fZ.packId));
+       if ("update" === uZ.kind && "landingPage" !== sZ.e.get("gameState")) return !1;
+       const qZ = "update" === uZ.kind || "rename" === uZ.kind,
+         zZ = qZ ? await (0, yZ.loadPageShaderPackCompiler)() : null;
+       if (qZ && null === zZ) return console.warn(`Didn't follow shader pack ${fZ.packId}'s listing: the shader pack compiler couldn't load`), !0;
+       const hZ = await async function(ZZ, fZ, QZ, aZ) {
+         switch (QZ.kind) {
+           case "none":
+             return;
+           case "remove":
+             return null;
+           case "rename":
+             return {
+               ...ZZ, manifest: {
+                 ...ZZ.manifest,
+                 name: QZ.name,
+ ... (31 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L319-L321` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L185-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L185-L189) · [Before (L319-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L319-L321)

```diff
-   10673: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       default: () => uu
+   10875: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => gZ,
+       e: () => KZ,
+       i: () => IZ
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L323-L350` → after: `L191-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L191-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L191-L197) · [Before (L323-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L323-L350)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2020),
-       Wi = Ui(8217),
-       mi = Ui(764),
-       li = Ui(171),
-       Gi = Ui(2046),
-       Ii = Ui(1956),
-       vi = Ui(2013),
-       Si = Ui(1939),
-       Pi = Ui(1815),
-       Di = Ui(2145),
-       Zi = Ui(5191),
-       Xi = Ui(5884),
-       Qi = Ui(7315),
-       zi = Ui(1397),
-       Yi = Ui(1996),
- ... (12 more removed lines; see GitHub link above)
+     var aZ = QZ(6268),
+       sZ = QZ(10884),
+       GZ = QZ(10893),
+       pZ = QZ(10859),
+       yZ = QZ(781);
+     const rZ = 100,
+       NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L353-L377` → after: `L200-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L200-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L200-L210) · [Before (L353-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L353-L377)

```diff
-       let {
-         details: ui,
-         owner: Ui,
-         onChanged: Ri
-       } = ii;
-       const {
-         t: mi
-       } = (0, si.H)(), li = (0, vi.useNavigatePreserveSearch)(), {
-         userContext: Gi
-       } = (0, zi.d)(), [Pi, Di] = (0, ei.useState)(!1), [Zi, Xi] = (0, ei.useState)(null), [Qi, di] = (0, ei.useState)(!1), {
-         packId: Oi,
-         name: ti,
-         description: ni,
-         live: Vi
-       } = ui;
-       async function Hi(ii) {
- ... (9 more removed lines; see GitHub link above)
+       var fZ;
+       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
+         aZ = ZZ.errors.length > 0 && 0 === ZZ.moreErrors && ZZ.errors.every((ZZ => null !== ZZ.file && NZ.some((fZ => ZZ.message.includes(fZ))) && QZ.some((fZ => fZ.file === ZZ.file && fZ.line === ZZ.line))));
+       return aZ ? {
+         forWarnings: aZ,
+         errors: QZ,
+         warnings: []
+       } : {
+         forWarnings: aZ,
+         errors: ZZ.errors,
+         warnings: QZ
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L525-L602` → after: `L214-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L214-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L214-L216) · [Before (L525-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L525-L602)

```diff
-     function Fi(ii) {
-       let {
-         item: ui
-       } = ii;
-       const {
-         t: Ui
-       } = (0, si.H)(), [Ri] = (0, yi.g)(), [mi, li] = (0, ei.useState)(Ri), [Gi, Ii] = (0, ei.useState)(!1), [vi, Si] = (0, ei.useState)(!1), {
-         s3Url: Pi
-       } = Ni.clientSideServerUrls, {
-         width: Di,
-         height: Zi
-       } = Wi.C.large, Xi = (0, Wi.G)(Pi, ui, mi, "large"), {
-         renderVersion: Qi
-       } = ui;
-       return (0, ki.jsxs)("div", {
-         className: "ShaderPackPreviews",
- ... (62 more removed lines; see GitHub link above)
+     function IZ(ZZ, fZ, QZ) {
+       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
+       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L604-L618` → after: `L218-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L218-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L218-L230) · [Before (L604-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L604-L618)

```diff
- 
-     function xi(ii) {
-       let {
-         fullUrl: ui,
-         largeUrl: Ui,
-         alt: Ri,
-         onClose: Wi
-       } = ii;
-       const mi = (0, ei.useRef)(null);
-       return (0, Ei.q)("popup", mi, Wi), (0, ei.useEffect)((() => {
-         function ii(ii) {
-           "Escape" === ii.key && (ii.stopPropagation(), Wi())
-         }
-         return window.addEventListener("keydown", ii, !0), () => {
-           window.removeEventListener("keydown", ii, !0)
+     async function CZ(ZZ, fZ, QZ, sZ) {
+       if (fZ.errors.length > 0) return vZ(ZZ, fZ.errors, fZ);
+       const GZ = await
+       function(ZZ) {
+         return (0, yZ.b)(ZZ, "validate the shader pack")
+       }(sZ);
+       if (!GZ) return null;
+       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
+       const pZ = await async function(ZZ) {
+         try {
+           return await ZZ.requestDevice()
+         } catch (fZ) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", fZ), null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L620-L659` → after: `L232-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L232-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L232-L262) · [Before (L620-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L620-L659)

```diff
-       }), [Wi]), (0, Vi.createPortal)((0, ki.jsxs)("div", {
-         ref: mi,
-         className: "ShaderPackFullSize",
-         onClick: Wi,
-         children: [(0, ki.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: ui,
-           alt: Ri,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${Ui})`
-           }
-         }), (0, ki.jsx)(Si.h, {
-           className: "ShaderPackFullSizeClose",
-           onClick: Wi
-         })]
- ... (24 more removed lines; see GitHub link above)
+       }(GZ);
+       if (!pZ) return null;
+       let rZ = !1;
+       pZ.lost.then((() => {
+         rZ = !0
+       }));
+       try {
+         const QZ = await Promise.all(fZ.validationModules.map((fZ => async function(ZZ, fZ, QZ) {
+           fZ.pushErrorScope("validation");
+           const aZ = fZ.createShaderModule({
+               code: QZ.code
+             }),
+             sZ = fZ.popErrorScope(),
+             {
+               messages: GZ
+             } = await aZ.getCompilationInfo(),
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L661-L709` → after: `L264-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L264-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L264-L276) · [Before (L661-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L661-L709)

```diff
-       return (0, fi.e)(vi, {
-         adjust: ii => {
-           Di(ii * ai)
-         },
-         setFraction: ii => {
-           Gi(100 * ii)
-         },
-         endDrag: () => {}
-       }), (0, ki.jsxs)(oi.e, {
-         level: 3,
-         surface: "raised",
-         ref: vi,
-         className: "ShaderPackCompare",
-         "data-pad-slider": "",
-         "data-pad-focusable": "",
-         role: "slider",
- ... (33 more removed lines; see GitHub link above)
+     }
+     async function KZ(ZZ, fZ) {
+       var QZ, aZ;
+       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
+       if (!(0, GZ.shaderPackNeedsCheck)(ZZ, fZ) || (0, GZ.isOtherApiVersion)(ZZ) || null !== (QZ = ZZ.validation) && void 0 !== QZ && QZ.failedInGame) return ZZ;
+       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
+       if (!NZ) return ZZ;
+       const gZ = !1 === (null === (aZ = ZZ.validation) || void 0 === aZ ? void 0 : aZ.ok) && !ZZ.validation.fromRecheck,
+         IZ = {
+           ...ZZ,
+           validation: gZ ? NZ : {
+             ...NZ,
+             fromRecheck: !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L711-L724` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L278-L279) · [Before (L711-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L711-L724)

```diff
-         }), (0, ki.jsx)("div", {
-           className: "ShaderPackCompareLine"
-         }), (0, ki.jsx)("img", {
-           className: "ShaderPackComparePack",
-           src: Ui,
-           width: Si,
-           height: Pi,
-           alt: "",
-           draggable: !1
-         }), (0, ki.jsx)(Ki.b, {
-           item: ui,
-           className: "ShaderPackCompareNotice"
-         })]
-       })
+         };
+       return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L727-L741` → after: `L282-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L282-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L282-L290) · [Before (L727-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L727-L741)

```diff
-     function Mi(ii) {
-       let {
-         side: ui,
-         onClick: Ui,
-         children: ei
-       } = ii;
-       return (0, ki.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${ui}`,
-         onClick: Ui,
-         children: (0, ki.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: ei
-         })
-       })
+     function vZ(ZZ, fZ, QZ) {
+       return {
+         headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
+         ok: 0 === fZ.length,
+         errors: fZ.slice(0, rZ),
+         moreErrors: Math.max(0, fZ.length - rZ),
+         offInStrict: QZ.offInStrict,
+         warnings: QZ.warnings
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L743-L746` → after: `L292-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L292-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L292-L315) · [Before (L743-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L743-L746)

```diff
-     var bi = Ui(10690),
-       Ji = Ui(1017),
-       wi = Ui(1082),
-       Bi = Ui(10660);
+   },
+   10789: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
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
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L748-L799` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L317-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L317-L327) · [Before (L748-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L748-L799)

```diff
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
- 
-     function Ci(ii) {
-       const {
-         userContext: ui
-       } = (0, zi.d)(), [Ri, Wi] = (0, ei.useState)(null), [mi, li] = (0, ei.useState)(!1), [Gi, Ii] = (0, ei.useState)(!1), [vi, Si] = (0, ei.useState)(null), Pi = null === ii || void 0 === ii ? void 0 : ii.packId, Di = null === ii || void 0 === ii ? void 0 : ii.sourceHash;
-       return (0, ei.useEffect)((() => {
-         if (li(!1), Si(null), void 0 === Pi) return;
-         let ii = !1;
-         return Promise.all([(0, di.hasUsableWebGpuAdapter)(), (0, Bi.g)()]).then((ui => {
- ... (36 more removed lines; see GitHub link above)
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
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L801-L848` → after: `L329-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L329-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L329-L333) · [Before (L801-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L801-L848)

```diff
-       }
-     }
- 
-     function iu(ii) {
-       let {
-         packUse: ui
-       } = ii;
-       const {
-         t: Ui
-       } = (0, si.H)(), {
-         webGpuUsable: ei,
-         inUse: Ri,
-         busy: Wi,
-         errorKey: mi,
-         use: li
-       } = ui, Gi = (0, wi.e)(), Ii = Ri && !Gi;
- ... (32 more removed lines; see GitHub link above)
+       },
+       GZ = ["popular", "updated", "newest"],
+       pZ = 3,
+       yZ = 32,
+       rZ = 300;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L850-L912` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L335-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L335-L336) · [Before (L850-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L850-L912)

```diff
-       function qi() {
-         var ii;
-         null !== (ii = (0, vi.getPreviousLocation)()) && void 0 !== ii && ii.startsWith(ri.Z) ? Ui(-1) : Ui(ri.Z)
-       }(0, Qi.d)(qi), (0, yi.d)(), (0, ei.useEffect)((() => {
-         if (li || void 0 === Wi) return;
-         const ii = ++Ti.current;
-         di(null), Yi.d.getShaderPack(mi, Wi).then((ui => {
-           Ti.current === ii && Zi(ui)
-         })).catch((ui => {
-           Ti.current === ii && (console.error("Failed to get the shader pack", ui), Zi(null), di({
-             error: ui
-           }))
-         }))
-       }), [Wi, mi, li, Oi]);
-       const gi = () => {
-           ti((ii => ii + 1))
- ... (47 more removed lines; see GitHub link above)
+     function NZ(ZZ, fZ) {
+       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L916-L934` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L343-L345) · [Before (L916-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L916-L934)

```diff
-       let {
-         item: ui,
-         favourites: Ui,
-         packUse: ei
-       } = ii;
-       const Ri = Ui.isFavourite(ui.packId);
-       return (0, ki.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [di.featureFlags.settings.canUseShaderPacks && (0, ki.jsx)(iu, {
-           packUse: ei
-         }), (0, ki.jsx)(Si.x, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             Ui.toggle(ui.packId)
-           },
-           isLiked: !0 === Ri,
- ... (3 more removed lines; see GitHub link above)
+       const fZ = ZZ,
+         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
+       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L937-L1026` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L348-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L348-L355) · [Before (L937-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L937-L1026)

```diff
-     function eu(ii) {
-       let {
-         item: ui,
-         ownerPreview: Ui,
-         bloxdhubSlug: ei,
-         actions: Ri
-       } = ii;
-       const {
-         t: li
-       } = (0, si.H)(), Gi = (0, Xi.m)(), Ii = null === ei ? null : (0, Wi.g)(ei);
-       return (0, ki.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [ui.description && (0, ki.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: ui.description
-         }), (0, ki.jsxs)("div", {
- ... (74 more removed lines; see GitHub link above)
+     function vZ(ZZ, fZ) {
+       return {
+         apiVersion: fZ.apiVersion,
+         name: ZZ.name,
+         author: ZZ.ownerName,
+         description: ZZ.description || null,
+         keepCircleShadows: !0 === fZ.keepCircleShadows
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1030-L1055` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L361) · [Before (L1030-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L1030-L1055)

```diff
-       let {
-         label: ui,
-         time: Ui,
-         now: ei
-       } = ii;
-       const {
-         t: Ri,
-         selectedLanguage: Wi
-       } = (0, si.H)(), mi = new Date(Ui);
-       let Gi = mi.toLocaleDateString();
-       if (ei - Ui <= 30 * li.f) {
-         const ii = (0, si.s)(Wi.code, "shaderPackListing:timeAgo");
-         Gi = Ri("shaderPackListing:timeAgo", {
-           time: (0, li.W)(ii, Ui, ei)
-         })
-       }
- ... (10 more removed lines; see GitHub link above)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1057-L1065` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L363-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L363-L364) · [Before (L1057-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L1057-L1065)

```diff
-   },
-   10550: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => li
-     });
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(1470),
-       mi = Ui(1366);
+     const hZ = "Screenshot generation failed.",
+       oZ = "Its screenshots couldn't be generated:";
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1068-L1080` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L367-L368) · [Before (L1068-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L1068-L1080)

```diff
-       let {
-         item: ui,
-         className: Ui
-       } = ii;
-       const {
-         t: ei
-       } = (0, Wi.H)();
-       return null === ui.renderId || ui.previewsOutdated ? (0, mi.jsx)("div", {
-         className: Ri()("ShaderPackPreviewsNotice", Ui),
-         children: (0, mi.jsx)("span", {
-           children: ei(null === ui.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       var fZ;
+       return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1094-L1127` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L371-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L371-L372) · [Before (L1094-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L1094-L1127)

```diff
-     function Ii(ii) {
-       let {
-         selected: ui,
-         onSelect: Ui,
-         imageUrl: ei
-       } = ii;
-       const {
-         t: Ii
-       } = (0, mi.H)();
-       return (0, Gi.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Wi.Q.map((ii => {
-           const Wi = ei(ii);
-           return (0, Gi.jsxs)("button", {
-             type: "button",
-             "aria-pressed": ii === ui,
- ... (18 more removed lines; see GitHub link above)
+     function JZ(ZZ, fZ) {
+       return `shaderPacks/${ZZ}/${fZ}.json`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1146-L1188` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L375-L376) · [Before (L1146-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L1146-L1188)

```diff
-     function Si(ii, ui, Ui) {
-       const Ri = (0, ei.useRef)(Ui);
-       Ri.current = Ui, (0, ei.useEffect)((() => {
-         const Ui = ii.current;
-         if (!ui || null === Ui) return;
-         let ei = null;
-         const Wi = ii => {
-             ei = null;
-             const ui = ii.touches[0];
-             1 !== ii.touches.length || !(ii.target instanceof Element) || ui.clientX < Ii || ui.clientX > window.innerWidth - Ii || null !== ii.target.closest(vi) || (ei = {
-               x: ui.clientX,
-               y: ui.clientY,
-               time: ii.timeStamp,
-               target: ii.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function cZ(ZZ, fZ, QZ, aZ) {
+       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1190-L1232` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L378-L380) · [Before (L1190-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L1190-L1232)

```diff
-   },
-   10685: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Wi,
-       e: () => mi
-     });
-     var ei = Ui(80);
-     const Ri = new WeakMap,
-       Wi = ii => {
-         var ui;
-         const Ui = ii.closest("[data-pad-slider]");
-         return Ui && null !== (ui = Ri.get(Ui)) && void 0 !== ui ? ui : null
-       },
-       mi = (ii, ui) => {
-         const Ui = (0, ei.useRef)(ui);
-         Ui.current = ui, (0, ei.useEffect)((() => {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function bZ(ZZ, fZ, QZ, aZ) {
+       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/200.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/200.js#L2)

```diff
- export const ids = [200, 209];
+ export const ids = [200];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L12)

```diff
-   10646: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       SHADER_PACK_PRESETS: () => Gi,
-       isShaderPackPreset: () => Ii,
-       loadShaderPackPreset: () => Si,
-       shippedPresetOf: () => vi,
-       toStoredPreset: () => Pi,
-       turnOffFailedPreset: () => Zi,
-       withCurrentPreset: () => Di
+   55044: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       startHarnessShaderPack: () => IZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L14-L28` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/200.js#L8-L16) · [Before (L14-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/200.js#L14-L28)

```diff
-     var ei = Ui(10603),
-       Ri = Ui(10652),
-       Wi = Ui(10660),
-       mi = Ui(1208),
-       li = Ui(6174);
-     const Gi = ["low", "high", "ultra"];
- 
-     function Ii(ii) {
-       return Gi.includes(ii)
-     }
- 
-     function vi(ii) {
-       return Ii(ii.preset) ? ii.preset : void 0
-     }
-     async function Si(ii) {
+     var aZ = QZ(10789),
+       sZ = QZ(8604),
+       GZ = QZ(6282),
+       pZ = QZ(10843),
+       yZ = QZ(8598),
+       rZ = QZ(42725),
+       NZ = QZ(10859),
+       gZ = QZ(10875);
+     async function IZ(ZZ, fZ) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L30-L32` → after: `L18-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L18-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/200.js#L18-L184) · [Before (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/200.js#L30-L32)

```diff
-         PRESET_SOURCES: ui
-       } = await Ui.e(338).then((() => Ui(43861)));
-       return (0, ei.d)(ui[ii])
+         stored: QZ,
+         info: IZ
+       } = await async function(ZZ, fZ) {
+         const QZ = await async function(ZZ) {
+           const fZ = await fetch(ZZ);
+           if (!fZ.ok) throw new Error(`Couldn't fetch the shader pack at ${ZZ}: HTTP ${fZ.status}`);
+           const QZ = await fZ.json();
+           if (!(0, aZ.j)(QZ)) throw new Error(`The shader pack at ${ZZ} isn't a shader pack listing source`);
+           return QZ
+         }(ZZ);
+         if (!(0, yZ.k)(QZ.apiVersion)) throw new Error(`The pack is for shader pack API version ${QZ.apiVersion}; this build runs version ${yZ.e}`);
+         const rZ = {
+             manifest: {
+               apiVersion: QZ.apiVersion,
+               name: QZ.name,
+               author: QZ.author,
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L37-L73` → after: `L189-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L189-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/200.js#L189-L238) · [Before (L37-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/200.js#L37-L73)

```diff
-         ...(0, Ri.toStoredShaderPack)(ii, ui),
-         preset: Ui
-       }
-     }
-     async function Di(ii, ui) {
-       if (!Ii(ii.preset)) return ii;
-       const Ui = await Xi(ii.preset);
-       return null === Ui || Qi(ii, Ui) && !(0, li.u)(ii.validation) ? ii : await (0, Ri.replaceShaderPack)(ii, Ui, ui) ? Ui : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), ii)
-     }
-     async function Zi(ii) {
-       var ui, Ui;
-       if (!Ii(ii.preset)) return;
-       const ei = null !== (0, li.n)(ii),
-         Gi = ei ? await Xi(ii.preset) : null,
-         vi = await (0, Wi.g)(!0);
-       if ((null === vi || void 0 === vi ? void 0 : vi.preset) !== ii.preset) return;
- ... (21 more removed lines; see GitHub link above)
+         headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
+         ok: 0 === fZ.length,
+         errors: fZ.slice(0, rZ),
+         moreErrors: Math.max(0, fZ.length - rZ),
+         offInStrict: QZ.offInStrict,
+         warnings: QZ.warnings
+       }
+     }
+   },
+   10789: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       D: () => yZ,
+       F: () => pZ,
+       I: () => aZ,
+       J: () => CZ,
+       L: () => gZ,
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L76-L197` → after: `L241-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L241-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/200.js#L241-L253) · [Before (L76-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/200.js#L76-L197)

```diff
-       const Ui = Object.keys(ii.files);
-       return JSON.stringify(ii.manifest) === JSON.stringify(ui.manifest) && Ui.length === Object.keys(ui.files).length && Ui.every((Ui => Object.hasOwn(ui.files, Ui) && ii.files[Ui] === ui.files[Ui]))
-     }
-   },
-   10603: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Ii,
-       d: () => vi
-     });
-     var ei = Ui(8383),
-       Ri = Ui(8378),
-       Wi = Ui(6469);
-     const mi = 33554432,
-       li = 1024,
-       Gi = 65536;
-     async function Ii(ii) {
- ... (106 more removed lines; see GitHub link above)
+       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const gZ = 64,
+       IZ = 512,
+       CZ = 18e5;
+ 
+     function KZ(ZZ) {
+       const fZ = ZZ,
+         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
+       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function vZ(ZZ, fZ) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L199-L201` → after: `L255-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L255-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/200.js#L255-L273) · [Before (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/200.js#L199-L201)

```diff
-         manifest: Ii,
-         files: Di
-       }
+         apiVersion: fZ.apiVersion,
+         name: ZZ.name,
+         author: ZZ.ownerName,
+         description: ZZ.description || null,
+         keepCircleShadows: !0 === fZ.keepCircleShadows
+       }
+     }
+     const uZ = "Bloxdhub",
+       qZ = "https://bloxdhub.com/shaders";
+ 
+     function zZ(ZZ) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+     }
+     const hZ = "Screenshot generation failed.",
+       oZ = "Its screenshots couldn't be generated:";
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L205-L391` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L277-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/200.js#L277-L285) · [Before (L205-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/200.js#L205-L391)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(ii)
-       } catch (Ui) {
-         throw new Wi.e("shaderPack:loadNotUtf8", {
-           path: ui
-         }, {
-           cause: Ui
-         })
-       }
-     }
-   },
-   10652: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       forgetOwnShaderPack: () => Oi,
- ... (171 more removed lines; see GitHub link above)
+       return `shaderPacks/${ZZ}/${fZ}.json`
+     }
+ 
+     function cZ(ZZ, fZ, QZ, aZ) {
+       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+     }
+ 
+     function bZ(ZZ, fZ, QZ, aZ) {
+       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L2)

```diff
- export const ids = [201];
+ export const ids = [201, 209];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L4)

```diff
-   10607: (ii, ui, Ui) => {
+   10884: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L6)

```diff
-       loadPageShaderPackCompiler: () => Qu
+       SHADER_PACK_PRESETS: () => rZ,
+       isShaderPackPreset: () => NZ,
+       loadShaderPackPreset: () => IZ,
+       shippedPresetOf: () => gZ,
+       toStoredPreset: () => CZ,
+       turnOffFailedPreset: () => vZ,
+       withCurrentPreset: () => KZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L8-L44` → after: `L14-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L14-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L14-L63) · [Before (L8-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L8-L44)

```diff
-     var ei = {};
-     Ui.r(ei), Ui.d(ei, {
-       i9: () => Ri,
-       JF: () => Wi,
-       default: () => bi,
-       kui: () => mi,
-       jui: () => li,
-       initSync: () => Mi,
-       We: () => Gi,
-       Rx: () => Ii,
-       nui: () => vi,
-       Vui: () => Si,
-       Uy: () => Pi,
-       Hui: () => Di,
-       Py: () => Zi,
-       Eui: () => Xi
- ... (21 more removed lines; see GitHub link above)
+     var aZ = QZ(10837),
+       sZ = QZ(10893),
+       GZ = QZ(10897),
+       pZ = QZ(1247),
+       yZ = QZ(6268);
+     const rZ = ["low", "high", "ultra"];
+ 
+     function NZ(ZZ) {
+       return rZ.includes(ZZ)
+     }
+ 
+     function gZ(ZZ) {
+       return NZ(ZZ.preset) ? ZZ.preset : void 0
+     }
+     async function IZ(ZZ) {
+       const {
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L46-L151` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L65-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L65-L67) · [Before (L46-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L46-L151)

```diff
-       }
-       get features() {
-         const ii = xi.Sf3I(this.__wbg_ptr);
-         var ui = di(ii[0], ii[1]);
-         return xi.cuLF(ii[0], 4 * ii[1], 4), ui
-       }
-       get hooks() {
-         const ii = xi.zKtM(this.__wbg_ptr);
-         var ui = si(ii[0], ii[1]).slice();
-         return xi.cuLF(ii[0], 1 * ii[1], 1), ui
-       }
-       mapValidationMessage(ii, ui, Ui, ei, Ri) {
-         let Wi, mi;
-         try {
-           const Ii = xi.fZMO(this.__wbg_ptr, ii, ui, Ui, Yi(ei), Yi(Ri));
-           var li = Ii[0],
- ... (90 more removed lines; see GitHub link above)
+       }, null)
+     }
+     async function uZ(ZZ) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L153-L510` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L69) · [Before (L153-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L153-L510)

```diff
-         const Ii = Ei(ii, xi.v8jc),
-           vi = ai,
-           Si = Hi(ui, xi.v8jc),
-           Pi = ai,
-           Di = Ei(Ui, xi.v8jc),
-           Zi = ai,
-           Xi = Hi(ei, xi.v8jc),
-           Qi = ai,
-           zi = function(ii, ui) {
-             const Ui = ui(1 * ii.length, 1) >>> 0;
-             return ki().set(ii, Ui / 1), ai = ii.length, Ui
-           }(Ri, xi.v8jc),
-           Yi = ai,
-           di = xi.BcPO(Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi);
-         var li = di[0],
-           Gi = di[1];
- ... (342 more removed lines; see GitHub link above)
+         return CZ(await IZ(ZZ), null, ZZ)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L512-L606` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L71-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L71-L77) · [Before (L512-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L512-L606)

```diff
-         throw Ui instanceof WebAssembly.RuntimeError && Gu.add(ii), Ui
-       }
-     }
- 
-     function vu(ii) {
-       let ui = lu.get(ii);
-       if (!ui) {
-         let Ui, ei;
-         ui = {
-           JF: (ui, Ui) => Iu(ii, (() => function(ii, ui, Ui) {
-             const ei = ii.JF(ui.map((ii => ii.path)), ui.map((ii => ii.source)), ...Wu(Ui), Ui.aliases.map((ii => ii.name)), Ui.aliases.map((ii => ii.texture)), Ui.aliases.map((ii => ii.kind)));
-             let Ri = !1;
-             try {
-               const ii = ei.validationModuleCodes,
-                 ui = Array.from(ei.validationModuleKeys, ((ui, Ui) => ({
-                   key: (0, uu.h)(ui),
- ... (79 more removed lines; see GitHub link above)
+         return console.error(`Failed to load shader pack preset ${ZZ}`, fZ), null
+       }
+     }
+ 
+     function qZ(ZZ, fZ) {
+       const QZ = Object.keys(ZZ.files);
+       return JSON.stringify(ZZ.manifest) === JSON.stringify(fZ.manifest) && QZ.length === Object.keys(fZ.files).length && QZ.every((QZ => Object.hasOwn(fZ.files, QZ) && ZZ.files[QZ] === fZ.files[QZ]))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L609-L612` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L80) · [Before (L609-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L609-L612)

```diff
-   10624: (ii, ui, Ui) => {
-     ii.exports = Ui.p + "static/media/bloxd_wasm_shader_pack_bg.92262274a643f43ef0ab.wasm"
-   },
-   10615: (ii, ui, Ui) => {
+   10837: (ZZ, fZ, QZ) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L654-L666` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L85-L88) · [Before (L654-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L654-L666)

```diff
-     var ei = Ui(6185);
-     const Ri = 8,
-       Wi = 3,
-       mi = 1,
-       li = 2,
-       Gi = 4,
-       Ii = 8,
-       vi = 16,
-       Si = 32,
-       Pi = 64,
-       Di = 128,
-       Zi = 256,
-       Xi = 512,
+     var aZ = QZ(8604),
+       sZ = QZ(8598),
+       GZ = QZ(6574);
+     const pZ = 33554432,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L668-L688` → after: `L90-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L90-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L90-L197) · [Before (L668-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L668-L688)

```diff
-       zi = 2048,
-       Yi = 16384,
-       di = 32768,
-       si = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", ei.o, ei.k];
- 
-     function Oi(ii) {
-       if (!ii) return 0;
-       const ui = si.indexOf(ii);
-       if (ui <= 0) throw new Error(`"${ii}" is not a shader pack hook function`);
-       return ui
-     }
- 
-     function ti(ii) {
-       if (0 === ii) return null;
-       const ui = si[ii];
-       if (void 0 === ui) throw new Error(`${ii} is not a shader pack hook function id`);
- ... (5 more removed lines; see GitHub link above)
+       rZ = 65536;
+     async function NZ(ZZ) {
+       const fZ = (0, GZ.u)(ZZ);
+       if (fZ) {
+         if (fZ.size > pZ) throw new GZ.e("shaderPack:loadZipTooBig", {
+           megabytes: String(pZ / 1048576)
+         });
+         return async function(ZZ) {
+           return IZ((0, GZ.j)(ZZ, yZ).map((fZ => ({
+             path: fZ.path,
+             read: QZ => (0, GZ.r)(ZZ, fZ, QZ)
+           }))))
+         }(new Uint8Array(await fZ.arrayBuffer()))
+       }
+       return IZ(ZZ.map((ZZ => ({
+         path: (0, GZ.n)(ZZ),
+ ... (92 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L690-L764` → after: `L199-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L199-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L199-L255) · [Before (L690-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L690-L764)

```diff
-         strict: ii >= ui,
-         program: ei.e[ii % ui]
-       }
-     }
- 
-     function qi(ii) {
-       return Number(ii.strict) * ei.e.length + ei.e.indexOf(ii.program)
-     }
- 
-     function gi(ii) {
-       return "" === ii ? [] : ii.split(" ")
-     }
- 
-     function ri(ii) {
-       if (null === ii) return 0;
-       if (ii === ei.o) return Zi;
- ... (59 more removed lines; see GitHub link above)
+         manifest: NZ,
+         files: KZ
+       }
+     }
+ 
+     function CZ(ZZ, fZ) {
+       try {
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(ZZ)
+       } catch (QZ) {
+         throw new GZ.e("shaderPack:loadNotUtf8", {
+           path: fZ
+         }, {
+           cause: QZ
+         })
+ ... (41 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L766` → after: `L257-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L257-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/201.js#L257-L391) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/201.js#L766)

```diff
-       }))
+       }
+     }
+ 
+     function vZ(ZZ) {
+       return Object.keys(ZZ.files).map((fZ => ({
+         path: fZ,
+         source: ZZ.files[fZ]
+       })))
+     }
+     let uZ = Promise.resolve();
+ 
+     function qZ(ZZ) {
+       const fZ = uZ.then(ZZ);
+       return uZ = fZ.catch((() => {})), fZ
+     }
+ 
+ ... (119 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [202, 301];
+ export const ids = [202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L4)

```diff
-   41544: (ii, ui, Ui) => {
+   10843: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => Wi,
-       reportCappedWasmFailure: () => Gi,
-       reportUncappedWasmFailure: () => li,
-       reportWasmCrash: () => Ri,
-       reportWasmFailure: () => mi
+       loadPageShaderPackCompiler: () => vf
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L12-L15` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L8-L111) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L12-L15)

```diff
-     var ei = Ui(2396);
- 
-     function Ri(ii) {
-       (0, ei.reportClientError)("wasm_load", ii.message, ii.code)
+     var aZ = {};
+     QZ.r(aZ), QZ.d(aZ, {
+       i_: () => sZ,
+       bY: () => GZ,
+       default: () => TZ,
+       gfZ: () => pZ,
+       IfZ: () => yZ,
+       initSync: () => FZ,
+       XQ: () => rZ,
+       EY: () => NZ,
+       CfZ: () => gZ,
+       KfZ: () => IZ,
+       Lk: () => CZ,
+       vfZ: () => KZ,
+       GV: () => vZ,
+       ufZ: () => uZ
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L19-L22` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L114-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L114-L131) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L19-L22)

```diff
-     function mi(ii, ui, Ui, Ri) {
-       (0, ei.reportClientError)(ii, ui, Ui, !1, ei.MAX_ERRORS_PER_VISIT, {
-         context: Ri
-       })
+     function GZ(ZZ, fZ, QZ, aZ, GZ, pZ, yZ) {
+       const rZ = EZ(ZZ, DZ.hd2T),
+         NZ = YZ,
+         gZ = EZ(fZ, DZ.hd2T),
+         IZ = YZ,
+         CZ = EZ(QZ, DZ.hd2T),
+         KZ = YZ,
+         vZ = dZ(aZ, DZ.hd2T),
+         uZ = YZ,
+         qZ = EZ(GZ, DZ.hd2T),
+         zZ = YZ,
+         hZ = EZ(pZ, DZ.hd2T),
+         oZ = YZ,
+         nZ = EZ(yZ, DZ.hd2T),
+         JZ = YZ,
+         cZ = DZ.vghp(rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L25-L28` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L134-L137) · [Before (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L25-L28)

```diff
-     function li(ii, ui, Ui, Ri) {
-       (0, ei.reportClientError)(ii, ui, Ui, !1, 1 / 0, {
-         context: Ri
-       })
+     function pZ() {
+       const ZZ = DZ.g4kc();
+       var fZ = oZ(ZZ[0], ZZ[1]);
+       return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L31-L34` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L140-L143) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L31-L34)

```diff
-     function Gi(ii, ui, Ui, Ri) {
-       (0, ei.reportClientError)(ii, ui, Ui, !1, Wi, {
-         context: Ri
-       })
+     function yZ() {
+       const ZZ = DZ.wi9s();
+       var fZ = oZ(ZZ[0], ZZ[1]);
+       return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L47` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L147) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L47)

```diff
-       return mi()('(()=>{var ii={d:(ui,Ui)=>{for(var ei in Ui)ii.o(Ui,ei)&&!ii.o(ui,ei)&&Object.defineProperty(ui,ei,{enumerable:!0,get:Ui[ei]})},o:(ii,ui)=>Object.prototype.hasOwnProperty.call(ii,ui),r:ii=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(i … [truncated]
+       DZ.yawk()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L54-L61` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L150-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L150-L173) · [Before (L54-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L54-L61)

```diff
-     function Pi() {
-       return Si ??= (async () => (0, Ii.e)((() => (0, Gi.E)(new URL(new URL(new Ui.U(Ui(41575)).href, globalThis.location?.href).href), (0, vi.d)("bloxd_wasm_textures", "optional")))))().catch((ii => {
-         throw function(ii, ui) {
-           return new Error(`${ii}: ${ui instanceof Error?`${ui.name}: ${ui.message}`:String(ui)}`, {
-             cause: ui
-           })
-         }((0, Gi.M)(ii), ii)
-       })), Si
+     function NZ(ZZ, fZ, QZ, aZ, sZ) {
+       let GZ, pZ;
+       try {
+         const NZ = EZ(ZZ, DZ.hd2T),
+           gZ = YZ,
+           IZ = dZ(fZ, DZ.hd2T),
+           CZ = YZ,
+           KZ = EZ(QZ, DZ.hd2T),
+           vZ = YZ,
+           uZ = dZ(aZ, DZ.hd2T),
+           qZ = YZ,
+           zZ = function(ZZ, fZ) {
+             const QZ = fZ(1 * ZZ.length, 1) >>> 0;
+             return LZ().set(ZZ, QZ / 1), YZ = ZZ.length, QZ
+           }(sZ, DZ.hd2T),
+           hZ = YZ,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L69` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L177-L183) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       let ZZ, fZ;
+       try {
+         const QZ = DZ.SMQH();
+         return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
+       } finally {
+         DZ.NNxW(ZZ, fZ, 1)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L76` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L187-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L187-L196) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L76)

```diff
-       return "" === ii ? [] : ii.split("\0")
+       let fZ, QZ;
+       try {
+         const GZ = DZ.sd7Y(ZZ);
+         var aZ = GZ[0],
+           sZ = GZ[1];
+         if (GZ[3]) throw aZ = 0, sZ = 0, tZ(GZ[2]);
+         return fZ = aZ, QZ = sZ, bZ(aZ, sZ)
+       } finally {
+         DZ.NNxW(fZ, QZ, 1)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L79-L81` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L199-L200) · [Before (L79-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L79-L81)

```diff
-     function si(ii) {
-       if ("" !== ii)
-         for (const ui of ii.split("\n")) console.error(ui)
+     function CZ() {
+       return DZ.nEFH() >>> 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L84-L129` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L203-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L203-L210) · [Before (L84-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L84-L129)

```diff
-     function Oi(ii, ui) {
-       return async function(ii, ui) {
-         const Ui = Object.keys(ii),
-           ei = [],
-           Ri = new Map,
-           Wi = new Uint32Array(Ui.length);
-         for (const [mi, li] of Ui.entries()) {
-           const {
-             url: ui
-           } = ii[li];
-           Ri.has(ui) || (Ri.set(ui, ei.length), ei.push(ui)), Wi[mi] = Ri.get(ui)
-         }
-         return {
-           sources: await ui(ei),
-           names: Ui.join("\0"),
-           sourceOfName: Wi
- ... (30 more removed lines; see GitHub link above)
+     function KZ() {
+       let ZZ, fZ;
+       try {
+         const QZ = DZ.vU6e();
+         return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
+       } finally {
+         DZ.NNxW(ZZ, fZ, 1)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L133-L134` → after: `L214-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L214-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L214-L227) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L133-L134)

```diff
-       const Ui = Qi.n.from(ii, ui ? Qi.k.Optional : Qi.k.Error);
-       return Ui.code !== Qi.k.Fetch && Ui.code !== Qi.k.Error && (0, Zi.g)(Ui.message), Ui
+       let QZ, aZ;
+       try {
+         const pZ = EZ(ZZ, DZ.hd2T),
+           yZ = YZ,
+           rZ = dZ(fZ, DZ.hd2T),
+           NZ = YZ,
+           gZ = DZ.Pw3l(pZ, yZ, rZ, NZ);
+         var sZ = gZ[0],
+           GZ = gZ[1];
+         if (gZ[3]) throw sZ = 0, GZ = 0, tZ(gZ[2]);
+         return QZ = sZ, aZ = GZ, bZ(sZ, GZ)
+       } finally {
+         DZ.NNxW(QZ, aZ, 1)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L138-L144` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L231-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L231-L239) · [Before (L138-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L138-L144)

```diff
-       return ii.message ? new Error(`the texture worker failed: ${ii.message}`) : new Qi.n(Qi.k.Load, "the texture worker failed to start")
-     }
-     class qi {
-       constructor(ii) {
-         this.worker = ii, this.failure = void 0, this.abandonStep = null, ii.addEventListener("error", (ii => {
-           ii.preventDefault(), this.failure ??= Ti(ii)
-         }))
+       let fZ, QZ;
+       try {
+         const GZ = DZ.BPAW(hZ(ZZ));
+         var aZ = GZ[0],
+           sZ = GZ[1];
+         if (GZ[3]) throw aZ = 0, sZ = 0, tZ(GZ[2]);
+         return fZ = aZ, QZ = sZ, bZ(aZ, sZ)
+       } finally {
+         DZ.NNxW(fZ, QZ, 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L146-L185` → after: `L241-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L241-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L241-L268) · [Before (L146-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L146-L185)

```diff
-       static async generateRequired(ii, ui, Ui, Wi) {
-         let mi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qi.e,
-           Gi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const Ii = function() {
-           if (Xi()) return "this browser has no WebAssembly";
-           const ii = (0, Di.m)();
-           return "compile" === ii || "instantiate" === ii ? `the core wasm didn't load here (${(0,Di.d)()})` : null
-         }();
-         if (null !== Ii) throw ti(new Qi.n(Qi.k.Load, Ii), !1);
-         let vi;
-         const Si = new AbortController;
-         try {
-           vi = new qi(function() {
-             try {
-               return new li
-             } catch (ii) {
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function qZ() {
+       return {
+         __proto__: null,
+         knYh: {
+           __proto__: null,
+           DQIe: function(ZZ, fZ) {
+             return hZ(Error(bZ(ZZ, fZ)))
+           },
+           m6Yu: function(ZZ) {
+             return null === eZ(ZZ)
+           },
+           yQgP: function(ZZ) {
+             return "string" === typeof eZ(ZZ)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L187-L204` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L270-L273) · [Before (L187-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L187-L204)

```diff
-                 for (const Di in ii) {
-                   const ui = ii[Di];
-                   mi.push(Wi(Di));
-                   const Ui = (ui.transTex ? 1 : 0) | (ui.lP ? 2 : 0) | (ui.particlesIgnoreBlack ? 4 : 0),
-                     ei = "string" === typeof ui.itemTexture ? Wi(ui.itemTexture) : 4294967295,
-                     Ri = `${Ui},${ei}`,
-                     Si = ui.textureInfo,
-                     Pi = Gi.get(Si);
-                   if ((null === Pi || void 0 === Pi ? void 0 : Pi.fields) !== Ri)
-                     if (Gi.set(Si, {
-                         entry: vi++,
-                         fields: Ri
-                       }), mi.push(1, Ui, ei), "string" === typeof Si) mi.push(1, Wi(Si));
-                     else if (Array.isArray(Si)) {
-                     mi.push(3, Si.length);
-                     for (const ii of Si) "string" === typeof ii ? mi.push(0, Wi(ii)) : "number" === typeof ii ? (mi.push(2, li.length), li.push(ii)) : (mi.push(1), Ii(ii, Di))
- ... (2 more removed lines; see GitHub link above)
+                 for (; pZ < aZ; pZ++) {
+                   const fZ = ZZ.charCodeAt(pZ);
+                   if (fZ > 127) break;
+                   GZ[sZ + pZ] = fZ
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L206-L214` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L275-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L275-L278) · [Before (L206-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L206-L214)

```diff
-                 const Si = [];
-                 for (const Di in ui) Si.push(Wi(Di), ui[Di]);
-                 const Pi = new Uint32Array(Ui.map(Wi));
-                 return {
-                   strings: ei.join("\0"),
-                   blocks: new Uint32Array(mi),
-                   numbers: new Float64Array(li),
-                   index: new Uint32Array(Si),
-                   armour: Pi
+                 if (pZ !== aZ) {
+                   0 !== pZ && (ZZ = ZZ.slice(pZ)), sZ = QZ(sZ, aZ, aZ = pZ + 3 * ZZ.length, 1) >>> 0;
+                   const fZ = LZ().subarray(sZ + pZ, sZ + aZ);
+                   pZ += UZ.encodeInto(ZZ, fZ).written, sZ = QZ(sZ, aZ, pZ, 1) >>> 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L216-L255` → after: `L280-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L280-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L280-L301) · [Before (L216-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L216-L255)

```diff
-               }(ii, ui, ei.c.map(Ri.c));
-               return {
-                 inputs: Wi,
-                 sources: await Oi(Ui, Si.signal)
-               }
-             })(),
-             [Zi, {
-               inputs: Xi,
-               sources: Yi
-             }] = await Promise.all([Ii, Di]),
-             di = [Xi.blocks.buffer, Xi.numbers.buffer, Xi.index.buffer, Xi.armour.buffer, Yi.sourceOfName.buffer];
-           for (const ii of Yi.sources) di.push(ii.buffer);
-           const ti = [],
-             {
-               assets: Ti,
-               layerCap: gi,
- ... (24 more removed lines; see GitHub link above)
+                 return YZ = pZ, sZ
+               }(aZ, DZ.hd2T, DZ.iDBc),
+               pZ = YZ;
+             cZ().setInt32(ZZ + 4, pZ, !0), cZ().setInt32(ZZ + 0, GZ, !0)
+           },
+           N6b4: function(ZZ, fZ) {
+             throw new Error(bZ(ZZ, fZ))
+           },
+           we9L: function(ZZ, fZ) {
+             return eZ(ZZ).charCodeAt(fZ >>> 0)
+           },
+           nPl8: function(ZZ, fZ) {
+             console.error(bZ(ZZ, fZ))
+           },
+           t0bK: function(ZZ) {
+             return eZ(ZZ).length
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L262-L336` → after: `L305-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L305-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L305-L315) · [Before (L262-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L262-L336)

```diff
-       async generateOptional() {
-         let ii;
-         try {
-           ii = await this.request({
-             type: "optional"
-           }, [])
-         } catch (ui) {
-           throw ti(ui, !0)
-         } finally {
-           this.terminate()
-         }
-         return si(ii.warnings),
-           function(ii) {
-             let {
-               blocks: ui,
-               counts: Ui,
- ... (59 more removed lines; see GitHub link above)
+     }
+     Symbol.dispose && (sZ.prototype[Symbol.dispose] = sZ.prototype.free);
+     const zZ = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((ZZ => DZ.jXxS(ZZ, 1)));
+ 
+     function hZ(ZZ) {
+       XZ === MZ.length && MZ.push(MZ.length + 1);
+       const fZ = XZ;
+       return XZ = MZ[fZ], MZ[fZ] = ZZ, fZ
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L340` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L319-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L319-L323) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L340)

```diff
-       return ui > 0 ? `${ii}, its module's memory ${Math.round(ui/2**20)} MiB` : ii
+       ZZ >>>= 0;
+       const QZ = cZ(),
+         aZ = [];
+       for (let sZ = ZZ; sZ < ZZ + 4 * fZ; sZ += 4) aZ.push(tZ(QZ.getUint32(sZ, !0)));
+       return aZ
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L352-L353` → after: `L326-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L326-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L326-L349) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L352-L353)

```diff
-     function Wi(ii) {
-       return (ii / Ri).toFixed(1)
+     function nZ(ZZ, fZ) {
+       return ZZ >>>= 0, LZ().subarray(ZZ / 1, ZZ / 1 + fZ)
+     }
+     let JZ = null;
+ 
+     function cZ() {
+       return null !== JZ && JZ.buffer === DZ.memory.buffer || (JZ = new DataView(DZ.memory.buffer)), JZ
+     }
+ 
+     function bZ(ZZ, fZ) {
+       return function(ZZ, fZ) {
+         PZ += fZ, PZ >= HZ && (iZ = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), iZ.decode(), PZ = fZ);
+         return iZ.decode(LZ().subarray(ZZ, ZZ + fZ))
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L366-L368` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L353-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L353-L368) · [Before (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L366-L368)

```diff
-       if (ii instanceof WebAssembly.RuntimeError) return !0;
-       const ui = ii instanceof Error ? ii.stack : void 0;
-       return "string" === typeof ui && Ri.test(ui)
+       return MZ[ZZ]
+     }
+     let MZ = new Array(1024).fill(void 0);
+     MZ.push(void 0, null, !0, !1);
+     let XZ = MZ.length;
+ 
+     function dZ(ZZ, fZ) {
+       const QZ = fZ(4 * ZZ.length, 4) >>> 0;
+       return (null !== WZ && 0 !== WZ.byteLength || (WZ = new Uint32Array(DZ.memory.buffer)), WZ).set(ZZ, QZ / 4), YZ = ZZ.length, QZ
+     }
+ 
+     function EZ(ZZ, fZ) {
+       const QZ = fZ(4 * ZZ.length, 4) >>> 0,
+         aZ = cZ();
+       for (let sZ = 0; sZ < ZZ.length; sZ++) aZ.setUint32(QZ + 4 * sZ, hZ(ZZ[sZ]), !0);
+       return YZ = ZZ.length, QZ
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L373-L380` → after: `L372-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L372-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L372-L389) · [Before (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L373-L380)

```diff
-       var ui;
-       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(ii instanceof Error) || !mi.test(ii.message)) return {};
-       if (!("detached" in Ui)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, ei.U)(null === (ui = (0, ei.N)(Ui, "detached")) || void 0 === ui ? void 0 : ui.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       const fZ = eZ(ZZ);
+       return function(ZZ) {
+         ZZ < 1028 || (MZ[ZZ] = XZ, XZ = ZZ)
+       }(ZZ), fZ
+     }
+     let iZ = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     iZ.decode();
+     const HZ = 2146435072;
+     let PZ = 0;
+     const UZ = new TextEncoder;
+     "encodeInto" in UZ || (UZ.encodeInto = function(ZZ, fZ) {
+       const QZ = UZ.encode(ZZ);
+       return fZ.set(QZ), {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L386-L396` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L399-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L399-L405) · [Before (L386-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L386-L396)

```diff
-       let ui = "[object Object]";
-       try {
-         ui = String(ii)
-       } catch {}
-       if ("[object Object]" !== ui) return ui;
-       try {
-         var Ui, ei;
-         return null !== (Ui = null === (ei = JSON.stringify(ii)) || void 0 === ei ? void 0 : ei.slice(0, Gi)) && void 0 !== Ui ? Ui : ui
-       } catch {
-         return ui
-       }
+       if (void 0 !== DZ) return DZ;
+       void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
+         module: ZZ
+       } = ZZ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const fZ = qZ();
+       ZZ instanceof WebAssembly.Module || (ZZ = new WebAssembly.Module(ZZ));
+       return OZ(new WebAssembly.Instance(ZZ, fZ), ZZ)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L398-L406` → after: `L407-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L407-L421) · [Before (L398-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L398-L406)

```diff
-   },
-   41539: ii => {
-     ii.exports = function(ii, ui, Ui, ei) {
-       var Ri = self || window;
-       try {
-         try {
-           var Wi;
-           try {
-             Wi = new Ri.Blob([ii])
+     async function TZ(ZZ) {
+       if (void 0 !== DZ) return DZ;
+       void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
+         module_or_path: ZZ
+       } = ZZ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const fZ = qZ();
+       ("string" === typeof ZZ || "function" === typeof Request && ZZ instanceof Request || "function" === typeof URL && ZZ instanceof URL) && (ZZ = fetch(ZZ));
+       const {
+         instance: QZ,
+         module: aZ
+       } = await async function(ZZ, fZ) {
+         if ("function" === typeof Response && ZZ instanceof Response) {
+           if (!ZZ.ok) throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching '${ZZ.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(ZZ, fZ)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L408` → after: `L423-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L423-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L423-L432) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L408)

```diff
-             (Wi = new(Ri.BlobBuilder || Ri.WebKitBlobBuilder || Ri.MozBlobBuilder || Ri.MSBlobBuilder)).append(ii), Wi = Wi.getBlob()
+             if (! function(ZZ) {
+                 switch (ZZ) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+               }(ZZ.type) || "application/wasm" === ZZ.headers.get("Content-Type")) throw QZ;
+             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", QZ)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L410-L415` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L434-L441) · [Before (L410-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L410-L415)

```diff
-           var mi = Ri.URL || Ri.webkitURL,
-             li = mi.createObjectURL(Wi),
-             Gi = new Ri[ui](li, Ui);
-           return mi.revokeObjectURL(li), Gi
-         } catch (Ii) {
-           return new Ri[ui]("data:application/javascript,".concat(encodeURIComponent(ii)), Ui)
+           const aZ = await ZZ.arrayBuffer();
+           return await WebAssembly.instantiate(aZ, fZ)
+         } {
+           const QZ = await WebAssembly.instantiate(ZZ, fZ);
+           return QZ instanceof WebAssembly.Instance ? {
+             instance: QZ,
+             module: ZZ
+           } : QZ
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L417-L419` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L443-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L443-L453) · [Before (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L417-L419)

```diff
-       } catch (Ii) {
-         if (!ei) throw Error("Inline worker is not supported");
-         return new Ri[ui](ei, Ui)
+       }(await ZZ, fZ);
+       return OZ(QZ, aZ)
+     }
+     var RZ = QZ(3420),
+       mZ = QZ(10848);
+     class lZ extends Error {
+       stage;
+       constructor(ZZ, fZ) {
+         super((0, RZ.r)(ZZ, fZ), {
+           cause: fZ
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ZZ
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L422-L434` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L456-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L456-L457) · [Before (L422-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L422-L434)

```diff
-   },
-   41575: (ii, ui, Ui) => {
-     ii.exports = Ui.p + "static/media/bloxd_wasm_textures_bg.3566500a95e08112fddb.wasm"
-   },
-   41566: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Gi,
-       f: () => Ii,
-       h: () => vi,
-       j: () => Wi
-     });
-     var ei = Ui(3409);
-     let Ri = null;
+     let xZ = null,
+       wZ = null;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L437-L443` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L460-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L460-L465) · [Before (L437-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L437-L443)

```diff
-       if (null === Ri) {
-         const ii = (0, ei.j)((ii => {
-           ii()
-         }));
-         Ri = {
-           core: ii,
-           optional: ii
+       return xZ ? Promise.resolve(xZ) : (wZ || (wZ = async function() {
+         let ZZ;
+         try {
+           ZZ = await (0, RZ.u)(new QZ.U(QZ(10853)), (0, mZ.e)("bloxd_wasm_shader_pack", "optional"))
+         } catch (fZ) {
+           throw new lZ((0, RZ.w)(fZ), fZ)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L445` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L467-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L467-L477) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L445)

```diff
-       }
+         try {
+           await TZ({
+             module_or_path: ZZ
+           })
+         } catch (fZ) {
+           throw new lZ("instantiate", fZ)
+         }
+         return xZ = aZ, xZ
+       }(), wZ.then(void 0, (() => {
+         wZ = null
+       }))), wZ)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L449-L454` → after: `L482-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L482-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L482-L492) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L449-L454)

```diff
-       return (0, ei.j)((ui => {
-         const Ui = () => {
-           ui()
-         };
-         (0, ei.s)(ii, Ui, Ui)
-       }))
+       let [fZ, QZ, aZ, sZ] = ZZ;
+       const GZ = {
+         file: fZ,
+         line: QZ,
+         message: aZ
+       };
+       return sZ && (GZ.variants = sZ.map(BZ.g)), GZ
+     }
+ 
+     function ff(ZZ) {
+       return JSON.parse(ZZ).map(Zf)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L458-L468` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L496-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L496-L497) · [Before (L458-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L458-L468)

```diff
-       return (0, ei.j)(((Ui, Ri) => {
-         const Wi = () => {
-           let ii;
-           try {
-             ii = ui()
-           } catch (Wi) {
-             return void Ri(Wi)
-           }(0, ei.s)(ii, Ui, Ri)
-         };
-         (0, ei.s)(ii, Wi, Wi)
-       }))
+       if (!Number.isInteger(ZZ) || ZZ < 0 || ZZ > 4294967295) throw new Error(`${fZ} ${ZZ} is not a whole number from 0 to 4294967295`);
+       return ZZ
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L472-L474` → after: `L501-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L501-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L501-L513) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L472-L474)

```diff
-       if (null === Ri) return ii();
-       const ui = li(Ri.core, ii);
-       return Ri.core = mi(ui), ui
+       return [ZZ.named.map((ZZ => ZZ.name)), Uint32Array.from(ZZ.named, (ZZ => Qf(ZZ.id, "Texture ID")))]
+     }
+     const sf = new WeakMap;
+     const Gf = new WeakMap,
+       pf = new WeakSet;
+ 
+     function yf(ZZ, fZ) {
+       if (pf.has(ZZ)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return fZ()
+       } catch (QZ) {
+         throw QZ instanceof WebAssembly.RuntimeError && pf.add(ZZ), QZ
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L478-L492` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L517-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L517-L536) · [Before (L478-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L478-L492)

```diff
-       if (null === Ri) return ii();
-       const ui = Ri.optional,
-         Ui = li((0, ei.j)((ii => {
-           const Ui = () => {
-               ii()
-             },
-             Wi = () => {
-               (0, ei.s)((0, ei.j)((ii => {
-                 const ui = () => {
-                   const Ui = Ri?.core;
-                   if (void 0 === Ui) return void ii();
-                   const Wi = () => {
-                     Ri?.core === Ui ? ii() : ui()
-                   };
-                   (0, ei.s)(Ui, Wi, Wi)
+       let fZ = Gf.get(ZZ);
+       if (!fZ) {
+         let QZ, aZ;
+         fZ = {
+           bY: (fZ, QZ) => yf(ZZ, (() => function(ZZ, fZ, QZ) {
+             const aZ = ZZ.bY(fZ.map((ZZ => ZZ.path)), fZ.map((ZZ => ZZ.source)), ...af(QZ), QZ.aliases.map((ZZ => ZZ.name)), QZ.aliases.map((ZZ => ZZ.texture)), QZ.aliases.map((ZZ => ZZ.kind)));
+             let sZ = !1;
+             try {
+               const ZZ = aZ.validationModuleCodes,
+                 fZ = Array.from(aZ.validationModuleKeys, ((fZ, QZ) => ({
+                   key: (0, BZ.g)(fZ),
+                   code: ZZ[QZ]
+                 }))),
+                 QZ = {
+                   errors: ff(aZ.qfZ),
+                   offInStrict: ff(aZ.zfZ),
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L494-L499` → after: `L538-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L538-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L538-L579) · [Before (L494-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L494-L499)

```diff
-                 ui()
-               })), Ui, Ui)
-             };
-           (0, ei.s)(ui, Wi, Wi)
-         })), ii);
-       return Ri.optional = mi(Ui), Ui
+               return fZ.forEach(((ZZ, fZ) => {
+                 sf.set(ZZ, {
+                   pack: aZ,
+                   index: fZ
+                 })
+               })), sZ = fZ.length > 0, QZ
+             } finally {
+               sZ || aZ.free()
+             }
+           }(ZZ, fZ, QZ))),
+           mapValidationMessage: (fZ, QZ) => {
+             const aZ = sf.get(fZ);
+             if (!aZ) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return Zf(JSON.parse(yf(ZZ, (() => aZ.pack.mapValidationMessage(aZ.index, QZ.lineNum, QZ.linePos, QZ.message, QZ.type)))))
+           },
+           EY: fZ => yf(ZZ, (() => function(ZZ, fZ) {
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L503` → after: `L588-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L588-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L588-L606) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L503)

```diff
-       return null !== Ri
+       return Kf ??= async function() {
+         if ("undefined" === typeof WebAssembly) return uf("unsupported", "This browser has no WebAssembly"), null;
+         const ZZ = (0, If.e)().then((() => !0), (ZZ => (console.error("Could not load the shader pack textures, so shader packs can't run", ZZ), !1)));
+         try {
+           await (0, gf.m)();
+           const fZ = await async function() {
+             let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jZ;
+             return rf(await ZZ())
+           }();
+           return await ZZ ? fZ : null
+         } catch (fZ) {
+           const ZZ = fZ instanceof Error ? fZ.message : String(fZ);
+           return uf(Nf.d[fZ instanceof lZ ? fZ.stage : "instantiate"], ZZ), null
+         }
+       }(), Kf
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L506` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L609-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L609-L612) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L506)

```diff
-   10615: (ii, ui, Ui) => {
+   10853: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ.p + "static/media/bloxd_wasm_shader_pack_bg.97a2626a597458b2ece6.wasm"
+   },
+   10848: (ZZ, fZ, QZ) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L508` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L614) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L508)

```diff
-       d: () => mi
+       e: () => pZ
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L510` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L616) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L510)

```diff
-     var ei = Ui(3395);
+     var aZ = QZ(3420);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L512-L523` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L618-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L618-L629) · [Before (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L512-L523)

```diff
-       bloxd_wasm: () => "7273cec2333aa5aa6a83d9b3e8a837fd0198183210cd84b1fc4fccc4ac29b3b9",
-       bloxd_wasm_client: () => "64c6e5da8987777f7fc71323a390b1fef12004cbc1eeaded25bb2c1325cb0a5a",
-       bloxd_wasm_workers: () => "1a3bab9ae7bb68c71e3c0754935268a6b245ebd328fea2af324f30e8f74fc0b2",
-       bloxd_wasm_models: () => "930e058839bef5b3119dca1d77fce7d3d396f8d107e18cc6c55184d468b11a9e",
-       bloxd_wasm_webgpu: () => "0d599a89ab41b5baada28e683a6c05b4bec0702d22b24b47a579af57d66b6639",
-       bloxd_wasm_webgl: () => "66902d6ffb10d3b11604eb175f45f8ad2bc23b3e119dfeab05a79e6e332252d6",
-       bloxd_wasm_webgl1: () => "397fd6225c6c62442e3f510e4fcd7936146b3ae83262e43283c4e7a6b0c3cdd3",
-       bloxd_wasm_replay: () => "e603c0d6cb51791e5f75d506c5f79d16a2b2513b1f7a77d41e50f4c653b50da1",
-       bloxd_wasm_recorder: () => "bf615129b4c10c8f0b091bdfea7461fac8390cafcf96c45ed5f6a149849d7020",
-       bloxd_wasm_anim: () => "3177526810935da3a50e9464e9f1f723ac4d5be4530adabc25af1090bf6ac5d1",
-       bloxd_wasm_textures: () => "86b24501934a25475b54d0f3eddb5db82679b1a4a08304aac8c9ed453d4d9be4",
-       bloxd_wasm_shader_pack: () => "c866b4a7080533042d4fb394e4aac1c3ebbf41d90bba7ce15b0a45599858ffd3"
+       bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
+       bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
+       bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
+       bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
+       bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
+       bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
+       bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
+       bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
+       bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
+       bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
+       bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
+       bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L525` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L631) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L525)

```diff
-     var Wi = Ui(7858);
+     var GZ = QZ(8099);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L532` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L638) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L532)

```diff
-           (0, Wi.l)(ii, ui)
+           (0, GZ.p)(ZZ, fZ)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L535` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L641) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L535)

```diff
-           (0, Wi.l)(ii, "reload")
+           (0, GZ.p)(ZZ, "reload")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L538` → after: `L644-L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L644-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/202.js#L644-L766) · [Before (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/202.js#L538)

```diff
-       throw new ei.g(`${ii} has no release digest, so this build refuses it`)
+       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
+     }
+   },
+   10866: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => LZ,
+       d: () => eZ,
+       e: () => AZ,
+       g: () => bZ
+     });
+     var aZ = QZ(6282);
+     const sZ = 8,
+       GZ = 3,
+       pZ = 1,
+       yZ = 2,
+       rZ = 4,
+ ... (107 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203];
+ export const ids = [203, 302];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L10) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L7)

```diff
-   44031: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => li,
-       c: () => Gi
+   42041: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       CAPPED_COUNTS_VISIT_CAP: () => GZ,
+       reportCappedWasmFailure: () => rZ,
+       reportUncappedWasmFailure: () => yZ,
+       reportWasmCrash: () => sZ,
+       reportWasmFailure: () => pZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L9-L12)

```diff
-     var ei = Ui(41566),
-       Ri = Ui(44040),
-       Wi = Ui(6256),
-       mi = Ui(3144);
+     var aZ = QZ(2379);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L14-L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L14-L15)

```diff
-     function li() {
-       (0, mi.i)() && (0, ei.j)()
+     function sZ(ZZ) {
+       (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L19-L22) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L18-L19)

```diff
-     function Gi() {
-       (0, Wi.i)() && (0, Ri.h)()
+     function pZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
+         context: sZ
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L24-L27) · [Before (L21-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L21-L36)

```diff
-   },
-   44055: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Ii,
-       f: () => vi
-     });
-     var ei = Ui(44058),
-       Ri = Ui(44012),
-       Wi = Ui(7160),
-       mi = Ui(1004),
-       li = Ui(41820),
-       Gi = Ui(44031);
-     async function Ii(ii, ui) {
-       return await Promise.all([(0, Wi.g)(void 0, !0), (0, mi.i)()]), (0, Gi.b)(), (0, Gi.c)(), (0, ei.o)(ii, Ri.f, {
-         ...ui,
-         memoryMaximumBytes: (0, li.r)()
+ 
+     function yZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
+         context: sZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L30-L34) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L39-L40)

```diff
-     async function vi() {
-       return await (0, Wi.g)(void 0, !0), (0, ei.s)((0, li.r)())
+ 
+     function rZ(ZZ, fZ, QZ, sZ) {
+       (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
+         context: sZ
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L37-L39) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L43-L58)

```diff
-   44023: (ii, ui, Ui) => {
-     ii.exports = Ui.p + "static/media/bloxd_wasm_models_bg.50779b3ddf4f24531d13.wasm"
-   },
-   44017: (ii, ui, Ui) => {
-     ii.exports = Ui.p + "static/media/bloxd_wasm_workers_bg.a41c7372a067cf488859.wasm"
-   },
-   44058: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => zi,
-       e: () => Oi,
-       f: () => gi,
-       i: () => Xi,
-       k: () => Ti,
-       o: () => Qi,
-       p: () => Yi,
-       s: () => si
+   42024: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       WasmTextureWorker: () => AZ
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L60-L76` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L41-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L41-L44) · [Before (L60-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L60-L76)

```diff
-     var ei = Ui(3390),
-       Ri = Ui(3409),
-       Wi = Ui(41566),
-       mi = Ui(10615),
-       li = Ui(7858),
-       Gi = Ui(44040);
-     let Ii = null,
-       vi = !1;
-     const Si = new Map,
-       Pi = new Map;
-     let Di = null;
- 
-     function Zi(ii) {
-       const ui = ui => ii.filter((ii => Si.get(ii)?.state === ui)).length,
-         Ui = ui("compiled");
-       return Ui > 0 && Ui === ii.length ? "compiled" : Ui + ui("compiling") > 0 ? "compiling" : "none"
- ... (1 more removed lines; see GitHub link above)
+     var aZ = QZ(461),
+       sZ = QZ(6602),
+       GZ = QZ(42033),
+       pZ = QZ.n(GZ);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L79-L87` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L47) · [Before (L79-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L79-L87)

```diff
-       return Di ?? Zi([...Si.keys()])
-     }
- 
-     function Qi(ii, ui, Ui) {
-       if (null === Ii) Ii = ti(ii, ui, Ui?.memoryMaximumBytes);
-       else if (function(ii, ui, Ui) {
-           ui !== ii.build ? console.warn(`Bloxd wasm: ${ui.name} was asked for after ${ii.build.name} started loading, which this thread keeps`) : Ui.name !== ii.workers.name && console.warn(`Bloxd wasm: ${Ui.name} was asked for workers after ${ii.workers.name}, which this thread … [truncated]
-         }(Ii, ii, ui), Ii.recycled && null !== Ii.OS.compiled) return Ii = di(Ii.build, Ii.workers, Ii.OS.compiled, Ui?.memoryMaximumBytes ?? Ii.memoryMaximumBytes), Ii.loaded;
-       return Ui?.reloadFailedDownload && !vi && (0, ei.Y)() && (vi = !0, Ii = ti(Ii.build, Ii.workers, Ii.memoryMaximumBytes)), Ii.loaded
+       return pZ()('(()=>{var ZZ={d:(fZ,QZ)=>{for(var aZ in QZ)ZZ.o(QZ,aZ)&&!ZZ.o(fZ,aZ)&&Object.defineProperty(fZ,aZ,{enumerable:!0,get:QZ[aZ]})},o:(ZZ,fZ)=>Object.prototype.hasOwnProperty.call(ZZ,fZ),r:ZZ=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(Z … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L91` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L55-L61) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L91)

```diff
-       return null !== Ii && !Ii.recycled && null !== Ii.OS.compiled && "ready" === (0, ei.u)() && (0, ei.g)() === Ii.build && "function" === typeof Ii.build.bindings.ZD
+       return IZ ??= (async () => (0, NZ.d)((() => (0, rZ.u)(new URL(new URL(new QZ.U(QZ(42068)).href, globalThis.location?.href).href), (0, gZ.e)("bloxd_wasm_textures", "optional")))))().catch((ZZ => {
+         throw function(ZZ, fZ) {
+           return new Error(`${ZZ}: ${fZ instanceof Error?`${fZ.name}: ${fZ.message}`:String(fZ)}`, {
+             cause: fZ
+           })
+         }((0, rZ.w)(ZZ), ZZ)
+       })), IZ
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L95-L101` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L69) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L95-L101)

```diff
-       return !(null === Ii || !zi()) && (Ii.build.bindings.ZD(), (0, ei._)(), Pi.clear(), Ii = {
-         ...Ii,
-         loaded: (0, Ri.j)((ii => {
-           ii(!1)
-         })),
-         recycled: !0
-       }, !0)
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L104-L121` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L75-L76) · [Before (L104-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L104-L121)

```diff
-     function di(ii, ui, Ui, Ri) {
-       const Wi = (0, ei.F)((() => ((0, li.p)(), Pi.clear(), Pi.set(ii.name, {
-         path: "OS",
-         ms: 0
-       }), Pi.set(ui.name, {
-         path: "OS",
-         ms: 0
-       }), Promise.resolve(Ui))), ii, Ri);
-       return {
-         build: ii,
-         workers: ui,
-         memoryMaximumBytes: Ri,
-         loaded: Wi,
-         OS: {
-           compiled: Ui
-         },
- ... (2 more removed lines; see GitHub link above)
+     function oZ(ZZ) {
+       return "" === ZZ ? [] : ZZ.split("\0")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L125-L136` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L80-L81) · [Before (L125-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L125-L136)

```diff
-       if (null === Ii) return (0, Ri.j)((ii => {
-         ii(!1)
-       }));
-       if (!Ii.recycled && (0, ei.V)()) {
-         const {
-           build: ui,
-           workers: Ui,
-           OS: ei
-         } = Ii, Ri = ii ?? Ii.memoryMaximumBytes;
-         Ii = null === ei.compiled ? ti(ui, Ui, Ri) : di(ui, Ui, ei.compiled, Ri)
-       }
-       return Ii.loaded
+       if ("" !== ZZ)
+         for (const fZ of ZZ.split("\n")) console.error(fZ)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L139-L156` → after: `L84-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L84-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L84-L117) · [Before (L139-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L139-L156)

```diff
-     function Oi(ii, ui, Ui) {
-       if (null !== Ii) return (0, Ri.f)([]);
-       const ei = ii.filter((ii => !Si.has(ii.name))).map((ii => {
-         const ei = new AbortController,
-           li = () => {
-             vi.downloaded = !1, null !== Ii && ei.abort()
-           },
-           vi = {
-             compiled: (0, Wi.e)((() => (0, Gi.c)(ii, (0, mi.d)(ii.name, "ahead"), {
-               priority: ui,
-               YU: ei.signal,
-               onProgress: Ui,
-               onDownloaded: () => {
-                 vi.downloaded = !0
-               },
-               onRefetch: li,
- ... (2 more removed lines; see GitHub link above)
+     function JZ(ZZ, fZ) {
+       return async function(ZZ, fZ) {
+         const QZ = Object.keys(ZZ),
+           aZ = [],
+           sZ = new Map,
+           GZ = new Uint32Array(QZ.length);
+         for (const [pZ, yZ] of QZ.entries()) {
+           const {
+             url: fZ
+           } = ZZ[yZ];
+           sZ.has(fZ) || (sZ.set(fZ, aZ.length), aZ.push(fZ)), GZ[pZ] = sZ.get(fZ)
+         }
+         return {
+           sources: await fZ(aZ),
+           names: QZ.join("\0"),
+           sourceOfName: GZ
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L158-L171` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L119-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L119-L129) · [Before (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L158-L171)

```diff
-             }))),
-             cancel: ei,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return Si.set(ii.name, vi), (0, Ri.j)((ui => {
-           (0, Ri.s)(vi.compiled, (() => {
-             vi.downloaded = !0, vi.state = "compiled", ui()
-           }), (Ui => {
-             vi.state = "failed", ei.signal.aborted || console.warn(`Bloxd wasm: ${ii.name}'s compile ahead of the load failed: the load compiles it afresh`, Ui), ui()
-           }))
-         }))
-       }));
-       return (0, Ri.f)(ei)
+             })));
+             return new Map(fZ)
+           } finally {
+             fZ.removeEventListener("abort", aZ)
+           }
+         }(ZZ.filter((ZZ => !ZZ.startsWith("data:"))), fZ);
+         return Promise.all(ZZ.map((ZZ => {
+           var fZ;
+           return (0, hZ.h)(null !== (fZ = QZ.get(ZZ)) && void 0 !== fZ ? fZ : ZZ)
+         })))
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L174-L202` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L132-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L132-L134) · [Before (L174-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L174-L202)

```diff
-     function ti(ii, ui, Ui) {
-       Di ??= Zi(ui.name === ii.name ? [ii.name] : [ii.name, ui.name]);
-       const Wi = {
-           compiled: null
-         },
-         mi = (0, ei.F)((async () => {
-           (0, li.p)(), Pi.clear();
-           const Ui = qi(ii),
-             ei = ui.name === ii.name ? Ui : qi(ui);
-           for (const {
-               cancel: ii
-             }
-             of Si.values()) ii.abort();
-           Si.clear(), await (0, Ri.f)([Ui, ei]);
-           const mi = await Ui,
-             Gi = await ei;
- ... (13 more removed lines; see GitHub link above)
+     function cZ(ZZ, fZ) {
+       const QZ = qZ.k.from(ZZ, fZ ? qZ.g.Optional : qZ.g.Error);
+       return QZ.code !== qZ.g.Fetch && QZ.code !== qZ.g.Error && (0, vZ.g)(QZ.message), QZ
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L206` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L138) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L206)

```diff
-       return Pi.get(ii)
+       return ZZ.message ? new Error(`the texture worker failed: ${ZZ.message}`) : new qZ.k(qZ.g.Load, "the texture worker failed to start")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L208-L224` → after: `L140-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L140-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L140-L312) · [Before (L208-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L208-L224)

```diff
- 
-     function qi(ii) {
-       let ui = performance.now();
-       const Ui = Si.get(ii.name);
-       Si.delete(ii.name);
-       const ei = !0 === Ui?.downloaded ? Ui : void 0;
-       return void 0 !== Ui && void 0 === ei && Ui.cancel.abort(), (0, Ri.j)(((Ui, mi) => {
-         const li = (ei, Ri) => {
-             Pi.set(ii.name, {
-               path: Ri,
-               ms: performance.now() - ui
-             }), Ui(ei)
-           },
-           Gi = () => {
-             (0, Ri.s)(ri(ii, "load", {}, (() => {
-               (0, Wi.h)() && (ui = performance.now())
- ... (1 more removed lines; see GitHub link above)
+     class AZ {
+       constructor(ZZ) {
+         this.worker = ZZ, this.failure = void 0, this.abandonStep = null, ZZ.addEventListener("error", (ZZ => {
+           ZZ.preventDefault(), this.failure ??= bZ(ZZ)
+         }))
+       }
+       static async generateRequired(ZZ, fZ, QZ, GZ) {
+         let pZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qZ.c,
+           rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const NZ = function() {
+           if (uZ()) return "this browser has no WebAssembly";
+           const ZZ = (0, KZ.n)();
+           return "compile" === ZZ || "instantiate" === ZZ ? `the core wasm didn't load here (${(0,KZ.f)()})` : null
+         }();
+         if (null !== NZ) throw cZ(new qZ.k(qZ.g.Load, NZ), !1);
+         let gZ;
+ ... (157 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L226-L227` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L314-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L314-L315) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L226-L227)

```diff
-                 module: ui,
-                 path: Ui
+                 reason: QZ,
+                 stack: aZ
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L229-L230` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L317-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L317-L324) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L229-L230)

```diff
-               li(ui, Ui)
-             }), mi)
+               const sZ = new Error(WZ(QZ, fZ));
+               void 0 !== aZ && (sZ.stack = aZ);
+               return sZ
+             }(NZ, pZ)) : NZ.type !== ZZ.type ? sZ(new Error(`the texture worker answered ${NZ.type} to ${ZZ.type}`)) : aZ(NZ))
+           }, this.worker.onerror = ZZ => {
+             rZ(), sZ(bZ(ZZ))
+           }, this.worker.onmessageerror = () => {
+             rZ(), sZ(new Error("the texture worker's answer couldn't be read"))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L232-L235` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L326-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L326-L336) · [Before (L232-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L232-L235)

```diff
-         void 0 === ei ? Gi() : (0, Ri.s)(ei.compiled, (ii => {
-           li(ii, "ahead")
-         }), Gi)
-       }))
+           try {
+             this.worker.postMessage(ZZ, fZ), yZ = (0, qZ.r)((() => {
+               rZ();
+               const fZ = new qZ.k("required" === ZZ.type ? `${qZ.g.Stalled}${GZ}` : qZ.g.Optional, WZ("the texture worker stopped responding", pZ));
+               sZ(fZ)
+             }))
+           } catch (NZ) {
+             rZ(), sZ(NZ)
+           }
+         }))
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L237-L243` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L338-L340) · [Before (L237-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L237-L243)

```diff
-     async function gi(ii, ui) {
-       const {
-         module: Ui
-       } = await ri(ii, "optional", {
-         retries: ui
-       });
-       return Ui
+ 
+     function WZ(ZZ, fZ) {
+       return fZ > 0 ? `${ZZ}, its module's memory ${Math.round(fZ/2**20)} MiB` : ZZ
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L245-L249` → after: `L342-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L342-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L342-L353) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L245-L249)

```diff
-     async function ri(ii, ui) {
-       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         ei = arguments.length > 3 ? arguments[3] : void 0;
-       const Ri = () => (ei?.(), (0, Gi.d)(ii, (0, mi.d)(ii.name, ui), Ui));
-       return await ("optional" === ui ? (0, Wi.f)(Ri) : (0, Wi.e)(Ri))
+   },
+   42048: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => aZ,
+       f: () => sZ,
+       h: () => GZ
+     });
+     const aZ = 1024,
+       sZ = 1024 * aZ;
+ 
+     function GZ(ZZ) {
+       return (ZZ / sZ).toFixed(1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L252` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L356) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L252)

```diff
-   44012: (ii, ui, Ui) => {
+   42053: (ZZ, fZ, QZ) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L254-L255` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L358-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L358-L360) · [Before (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L254-L255)

```diff
-       b: () => Ri,
-       f: () => ei
+       d: () => yZ,
+       e: () => GZ,
+       g: () => NZ
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L257-L260` → after: `L362-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L362-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L362-L380) · [Before (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L257-L260)

```diff
-     const ei = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new Ui.U(Ui(44017))
+     var aZ = QZ(9);
+     const sZ = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function GZ(ZZ) {
+       if (ZZ instanceof WebAssembly.RuntimeError) return !0;
+       const fZ = ZZ instanceof Error ? ZZ.stack : void 0;
+       return "string" === typeof fZ && sZ.test(fZ)
+     }
+     const pZ = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function yZ(ZZ) {
+       var fZ;
+       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(ZZ instanceof Error) || !pZ.test(ZZ.message)) return {};
+       if (!("detached" in QZ)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L262-L266` → after: `L382-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L382-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L382-L419) · [Before (L262-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L262-L266)

```diff
-     };
-     const Ri = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new Ui.U(Ui(44023))
+     }
+     const rZ = 500;
+ 
+     function NZ(ZZ) {
+       let fZ = "[object Object]";
+       try {
+         fZ = String(ZZ)
+       } catch {}
+       if ("[object Object]" !== fZ) return fZ;
+       try {
+         var QZ, aZ;
+         return null !== (QZ = null === (aZ = JSON.stringify(ZZ)) || void 0 === aZ ? void 0 : aZ.slice(0, rZ)) && void 0 !== QZ ? QZ : fZ
+       } catch {
+         return fZ
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L270` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L423-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L423-L426) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L270)

```diff
-   41566: (ii, ui, Ui) => {
+   42068: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ.p + "static/media/bloxd_wasm_textures_bg.1aff270cd19257971095.wasm"
+   },
+   42060: (ZZ, fZ, QZ) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L272-L273` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L428) · [Before (L272-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L272-L273)

```diff
-       e: () => Gi,
-       f: () => Ii,
+       d: () => rZ,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L275` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L430-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L430-L431) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L275)

```diff
-       j: () => Wi
+       i: () => gZ,
+       l: () => GZ
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L277` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L433) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L277)

```diff
-     var ei = Ui(3409);
+     var aZ = QZ(3432);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L282` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L438) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L282)

```diff
-         const ii = (0, ei.j)((ii => {
+         const ZZ = (0, aZ.i)((ZZ => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L293` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L449) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L293)

```diff
-       return (0, ei.j)((ui => {
+       return (0, aZ.i)((fZ => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L297` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L453) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L297)

```diff
-         (0, ei.s)(ii, Ui, Ui)
+         (0, aZ.q)(ZZ, QZ, QZ)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L302` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L458) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L302)

```diff
-       return (0, ei.j)(((Ui, Ri) => {
+       return (0, aZ.i)(((QZ, sZ) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L309` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L465) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L309)

```diff
-           }(0, ei.s)(ii, Ui, Ri)
+           }(0, aZ.q)(ZZ, QZ, sZ)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L311` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L467) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L311)

```diff
-         (0, ei.s)(ii, Wi, Wi)
+         (0, aZ.q)(ZZ, GZ, GZ)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L324` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L480) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L324)

```diff
-         Ui = li((0, ei.j)((ii => {
+         QZ = yZ((0, aZ.i)((ZZ => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L329` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L485) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L329)

```diff
-               (0, ei.s)((0, ei.j)((ii => {
+               (0, aZ.q)((0, aZ.i)((ZZ => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L336` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L492) · [Before (L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L336)

```diff
-                   (0, ei.s)(Ui, Wi, Wi)
+                   (0, aZ.q)(QZ, GZ, GZ)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L341` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L497) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L341)

```diff
-           (0, ei.s)(ui, Wi, Wi)
+           (0, aZ.q)(fZ, GZ, GZ)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L350` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L506) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L350)

```diff
-   10615: (ii, ui, Ui) => {
+   10848: (ZZ, fZ, QZ) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L352` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L508) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L352)

```diff
-       d: () => mi
+       e: () => pZ
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L354` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L510) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L354)

```diff
-     var ei = Ui(3395);
+     var aZ = QZ(3420);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L356-L367` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L512-L523) · [Before (L356-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L356-L367)

```diff
-       bloxd_wasm: () => "7273cec2333aa5aa6a83d9b3e8a837fd0198183210cd84b1fc4fccc4ac29b3b9",
-       bloxd_wasm_client: () => "64c6e5da8987777f7fc71323a390b1fef12004cbc1eeaded25bb2c1325cb0a5a",
-       bloxd_wasm_workers: () => "1a3bab9ae7bb68c71e3c0754935268a6b245ebd328fea2af324f30e8f74fc0b2",
-       bloxd_wasm_models: () => "930e058839bef5b3119dca1d77fce7d3d396f8d107e18cc6c55184d468b11a9e",
-       bloxd_wasm_webgpu: () => "0d599a89ab41b5baada28e683a6c05b4bec0702d22b24b47a579af57d66b6639",
-       bloxd_wasm_webgl: () => "66902d6ffb10d3b11604eb175f45f8ad2bc23b3e119dfeab05a79e6e332252d6",
-       bloxd_wasm_webgl1: () => "397fd6225c6c62442e3f510e4fcd7936146b3ae83262e43283c4e7a6b0c3cdd3",
-       bloxd_wasm_replay: () => "e603c0d6cb51791e5f75d506c5f79d16a2b2513b1f7a77d41e50f4c653b50da1",
-       bloxd_wasm_recorder: () => "bf615129b4c10c8f0b091bdfea7461fac8390cafcf96c45ed5f6a149849d7020",
-       bloxd_wasm_anim: () => "3177526810935da3a50e9464e9f1f723ac4d5be4530adabc25af1090bf6ac5d1",
-       bloxd_wasm_textures: () => "86b24501934a25475b54d0f3eddb5db82679b1a4a08304aac8c9ed453d4d9be4",
-       bloxd_wasm_shader_pack: () => "c866b4a7080533042d4fb394e4aac1c3ebbf41d90bba7ce15b0a45599858ffd3"
+       bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
+       bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
+       bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
+       bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
+       bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
+       bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
+       bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
+       bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
+       bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
+       bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
+       bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
+       bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L369` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L525) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L369)

```diff
-     var Wi = Ui(7858);
+     var GZ = QZ(8099);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L376` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L532) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L376)

```diff
-           (0, Wi.l)(ii, ui)
+           (0, GZ.p)(ZZ, fZ)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L379` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L535) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L379)

```diff
-           (0, Wi.l)(ii, "reload")
+           (0, GZ.p)(ZZ, "reload")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L382-L922` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/203.js#L538) · [Before (L382-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/203.js#L382-L922)

```diff
-       throw new ei.g(`${ii} has no release digest, so this build refuses it`)
-     }
-   },
-   44042: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => vi,
-       f: () => Si,
-       h: () => Ii,
-       l: () => Gi
-     });
-     var ei = Ui(3400),
-       Ri = Ui(3395),
-       Wi = Ui(44046);
-     const mi = new Map;
-     let li = null;
- 
- ... (525 more removed lines; see GitHub link above)
+       throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/204.js#L4-L252) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/204.js#L4)

```diff
-   10630: (ii, ui, Ui) => {
+   44566: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => yZ,
+       e: () => rZ
+     });
+     var aZ = QZ(42060),
+       sZ = QZ(44573),
+       GZ = QZ(6344),
+       pZ = QZ(3180);
+ 
+     function yZ() {
+       (0, pZ.l)() && (0, aZ.l)()
+     }
+ 
+     function rZ() {
+       (0, GZ.h)() && (0, sZ.l)()
+ ... (233 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L7` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/204.js#L255) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/204.js#L7)

```diff
-       shaderPackTextures: () => li
+       f: () => aZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L9-L20` → after: `L257-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L257-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/204.js#L257-L452) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/204.js#L9-L20)

```diff
-     var ei = Ui(8383);
-     let Ri = null,
-       Wi = null;
- 
-     function mi() {
-       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: ui,
-           textureNameToIndex: Ui,
-           textureAnimationData: Wi
-         } = ii;
-         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
+     const aZ = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new QZ.U(QZ(44556))
+       }
+     };
+     const sZ = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new QZ.U(QZ(44559))
+       }
+     }
+   },
+   42060: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => rZ,
+ ... (180 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L23-L26` → after: `L455-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L455-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/204.js#L455-L922) · [Before (L23-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/204.js#L23-L26)

```diff
- 
-     function li() {
-       if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return Ri
+   },
+   44588: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => IZ,
+       g: () => uZ,
+       j: () => KZ,
+       l: () => CZ,
+       o: () => qZ
+     });
+     const aZ = "bloxd-wasmDownloaded",
+       sZ = "bloxd-wasmFilled",
+       GZ = 12;
+ 
+     function pZ(ZZ) {
+       return ZZ.pathname.slice(ZZ.pathname.lastIndexOf("/") + 1)
+     }
+ ... (452 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [204, 205, 209];
+ export const ids = [205];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/205.js#L4) · [Before (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L180)

```diff
-   10652: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       forgetOwnShaderPack: () => Oi,
-       forgetShaderPackActiveHint: () => fi,
-       isOtherApiVersion: () => ni,
-       isShaderPackActive: () => ki,
-       loadOwnShaderPack: () => si,
-       pageShaderPackValidationVersion: () => Vi,
-       reconcileStoredShaderPackHint: () => Ei,
-       removeShaderPack: () => gi,
-       removeShaderPackIf: () => ri,
-       replaceShaderPack: () => ti,
-       restoreOwnShaderPack: () => di,
-       saveShaderPack: () => zi,
-       shaderPackNeedsCheck: () => Hi,
-       storedPackOutcome: () => ji,
- ... (161 more removed lines; see GitHub link above)
+   10859: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/205.js#L6) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/205.js#L182)

```diff
-       b: () => mi,
+       e: () => pZ,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/205.js#L9) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/205.js#L185)

```diff
-     var ei = Ui(8383);
+     var aZ = QZ(8604);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/205.js#L14) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/205.js#L190)

```diff
-       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
+       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/205.js#L20) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/205.js#L196)

```diff
-         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
+         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206];
+ export const ids = [205, 206, 209];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L3263` → after: `L4-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L33) · [Before (L4-L3263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L3263)

```diff
-   13429: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Wi,
-       h: () => Gi,
-       k: () => mi,
-       l: () => vi,
-       m: () => Si,
-       p: () => Di,
-       r: () => Pi
-     });
-     var ei = Ui(914),
-       Ri = Ui(7387);
- 
-     function Wi(ii) {
-       return mi(ii) === ei.d.gameOrPluginOnPlayerAuthRejected.code
-     }
- ... (3244 more removed lines; see GitHub link above)
+   10893: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       forgetOwnShaderPack: () => JZ,
+       forgetShaderPackActiveHint: () => tZ,
+       isOtherApiVersion: () => MZ,
+       isShaderPackActive: () => LZ,
+       loadOwnShaderPack: () => nZ,
+       pageShaderPackValidationVersion: () => XZ,
+       reconcileStoredShaderPackHint: () => EZ,
+       removeShaderPack: () => WZ,
+       removeShaderPackIf: () => SZ,
+       replaceShaderPack: () => cZ,
+       restoreOwnShaderPack: () => oZ,
+       saveShaderPack: () => zZ,
+       shaderPackNeedsCheck: () => dZ,
+       storedPackOutcome: () => eZ,
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3266-L3425` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L36-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L36-L41) · [Before (L3266-L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3266-L3425)

```diff
-       return ii === Ri.z.RenderSerialLinks && (ui & (1 << oi) - 1) === Ui ? ui >>> oi : null
-     }
- 
-     function xi(ii, ui) {
-       return ii === Ri.z.RenderSerialLinks && (255 & ui) === ki
-     }
- 
-     function ai(ii, ui) {
-       return ii === Ri.z.RenderSerialLinks && (void 0 !== ni[255 & ui] || null !== Fi(ii, ui, Ki) || null !== Fi(ii, ui, ci))
-     }
-     const Ai = {
-       8: "view",
-       9: "minute",
-       10: "loss"
-     };
- 
- ... (144 more removed lines; see GitHub link above)
+       return {
+         manifest: ZZ.manifest,
+         files: (0, aZ.y)(ZZ.files),
+         validation: fZ,
+         ...QZ && {
+           listing: QZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3435-L3443` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L47-L50) · [Before (L3435-L3443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3435-L3443)

```diff
-       let {
-         group: ui,
-         instance: Ui
-       } = ii, ei = Uu.get(ui);
-       return void 0 === ei && (ei = [], Uu.set(ui, ei)), !ei.includes(Ui) && (ei.length >= uu || (ei.push(Ui), !1))
-     }
- 
-     function Ru() {
-       return Uu.size > 0
+       return Object.keys(ZZ.files).map((fZ => ({
+         path: fZ,
+         source: ZZ.files[fZ]
+       })))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3446-L3447` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L54-L56) · [Before (L3446-L3447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3446-L3447)

```diff
-     function Wu() {
-       Uu.clear()
+     function qZ(ZZ) {
+       const fZ = uZ.then(ZZ);
+       return uZ = fZ.catch((() => {})), fZ
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3466-L3476` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L59-L63) · [Before (L3466-L3476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3466-L3476)

```diff
-     function Di() {
-       const ii = (0, Ii.p)(),
-         ui = null === ii ? void 0 : function(ii) {
-           return "adreno_6" === ii ? (0, Si.g)() ? .1 : 1 : "adreno_7" === ii ? .1 : void 0
-         }(ii);
-       return void 0 !== ui && function() {
-         const ii = vi.i.getItem(Pi);
-         if ("number" === typeof ii && ii >= 0 && ii < 1) return ii;
-         const ui = Math.random();
-         return vi.i.setItem(Pi, ui), ui
-       }() >= ui
+     function zZ(ZZ, fZ) {
+       return qZ((async () => {
+         const QZ = await bZ(ZZ, fZ);
+         return QZ && void 0 === ZZ.preset && await GZ.g.removeItem(IZ), QZ
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3484-L3499` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L67-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L67-L70) · [Before (L3484-L3499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3484-L3499)

```diff
-       const Ui = Qi.l[ui.policy];
-       if (void 0 !== ui.builtIn) return ii.setShaderPackPreset((0, ei.e)(ui.builtIn, ui.plantless), Ui);
-       const Ri = (0, zi.d)(ui.variants);
-       return ii.setShaderPack(Ri.variantFlags, Ri.hooks, Ri.moduleCodes, (0, Qi.H)(ui.layers), Ui, ui.keepCircleShadows)
-     }
-     var di = Ui(41956);
-     const si = 0,
-       Oi = 1,
-       ti = 2,
-       Ti = 3,
-       qi = 4,
-       gi = "shaderPack:failedToCompile";
-     class ri extends Error {
-       constructor(ii) {
-         super(`the shader pack can't run in this game: ${ii}`), this.messageKey = ii, this.name = "ShaderPackJoinError"
-       }
+       return qZ((async () => {
+         const QZ = await (0, NZ.c)(!0);
+         return !(null !== QZ && void 0 === QZ.preset && !await GZ.g.setItem(IZ, QZ)) && (null === ZZ ? (await AZ(), !0) : bZ(ZZ, fZ))
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3505-L3647` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L74) · [Before (L3505-L3647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3505-L3647)

```diff
-       var ui;
-       return null !== (ui = ii.harnessPolicy) && void 0 !== ui ? ui : ji
-     }
-     class Vi {
-       constructor(ii) {
-         this.deps = ii, this.pagePack = void 0, this.loaded = null, this.policy = ji, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async ii => (this.loaded = ii, "active" === ii.status && (this.handOverToPreviews(ii.pack, ni(ii)), this.policy = await this.homePolicy(ii), this.handOver()), ii)))
-       }
-       async join(ii) {
-         this.leave();
-         const ui = this.game,
-           [Ui, Wi] = await Promise.all([this.pagePack, this.policyOf(ii)]);
-         if (ui !== this.game || "none" === Ui.status || ki) return null;
-         const mi = "active" === Ui.status ? (0, ei.r)(Ui.pack, Wi) : (0, Ri.u)(Ui.variants, Wi);
-         if (mi && "active" === Ui.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
- ... (127 more removed lines; see GitHub link above)
+       return qZ((async () => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3649-L3779` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L76-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L76-L78) · [Before (L3649-L3779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3649-L3779)

```diff
-         const ui = this.packCore();
-         null !== ui && "active" === (null === (ii = this.loaded) || void 0 === ii ? void 0 : ii.status) && (Yi(ui, {
-           ...this.loaded.pack,
-           policy: this.policy
-         }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
-       }
-       handOverToPreviews(ii, ui) {
-         const {
-           previews: Ui
-         } = this.deps;
-         null === Ui || null !== this.deps.looks && void 0 === ii.builtIn || Yi(Ui, {
-           ...ii,
-           policy: ui
-         })
-       }
-       homePolicy(ii) {
- ... (115 more removed lines; see GitHub link above)
+         const QZ = null !== (fZ = await GZ.g.getItem(IZ)) && void 0 !== fZ ? fZ : null;
+         return null !== QZ && await bZ(QZ, ZZ) ? (await GZ.g.removeItem(IZ), QZ) : null
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3781` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L80) · [Before (L3781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3781)

```diff
-     async function Ni(ii) {
+     async function nZ() {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3783-L3808` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L82) · [Before (L3783-L3808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3783-L3808)

```diff
-       const [{
-         shaderPackPage: ei,
-         harnessShaderPackMode: Ri
-       }, {
-         getShaderPackPolicy: Wi
-       }] = await Promise.all([Ui.e(166).then((() => Ui(42198))), Ui.e(325).then((() => Ui(54346)))]);
-       return await ei.load(), null !== (ui = Ri()) && void 0 !== ui ? ui : Wi(ii)
-     }
-   },
-   41984: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => li,
-       d: () => Qi,
-       h: () => Gi,
-       i: () => Ii,
-       m: () => vi,
- ... (10 more removed lines; see GitHub link above)
+       return null !== (ZZ = await GZ.g.getItem(IZ)) && void 0 !== ZZ ? ZZ : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3811-L3849` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L85-L88) · [Before (L3811-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3811-L3849)

```diff
-     function Gi(ii) {
-       if (!ii.startsWith(Wi)) return null;
-       const ui = Number(ii.slice(Wi.length));
-       return Number.isInteger(ui) && ui >= 0 ? ui : null
-     }
-     async function Ii() {
-       const ii = await Ui.e(9).then((() => Ui(39557)));
-       return {
-         atlasSheets: ii.blockAtlasUrls,
-         texture: ui => {
-           var Ui, ei, Wi;
-           return null !== (Ui = null !== (ei = null !== (Wi = ii.animatedBlockTextures[ui]) && void 0 !== Wi ? Wi : ii.rotatedBlockTextures[ui]) && void 0 !== ei ? ei : Ri.e[ui]) && void 0 !== Ui ? Ui : null
-         }
-       }
-     }
-     async function vi(ii) {
- ... (23 more removed lines; see GitHub link above)
+     function JZ() {
+       return qZ((async () => {
+         await GZ.g.removeItem(IZ)
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3853-L3871` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L91-L92) · [Before (L3853-L3871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3853-L3871)

```diff
-     function Pi(ii) {
-       const {
-         width: ui,
-         height: Ui
-       } = ii, Ri = Math.max(1, Math.min(Ui, Si)), Wi = (0, ei.h)(ui, Ri, {
-         willReadFrequently: !0
-       });
-       if (!Wi) throw new Error("no 2D context to read the texture back");
-       Wi.globalCompositeOperation = "copy";
-       const mi = new Uint8Array(ui * Ui * 4);
-       for (let ei = 0; ei < Ui; ei += Ri) {
-         const li = Math.min(Ri, Ui - ei);
-         Wi.drawImage(ii, 0, ei, ui, li, 0, 0, ui, li), mi.set(Wi.getImageData(0, 0, ui, li).data, ei * ui * 4)
-       }
-       return {
-         width: ui,
- ... (3 more removed lines; see GitHub link above)
+     function cZ(ZZ, fZ, QZ) {
+       return qZ((async () => JSON.stringify(await (0, NZ.c)()) === JSON.stringify(ZZ) && (null === fZ ? (await AZ(), !0) : bZ(fZ, QZ))))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L3874-L4157` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L95-L96) · [Before (L3874-L4157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L3874-L4157)

```diff
-       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vi;
-       const ei = [],
-         Ri = await Promise.all(ii.map((async ii => {
-           var Ri, mi;
-           const li = null !== (Ri = null === (mi = ui.decoded) || void 0 === mi ? void 0 : mi.call(ui, ii)) && void 0 !== Ri ? Ri : null,
-             Ii = null === li ? function(ii, ui) {
-               if (ii.startsWith(Wi)) {
-                 var Ui;
-                 const ei = Gi(ii);
-                 return null === ei ? null : null !== (Ui = ui.atlasSheets[ei]) && void 0 !== Ui ? Ui : null
-               }
-               return ui.texture(ii)
-             }(ii, ui) : null,
-             vi = null !== li && void 0 !== li ? li : null === Ii ? null : Ui(Ii);
-           if (null === vi) return ei.push({
-             name: ii,
- ... (268 more removed lines; see GitHub link above)
+       const QZ = await GZ.g.setItem(NZ.b, ZZ);
+       return QZ && iZ(ZZ, fZ), QZ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4159-L4171` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L98-L99) · [Before (L4159-L4171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4159-L4171)

```diff
- 
-     function Pi(ii, ui) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: ui ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: ii.code
-         },
-         discordLink: ui,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     async function AZ() {
+       await GZ.g.removeItem(NZ.b), (0, yZ.h)(null)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4175-L4197` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L103) · [Before (L4175-L4197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4175-L4197)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
-     }
- 
-     function Zi(ii, ui, Ui) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Ui ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
- ... (7 more removed lines; see GitHub link above)
+       return qZ(AZ)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4210` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L107-L110) · [Before (L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4210)

```diff
-       return ii.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       return qZ((async () => {
+         const fZ = await (0, NZ.c)(!0);
+         return !(null === fZ || !ZZ(fZ)) && (await AZ(), !0)
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4214-L4221` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L113-L114) · [Before (L4214-L4221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4214-L4221)

```diff
-     function Gi() {
-       if (null === li) try {
-         ii = (0, ei.getBrowserName)(), ui = (0, ei.getBrowserVersion)(), Ui = (0, ei.getOperatingSystem)(), Ri = (0, ei.getOperatingSystemVersion)(), li = `${ii.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===ui?"unknown":mi(ui)}-${Ui}${void 0===Ri?"":`_${mi(Ri)}`}`
-       } catch (Wi) {
-         console.warn("The user agent couldn't be read for its browser code", Wi), li = "unknown"
-       }
-       var ii, ui, Ui, Ri;
-       return li
+     function LZ(ZZ, fZ) {
+       return "active" === eZ(ZZ, fZ).kind
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4224-L4259` → after: `L117-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L117-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L117-L128) · [Before (L4224-L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4224-L4259)

```diff
-     function Ii() {
-       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const ui = `WGPU-${Gi()}`,
-         ei = (ii, ei) => {
-           const {
-             reason: mi,
-             message: li
-           } = ei, Gi = String(li);
-           if ((0, Ri.p)(mi, Gi)) return;
-           const Ii = {
-             pipeline: null !== ii && void 0 !== ii ? ii : "",
-             reason: String(mi),
-             browserMessage: Gi
-           };
-           Promise.resolve().then((() => Ui(41858))).then((ii => {
-             let {
- ... (20 more removed lines; see GitHub link above)
+     function eZ(ZZ, fZ) {
+       var QZ;
+       if (null === ZZ) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, pZ.j)(ZZ)) return {
+         kind: "active"
+       };
+       if (MZ(ZZ)) return {
+         kind: "none",
+         reason: "otherApiVersion"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4261-L4265` → after: `L130-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L130-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L130-L146) · [Before (L4261-L4265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4261-L4265)

```diff
-       const li = ii.createComputePipelineAsync;
-       ii.createComputePipelineAsync = function(ii) {
-         return li.call(this, ii).catch((ui => {
-           throw ei(ii.label, ui), ui
-         }))
+       if (!1 === (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.ok) && (ZZ.validation.failedInGame || !ZZ.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === fZ) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const aZ = dZ(ZZ, fZ);
+       return !aZ && ZZ.validation.ok ? {
+         kind: "active"
+       } : void 0 !== ZZ.preset ? {
+         kind: "none",
+         reason: "presetOff"
+       } : {
+         kind: "blocked",
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4310-L4314` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L151) · [Before (L4310-L4314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4310-L4314)

```diff
-       const ui = ei.e.length;
-       return {
-         strict: ii >= ui,
-         program: ei.e[ii % ui]
-       }
+       return !(0, sZ.k)(ZZ.manifest.apiVersion)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4318` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L155) · [Before (L4318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4318)

```diff
-       return Number(ii.strict) * ei.e.length + ei.e.indexOf(ii.program)
+       return CZ ??= ZZ.GV((0, gZ.shaderPackTextures)()), CZ
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4321-L4322` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L158-L160) · [Before (L4321-L4322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4321-L4322)

```diff
-     function gi(ii) {
-       return "" === ii ? [] : ii.split(" ")
+     function dZ(ZZ, fZ) {
+       var QZ;
+       return (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.headerVersion) !== XZ(fZ)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4326-L4329` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L164-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L164-L167) · [Before (L4326-L4329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4326-L4329)

```diff
-       if (null === ii) return 0;
-       if (ii === ei.o) return Zi;
-       if (ii === ei.k) return Xi;
-       throw new Error(`"${ii}" is not what bloxdSky calls`)
+       return qZ((async () => {
+         const fZ = await (0, NZ.c)(!0);
+         (null !== ZZ || null !== fZ && null !== (0, pZ.k)(fZ)) && iZ(fZ, ZZ)
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4332-L4349` → after: `L170-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L170-L173) · [Before (L4332-L4349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4332-L4349)

```diff
-     function ki(ii) {
-       const ui = {
-         variantFlags: new Uint16Array(Ri),
-         hooks: new Uint8Array(Ri * Wi),
-         moduleCodes: Array(Ri).fill(""),
-         reads: Array(2 * Ri).fill("")
-       };
-       for (const Ui of ii) {
-         const ii = qi(Ui.key),
-           ei = (ii, ui) => null === Ui.hooks.surface || Ui.reads.fragment.includes(ii) ? 0 : ui;
-         ui.variantFlags[ii] = (Ui.sceneDepth ? mi : 0) | (Ui.movesVertices ? li : 0) | (Ui.sunShadow ? Gi : 0) | (Ui.airShadow ? Ii : 0) | (Ui.discards ? vi : 0) | ei("localPosition", Si) | ei("enchantSpeed", Pi) | ei("enchantTier", Di) | ri(Ui.sky) | (Ui.noise ? Qi : 0) | (Ui.st … [truncated]
-       }
-       if (ii.some((ii => void 0 !== ii.retryModuleCode))) {
-         const Ui = Array(Ri).fill("");
-         for (const ui of ii) Ui[qi(ui.key)] = ui.retryModuleCode ?? "";
-         ui.moduleCodes.push(...Ui)
- ... (2 more removed lines; see GitHub link above)
+     function tZ() {
+       return qZ((async () => {
+         (0, yZ.h)(null)
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4352-L4388` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L176-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L176-L177) · [Before (L4352-L4388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4352-L4388)

```diff
-     function ji(ii) {
-       const {
-         hooks: ui,
-         moduleCodes: Ui,
-         reads: Si
-       } = ii;
-       return Array.from(ii.variantFlags, ((ii, Pi) => {
-         const Di = Pi * Wi,
-           si = Ui[Ri + Pi];
-         return {
-           key: Ti(Pi),
-           hooks: {
-             vertex: ti(ui[Di]),
-             surface: ti(ui[Di + 1]),
-             light: ti(ui[Di + 2])
-           },
- ... (21 more removed lines; see GitHub link above)
+     function iZ(ZZ, fZ) {
+       null !== ZZ && LZ(ZZ, fZ) && !(0, rZ.shaderPackPresetTestStopsForcing)(ZZ) ? (0, yZ.h)(null !== (0, pZ.k)(ZZ) ? "builtIn" : "active") : (0, yZ.h)(null)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4391` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L180) · [Before (L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4391)

```diff
-   41954: (ii, ui, Ui) => {
+   10859: (ZZ, fZ, QZ) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4403-L4408` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L183) · [Before (L4403-L4408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4403-L4408)

```diff
-       h: () => Di,
-       l: () => si,
-       o: () => vi,
-       s: () => Si,
-       t: () => Wi,
-       x: () => Ii
+       shaderPackTextures: () => yZ
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4410-L4476` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L185-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L185-L187) · [Before (L4410-L4476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4410-L4476)

```diff
-     const ei = 3,
-       Ri = 0,
-       Wi = 1,
-       mi = 2,
-       li = {
-         uniform: 3,
-         XD: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       Gi = 10,
-       Ii = {
-         uniform: 11,
- ... (51 more removed lines; see GitHub link above)
+     var aZ = QZ(8604);
+     let sZ = null,
+       GZ = null;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4479-L4496` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L190) · [Before (L4479-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4479-L4496)

```diff
-       const ii = new Uint8Array(Si * Si * 4);
-       for (let ui = 0; ui < ii.length; ui++) {
-         let Ui = ui ^ ui >>> 16;
-         Ui = Math.imul(Ui, 2146121005), Ui ^= Ui >>> 15, Ui = Math.imul(Ui, 2221713035), ii[ui] = (Ui ^ Ui >>> 16) >>> 24
-       }
-       return ii
-     }
- 
-     function Yi(ii, ui) {
-       const Ui = new DataView(ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Xi),
-         [ei, Ri, Wi, mi, li, Gi] = Zi;
-       Ui.setFloat32(ei.offset, ui.seconds, !0), Ui.setUint32(Ri.offset, ui.lit ? 1 : 0, !0);
-       for (let Ii = 0; Ii < 3; Ii++) Ui.setInt32(Wi.offset + 4 * Ii, ui.renderOffset[Ii], !0), Ui.setFloat32(mi.offset + 4 * Ii, ui.sunDirection[Ii], !0), Ui.setFloat32(li.offset + 4 * Ii, ui.eyePosition[Ii], !0), Ui.setFloat32(Gi.offset + 4 * Ii, ui.shadowDirection[Ii], !0)
-     }
- 
-     function di(ii) {
- ... (2 more removed lines; see GitHub link above)
+       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4498-L4499` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L192-L194) · [Before (L4498-L4499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4498-L4499)

```diff
-           id: ei,
-           rotation: Ri
+           FORMER_BLOCK_IMAGE_NAMES: fZ,
+           textureNameToIndex: QZ,
+           textureAnimationData: GZ
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4501` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L196) · [Before (L4501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4501)

```diff
-         ui[Ui] = 65535 & ei | (3 & Ri) << 16
+         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4547-L4548` → after: `L200-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L200-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/206.js#L200-L202) · [Before (L4547-L4548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/206.js#L4547-L4548)

```diff
-     function Gi(ii) {
-       return ii.replace(/\s*\n\s*/g, " / ").slice(0, li)
+     function yZ() {
+       if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return sZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L4)

```diff
-   10636: (ii, ui, Ui) => {
+   10866: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L8-L9)

```diff
-       f: () => qi,
-       h: () => Ti
+       g: () => bZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L11)

```diff
-     var ei = Ui(6185);
+     var aZ = QZ(6282);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L28)

```diff
-       si = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", ei.o, ei.k];
+       nZ = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", aZ.k, aZ.h];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L33) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L33)

```diff
-       if (ui <= 0) throw new Error(`"${ii}" is not a shader pack hook function`);
+       if (fZ <= 0) throw new Error(`"${ZZ}" is not a shader pack hook function`);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L40-L45` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L40-L45) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L40-L45)

```diff
-       if (void 0 === ui) throw new Error(`${ii} is not a shader pack hook function id`);
-       return ui
-     }
- 
-     function Ti(ii) {
-       const ui = ei.e.length;
+       if (void 0 === fZ) throw new Error(`${ZZ} is not a shader pack hook function id`);
+       return fZ
+     }
+ 
+     function bZ(ZZ) {
+       const fZ = aZ.c.length;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L48-L53` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L48-L53) · [Before (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L48-L53)

```diff
-         program: ei.e[ii % ui]
-       }
-     }
- 
-     function qi(ii) {
-       return Number(ii.strict) * ei.e.length + ei.e.indexOf(ii.program)
+         program: aZ.c[ZZ % fZ]
+       }
+     }
+ 
+     function AZ(ZZ) {
+       return Number(ZZ.strict) * aZ.c.length + aZ.c.indexOf(ZZ.program)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L64` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L63-L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L64)

```diff
-       throw new Error(`"${ii}" is not what bloxdSky calls`)
+       if (ZZ === aZ.h) return uZ;
+       throw new Error(`"${ZZ}" is not what bloxdSky calls`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L77)

```diff
-         ui.variantFlags[ii] = (Ui.sceneDepth ? mi : 0) | (Ui.movesVertices ? li : 0) | (Ui.sunShadow ? Gi : 0) | (Ui.airShadow ? Ii : 0) | (Ui.discards ? vi : 0) | ei("localPosition", Si) | ei("enchantSpeed", Pi) | ei("enchantTier", Di) | ri(Ui.sky) | (Ui.noise ? Qi : 0) | (Ui.st … [truncated]
+         fZ.variantFlags[ZZ] = (QZ.sceneDepth ? pZ : 0) | (QZ.movesVertices ? yZ : 0) | (QZ.sunShadow ? rZ : 0) | (QZ.airShadow ? NZ : 0) | (QZ.discards ? gZ : 0) | aZ("localPosition", IZ) | aZ("enchantSpeed", CZ) | aZ("enchantTier", KZ) | SZ(QZ.sky) | (QZ.noise ? qZ : 0) | (QZ.st … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L109)

```diff
-           sky: 0 !== (ii & Zi) ? ei.o : 0 !== (ii & Xi) ? ei.k : null,
+           sky: 0 !== (ZZ & vZ) ? aZ.k : 0 !== (ZZ & uZ) ? aZ.h : null,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L126) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L126)

```diff
-   41954: (ii, ui, Ui) => {
+   42480: (ZZ, fZ, QZ) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L128-L135` → after: `L128-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L128-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L128-L133) · [Before (L128-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L128-L135)

```diff
-       A: () => li,
-       E: () => Gi,
-       F: () => mi,
-       H: () => di,
-       L: () => Qi,
-       N: () => zi,
-       Q: () => Yi,
-       b: () => Ri,
+       C: () => pZ,
+       G: () => oZ,
+       J: () => qZ,
+       K: () => zZ,
+       O: () => hZ,
+       c: () => sZ,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L139-L140) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L140)

```diff
-       o: () => vi,
+       n: () => IZ,
+       q: () => GZ,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L142-L143` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L142-L143) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L142-L143)

```diff
-       t: () => Wi,
-       x: () => Ii
+       w: () => yZ,
+       z: () => rZ
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L151)

```diff
-         XD: 4,
+         RK: 4,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L206) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L206)

```diff
-           return `    ${ui}: ${Ui},\n`
+           return `    ${fZ}: ${QZ},\n`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L208)

```diff
-         ui = `@group(${ei})`,
+         fZ = `@group(${aZ})`,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L210) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L210)

```diff
-       return `struct ${Pi} {\n${ii}}\n${ui} @binding(${Ri}) var<uniform> ${Di}: ${Pi};\n${ui} @binding(${Ui.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ui} @binding(${Ui.sampler}) var bloxdNoiseSampler: sampler;\n`
+       return `struct ${CZ} {\n${ZZ}}\n${fZ} @binding(${sZ}) var<uniform> ${KZ}: ${CZ};\n${fZ} @binding(${QZ.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${fZ} @binding(${QZ.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L245)

```diff
-   54656: (ii, ui, Ui) => {
+   55014: (ZZ, fZ, QZ) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L247-L248` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L247-L248) · [Before (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L247-L248)

```diff
-       SHADER_PACK_BUILT_IN_PRESETS: () => Ri.b,
-       SHADER_PACK_INPUTS_BINDING: () => mi.b,
+       SHADER_PACK_BUILT_IN_PRESETS: () => sZ.d,
+       SHADER_PACK_INPUTS_BINDING: () => pZ.c,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L252-L263` → after: `L252-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L252-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L252-L263) · [Before (L252-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L252-L263)

```diff
-       SHADER_PACK_MODES: () => mi.l,
-       SHADER_PACK_NOISE_BINDINGS: () => mi.o,
-       SHADER_PACK_NOISE_SIZE: () => mi.s,
-       SHADER_PACK_PROGRAMS: () => ei.e,
-       SHADER_PACK_SCENE_DEPTH_BINDING: () => mi.t,
-       SHADER_PACK_SKY_BINDINGS: () => mi.x,
-       SHADER_PACK_SUN_SHADOW_BINDINGS: () => mi.A,
-       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => mi.E,
-       SHADER_PACK_TEXTURES_BINDING: () => mi.F,
-       SKY_ACCESSOR: () => ei.h,
-       SKY_DEFAULT_ACCESSOR: () => ei.k,
-       SKY_HOOK: () => ei.o,
+       SHADER_PACK_MODES: () => pZ.k,
+       SHADER_PACK_NOISE_BINDINGS: () => pZ.l,
+       SHADER_PACK_NOISE_SIZE: () => pZ.n,
+       SHADER_PACK_PROGRAMS: () => aZ.c,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => pZ.q,
+       SHADER_PACK_SKY_BINDINGS: () => pZ.s,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => pZ.w,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => pZ.z,
+       SHADER_PACK_TEXTURES_BINDING: () => pZ.C,
+       SKY_ACCESSOR: () => aZ.d,
+       SKY_DEFAULT_ACCESSOR: () => aZ.h,
+       SKY_HOOK: () => aZ.k,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L265-L278` → after: `L265-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L265-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L265-L278) · [Before (L265-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L265-L278)

```diff
-       builtInPresetLevers: () => Ri.g,
-       builtInPresetRunsIn: () => Ri.j,
-       encodeTextureLayers: () => mi.H,
-       flattenVariants: () => Wi.d,
-       hasPlantlessTwin: () => Ri.m,
-       isBuiltInPreset: () => Ri.q,
-       isVariantOff: () => ei.q,
-       packRunsIn: () => ei.u,
-       pagePackRunsIn: () => Ri.r,
-       shaderPackInputsWgsl: () => mi.L,
-       shaderPackNoiseTexels: () => mi.N,
-       shaderPackVariantKeys: () => ei.x,
-       variantKeyId: () => ei.B,
-       writeShaderPackInputs: () => mi.Q
+       builtInPresetLevers: () => sZ.f,
+       builtInPresetRunsIn: () => sZ.i,
+       encodeTextureLayers: () => pZ.G,
+       flattenVariants: () => GZ.c,
+       hasPlantlessTwin: () => sZ.k,
+       isBuiltInPreset: () => sZ.o,
+       isVariantOff: () => aZ.l,
+       packRunsIn: () => aZ.m,
+       pagePackRunsIn: () => sZ.p,
+       shaderPackInputsWgsl: () => pZ.J,
+       shaderPackNoiseTexels: () => pZ.K,
+       shaderPackVariantKeys: () => aZ.n,
+       variantKeyId: () => aZ.o,
+       writeShaderPackInputs: () => pZ.O
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L280-L283` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/207.js#L280-L283) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/207.js#L280-L283)

```diff
-     var ei = Ui(6185),
-       Ri = Ui(6183),
-       Wi = Ui(10636),
-       mi = Ui(41954)
+     var aZ = QZ(6282),
+       sZ = QZ(6280),
+       GZ = QZ(10866),
+       pZ = QZ(42480)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L4)

```diff
-   54673: (ii, ui, Ui) => {
+   55026: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L10-L14` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L10-L14) · [Before (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L10-L14)

```diff
-     var ei = Ui(10607),
-       Ri = Ui(10652),
-       Wi = Ui(10630),
-       mi = Ui(10641),
-       li = Ui(10646);
+     var aZ = QZ(10843),
+       sZ = QZ(10893),
+       GZ = QZ(10859),
+       pZ = QZ(10875),
+       yZ = QZ(10884);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L31-L32) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L31-L32)

```diff
-       const vi = () => Ii ??= Ui.JF((0, Ri.storedShaderPackFiles)(Gi), (0, Wi.shaderPackTextures)()),
-         Si = await (0, mi.g)(Gi, Ui, vi),
+       const gZ = () => NZ ??= QZ.bY((0, sZ.storedShaderPackFiles)(rZ), (0, GZ.shaderPackTextures)()),
+         IZ = await (0, pZ.e)(rZ, QZ, gZ),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L64) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L64)

```diff
-   10641: (ii, ui, Ui) => {
+   10875: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L66-L67` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L66-L67) · [Before (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L66-L67)

```diff
-       c: () => vi,
-       g: () => Di,
+       d: () => gZ,
+       e: () => KZ,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L70-L74` → after: `L70-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L70-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L70-L74) · [Before (L70-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L70-L74)

```diff
-     var ei = Ui(6174),
-       Ri = Ui(10646),
-       Wi = Ui(10652),
-       mi = Ui(10630),
-       li = Ui(792);
+     var aZ = QZ(6268),
+       sZ = QZ(10884),
+       GZ = QZ(10893),
+       pZ = QZ(10859),
+       yZ = QZ(781);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L80)

```diff
-       const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
+       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L94-L95` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L94-L95) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L94-L95)

```diff
-       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
-       return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
+       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
+       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L101)

```diff
-         return (0, li.d)(ii, "validate the shader pack")
+         return (0, yZ.b)(ZZ, "validate the shader pack")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L104)

```diff
-       if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
+       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L137) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L137)

```diff
-         return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
+         return rZ ? null : vZ(ZZ, ZZ.EY(QZ.flat()), fZ)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L146)

```diff
-       let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
+       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L148) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L148)

```diff
-       const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
+       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/208.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/208.js#L153)

```diff
-           validation: vi ? Ii : {
+           validation: gZ ? NZ : {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L4)

```diff
-   10652: (ii, ui, Ui) => {
+   10893: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L24-L31` → after: `L24-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L24-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L24-L31) · [Before (L24-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L24-L31)

```diff
-     var ei = Ui(8383),
-       Ri = Ui(8378),
-       Wi = Ui(45),
-       mi = Ui(6174),
-       li = Ui(1085),
-       Gi = Ui(6131),
-       Ii = Ui(10660),
-       vi = Ui(10630);
+     var aZ = QZ(8604),
+       sZ = QZ(8598),
+       GZ = QZ(34),
+       pZ = QZ(6268),
+       yZ = QZ(1093),
+       rZ = QZ(6233),
+       NZ = QZ(10897),
+       gZ = QZ(10859);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L38)

```diff
-         files: (0, ei.z)(ii.files),
+         files: (0, aZ.y)(ZZ.files),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L68) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L68)

```diff
-         const Ui = await (0, Ii.g)(!0);
+         const QZ = await (0, NZ.c)(!0);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L76) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L76)

```diff
-         const Ui = null !== (ui = await Wi.g.getItem(Si)) && void 0 !== ui ? ui : null;
+         const QZ = null !== (fZ = await GZ.g.getItem(IZ)) && void 0 !== fZ ? fZ : null;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L82)

```diff
-       return null !== (ii = await Wi.g.getItem(Si)) && void 0 !== ii ? ii : null
+       return null !== (ZZ = await GZ.g.getItem(IZ)) && void 0 !== ZZ ? ZZ : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L92) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L92)

```diff
-       return Qi((async () => JSON.stringify(await (0, Ii.g)()) === JSON.stringify(ii) && (null === ui ? (await qi(), !0) : Ti(ui, Ui))))
+       return qZ((async () => JSON.stringify(await (0, NZ.c)()) === JSON.stringify(ZZ) && (null === fZ ? (await AZ(), !0) : bZ(fZ, QZ))))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L95) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L95)

```diff
-       const Ui = await Wi.g.setItem(Ii.d, ii);
+       const QZ = await GZ.g.setItem(NZ.b, ZZ);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L99)

```diff
-       await Wi.g.removeItem(Ii.d), (0, li.j)(null)
+       await GZ.g.removeItem(NZ.b), (0, yZ.h)(null)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L108)

```diff
-         const ui = await (0, Ii.g)(!0);
+         const fZ = await (0, NZ.c)(!0);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L123) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L123)

```diff
-       if ((0, mi.k)(ii)) return {
+       if ((0, pZ.j)(ZZ)) return {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L151)

```diff
-       return !(0, Ri.i)(ii.manifest.apiVersion)
+       return !(0, sZ.k)(ZZ.manifest.apiVersion)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L155)

```diff
-       return Pi ??= ii.Py((0, vi.shaderPackTextures)()), Pi
+       return CZ ??= ZZ.GV((0, gZ.shaderPackTextures)()), CZ
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L165-L166` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L165-L166) · [Before (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L165-L166)

```diff
-         const ui = await (0, Ii.g)(!0);
-         (null !== ii || null !== ui && null !== (0, mi.n)(ui)) && Ni(ui, ii)
+         const fZ = await (0, NZ.c)(!0);
+         (null !== ZZ || null !== fZ && null !== (0, pZ.k)(fZ)) && iZ(fZ, ZZ)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L172) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L172)

```diff
-         (0, li.j)(null)
+         (0, yZ.h)(null)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/209.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/209.js#L177)

```diff
-       null !== ii && ki(ii, ui) && !(0, Gi.shaderPackPresetTestStopsForcing)(ii) ? (0, li.j)(null !== (0, mi.n)(ii) ? "builtIn" : "active") : (0, li.j)(null)
+       null !== ZZ && LZ(ZZ, fZ) && !(0, rZ.shaderPackPresetTestStopsForcing)(ZZ) ? (0, yZ.h)(null !== (0, pZ.k)(ZZ) ? "builtIn" : "active") : (0, yZ.h)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L4)

```diff
-   13396: (ii, ui, Ui) => {
+   10927: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L6-L3220` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L6) · [Before (L6-L3220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L6-L3220)

```diff
-       c: () => li
-     });
-     var ei = Ui(22),
-       Ri = Ui(1470),
-       Wi = Ui(10690),
-       mi = Ui(1366);
- 
-     function li(ii) {
-       let {
-         note: ui
-       } = ii;
-       const {
-         t: Ui
-       } = (0, Ri.H)(), {
-         clientEscMenuOptions: li
-       } = (0, ei.j)(["clientEscMenuOptions"]);
- ... (3199 more removed lines; see GitHub link above)
+       b: () => zZ,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3222-L3223` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L8-L9) · [Before (L3222-L3223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3222-L3223)

```diff
-       h: () => Yi,
-       j: () => ti
+       g: () => hZ,
+       i: () => cZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3225-L3230` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L11-L16) · [Before (L3225-L3230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3225-L3230)

```diff
-     var ei = Ui(80),
-       Ri = Ui(10698),
-       Wi = Ui(7103),
-       mi = Ui(1815),
-       li = Ui(5328),
-       Gi = Ui(1320),
+     var aZ = QZ(74),
+       sZ = QZ(10935),
+       GZ = QZ(7242),
+       pZ = QZ(1794),
+       yZ = QZ(5467),
+       rZ = QZ(1360),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3232-L3238` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L18-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L18-L24) · [Before (L3232-L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3232-L3238)

```diff
-       vi = Ui(22),
-       Si = Ui(2190),
-       Pi = Ui(1803),
-       Di = Ui(2365),
-       Zi = Ui(10685),
-       Xi = Ui(10719),
-       Qi = Ui(1366);
+       gZ = QZ(20),
+       IZ = QZ(2126),
+       CZ = QZ(1782),
+       KZ = QZ(2333),
+       vZ = QZ(10918),
+       uZ = QZ(10958),
+       qZ = QZ(1395);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3264` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L50) · [Before (L3264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3264)

```diff
-             children: (0, Qi.jsx)(Wi.d, {
+             children: (0, qZ.jsx)(GZ.c, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3318` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L104) · [Before (L3318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3318)

```diff
-         Hi = ni && Yi && (!di || ki) ? Yi : si,
+         dZ = MZ && hZ && (!oZ || LZ) ? hZ : nZ,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3321` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L107) · [Before (L3321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3321)

```diff
-           children: [`${ui}: ${Pi?Pi(qi):qi}`, vi && (0, Qi.jsx)(mi.e, {
+           children: [`${fZ}: ${CZ?CZ(AZ):AZ}`, gZ && (0, qZ.jsx)(pZ.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3365` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L151) · [Before (L3365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3365)

```diff
-       return (null !== (ui = String(ii).split(".")[1]) && void 0 !== ui ? ui : "").length
+       return (null !== (fZ = String(ZZ).split(".")[1]) && void 0 !== fZ ? fZ : "").length
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3391` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L177) · [Before (L3391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3391)

```diff
-         const ei = null !== (ii = null === (ui = qi.current) || void 0 === ui ? void 0 : ui.querySelector(".rangeslider")) && void 0 !== ii ? ii : null;
+         const aZ = null !== (ZZ = null === (fZ = AZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(".rangeslider")) && void 0 !== ZZ ? ZZ : null;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3441` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L227) · [Before (L3441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3441)

```diff
-       return (0, Zi.e)(gi, {
+       return (0, vZ.i)(WZ, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3444` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L230) · [Before (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3444)

```diff
-           const ei = null !== ti && void 0 !== ti ? ti : Math.max(mi, Math.round((Wi - Ui) / 20 / mi) * mi),
+           const aZ = null !== cZ && void 0 !== cZ ? cZ : Math.max(pZ, Math.round((GZ - QZ) / 20 / pZ) * pZ),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3450` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L236) · [Before (L3450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3450)

```diff
-           const ei = ki(Ui + (Ii ? 1 - ii : ii) * (Wi - Ui));
+           const aZ = LZ(QZ + (NZ ? 1 - ZZ : ZZ) * (GZ - QZ));
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3461-L3485` → after: `L247-L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L247-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L247-L712) · [Before (L3461-L3485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3461-L3485)

```diff
-         ...Xi.c,
-         children: (0, Qi.jsx)(Ri.e, {
-           ref: ni,
-           value: ui,
-           min: Ui,
-           max: Wi,
-           step: mi,
-           onChange: (ii, ui) => {
-             if ("keydown" !== ui.type) {
-               if ("mousemove" === ui.type && 0 === ui.buttons) return void ni.current.handleEnd();
-               if (ni.current.state.limit <= 0) return
-             }
-             li(ki(ii))
-           },
-           orientation: Gi,
-           reverse: Ii,
- ... (9 more removed lines; see GitHub link above)
+         ...uZ.e,
+         children: (0, qZ.jsx)(sZ.d, {
+           ref: MZ,
+           value: fZ,
+           min: QZ,
+           max: GZ,
+           step: pZ,
+           onChange: (ZZ, fZ) => {
+             if ("keydown" !== fZ.type) {
+               if ("mousemove" === fZ.type && 0 === fZ.buttons) return void MZ.current.handleEnd();
+               if (MZ.current.state.limit <= 0) return
+             }
+             yZ(LZ(ZZ))
+           },
+           orientation: rZ,
+           reverse: NZ,
+ ... (450 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3490-L3501` → after: `L746-L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L746-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L746-L804) · [Before (L3490-L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3490-L3501)

```diff
-     async function ti() {
-       const ii = Pi.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== vi.c.get("gameState") || (0, Si.q)() ? "confirm" : "cancel"
-       });
-       !0 === await ii.getResult() && (0, Di.reloadBloxd)()
+     var lZ = QZ(10927),
+       xZ = QZ(1018),
+       wZ = QZ(1084),
+       jZ = QZ(10897);
+     const BZ = {
+       compiler: "shaderPack:compilerUnavailable",
+       download: "shaderPackListing:useDownloadFailed",
+       apiVersion: "shaderPackListing:useOtherApiVersion",
+       invalid: "shaderPackListing:useInvalid",
+       errors: "shaderPackListing:useFailsHere",
+       save: "shaderPack:saveFailed"
+     };
+ 
+     function Zf(ZZ) {
+       const {
+         userContext: fZ
+ ... (43 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3506-L3511` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L809) · [Before (L3506-L3511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3506-L3511)

```diff
-         label: ui,
-         options: Ui,
-         value: ei,
-         onChange: Ri,
-         circleInfoText: Wi,
-         note: Gi
+         packUse: fZ
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3514-L3525` → after: `L821-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L821-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L821-L828) · [Before (L3514-L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3514-L3525)

```diff
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, Qi.jsxs)("div", {
-           className: "SliderText",
-           children: [ui, Wi && (0, Qi.jsx)(mi.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: Wi
-           })]
-         }), (0, Qi.jsx)(li.e, {
-           ariaLabel: ui,
-           options: Ui,
-           value: ei,
-           onChange: Ri
+         className: "ShaderPackUse",
+         children: [(0, MZ.jsxs)(vZ.k, {
+           disabled: !0 !== aZ || sZ || rZ,
+           loading: GZ,
+           onClick: yZ,
+           children: [(0, MZ.jsx)(WZ.d, {
+             name: NZ ? "check" : "download"
+           }), " ", QZ(NZ ? "shaderPackListing:inUse" : "shaderPackListing:use")]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3527-L3528` → after: `L830-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L830-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L830-L837) · [Before (L3527-L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3527-L3528)

```diff
-           className: "SettingNote",
-           children: Gi
+           className: "ShaderPackUseNote",
+           children: QZ("shaderPack:pausedOnIos")
+         }), !rZ && !1 === aZ && (0, MZ.jsx)("div", {
+           className: "ShaderPackUseNote",
+           children: QZ((0, xZ.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
+         }), pZ && (0, MZ.jsx)("div", {
+           className: "ShaderPackUseNote Error",
+           children: QZ(pZ)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3532-L3575` → after: `L841-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L841-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L841-L863) · [Before (L3532-L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3532-L3575)

```diff
-   },
-   13137: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => zi,
-       f: () => Qi,
-       j: () => vi,
-       m: () => Yi,
-       p: () => di,
-       r: () => Pi
-     });
-     var ei = Ui(2280),
-       Ri = Ui(7205);
-     const Wi = ii => ii >= 56320 && ii <= 57343,
-       mi = ii => ii >= 55296 && ii <= 56319,
-       li = (ii, ui) => ui >= 2 && Wi(ii.charCodeAt(ui - 1)) && mi(ii.charCodeAt(ui - 2)) ? ui - 2 : Math.max(0, ui - 1),
-       Gi = (ii, ui) => {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function Qf() {
+       var ZZ;
+       const {
+         t: fZ
+       } = (0, bZ.J)(), {
+         packId: QZ
+       } = (0, yZ.H)(), {
+         userContext: aZ,
+         isUserContextUpdating: rZ
+       } = (0, nZ.d)(), [NZ, gZ] = (0, pZ.useState)(null), [KZ, uZ] = (0, pZ.useState)(null), [zZ, hZ] = (0, pZ.useState)(0), cZ = (0, pZ.useRef)(0), {
+         label: AZ,
+         goBack: WZ
+       } = (0, LZ.h)();
+       (0, oZ.c)(WZ), (0, pZ.useEffect)((() => {
+         if (rZ || void 0 === QZ) return;
+ ... (7 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3577-L3655` → after: `L865-L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L865-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L865-L1045) · [Before (L3577-L3655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3577-L3655)

```diff
-       };
-     let Zi = !1;
-     const Xi = (ii, ui) => !!document.execCommand(ii, !1, ui) || (Zi || (Zi = !0, console.warn(`execCommand("${ii}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       Qi = (ii, ui) => {
-         Xi("insertText", ui) || Di(ii, function(ii, ui) {
-           let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const ei = ii.value.slice(0, ii.start),
-             Ri = ii.value.slice(ii.end);
-           let Wi = Ui < 0 ? ui.length : Math.max(0, Ui - ei.length - Ri.length);
-           Wi > 0 && Wi < ui.length && mi(ui.charCodeAt(Wi - 1)) && Wi--;
-           const li = ui.slice(0, Wi),
-             Gi = ei.length + li.length;
-           return {
-             value: ei + li + Ri,
-             start: Gi,
-             end: Gi
- ... (63 more removed lines; see GitHub link above)
+       }), [QZ, aZ, rZ, zZ]);
+       const SZ = () => {
+           hZ((ZZ => ZZ + 1))
+         },
+         XZ = (null === NZ || void 0 === NZ ? void 0 : NZ.packId) === QZ ? NZ : null,
+         EZ = (0, UZ.j)(),
+         tZ = Zf(null !== (ZZ = null === XZ || void 0 === XZ ? void 0 : XZ.live) && void 0 !== ZZ ? ZZ : null),
+         iZ = null !== XZ && void 0 !== XZ && XZ.live ? (0, MZ.jsx)(af, {
+           item: XZ.live,
+           favourites: EZ,
+           packUse: tZ
+         }) : null;
+       return (0, MZ.jsxs)("article", {
+         className: sZ()("ShaderPackInformation AnimFadeIn", (0, GZ.n)()),
+         children: [null !== XZ && (0, MZ.jsx)(qZ.e, {
+           meta: (0, IZ.R)(XZ.name)
+ ... (165 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3665` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1060) · [Before (L3665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3665)

```diff
-   13124: (ii, ui, Ui) => {
+   10958: (ZZ, fZ, QZ) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3675-L3682` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1063) · [Before (L3675-L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3675-L3682)

```diff
-       g: () => gi,
-       j: () => Oi,
-       k: () => si,
-       m: () => Zi,
-       p: () => Xi,
-       q: () => Pi,
-       u: () => Di,
-       y: () => qi
+       h: () => IZ
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3684-L3802` → after: `L1065-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1065-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1065-L1068) · [Before (L3684-L3802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3684-L3802)

```diff
-     var ei = Ui(31),
-       Ri = Ui(2280),
-       Wi = Ui(13130),
-       mi = Ui(13137),
-       li = Ui(3182);
-     const Gi = ii => (0, mi.j)(ii),
-       Ii = ii => {
-         const ui = ii.getBoundingClientRect();
-         return {
-           x: ui.left + ui.width / 2,
-           y: ui.top + ui.height / 2
-         }
-       },
-       vi = (ii, ui, Ui) => ({
-         bubbles: !0,
-         cancelable: !0,
- ... (103 more removed lines; see GitHub link above)
+     var aZ = QZ(74);
+     const sZ = "data-tab-swipe-ignore",
+       GZ = {
+         [sZ]: ""
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3804-L3807` → after: `L1070-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1070-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1070-L1119) · [Before (L3804-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3804-L3807)

```diff
-       ri = ii => {
-         var ui, Ui, ei, Ri;
-         return null !== (ui = null !== (Ui = null !== (ei = ii.getAttribute("data-pad-key")) && void 0 !== ei ? ei : ii.getAttribute("href")) && void 0 !== Ui ? Ui : null === (Ri = ii.querySelector("a[href]")) || void 0 === Ri ? void 0 : Ri.getAttribute("href")) && void 0 !== ui  … [truncated]
-       }
+       pZ = 60,
+       yZ = 2.5,
+       rZ = 700,
+       NZ = 24,
+       gZ = `input, textarea, select, [contenteditable], [${sZ}]`;
+ 
+     function IZ(ZZ, fZ, QZ) {
+       const sZ = (0, aZ.useRef)(QZ);
+       sZ.current = QZ, (0, aZ.useEffect)((() => {
+         const QZ = ZZ.current;
+         if (!fZ || null === QZ) return;
+         let aZ = null;
+         const GZ = ZZ => {
+             aZ = null;
+             const fZ = ZZ.touches[0];
+             1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
+ ... (34 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3809` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1121) · [Before (L3809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3809)

```diff
-   10685: (ii, ui, Ui) => {
+   10918: (ZZ, fZ, QZ) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3811-L3812` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1123-L1124) · [Before (L3811-L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3811-L3812)

```diff
-       d: () => Wi,
-       e: () => mi
+       e: () => GZ,
+       i: () => pZ
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3814` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1126) · [Before (L3814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3814)

```diff
-     var ei = Ui(80);
+     var aZ = QZ(74);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3819` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1131) · [Before (L3819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3819)

```diff
-         return Ui && null !== (ui = Ri.get(Ui)) && void 0 !== ui ? ui : null
+         return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3840` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1152) · [Before (L3840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3840)

```diff
-   13400: (ii, ui, Ui) => {
+   10897: (ZZ, fZ, QZ) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3842-L3845` → after: `L1154-L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1154-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1154-L1155) · [Before (L3842-L3845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3842-L3845)

```diff
-       d: () => Ri,
-       g: () => mi,
-       j: () => li,
-       m: () => Gi
+       b: () => sZ,
+       c: () => GZ
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L3847-L3860` → after: `L1157-L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L1157-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/210.js#L1157-L1162) · [Before (L3847-L3860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/210.js#L3847-L3860)

```diff
-     var ei = Ui(31);
-     const Ri = "touchSprintChanged";
-     let Wi = !0;
- 
-     function mi() {
-       return Wi
-     }
- 
-     function li(ii) {
-       ii !== Wi && (Wi = ii, ei.h.dS(Ri, ii))
-     }
- 
-     function Gi(ii, ui) {
-       return null !== ii && null !== ui && ii > ui
+     var aZ = QZ(34);
+     const sZ = "shaderPack";
+     async function GZ() {
+       var ZZ;
+       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L2)

```diff
- export const ids = [211, 293];
+ export const ids = [211];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L4)

```diff
-   42026: (ii, ui, Ui) => {
+   13532: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L8` → after: `L6-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L6-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L6-L38) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L6-L8)

```diff
-       b: () => Qi,
-       f: () => Di,
-       i: () => Xi
+       b: () => yZ
+     });
+     var aZ = QZ(20),
+       sZ = QZ(1509),
+       GZ = QZ(10927),
+       pZ = QZ(1395);
+ 
+     function yZ(ZZ) {
+       let {
+         note: fZ
+       } = ZZ;
+       const {
+         t: QZ
+       } = (0, sZ.J)(), {
+         clientEscMenuOptions: yZ
+       } = (0, aZ.p)(["clientEscMenuOptions"]);
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L40-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L40-L44) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L10)

```diff
-     var ei = Ui(1320),
+     var aZ = QZ(1509),
+       sZ = QZ(74),
+       GZ = QZ(2611),
+       pZ = QZ(2619),
+       yZ = QZ(1360),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L12-L18` → after: `L46-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L46-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L46-L185) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L12-L18)

```diff
-       Wi = Ui(4724),
-       mi = Ui(42039),
-       li = Ui(42062),
-       Gi = Ui(1470),
-       Ii = Ui(42034),
-       vi = Ui(42056),
-       Si = Ui(1366);
+       NZ = QZ(1581),
+       gZ = QZ(1909),
+       IZ = QZ(20),
+       CZ = QZ(116),
+       KZ = QZ(774),
+       vZ = QZ(10927),
+       uZ = QZ(4573),
+       qZ = QZ(2623),
+       zZ = QZ(2626),
+       hZ = QZ(13528),
+       oZ = QZ(13532),
+       nZ = QZ(481),
+       JZ = QZ(1395);
+     const cZ = {
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+ ... (124 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L22-L23` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L189-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L189-L195) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L22-L23)

```diff
-         achievementKey: ui,
-         unlockedAt: Ui
+         id: fZ,
+         elements: QZ,
+         actionButtons: sZ,
+         keyNames: GZ,
+         className: pZ,
+         keepPlace: yZ,
+         onHidden: rZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L26-L37` → after: `L198-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L198-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L198-L215) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L26-L37)

```diff
-         t: ei,
-         selectedLanguage: Ri
-       } = (0, Gi.H)(), li = (0, Wi.k)(ui), Pi = mi.g.getDefinition(ui);
-       if (!li || !Pi) return null;
-       const Di = null === Ui ? Pi.title : `${Pi.title}\n${ei("achievements:unlockedOn",{date:(0,vi.e)(Ri.code,Ui)})}`;
-       return (0, Si.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Di,
-         children: (0, Si.jsx)(Ii.c, {
-           scope: li.scope,
-           id: li.name,
-           locked: !1
+         t: NZ
+       } = (0, aZ.J)();
+       if (!PZ.m[fZ].hide) return (0, JZ.jsx)(UZ, {
+         className: pZ,
+         keepPlace: yZ
+       });
+       const IZ = (0, SZ.y)(QZ, fZ);
+       return (0, JZ.jsx)(gZ.U, {
+         className: pZ,
+         ariaLabel: NZ(IZ ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, PZ.x)(fZ, sZ, NZ, GZ)
+         }),
+         pressed: !IZ,
+         onClick: () => {
+           rZ(fZ, !IZ)
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L43` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L221) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L43)

```diff
-       var ui;
+       var fZ, QZ;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L45-L46` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L223-L232) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L45-L46)

```diff
-         unlock: Ui,
-         onPick: ei
+         id: sZ,
+         elements: GZ,
+         actionButtons: pZ,
+         keyNames: yZ,
+         className: rZ,
+         keepPlace: NZ,
+         onlyWhenMoved: IZ,
+         locked: CZ,
+         sizeOnly: KZ = !1,
+         onReset: vZ
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L50-L59` → after: `L236-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L236-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L236-L254) · [Before (L50-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L50-L59)

```diff
-       } = (0, Gi.H)(), Wi = null === Ui.achKey ? null : mi.g.getDefinition(Ui.achKey);
-       if (null !== Ui.achKey && !Wi) return null;
-       const li = null !== Ui.achKey ? (0, Si.jsx)(Pi, {
-         achievementKey: Ui.achKey,
-         unlockedAt: Ui.achUnlockedAt
-       }) : (0, Si.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Ri("achievements:secretTitle"),
-         children: (0, Si.jsx)(Zi, {
-           scope: Ui.achScope
+       } = (0, aZ.J)(), qZ = KZ ? 1 === (null !== (fZ = null === (QZ = GZ[sZ]) || void 0 === QZ ? void 0 : QZ[2]) && void 0 !== fZ ? fZ : 1) : (0, SZ.N)(GZ[sZ]);
+       return IZ && qZ ? (0, JZ.jsx)(UZ, {
+         className: rZ,
+         keepPlace: NZ
+       }) : (0, JZ.jsx)(gZ.U, {
+         className: rZ,
+         disabled: qZ || CZ,
+         ariaLabel: uZ("hudLayout:resetElement", {
+           name: (0, PZ.x)(sZ, pZ, uZ, yZ)
+         }),
+         analyticsClick: {
+           id: "hud_layout.reset_element",
+           value: sZ
+         },
+         onClick: ZZ => {
+           IZ && OZ(ZZ.currentTarget), vZ(sZ)
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L61-L68` → after: `L256-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L256-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L256-L293) · [Before (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L61-L68)

```diff
-       });
-       return ei ? (0, Si.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.title) && void 0 !== ui ? ui : Ri("achievements:secretTitle"),
-         onClick: ei,
-         children: li
-       }) : li
+       })
+     }
+ 
+     function DZ(ZZ) {
+       let {
+         id: fZ,
+         actionButtons: QZ,
+         keyNames: sZ,
+         className: GZ,
+         keepPlace: pZ,
+         locked: yZ,
+         lockable: rZ,
+         onLocked: NZ
+       } = ZZ;
+       const {
+         t: IZ
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L73` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L298-L301) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L73)

```diff
-         scope: ui
+         className: fZ,
+         open: QZ,
+         name: sZ,
+         onToggle: GZ
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L75-L79` → after: `L303-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L303-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L303-L321) · [Before (L75-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L75-L79)

```diff
-       return (0, Si.jsx)(Ii.c, {
-         scope: ui,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: pZ
+       } = (0, aZ.J)();
+       return (0, JZ.jsx)(gZ.U, {
+         className: fZ,
+         ariaLabel: pZ(QZ ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: sZ
+         }),
+         pressed: QZ,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: QZ ? "close" : "open"
+         },
+         onClick: () => {
+           GZ(!QZ)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L84` → after: `L326-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L326-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L326-L351) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L84)

```diff
-       return mi.g.getKnownKeys(ii)
+       const fZ = ZZ.closest("[data-hud-row]"),
+         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.querySelector(".HudElementRowName");
+       fZ && QZ && function(ZZ, fZ) {
+         var QZ;
+         ZZ.contains(document.activeElement) && fZ.focus({
+           preventScroll: !0
+         }), null === (QZ = (0, HZ.e)()) || void 0 === QZ || QZ.handOverPadFocus(ZZ, fZ)
+       }(fZ, QZ)
+     }
+ 
+     function FZ() {
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, JZ.jsx)(gZ.U, {
+         className: "HudFixJoystickButton",
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L89-L92` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L379-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L379-L385) · [Before (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L89-L92)

```diff
-         showcase: ui,
-         compact: Ui = !1,
-         showsEmptySlots: ei = !1,
-         onPick: Wi
+         id: fZ,
+         slot: QZ,
+         icon: aZ,
+         label: GZ,
+         hidden: pZ,
+         className: yZ,
+         face: NZ
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L94-L97` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L387-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L387-L392) · [Before (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L94-L97)

```diff
-       const Gi = Xi(ui);
-       return (0, Si.jsx)("div", {
-         className: Ri()("AchievementShowcaseBanner", {
-           Compact: Ui
+       const gZ = (0, sZ.useRef)(null);
+       return (0, sZ.useLayoutEffect)((() => {
+         NZ && gZ.current && (0, gf.k)(gZ.current, NZ)
+       }), [NZ]), (0, JZ.jsxs)("div", {
+         className: rZ()("TouchKeyHit", `TouchSlot${QZ}`, yZ, {
+           HudPreviewGhost: pZ.has(fZ)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L99-L124` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L394-L407) · [Before (L99-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L99-L124)

```diff
-         children: Array.from({
-           length: ei ? li.e : Gi.length
-         }, ((ii, ui) => {
-           const ei = ui < Gi.length ? Gi[ui] : null,
-             li = null === ei ? null : mi.g.getDefinition(ei),
-             Ii = (0, Si.jsxs)(Si.Fragment, {
-               children: [null !== ei && (0, Si.jsx)(Pi, {
-                 achievementKey: ei,
-                 unlockedAt: null
-               }), !Ui && li && (0, Si.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: li.title
-               })]
-             });
-           return Wi && null !== ei && li ? (0, Si.jsx)("button", {
-             type: "button",
- ... (10 more removed lines; see GitHub link above)
+         ...Cf(fZ),
+         children: [NZ && (0, JZ.jsx)("div", {
+           ref: gZ,
+           className: rZ()("TouchKey", {
+             Labelled: NZ.classList.contains("Labelled")
+           })
+         }), !NZ && (0, JZ.jsxs)("div", {
+           className: rZ()("TouchKey", {
+             Labelled: void 0 !== GZ
+           }),
+           children: [aZ && (0, JZ.jsx)(tZ.d, {
+             name: aZ
+           }), void 0 !== GZ && (0, JZ.jsx)("span", {
+             className: "TouchKeyLabel",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L126-L127` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L409-L410) · [Before (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L126-L127)

```diff
-           }, null !== ei && void 0 !== ei ? ei : `empty${ui}`)
-         }))
+           })]
+         })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L152-L154` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L416-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L416-L417) · [Before (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L152-L154)

```diff
-         player: ui,
-         own: Ui,
-         openOnKey: ei
+         item: fZ,
+         selected: QZ
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L156-L164` → after: `L419-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L419-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L419-L426) · [Before (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L156-L164)

```diff
-       const Ri = (0, Di.usePlayerAchievements)({
-         ...(0, Di.getPlayerAchievementsRequest)(ui),
-         achAll: !0
-       });
-       return (0, Zi.jsx)(Qi, {
-         name: ui.name,
-         state: Ri,
-         own: Ui,
-         openOnKey: ei
+       const aZ = (0, sZ.useRef)(null);
+       return (0, sZ.useLayoutEffect)((() => {
+         aZ.current && (0, gf.k)(aZ.current, fZ)
+       }), [fZ]), (0, JZ.jsx)("div", {
+         ref: aZ,
+         className: rZ()("InvenItem", {
+           Selected: QZ
+         })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L170-L173` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L439-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L439-L442) · [Before (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L170-L173)

```diff
-         name: ui,
-         state: Ui,
-         own: ei = null,
-         openOnKey: Ri = null
+         id: fZ,
+         hidden: QZ,
+         parked: aZ,
+         unslotted: sZ
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L175-L194` → after: `L444-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L444-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L444-L460) · [Before (L175-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L175-L194)

```diff
-       const {
-         t: li
-       } = (0, Wi.H)(), Ii = (0, vi.e)(), Di = "loaded" === Ui.status ? Ui.response : null, Xi = (0, Gi.e)(Di, ei), {
-         snapshot: Qi
-       } = Xi, zi = {
-         claims: Xi.claims,
-         saveShowcase: Xi.saveShowcase,
-         rarities: Ii,
-         friends: null
-       };
-       return (0, Zi.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, Zi.jsx)(Pi.c, {
-           children: li("achievements:playerAchievements", {
-             name: ui
-           })
- ... (4 more removed lines; see GitHub link above)
+       return (0, JZ.jsx)("div", {
+         className: rZ()("TopRightIcon", pf.p[fZ], {
+           HudPreviewGhost: QZ.has(fZ),
+           [Gf.b]: void 0 !== aZ,
+           [Gf.e]: sZ
+         }),
+         style: void 0 === aZ ? void 0 : {
+           "--parked": aZ
+         },
+         children: (0, JZ.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...Cf(fZ),
+           children: (0, JZ.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, JZ.jsx)(tZ.d, {
+               name: uf[fZ]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L196-L206` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L462) · [Before (L196-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L196-L206)

```diff
-         }), "loading" === Ui.status && (0, Zi.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === Ui.status || Di && !Qi) && (0, Zi.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: li("achievements:loadFailed")
-         }), Qi && (0, Zi.jsx)(Si.c, {
-           snapshot: Qi,
-           context: zi,
-           openOnKey: Ri,
-           tabsInMenuBar: !1
-         })]
+         })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L219-L220` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L468-L470) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L219-L220)

```diff
-         claim: ui,
-         onClaim: Ui
+         portraitPhone: fZ,
+         hidden: QZ,
+         moved: aZ
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L222-L253` → after: `L472-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L472-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L472-L498) · [Before (L222-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L222-L253)

```diff
-       const {
-         t: ei,
-         selectedLanguage: Ri
-       } = (0, Wi.H)(), mi = Ri.code, li = (0, Ti.f)(ui.keys.join()), Gi = ui.keys.length, Ii = Gi > 0, vi = (0, di.S)(ei, mi, ui.xp);
-       let Si = null;
-       if (ui.inGames > 0) {
-         const ii = {
-           count: ui.inGames.toLocaleString(mi)
-         };
-         Si = null === ui.inGameScope ? ei(Ii ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ii) : ei(Ii ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...ii,
-           game: (0, di.B)(ei, ui.inGameScope)
-         })
-       }
-       return (0, Zi.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
- ... (16 more removed lines; see GitHub link above)
+       const sZ = [...SZ.L].reverse(),
+         GZ = sZ.filter((ZZ => QZ.has(ZZ) && !aZ.has(ZZ))),
+         pZ = (0, If.c)();
+       return (0, JZ.jsx)("div", {
+         className: rZ()("TopRightIcons TouchInGame", {
+           Column: fZ
+         }),
+         children: sZ.map((ZZ => {
+           const fZ = GZ.indexOf(ZZ);
+           return [(0, JZ.jsx)(qf, {
+             id: ZZ,
+             hidden: QZ,
+             parked: fZ < 0 ? void 0 : fZ,
+             unslotted: QZ.has(ZZ) && aZ.has(ZZ)
+           }, ZZ), "settings" === ZZ && pZ && (0, JZ.jsx)("div", {
+             className: "TopRightIcon TopRightPlayerList",
+ ... (11 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L259-L260` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L504-L506) · [Before (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L259-L260)

```diff
-         player: ui,
-         isOwnProfile: Ui
+         social: fZ,
+         hidden: QZ,
+         moved: aZ
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L262-L276` → after: `L508-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L508-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L508-L578) · [Before (L262-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L262-L276)

```diff
-       const ei = (0, Di.usePlayerAchievements)((0, Di.getPlayerAchievementsRequest)(ui));
-       return (0, Zi.jsx)(ri, {
-         state: ei,
-         isOwnProfile: Ui,
-         onClaim: li.c,
-         onSeeAll: ii => {
-           ! function(ii, ui) {
-             let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             Ii.NotificationProvider.showCustomPopup({
-               body: (0, Zi.jsx)(Xi, {
-                 player: ii,
-                 own: ui,
-                 openOnKey: Ui
-               }),
-               middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
+       const sZ = SZ.Z.filter((ZZ => fZ || "social" !== ZZ)),
+         GZ = sZ.filter((ZZ => QZ.has(ZZ) && !aZ.has(ZZ)));
+       return (0, JZ.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...Cf("menuRow"),
+         children: sZ.map((ZZ => {
+           const fZ = GZ.indexOf(ZZ);
+           return (0, JZ.jsxs)("div", {
+             className: rZ()("SecondaryButton LeftMenuButton", pf.p[ZZ], {
+               HudPreviewGhost: QZ.has(ZZ),
+               [Gf.b]: fZ >= 0
+             }),
+             style: fZ < 0 ? void 0 : {
+               "--parked": fZ
+             },
+             ...Cf(ZZ),
+ ... (55 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L278-L279` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L580-L581) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L278-L279)

```diff
-           }(ui, Ui ? Gi.b : null, ii)
-         }
+           })
+         })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L286-L289` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L603) · [Before (L286-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L286-L289)

```diff
-         state: Ui,
-         isOwnProfile: ei,
-         onClaim: Ri,
-         onSeeAll: mi
+         ghost: fZ
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L293-L315` → after: `L607-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L607-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L607-L646) · [Before (L293-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L293-L315)

```diff
-       } = (0, Wi.H)(), Gi = (0, si.d)(), Ii = "loaded" === Ui.status ? Ui.response.achView : void 0;
-       if (null === Ii || Ii && !(0, Oi.l)(Ii, ei)) return null;
-       const vi = "loaded" === Ui.status && ei ? Ui.response.achOwnClaimable : null;
-       return (0, Zi.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, Zi.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: li("achievements:tab")
-         }), "loading" === Ui.status && (0, Zi.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === Ui.status && (0, Zi.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: li("achievements:loadFailed")
-         }), Ii && ((null !== (ui = Ii.achXp) && void 0 !== ui ? ui : 0) > 0 || (0, Oi.j)(Ii) ? (0, Zi.jsx)(ki, {
-           view: Ii,
-           isOwnProfile: ei,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
+       return (0, JZ.jsx)("div", {
+         className: rZ()("EffectInfosWrapper", {
+           HudPreviewGhost: fZ
+         }),
+         ...Cf("effects"),
+         children: nf.map((ZZ => {
+           let {
+             icon: fZ,
+             labelKey: aZ,
+             level: sZ,
+             leftMs: GZ
+           } = ZZ;
+           return (0, JZ.jsxs)("div", {
+             className: "EffectInfo",
+             children: [(0, JZ.jsx)("span", {
+ ... (24 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L322-L326` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L676-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L676-L684) · [Before (L322-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L322-L326)

```diff
-         view: Ui,
-         isOwnProfile: li,
-         claim: Gi,
-         onClaim: Ii,
-         onSeeAll: vi
+         presence: fZ,
+         portraitPhone: QZ,
+         hidden: sZ,
+         actionButtons: GZ,
+         joystickFixed: pZ,
+         keysAbove: yZ,
+         auraBar: gZ,
+         moved: IZ,
+         newHud: KZ = !1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L329-L331` → after: `L687-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L687-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L687-L704) · [Before (L329-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L329-L331)

```diff
-         t: Si,
-         selectedLanguage: Pi
-       } = (0, Wi.H)(), [Di, Xi] = (0, ei.useState)(!1), Qi = (0, Yi.i)(Ui.achShowcase), si = (0, Oi.g)(Ui), ti = (0, Oi.f)(si.length), Ti = (0, Oi.b)(Ui);
+         t: vZ
+       } = (0, aZ.J)(), {
+         faces: uZ,
+         items: qZ
+       } = fZ, zZ = ZZ => ({
+         HudPreviewGhost: (0, PZ.F)(ZZ, KZ).some((ZZ => sZ.has(ZZ)))
+       }), hZ = (0, JZ.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, JZ.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, JZ.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, JZ.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: vZ("hudLayout:previewGameName")
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L333-L348` → after: `L706-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L706-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L706-L714) · [Before (L333-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L333-L348)

```diff
-         className: "PlayerProfileAchievementsBody",
-         children: [Ri.b && (0, Zi.jsx)(mi.c, {
-           level: (0, Ri.l)(null !== (ui = Ui.achXp) && void 0 !== ui ? ui : 0),
-           totalXp: li ? Ui.achXp : void 0
-         }), Gi && (0, Zi.jsx)(qi, {
-           claim: Gi,
-           onClaim: Ii
-         }), (Qi.length > 0 || li) && (0, Zi.jsxs)("div", {
-           className: "PlayerProfileAchievementsPennant",
-           children: [(0, Zi.jsx)(Yi.b, {
-             showcase: Qi,
-             showsEmptySlots: li,
-             onPick: vi
-           }), li && 0 === Qi.length && (0, Zi.jsx)("div", {
-             className: "PlayerProfileAchievementsNote",
-             children: Si("achievements:showcaseHint")
+         className: rZ()("InGameUi HudPreviewInGameUi", {
+           [bf.e]: KZ
+         }),
+         children: [KZ && (0, JZ.jsxs)("div", {
+           className: Af.q,
+           children: [hZ, (0, JZ.jsx)(hf, {
+             social: CZ.featureFlags.useSocialFeatures,
+             hidden: sZ,
+             moved: IZ
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L350-L360` → after: `L716-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L716-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L716-L787) · [Before (L350-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L350-L360)

```diff
-         }), si.length > 0 && (0, Zi.jsx)("div", {
-           className: "PlayerProfileAchievementsSets",
-           children: (Di ? si : si.slice(0, ti)).map((ii => (0, Zi.jsxs)("div", {
-             className: "PlayerProfileAchievementsSet",
-             children: [(0, Zi.jsx)("span", {
-               className: "PlayerProfileAchievementsSetName",
-               children: (0, di.B)(Si, ii.achScope)
-             }), (0, Zi.jsx)(zi.d, {
-               value: ii.achUnlocked,
-               target: ii.achTotal,
-               compact: !0
+         }), !KZ && (0, JZ.jsx)("div", {
+           className: "InGameHeaderContainer Touchscreen",
+           children: hZ
+         }), (0, JZ.jsx)("div", {
+           className: "TopLeftElements",
+           children: (0, JZ.jsx)("div", {
+             className: "InGameHeaderAndChat",
+             children: (0, JZ.jsxs)("div", {
+               className: rZ()("Chat", {
+                 MinTouchText: KZ
+               }),
+               children: [(0, JZ.jsx)("div", {
+                 className: "ChatMessages HideScrollbar",
+                 children: [vZ("hudLayout:previewChatLine"), vZ("hudLayout:previewChatJoined", {
+                   name: "Arthur"
+                 }), vZ("hudLayout:previewChatJoined", {
+ ... (56 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L373-L393` → after: `L790-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L790-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L790-L1029) · [Before (L373-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L373-L393)

```diff
-         }), Ti.length > 0 && (0, Zi.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, Zi.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: Si("achievements:latest")
-           }), Ti.map(((ii, ui) => {
-             var Ui;
-             return (0, Zi.jsx)(Yi.f, {
-               unlock: ii,
-               onPick: () => {
-                 vi(ii.achKey)
-               }
-             }, null !== (Ui = ii.achKey) && void 0 !== Ui ? Ui : `secret${ui}`)
-           }))]
-         }), (0, Zi.jsx)("button", {
-           type: "button",
- ... (5 more removed lines; see GitHub link above)
+         }), (0, JZ.jsx)("div", {
+           className: "HudPreviewCrosshair"
+         }), (0, JZ.jsx)("div", {
+           className: "TouchInteractHit HudPreviewInteract",
+           children: (0, JZ.jsxs)("div", {
+             className: "TouchInteractKey",
+             ...Cf("interact"),
+             children: [(0, JZ.jsx)("div", {
+               className: "TouchInteractIcon",
+               children: (0, JZ.jsx)(tZ.d, {
+                 name: "hand-back-point-up"
+               })
+             }), (0, JZ.jsx)("div", {
+               children: vZ("hudLayout:previewInteract")
+             })]
+           })
+ ... (224 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L397-L409` → after: `L1033-L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L1033-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L1033-L1047) · [Before (L397-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L397-L409)

```diff
-   },
-   42074: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => Pi,
-       e: () => Gi,
-       f: () => Si,
-       g: () => Ii,
-       j: () => mi,
-       l: () => li
-     });
-     var ei = Ui(42039),
-       Ri = Ui(4729),
-       Wi = Ui(4724);
+     var Xf = QZ(1415),
+       df = QZ(7349),
+       Ef = QZ(7362);
+     const tf = "HudPreviewDoc",
+       Hf = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         bagOnly: "TouchHotbarBagOnly",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       Pf = new Set([tf, ...Object.values(Hf), ...Object.values(Ef.b)]),
+       Uf = new Set(SZ.E.map(pf.D)),
+       kf = new Set(pf.g),
+       Vf = 'style, link[rel="stylesheet"]';
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L411-L412` → after: `L1049-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L1049-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L1049-L1104) · [Before (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L411-L412)

```diff
-     function mi(ii) {
-       return ii.achRecent.length > 0 || ii.achSets.some((ii => ii.achUnlocked > 0))
+     function Df(ZZ, fZ, QZ, aZ) {
+       const sZ = new Map,
+         GZ = new Set,
+         pZ = new URL(ZZ.baseURI).origin,
+         yZ = fZ => {
+           var QZ;
+           if ("LINK" !== fZ.nodeName) return !0;
+           const aZ = null === (QZ = fZ.getAttribute("href")) || void 0 === QZ ? void 0 : QZ.trim();
+           if (!aZ) return !1;
+           try {
+             return new URL(aZ, ZZ.baseURI).origin === pZ
+           } catch {
+             return !1
+           }
+         };
+       let rZ = null;
+ ... (40 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L415-L417` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L1107-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L1107-L1111) · [Before (L415-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L415-L417)

```diff
-     function li(ii, ui) {
-       var Ui;
-       return ui || (null !== (Ui = ii.achXp) && void 0 !== Ui ? Ui : 0) > 0 || mi(ii)
+     function Yf(ZZ, fZ, QZ) {
+       const aZ = [...ZZ.documentElement.classList].filter((ZZ => !Pf.has(ZZ) && !kf.has(ZZ))),
+         sZ = [...fZ.documentElement.classList].filter((ZZ => kf.has(ZZ))),
+         GZ = [tf, Hf.hotbar, Hf.hasShop, Hf.hasBag, ...Object.values(Ef.b)];
+       "above" === QZ ? GZ.push(Hf.keysAbove) : "bagOnly" === QZ && GZ.push(Hf.bagOnly), fZ.documentElement.className = [...aZ, ...GZ, ...sZ].join(" ")
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L420-L436` → after: `L1116-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L1116-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L1116-L1133) · [Before (L420-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L420-L436)

```diff
-     function Gi(ii, ui) {
-       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ei.g;
-       const mi = [],
-         li = [];
-       let Gi = 0;
-       for (const ei of ii) {
-         const ii = Ui.getDefinition(ei);
-         ii && Ui.givesClaimAt(ei, ui) && (Ui.isClaimableIn(ei, []) ? (mi.push(ei), Gi += (0, Ri.fb)(ii)) : li.push((0, Wi.k)(ei).scope))
-       }
-       if (0 === mi.length && 0 === li.length) return null;
-       const Ii = new Set(li);
-       return {
-         keys: mi,
-         xp: Gi,
-         inGames: li.length,
-         inGameScope: 1 === Ii.size ? [...Ii][0] : null
- ... (1 more removed lines; see GitHub link above)
+     function Tf(ZZ, fZ, QZ, aZ, sZ) {
+       let GZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const pZ = (0, SZ.G)(QZ, aZ, "joystick"),
+         yZ = (0, pf.H)((0, pf.V)(QZ, aZ, sZ), aZ),
+         rZ = yZ.classes.filter((ZZ => !Uf.has(ZZ))),
+         NZ = fZ.documentElement,
+         gZ = QZ.hudLayouts[aZ].hudSafe,
+         IZ = (0, pf.L)(gZ, window.innerWidth, window.innerHeight, Rf(), gZ ? (0, pf.Z)(fZ) : 0);
+       (0, pf.ab)({
+         ...yZ,
+         classes: rZ
+       }, {
+         vars: NZ,
+         safe: NZ,
+         classes: NZ
+       }), NZ.style.setProperty("--preview-joystick-shift-left", `${IZ[3]}px`), NZ.style.setProperty("--preview-joystick-shift-bottom", `${IZ[2]}px`), NZ.style.setProperty("--preview-joystick-scale", String(pZ[2])), (0, df.e)(NZ, fZ, QZ, aZ, GZ);
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L439-L440` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L1136-L1137) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L439-L440)

```diff
-     function Ii(ii) {
-       return ii.achSets.filter((ii => ii.achScope !== Ri.mb && ii.achUnlocked > 0)).sort(((ii, ui) => ui.achUnlocked - ii.achUnlocked || ui.achUnlocked / ui.achTotal - ii.achUnlocked / ii.achTotal))
+     function Rf() {
+       return (0, pf.U)(IZ.e.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L445` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L1141) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L445)

```diff
-       return ii > vi + 1 ? vi : ii
+       return (0, pf.y)(Rf(), (0, pf.Z)(ZZ))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L448-L449` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L1144-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L1144-L1154) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L448-L449)

```diff
-     function Pi(ii) {
-       return ii.achRecent.filter((ui => null === ui.achKey || !ii.achShowcase.includes(ui.achKey)))
+     function lf(ZZ, fZ, QZ) {
+       const aZ = ZZ.documentElement.style,
+         sZ = (0, pf.R)(fZ),
+         GZ = aZ.getPropertyValue(sZ);
+       try {
+         return QZ((ZZ => {
+           aZ.setProperty(sZ, String(ZZ))
+         }))
+       } finally {
+         "" === GZ ? aZ.removeProperty(sZ) : aZ.setProperty(sZ, GZ)
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L471-L480` → after: `L1157-L3129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L1157-L3129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L1157-L3129) · [Before (L471-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L471-L480)

```diff
-     function zi(ii) {
-       let {
-         tabs: ui,
-         value: Ui,
-         onChange: ei,
-         ariaLabel: zi,
-         reselectable: Yi,
-         rowRef: di,
-         swipeable: si = !1,
-         dropdown: Oi = !1
+     function xf(ZZ, fZ) {
+       const [QZ, aZ] = lf(ZZ, "hotbar", (fZ => {
+         const QZ = QZ => {
+           var aZ, sZ;
+           return fZ(QZ), null !== (aZ = null === (sZ = ZZ.querySelector(".HotBarGameItemsContainer")) || void 0 === sZ ? void 0 : sZ.getBoundingClientRect().width) && void 0 !== aZ ? aZ : 0
+         };
+         return [QZ(1), QZ(SZ.h)]
+       }));
+       return QZ <= 0 ? SZ.h : Math.min(SZ.h, Math.max(1, Math.floor(aZ / QZ / fZ + 1e-6) * fZ))
+     }
+     const wf = 3,
+       jf = .5,
+       Bf = ZZ => ZZ.right - ZZ.left;
+     const ZQ = (ZZ, fZ) => Math.abs((0, lZ.b)(ZZ).x - (0, lZ.b)(fZ).x) + Math.abs((0, lZ.b)(ZZ).y - (0, lZ.b)(fZ).y) + Math.abs(Bf(ZZ) - Bf(fZ));
+ 
+     function fQ(ZZ, fZ, QZ, aZ, sZ) {
+ ... (1957 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L482-L508` → after: `L3131-L3141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R3131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L3131-L3141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L3131-L3141) · [Before (L482-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L482-L508)

```diff
-       const ti = (0, Wi.useRef)(null),
-         Ti = null !== di && void 0 !== di ? di : ti,
-         {
-           tabs: qi,
-           body: gi,
-           pageTabs: ri
-         } = (0, Wi.useContext)(Gi.h);
-       (0, Ii.f)(gi, si && null !== qi, (ii => {
-         const Ri = ui.findIndex((ii => ii.value === Ui)),
-           Wi = ui[Ri + ii];
-         void 0 !== Wi && ei(Wi.value)
-       }));
-       const ki = (0, Zi.n)(Pi.v),
-         ji = ui.length > 1 && (ki || Oi || ri),
-         ni = ri && ui.length < 2;
-       if ((0, Di.e)(Ti, {
- ... (11 more removed lines; see GitHub link above)
+       return (0, GZ.jsxs)("button", {
+         ref: fZ,
+         type: "button",
+         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
+         "aria-expanded": yZ,
+         onClick: rZ,
+         children: [(0, GZ.jsx)(sZ.d, {
+           name: QZ,
+           className: "FeaturedSettingsEntryIcon"
+         }), (0, GZ.jsxs)("span", {
+           className: "FeaturedSettingsEntryText",
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L510-L513` → after: `L3143-L3144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R3143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L3143-L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L3143-L3144) · [Before (L510-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L510-L513)

```diff
-             className: "MenuBarTabIcon",
-             children: (0, Qi.jsx)(li.b, {
-               icon: ii.icon
-             })
+             className: "FeaturedSettingsEntryTitle",
+             children: aZ
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L515-L516` → after: `L3146-L3147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R3146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L3146-L3147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/211.js#L3146-L3147) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/211.js#L515-L516)

```diff
-             className: "MenuBarTabLabel",
-             children: ii.label
+             className: "FeaturedSettingsEntrySub",
+             children: pZ
```
