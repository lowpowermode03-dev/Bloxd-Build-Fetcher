# Changed — Bundle Modifications Report (Part 034 / 129)

- **Updated at**: `2026-12-27T20:02 JST`
- **Part**: `34 / 129` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 16. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1765-L1768` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L211-L213) · [Before (L1765-L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1765-L1768)

```diff
-         clips: ui,
-         saver: Ui,
-         goTo: mi,
-         openFullList: Gi
+         tutorial: fZ,
+         step: QZ,
+         enabled: aZ = !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1770-L1795` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L215-L216) · [Before (L1770-L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1770-L1795)

```diff
-       const {
-         t: Ii
-       } = (0, Wi.H)(), [vi, Si] = (0, ei.useState)(!1), Di = Zi(ui);
-       if (0 === Di.length) return null;
-       const Qi = Di.length > Ri.g && !vi;
-       return (0, Pi.jsxs)("div", {
-         className: "ProfileMatchList PlayerProfileSavedMatches",
-         children: [(0, Pi.jsx)("div", {
-           className: "ProfileMatchListTitle SmallTextBold",
-           children: Ii("matchHistory:savedMatches")
-         }), (0, Pi.jsx)(Xi, {
-           clips: Qi ? Di.slice(0, Ri.g) : Di,
-           saver: Ui,
-           goTo: mi
-         }), Qi && (0, Pi.jsx)("button", {
-           type: "button",
- ... (10 more removed lines; see GitHub link above)
+       const sZ = vZ(fZ);
+       return aZ && sZ === QZ
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1798-L1802` → after: `L219-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L219-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L219-L240) · [Before (L1798-L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1798-L1802)

```diff
-     function Zi(ii) {
-       const {
-         removed: ui
-       } = (0, vi.q)();
-       return ii.filter((ii => !ui.has(ii.key)))
+     function zZ(ZZ, fZ) {
+       const QZ = (0, CZ.s)(ZZ),
+         aZ = QZ.indexOf(fZ);
+       return !QZ.slice(aZ + 1).some((fZ => (0, CZ.C)(ZZ, fZ)))
+     }
+ 
+     function hZ(ZZ, fZ, QZ, aZ) {
+       let {
+         tutorial: sZ,
+         step: GZ,
+         waitForClick: pZ = !1,
+         onPrevious: yZ
+       } = ZZ;
+       const rZ = fZ && (0, CZ.z)(sZ, GZ),
+         NZ = fZ && !zZ(sZ, GZ),
+         IZ = pZ ? aZ : QZ;
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1807-L1809` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L245-L249) · [Before (L1807-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1807-L1809)

```diff
-         clips: ui,
-         saver: Ui,
-         goTo: Ri
+         tutorial: fZ,
+         step: QZ,
+         text: aZ,
+         waitForClick: sZ = !1,
+         onPrevious: GZ
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1812-L1886` → after: `L252-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L252-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L252-L280) · [Before (L1812-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1812-L1886)

```diff
-         t: Di,
-         selectedLanguage: Zi
-       } = (0, Wi.H)(), [Xi, Qi] = (0, ei.useState)(new Set), [zi] = (0, ei.useState)(Date.now), Yi = (0, Wi.s)(Zi.code, "homePage:profileTimeAgo");
-       return (0, Pi.jsx)("div", {
-         className: "MatchHistoryRows",
-         children: ui.map((ii => {
-           const ui = (0, Si.v)(ii.game);
-           return (0, Pi.jsxs)("div", {
-             className: "SavedMatchRow",
-             children: [(0, Pi.jsxs)("button", {
-               type: "button",
-               className: "MatchHistoryRow Result-none",
-               onClick: () => {
-                 Ri((0, Si.A)(ii.key, ii.game))
-               },
-               ...(0, li.getAnalyticsClickAttributes)({
- ... (59 more removed lines; see GitHub link above)
+         t: pZ
+       } = (0, IZ.J)(), yZ = zZ(fZ, QZ);
+       return (0, KZ.jsxs)(KZ.Fragment, {
+         children: [(0, KZ.jsx)("div", {
+           className: "TutorialStepText",
+           children: aZ
+         }), (0, KZ.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, CZ.z)(fZ, QZ) && (0, KZ.jsx)(rZ.g, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === GZ || void 0 === GZ || GZ(), (0, CZ.v)(fZ, QZ)
+             },
+             children: pZ("tutorial:back")
+           }), !sZ && (0, KZ.jsx)(rZ.d, {
+             className: "TutorialStepButton",
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1889-L1931` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L283) · [Before (L1889-L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1889-L1931)

```diff
-   },
-   38995: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => zi
-     });
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(7393),
-       mi = Ui(1470),
-       li = Ui(1845),
-       Gi = Ui(1939),
-       Ii = Ui(1996),
-       vi = Ui(1803),
-       Si = Ui(4707),
-       Pi = Ui(1557),
-       Di = Ui(1366);
- ... (27 more removed lines; see GitHub link above)
+     const nZ = 6;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1935` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L287-L288) · [Before (L1935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1935)

```diff
-         platform: ui
+         rect: fZ,
+         margin: QZ
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1937-L1946` → after: `L290-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L290-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L290-L326) · [Before (L1937-L1946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1937-L1946)

```diff
-       const Ui = "youtube" === ui;
-       return (0, Di.jsxs)("span", {
-         className: Ri()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: Ui
-         }),
-         children: [Ui && (0, Di.jsx)(Si.c, {
-           variant: "white"
-         }), !Ui && (0, Di.jsx)(li.e, {
-           name: Zi[ui].icon,
-           kit: "brands"
+       const aZ = Math.max(0, fZ.top - QZ),
+         sZ = fZ.bottom + QZ,
+         GZ = Math.max(0, fZ.left - QZ),
+         pZ = fZ.right + QZ;
+       return (0, KZ.jsxs)(KZ.Fragment, {
+         children: [(0, KZ.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: aZ
+           }
+         }), (0, KZ.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1953-L1957` → after: `L333-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L333-L339) · [Before (L1953-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1953-L1957)

```diff
-         platform: ui,
-         link: Ui,
-         editable: ei,
-         userContext: Ri,
-         onLinksUpdated: Si
+         target: fZ,
+         placement: QZ,
+         boxRef: aZ,
+         className: rZ,
+         spotlight: gZ = !0,
+         spotlightMargin: IZ = nZ,
+         children: CZ
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1960-L1987` → after: `L342-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L342-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L342-L369) · [Before (L1960-L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1960-L1987)

```diff
-         t: Qi
-       } = (0, mi.H)(), zi = Zi[ui];
-       if (!Ui && !ei) return null;
- 
-       function Yi() {
-         var ii;
-         if (!Ri || !Si) return;
-         vi.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: zi.name
-             }
-           },
-           prefixText: Wi.v[ui],
-           placeholderText: "playBloxd",
- ... (12 more removed lines; see GitHub link above)
+         getArrowProps: vZ,
+         getTooltipProps: uZ,
+         setTooltipRef: qZ,
+         setTriggerRef: zZ,
+         update: hZ
+       } = (0, yZ.b)({
+         placement: QZ,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, IZ]
+       });
+       (0, GZ.useLayoutEffect)((() => {
+         zZ(fZ)
+       }), [fZ, zZ]);
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L1990-L2032` → after: `L388-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L388-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L388-L403) · [Before (L1990-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L1990-L2032)

```diff
-       }
-       if (Ui) {
-         const ii = `@${Ui.handle}`;
-         return (0, Di.jsxs)(Pi.e, {
-           as: "a",
-           level: 3,
-           interactive: !0,
-           className: "PlayerProfileSocialLink",
-           style: {
-             "--boxBackground": zi.color
-           },
-           href: Ui.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, Di.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
- ... (27 more removed lines; see GitHub link above)
+       }), [fZ, gZ]);
+       const cZ = (0, GZ.useCallback)((ZZ => {
+         qZ(ZZ), aZ && (aZ.current = ZZ)
+       }), [qZ, aZ]);
+       return (0, pZ.createPortal)((0, KZ.jsxs)(KZ.Fragment, {
+         children: [oZ && (0, KZ.jsx)(JZ, {
+           rect: oZ,
+           margin: IZ
+         }), (0, KZ.jsxs)("div", {
+           ref: cZ,
+           ...uZ({
+             className: sZ()("tooltip-container SmallTextLight TutorialStep", rZ)
+           }),
+           children: [CZ, (0, KZ.jsx)("div", {
+             ...vZ({
+               className: "tooltip-arrow"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2035-L2066` → after: `L406-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L406-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L406-L430) · [Before (L2035-L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2035-L2066)

```diff
-         })
-       }
-       return (0, Di.jsxs)(Pi.e, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           "--boxBackground": zi.color
-         },
-         ...(0, Gi.cb)(),
-         onClick: () => {
-           Yi()
-         },
-         children: [(0, Di.jsx)(Xi, {
- ... (16 more removed lines; see GitHub link above)
+         })]
+       }), (0, NZ.n)())
+     }
+     const bZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
+       let {
+         placement: QZ = "right",
+         children: aZ,
+         ...sZ
+       } = ZZ;
+       const pZ = qZ(sZ),
+         yZ = (0, GZ.useRef)(null),
+         rZ = (0, GZ.useRef)(null);
+       hZ(sZ, pZ, yZ, rZ);
+       const [NZ, gZ] = (0, GZ.useState)(null), IZ = aZ.ref, CZ = (0, GZ.useCallback)((ZZ => {
+         rZ.current = ZZ, gZ(ZZ), uZ(fZ, ZZ), uZ(IZ, ZZ)
+       }), [fZ, IZ]);
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2070` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L434) · [Before (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2070)

```diff
-     }
+     }));
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2073-L2083` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L437-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L437-L440) · [Before (L2073-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2073-L2083)

```diff
-       let {
-         socialLinks: ui,
-         editable: Ui = !1,
-         userContext: ei,
-         onLinksUpdated: Ri
-       } = ii;
-       if (!Ui && 0 === ui.length) return null;
-       const mi = new Map(ui.map((ii => [ii.platform, ii]))),
-         li = Ui ? Wi.r : ui.map((ii => ii.platform));
-       return (0, Di.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
+       const fZ = qZ(ZZ),
+         QZ = (0, GZ.useRef)(null);
+       return hZ(ZZ, fZ, QZ, null), fZ ? (0, pZ.createPortal)((0, KZ.jsx)("div", {
+         className: "TutorialCentreBackdrop",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2085-L2092` → after: `L442-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L442-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L442-L446) · [Before (L2085-L2092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2085-L2092)

```diff
-           className: "PlayerProfileSocialLinksList",
-           children: li.map((ii => (0, Di.jsx)(Qi, {
-             platform: ii,
-             link: mi.get(ii),
-             editable: Ui,
-             userContext: ei,
-             onLinksUpdated: Ri
-           }, ii)))
+           ref: QZ,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, KZ.jsx)(oZ, {
+             ...ZZ
+           })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2094` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L448) · [Before (L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2094)

```diff
-       })
+       }), (0, NZ.n)()) : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2097` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L451) · [Before (L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2097)

```diff
-   10364: (ii, ui, Ui) => {
+   13337: (ZZ, fZ, QZ) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2100-L2101` → after: `L454-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L454-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L454-L538) · [Before (L2100-L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2100-L2101)

```diff
-       h: () => li,
-       k: () => Ii
+       i: () => CZ,
+       m: () => sZ.k,
+       n: () => sZ.m,
+       r: () => sZ.o,
+       v: () => sZ.p
+     });
+     var aZ = QZ(3227),
+       sZ = QZ(1590);
+     const GZ = ZZ => {
+         const fZ = [];
+         let QZ = ZZ;
+         for (; QZ && QZ !== document.body;) {
+           const ZZ = getComputedStyle(QZ).zIndex;
+           "auto" !== ZZ && fZ.push(Number(ZZ) || 0), QZ = QZ.parentElement
+         }
+         return fZ.reverse()
+ ... (69 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2103-L2105` → after: `L540-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L540-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L540-L565) · [Before (L2103-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2103-L2105)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1996),
-       Wi = Ui(10372);
+     var aZ = QZ(34);
+     const sZ = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       GZ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       pZ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       yZ = GZ.filter((ZZ => "docsButton" !== ZZ)),
+       rZ = pZ.filter((ZZ => "aiHelperButton" !== ZZ)),
+       NZ = "codeEditorTutorials",
+       gZ = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       IZ = {
+         welcome: "welcomeComplete",
+ ... (10 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2108-L2113` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L568-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L568-L570) · [Before (L2108-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2108-L2113)

```diff
-       return Ui.e(187).then((() => Ui(43839)))
-     }
-     const li = "own";
- 
-     function Gi(ii, ui, Ui) {
-       return Ri.d.setFriendsFeedPrivacy(ii, ui, Ui)
+       hZ.forEach((ZZ => {
+         ZZ()
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2116-L2173` → after: `L573-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L573-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L573-L583) · [Before (L2116-L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2116-L2173)

```diff
-     function Ii(ii, ui) {
-       var Ui;
-       const [Ii, vi] = (0, ei.useState)(null), [Si, Pi] = (0, ei.useState)(null), Di = (0, ei.useRef)({
-         userContext: ii,
-         target: ui
-       });
-       Di.current = {
-         userContext: ii,
-         target: ui
-       };
-       const Zi = (0, ei.useRef)(0),
-         Xi = (0, ei.useCallback)(((ii, ui) => {
-           const Ui = () => Di.current.userContext === ii && Di.current.target === ui;
-           if (!Ui()) return Promise.resolve(!1);
-           const ei = ++Zi.current;
-           return Pi(null), Ri.d.getFriendsFeed(ii, ui === li ? null : ui).then((Ri => {
- ... (42 more removed lines; see GitHub link above)
+     function nZ() {
+       if (!CZ) {
+         const ZZ = aZ.j.getItem(NZ);
+         CZ = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof ZZ && null !== ZZ ? ZZ : {}
+         }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2184-L2188` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L588-L593) · [Before (L2184-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2184-L2188)

```diff
-     function Wi(ii, ui, Ui) {
-       const ei = {
-         ...ii
-       };
-       return ei[ui] = Ui, ei
+     function JZ(ZZ) {
+       const fZ = nZ();
+       fZ[ZZ] || (CZ = {
+         ...fZ,
+         [ZZ]: !0
+       }, aZ.j.setItem(NZ, CZ))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2191-L2253` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L596-L597) · [Before (L2191-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2191-L2253)

```diff
-     function mi(ii, ui, Ui, mi, li) {
-       const [Gi, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(ui);
-       vi !== ui && (Si(ui), Ii(null));
-       const Pi = (0, ei.useRef)({}),
-         Di = (0, ei.useRef)(0),
-         Zi = (0, ei.useRef)(null),
-         Xi = (0, ei.useRef)({}),
-         Qi = (0, ei.useRef)(!0);
-       (0, ei.useEffect)((() => (Qi.current = !0, () => {
-         Qi.current = !1
-       })), []);
-       const zi = (0, ei.useCallback)(((ii, ui, Ui) => {
-           Ii((ei => {
-             const Ri = (null === ei || void 0 === ei ? void 0 : ei.userContext) === ii ? ei.bySection : {};
-             return {
-               userContext: ii,
- ... (47 more removed lines; see GitHub link above)
+     function cZ(ZZ) {
+       return "docsOverview" === ZZ ? GZ : "aiHelperOverview" === ZZ ? pZ : KZ ? sZ[KZ] : []
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2265-L2273` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L600-L601) · [Before (L2265-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2265-L2273)

```diff
-     function li() {
-       const ii = (0, Ri.x)();
-       (0, ei.useEffect)((() => {
-         Wi.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), mi.h.close({
-           gameState: "landingPage"
-         })
-       }), [ii.key])
+     function bZ(ZZ) {
+       return ("worldCodeButton" !== ZZ || !nZ().worldCodeIntroShown) && !zZ.has(ZZ)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2345-L2352` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L604-L606) · [Before (L2345-L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2345-L2352)

```diff
-     function mi() {
-       const ii = Wi.sendCount;
-       return {
-         whenSaved: async () => {
-           const ui = await Wi.whenSaved();
-           return Wi.failedSince(ii) ? "failed" : ui ? "saved" : "unsaved"
-         }
-       }
+     function AZ(ZZ) {
+       var fZ;
+       return (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ ? qZ.stepsDone : vZ
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2356-L2362` → after: `L610-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L610-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L610-L620) · [Before (L2356-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2356-L2362)

```diff
-       for (const [Ui, ei] of ui) ii.setPlayerCosmetics(Ui, ei);
-       if (null === ei.gameBridge.latest("connectedGame").websocketUrl) Wi.save(ii, ui);
-       else
-         for (const [Ui, Ri] of ui) ei.gameBridge.send("updateMyCosmetic", {
-           lU: Ui,
-           GU: Ri
-         })
+       if (! function(ZZ) {
+           return qZ ? qZ.name === ZZ : "welcome" === ZZ
+         }(ZZ) || !bZ(fZ) || AZ(ZZ).has(fZ)) return !1;
+       if (qZ) return !0;
+       const QZ = gZ[fZ];
+       return QZ ? !nZ()[QZ] || uZ.has(fZ) : !nZ()[IZ[ZZ]]
+     }
+ 
+     function SZ(ZZ) {
+       var fZ;
+       return null !== (fZ = cZ(ZZ).find((fZ => WZ(ZZ, fZ)))) && void 0 !== fZ ? fZ : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2385` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L624-L625) · [Before (L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2385)

```diff
-       return Gi[ii]
+       var fZ;
+       JZ(IZ[ZZ]), (null === (fZ = qZ) || void 0 === fZ ? void 0 : fZ.name) === ZZ && (qZ = null)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2389` → after: `L629-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L629-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L629-L645) · [Before (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2389)

```diff
-       return (0, li.b)(ii) ? "outdated" : ii instanceof ei.d ? 429 === ii.httpCode ? "busy" : "server" : "offline"
+       const fZ = (qZ ? [qZ.name] : ["welcome", "docsOverview"]).find((fZ => SZ(fZ) === ZZ));
+       if (!fZ) return;
+       AZ(fZ).add(ZZ);
+       const QZ = gZ[ZZ];
+       QZ && (JZ(QZ), qZ || uZ.add(ZZ)), null === SZ(fZ) && LZ(fZ), oZ()
+     }
+ 
+     function MZ(ZZ, fZ) {
+       const QZ = cZ(ZZ),
+         aZ = AZ(ZZ);
+       for (let sZ = QZ.indexOf(fZ) - 1; sZ >= 0; sZ--)
+         if (aZ.has(QZ[sZ]) && bZ(QZ[sZ])) return QZ[sZ];
+       return null
+     }
+ 
+     function XZ(ZZ, fZ) {
+ ... (1 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2392-L2398` → after: `L648-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L648-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L648-L650) · [Before (L2392-L2398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2392-L2398)

```diff
-     function Si(ii, ui, Ui) {
-       return (0, mi.postJsonWithMetricsCookiesAndJsonResponse)(`${Wi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
-         retries: 3
-       }, ii.getMetricsCookies()).catch((ii => (console.error("Bad response from the server when trying to change name:", ui, ii), {
-         outcome: "failed",
-         failure: vi(ii)
-       })))
+     function dZ(ZZ, fZ) {
+       const QZ = MZ(ZZ, fZ);
+       QZ && (AZ(ZZ).delete(QZ), oZ())
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2402` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L654-L657) · [Before (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2402)

```diff
-       return "outcome" in ii && "failed" === ii.outcome
+       LZ(ZZ), "welcome" === ZZ && cZ("welcome").forEach((ZZ => {
+         const fZ = gZ[ZZ];
+         fZ && JZ(fZ)
+       })), oZ()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2406-L2409` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L661-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L661-L664) · [Before (L2406-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2406-L2409)

```diff
-       return console.error("Error when trying to get with new name from DB", ii), {
-         outcome: "refused",
-         message: ii
-       }
+       qZ = {
+         name: ZZ,
+         stepsDone: new Set
+       }, oZ()
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2411-L2416` → after: `L666-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L666-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L666-L668) · [Before (L2411-L2416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2411-L2416)

```diff
-     async function Zi(ii) {
-       const ui = await Si(ii, "/index/name/random", {});
-       return Pi(ui) ? ui : "err" in ui ? Di(ui.err) : (ii.setPlayerName(ui.name), {
-         outcome: "changed",
-         name: ui.name
-       })
+ 
+     function iZ() {
+       (qZ || 0 !== vZ.size || 0 !== uZ.size) && (qZ = null, vZ.clear(), uZ.clear(), oZ())
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2418-L2427` → after: `L670-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L670-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L670-L673) · [Before (L2418-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2418-L2427)

```diff
-     async function Xi(ii, ui) {
-       const Ui = await Si(ii, "/index/name/update", {
-         name: ui
-       });
-       return Pi(Ui) ? Ui : "err" in Ui ? Di(Ui.err) : Ui.nameExists ? {
-         outcome: "taken"
-       } : (ii.setPlayerName(ui), {
-         outcome: "changed",
-         name: ui
-       })
+ 
+     function HZ(ZZ, fZ) {
+       const QZ = fZ ? ZZ : KZ === ZZ ? null : KZ;
+       QZ !== KZ && (KZ = QZ, oZ())
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2431-L2434` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L677) · [Before (L2431-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2431-L2434)

```diff
-       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const ei = 1 === ui ? 1 : 10 ** (ui - 1),
-         Wi = String(ei + Math.floor(Ui() * (10 ** ui - ei)));
-       return `${ii.slice(0,Ri.k-ui)}${Wi}`
+       zZ.has(ZZ) === fZ && (fZ ? zZ.delete(ZZ) : zZ.add(ZZ), oZ())
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2436-L2446` → after: `L679-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L679-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L679-L682) · [Before (L2436-L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2436-L2446)

```diff
-     const zi = [1, 2, 3, 4];
-     async function Yi(ii, ui) {
-       const Ui = await Xi(ii, ui);
-       if ("taken" !== Ui.outcome) return Ui;
-       for (const ei of zi) {
-         const Ui = Qi(ui, ei),
-           Ri = await Xi(ii, Ui);
-         if ("taken" !== Ri.outcome) return Ri
-       }
-       return {
-         outcome: "taken"
+ 
+     function UZ(ZZ) {
+       return hZ.add(ZZ), () => {
+         hZ.delete(ZZ)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L2450-L2460` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/182.js#L686) · [Before (L2450-L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/182.js#L2450-L2460)

```diff
-   10358: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => ei,
-       c: () => Ri,
-       f: () => Wi
-     });
-     const ei = 50,
-       Ri = ["gameAndTime", "gameOnly", "hidden"],
-       Wi = ["shown", "hidden"]
-   },
-   10240: () => {}
+   10455: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L4-L6)

```diff
-   39052: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       MetaInventoryTutorial: () => Ei
+   10545: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => zZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L72` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L22) · [Before (L8-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L72)

```diff
-     Ui(10240);
-     var ei = Ui(80),
-       Ri = Ui(96),
-       Wi = Ui(2020),
-       mi = Ui(22),
-       li = Ui(13188),
-       Gi = Ui(1470),
-       Ii = Ui(1939),
-       vi = Ui(1815),
-       Si = Ui(39059),
-       Pi = Ui(1397),
-       Di = Ui(6956),
-       Zi = Ui(476),
-       Xi = Ui(1329),
-       Qi = Ui(1347),
-       zi = Ui(1803),
- ... (49 more removed lines; see GitHub link above)
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(74),
+       pZ = QZ(2780),
+       yZ = QZ(164),
+       rZ = QZ(2003),
+       NZ = QZ(10487),
+       gZ = QZ(1509),
+       IZ = QZ(1782),
+       CZ = QZ(1970),
+       KZ = QZ(8475),
+       vZ = QZ(1909),
+       uZ = QZ(10554),
+       qZ = QZ(1395);
+     const zZ = (0, GZ.memo)((function(ZZ) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L75-L131` → after: `L30-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L30-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L30-L80) · [Before (L75-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L75-L131)

```diff
-         t: ui
-       } = (0, Gi.H)(), {
-         userContext: Ui
-       } = (0, Pi.d)(), Zi = (0, Yi.B)(Ui), {
-         pathname: Xi
-       } = (0, Wi.x)(), {
-         gameState: Qi
-       } = (0, mi.j)(["gameState"]), zi = di(), [Ei, fi] = (0, ei.useState)(null), [Ni, yi] = (0, ei.useState)(!1), Ki = (0, ei.useRef)(null), [ci, oi] = (0, ei.useState)(Vi), Fi = null !== (ii = null === Zi || void 0 === Zi ? void 0 : Zi.items[Zi.items.length - 1]) && void 0 !==  … [truncated]
-       (0, ei.useEffect)((() => {
-         if (fi(null), yi(!1), !xi) return;
-         let ii = 0;
-         const ui = () => {
-           const ui = function(ii) {
-             if ("blockPass" === ii) {
-               const ii = Hi(gi, !0);
-               return ii && {
- ... (41 more removed lines; see GitHub link above)
+         t: hZ,
+         selectedLanguage: oZ
+       } = (0, gZ.J)(), [nZ, JZ] = (0, GZ.useState)(!1), [cZ, bZ] = (0, GZ.useState)(null), {
+         delegationId: AZ,
+         game: WZ,
+         membershipName: SZ,
+         cores: LZ,
+         lockedUntil: eZ,
+         unlocked: MZ
+       } = QZ, XZ = null !== (fZ = null === WZ || void 0 === WZ ? void 0 : WZ.name) && void 0 !== fZ ? fZ : hZ("memberCores:unavailableGame"), dZ = (0, pZ.G)(LZ), EZ = MZ || Date.now() >= eZ, tZ = ZZ => hZ("memberCores:lockedUntil", {
+         date: (0, uZ.b)(oZ.code, "memberCores:lockedUntil", ZZ)
+       });
+       let iZ = null;
+       null !== aZ ? iZ = hZ("memberCores:endsOn", {
+         date: (0, uZ.b)(oZ.code, "memberCores:endsOn", aZ)
+       }) : EZ || (iZ = tZ(eZ));
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L133-L148` → after: `L82-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L82-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L82-L113) · [Before (L133-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L133-L148)

```diff
-       }), [xi, zi, Xi]);
-       const ai = xi && null !== Fi && (null !== Ei || null === Ei && Ni && null === zi),
-         Ai = null === Ei || "row" === Ei.step,
-         Mi = Ai ? () => {
-           (0, Yi.k)(Ui, !0)
-         } : () => {
-           Vi = !0, oi(!0)
-         },
-         bi = null !== Ei && "blockPassExit" === Ei.step;
-       if ((0, li.p)("popup", Ki, Mi, ai && !bi), !ai) return null;
-       let Ji;
-       Ji = null === Ei ? `${ui(ti[Fi.kind])} ${ui("metaInventory:tutorialWhere")}` : "opener" === Ei.step ? `${ui(ti[Fi.kind])} ${ui("metaInventory:tutorialOpener")}` : "blockPassExit" === Ei.step ? `${ui(ti.xpBoost)} ${ui("metaInventory:tutorialOpener")}` : "hubSettings" === Ei. … [truncated]
-       const wi = (0, Oi.jsxs)(Oi.Fragment, {
-         children: [(0, Oi.jsxs)("div", {
-           className: "TutorialStepText MetaInventoryTutorialText",
-           children: [null !== Ei && (0, Oi.jsx)(Di.b, {}), (0, Oi.jsx)("span", {
+       };
+       return (0, qZ.jsxs)("div", {
+         className: sZ()("MemberCoreDelegation", {
+           MemberCoreDelegationCompact: zZ
+         }),
+         children: [!zZ && null !== WZ && (0, qZ.jsx)(CZ.LinkPreserveSearch, {
+           "aria-label": WZ.name,
+           to: (0, rZ.x)((0, yZ.A)(WZ.schematicId), null === WZ.urlId ? null : {
+             urlId: WZ.urlId,
+             name: WZ.name
+           }),
+           children: (0, qZ.jsx)("div", {
+             className: "MemberCoreDelegationImage",
+             children: (0, qZ.jsx)(KZ.e, {
+               game: WZ
+             })
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L151-L158` → after: `L116-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L116-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L116-L126) · [Before (L151-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L151-L158)

```diff
-         }), (0, Oi.jsx)("div", {
-           className: "TutorialStepButtons",
-           children: (0, Oi.jsx)(Ii.f, {
-             className: "TutorialStepButton",
-             padDefaultFocus: !0,
-             onClick: Mi,
-             children: ui(Ai ? "tutorial:done" : "metaInventory:later")
-           })
+         }), (0, qZ.jsxs)("div", {
+           className: "MemberCoreDelegationActions",
+           children: [EZ && (0, qZ.jsx)(vZ.M, {
+             className: "MemberCoreDelegationButton",
+             loading: nZ,
+             padDestructive: !0,
+             onClick: () => {
+               HZ()
+             },
+             children: hZ("memberCores:end")
+           }), !1]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L177` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L129) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L177)

```diff
-     }
+     }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L179` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L131) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L179)

```diff
-   39059: (ii, ui, Ui) => {
+   10559: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L184` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L135) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L184)

```diff
-       j: () => Zi
+       l: () => zZ
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L186` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L137) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L186)

```diff
-     var ei = Ui(1320),
+     var aZ = QZ(1360),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L188-L203` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L139-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L139-L150) · [Before (L188-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L188-L203)

```diff
-       Wi = Ui(80),
-       mi = Ui(96),
-       li = Ui(1818),
-       Gi = Ui(1939),
-       Ii = Ui(1815),
-       vi = Ui(1569),
-       Si = Ui(1470),
-       Pi = Ui(39066),
-       Di = Ui(1366);
- 
-     function Zi(ii) {
-       const [ui, Ui] = (0, Wi.useState)((() => (0, Pi.l)(ii)));
-       return (0, Wi.useEffect)((() => (Ui((0, Pi.l)(ii)), (0, Pi.K)((() => {
-         Ui((0, Pi.l)(ii))
-       })))), [ii]), ui
-     }
+       GZ = QZ(74),
+       pZ = QZ(2780),
+       yZ = QZ(5511),
+       rZ = QZ(10492),
+       NZ = QZ(1509),
+       gZ = QZ(5414),
+       IZ = QZ(5447),
+       CZ = QZ(4513),
+       KZ = QZ(5749),
+       vZ = QZ(1909),
+       uZ = QZ(5754),
+       qZ = QZ(1395);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L206` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L153-L155) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L206)

```diff
-       "function" === typeof ii ? ii(ui) : ii && (ii.current = ui)
+       var QZ, aZ, sZ;
+       let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return null === ZZ ? null : null !== (QZ = null !== (aZ = null !== (sZ = ZZ.find((ZZ => ZZ.cores === fZ))) && void 0 !== sZ ? sZ : (0, rZ.n)(ZZ, GZ)) && void 0 !== aZ ? aZ : ZZ.at(-1)) && void 0 !== QZ ? QZ : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L211-L213` → after: `L161-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L161-L172) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L211-L213)

```diff
-         tutorial: ui,
-         step: Ui,
-         enabled: ei = !0
+         plans: QZ,
+         loadingLevels: aZ = pZ.y,
+         actionLabel: sZ,
+         busy: rZ,
+         paymentPending: CZ = !1,
+         notice: hZ,
+         closed: nZ = !1,
+         analyticsClick: JZ,
+         quiet: cZ = !1,
+         startOnCores: bZ = 0,
+         cv: AZ,
+         onChoose: WZ
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L215-L216` → after: `L174-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L174-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L174-L225) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L215-L216)

```diff
-       const Ri = Zi(ui);
-       return ei && Ri === Ui
+       const {
+         t: SZ
+       } = (0, NZ.J)(), LZ = cZ ? vZ.d : vZ.k, [eZ, MZ] = (0, GZ.useState)(null), XZ = void 0 === AZ ? eZ : AZ.cores, dZ = zZ(QZ, XZ, bZ), EZ = null === dZ ? "\u2026" : (0, yZ.f)(SZ, dZ.pkg, "short"), tZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.map((ZZ => ({
+         cores: ZZ.cores,
+         pkg: ZZ.pkg
+       })))) && void 0 !== fZ ? fZ : aZ.map((ZZ => ({
+         cores: ZZ,
+         pkg: null
+       })));
+       return (0, qZ.jsxs)(qZ.Fragment, {
+         children: [(0, qZ.jsx)("div", {
+           className: "MemberCorePlans",
+           children: tZ.map((ZZ => {
+             let {
+               cores: fZ,
+               pkg: aZ
+ ... (36 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L219-L222` → after: `L266-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L266-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L266-L279) · [Before (L219-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L219-L222)

```diff
-     function zi(ii, ui) {
-       const Ui = (0, Pi.o)(ii),
-         ei = Ui.indexOf(ui);
-       return !Ui.slice(ei + 1).some((ui => (0, Pi.w)(ii, ui)))
+     function nZ(ZZ) {
+       let {
+         retry: fZ
+       } = ZZ;
+       return (0, qZ.jsx)("section", {
+         className: "MemberCoresSection",
+         children: (0, qZ.jsx)(IZ.c, {
+           messageKey: "memberCores:plansLoadFailed",
+           retry: fZ,
+           unwrapped: !0,
+           noticeClassName: "MemberCoresError",
+           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
+         })
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L225` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L295) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L225)

```diff
-     function Yi(ii, ui, Ui, ei) {
+     function IZ(ZZ) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L227-L230` → after: `L297-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L297-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L297-L301) · [Before (L227-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L227-L230)

```diff
-         tutorial: Ri,
-         step: Wi,
-         waitForClick: mi = !1,
-         onPrevious: li
+         upgrading: fZ,
+         quiet: QZ = !1,
+         cv: IZ,
+         startOnCores: CZ = 0,
+         saysWhyClosed: KZ = !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L232-L240` → after: `L303-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L303-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L303-L351) · [Before (L232-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L232-L240)

```diff
-       const Gi = ui && (0, Pi.u)(Ri, Wi),
-         Ii = ui && !zi(Ri, Wi),
-         Si = mi ? ei : Ui;
-       let Di = null;
-       Gi ? Di = () => {
-         null === li || void 0 === li || li(), (0, Pi.s)(Ri, Wi)
-       } : Ii && (Di = () => {
-         (0, Pi.i)(Ri)
-       }), (0, vi.q)("popup", null !== Si && void 0 !== Si ? Si : Ui, Di, ui && null !== Si, null, Gi ? void 0 : "controller:menusSkipTutorial")
+       const {
+         t: vZ
+       } = (0, rZ.J)(), {
+         plans: uZ,
+         loadFailed: qZ,
+         retry: zZ,
+         purchaseUnderWay: hZ,
+         subscribeHeld: oZ,
+         notice: nZ,
+         changePlan: JZ
+       } = (0, yZ.c)(pZ.e), cZ = null === uZ ? null : (0, sZ.f)(uZ, fZ.levels), bZ = fZ.subscription.actions.planChangedToday;
+       return qZ ? (0, gZ.jsx)(NZ.h, {
+         retry: zZ
+       }) : 0 === (null === cZ || void 0 === cZ ? void 0 : cZ.length) ? null : (0, gZ.jsxs)("section", {
+         className: "MemberCoresSection",
+         children: [(0, gZ.jsx)("h2", {
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L245-L249` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L364-L365) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L245-L249)

```diff
-         tutorial: ui,
-         step: Ui,
-         text: ei,
-         waitForClick: Ri = !1,
-         onPrevious: Wi
+         mine: fZ,
+         amountClassName: QZ
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L253` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L369) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L253)

```diff
-       } = (0, Si.H)(), li = zi(ui, Ui);
+       } = (0, aZ.J)();
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L255-L279` → after: `L371-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L371-L375) · [Before (L255-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L255-L279)

```diff
-         children: [(0, Di.jsx)("div", {
-           className: "TutorialStepText",
-           children: ei
-         }), (0, Di.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, Pi.u)(ui, Ui) && (0, Di.jsx)(Gi.f, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === Wi || void 0 === Wi || Wi(), (0, Pi.s)(ui, Ui)
-             },
-             children: mi("tutorial:back")
-           }), !Ri && (0, Di.jsx)(Gi.e, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               (0, Pi.e)(Ui)
-             },
- ... (9 more removed lines; see GitHub link above)
+         children: [(0, GZ.jsx)(sZ.c, {
+           amount: fZ.freeCores,
+           className: QZ
+         }), pZ(1 === fZ.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
+           owned: String(fZ.ownedCores)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L283` → after: `L379-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L379-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L379-L400) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L283)

```diff
-     const si = 6;
+   },
+   10517: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => IZ
+     });
+     var aZ = QZ(2780),
+       sZ = QZ(2737),
+       GZ = QZ(1509),
+       pZ = QZ(5566),
+       yZ = QZ(1395);
+     const rZ = {
+         keepsUntil: "memberCores:cancelKeepsUntil",
+         endsNow: "memberCores:cancelEndsNow"
+       },
+       NZ = {
+         appStore: {
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L287-L288` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L404) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L287-L288)

```diff
-         rect: ui,
-         margin: Ui
+         subscription: fZ
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L290-L328` → after: `L406-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L406-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L406-L413) · [Before (L290-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L290-L328)

```diff
-       const ei = Math.max(0, ui.top - Ui),
-         Ri = ui.bottom + Ui,
-         Wi = Math.max(0, ui.left - Ui),
-         mi = ui.right + Ui;
-       return (0, Di.jsxs)(Di.Fragment, {
-         children: [(0, Di.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: ei
-           }
-         }), (0, Di.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (23 more removed lines; see GitHub link above)
+       if ("googlePlay" !== (0, sZ.getBillingStore)() || null === fZ || 0 === fZ.actions.changeTo.length || !(0, sZ.storeChangesPlansHere)()) return NZ;
+       const QZ = (0, aZ.K)(fZ.info.productId) === aZ.y[0];
+       return {
+         ...NZ,
+         googlePlay: QZ ? {} : {
+           renewingNote: "memberCores:smallerPlanAfterCancel"
+         }
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L333-L339` → after: `L418-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L418-L419) · [Before (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L333-L339)

```diff
-         target: ui,
-         placement: Ui,
-         boxRef: ei,
-         className: Gi,
-         spotlight: vi = !0,
-         spotlightMargin: Si = si,
-         children: Pi
+         management: fZ,
+         backsMemberships: QZ
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L342-L407` → after: `L422-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L422-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L422-L444) · [Before (L342-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L342-L407)

```diff
-         getArrowProps: Zi,
-         getTooltipProps: Xi,
-         setTooltipRef: Qi,
-         setTriggerRef: zi,
-         update: Yi
-       } = (0, li.d)({
-         placement: Ui,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, Si]
-       });
-       (0, Wi.useLayoutEffect)((() => {
-         zi(ui)
-       }), [ui, zi]);
- ... (50 more removed lines; see GitHub link above)
+         t: aZ
+       } = (0, GZ.J)();
+       return (0, yZ.jsx)(pZ.g, {
+         management: fZ,
+         name: aZ("memberCores:planName"),
+         cancelSubtitleKeys: QZ ? rZ : void 0,
+         storePageKeys: gZ(fZ)
+       })
+     }
+   },
+   10554: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => sZ
+     });
+     var aZ = QZ(1509);
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L409` → after: `L446-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L446-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L446-L460) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L409)

```diff
-     const Ti = (0, Wi.forwardRef)((function(ii, ui) {
+   },
+   10523: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => KZ
+     });
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(74),
+       pZ = QZ(164),
+       yZ = QZ(2003),
+       rZ = QZ(1937),
+       NZ = QZ(1970),
+       gZ = QZ(8475),
+       IZ = QZ(1395);
+     const CZ = (0, GZ.memo)((function(ZZ) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L411-L413` → after: `L462-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L462-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L462-L467) · [Before (L411-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L411-L413)

```diff
-         placement: Ui = "right",
-         children: ei,
-         ...Ri
+         entry: {
+           game: fZ
+         },
+         lit: QZ,
+         analyticsValue: aZ,
+         onClick: GZ
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L415-L432` → after: `L469-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L469-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L469-L496) · [Before (L415-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L415-L432)

```diff
-       const mi = Qi(Ri),
-         li = (0, Wi.useRef)(null),
-         Gi = (0, Wi.useRef)(null);
-       Yi(Ri, mi, li, Gi);
-       const [Ii, vi] = (0, Wi.useState)(null), Si = ei.ref, Pi = (0, Wi.useCallback)((ii => {
-         Gi.current = ii, vi(ii), Xi(ui, ii), Xi(Si, ii)
-       }), [ui, Si]);
-       return (0, Di.jsxs)(Di.Fragment, {
-         children: [(0, Wi.cloneElement)(ei, {
-           ref: Pi
-         }), mi && (0, Di.jsx)(ti, {
-           target: Ii,
-           placement: Ui,
-           boxRef: li,
-           children: (0, Di.jsx)(di, {
-             ...Ri
- ... (2 more removed lines; see GitHub link above)
+       const {
+         schematicId: CZ,
+         name: KZ
+       } = fZ;
+       return (0, IZ.jsx)("li", {
+         className: sZ()("MemberCoresGameTile", {
+           MemberCoresGameTileLit: QZ
+         }),
+         children: (0, IZ.jsxs)(NZ.LinkPreserveSearch, {
+           className: "MemberCoresGameTileLink",
+           to: (0, yZ.x)((0, pZ.A)(CZ), fZ),
+           showPress: !0,
+           title: KZ,
+           ...(0, rZ.getAnalyticsClickAttributes)({
+             id: "store.member_cores",
+             value: aZ
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L437-L448` → after: `L501-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L501-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L501-L522) · [Before (L437-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L437-L448)

```diff
-       const ui = Qi(ii),
-         Ui = (0, Wi.useRef)(null);
-       return Yi(ii, ui, Ui, null), ui ? (0, mi.createPortal)((0, Di.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, Di.jsx)("div", {
-           ref: Ui,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, Di.jsx)(di, {
-             ...ii
-           })
-         })
-       }), (0, Ii.k)()) : null
+       let {
+         games: fZ,
+         layout: QZ,
+         joinable: aZ,
+         analyticsValue: GZ,
+         onClick: pZ
+       } = ZZ;
+       return (0, IZ.jsx)("ul", {
+         className: sZ()("MemberCoresGameTiles", {
+           MemberCoresGameTilesPage: "page" === QZ,
+           MemberCoresGameTilesFew: "card" === QZ && fZ.length <= 3
+         }),
+         children: fZ.map((ZZ => {
+           var fZ;
+           return (0, IZ.jsx)(CZ, {
+             entry: ZZ,
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L451` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L525) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L451)

```diff
-   13188: (ii, ui, Ui) => {
+   10536: (ZZ, fZ, QZ) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L453-L458` → after: `L527-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L527-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L527-L529) · [Before (L453-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L453-L458)

```diff
-       b: () => Di,
-       d: () => Pi,
-       g: () => Ri.i,
-       k: () => Ri.j,
-       n: () => Ri.n,
-       p: () => Ri.q
+       c: () => vZ,
+       g: () => zZ,
+       h: () => qZ
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L460-L495` → after: `L531-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L531-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L531-L564) · [Before (L460-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L460-L495)

```diff
-     var ei = Ui(3182),
-       Ri = Ui(1569);
-     const Wi = ii => {
-         const ui = [];
-         let Ui = ii;
-         for (; Ui && Ui !== document.body;) {
-           const ii = getComputedStyle(Ui).zIndex;
-           "auto" !== ii && ui.push(Number(ii) || 0), Ui = Ui.parentElement
-         }
-         return ui.reverse()
-       },
-       mi = (ii, ui) => {
-         const Ui = ((ii, ui) => {
-           const Ui = Math.max(ii.length, ui.length);
-           for (let Wi = 0; Wi < Ui; Wi++) {
-             var ei, Ri;
- ... (20 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(2780),
+       GZ = QZ(2737),
+       pZ = QZ(10487),
+       yZ = QZ(10492),
+       rZ = QZ(5137),
+       NZ = QZ(1957),
+       gZ = QZ(1428),
+       IZ = QZ(2771);
+ 
+     function CZ(ZZ, fZ) {
+       var QZ;
+       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
+       if (null === aZ) return null;
+       if (!fZ) return ZZ.gamesOnly ??= {
+         games: aZ,
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L497-L520` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L566-L567) · [Before (L497-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L497-L520)

```diff
-         const ui = null === (ii = document.timeline) || void 0 === ii ? void 0 : ii.currentTime,
-           Ui = "number" === typeof ui ? ui : null;
-         if (null !== Ui && Ui === vi && Si === (0, Ri.b)()) return Ii;
-         let Wi = null;
-         const mi = [],
-           Pi = [...document.querySelectorAll("[data-pad-covers]")].filter(ei.m);
-         for (const Ii of (0, Ri.f)()) {
-           const ii = Ii.getRoot(),
-             ui = !!ii && (0, ei.m)(ii) && !Gi(ii, Pi);
-           if (Ii.shown && !ui && mi.push(Ii), Ii.shown = ui, !ii || !ui) continue;
-           const Ui = {
-             layer: Ii,
-             root: ii,
-             order: Ii.order
-           };
-           Wi && !li(Ui, Wi) || (Wi = Ui)
- ... (8 more removed lines; see GitHub link above)
+         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
+         return ZZ && (QZ.plans ??= this.fetchPlans().then((ZZ => (QZ.settledPlans = ZZ, ZZ)))), await Promise.all([QZ.games, ZZ ? QZ.plans : null]), CZ(QZ, ZZ)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L522-L565` → after: `L569-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L569-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L569-L587) · [Before (L522-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L522-L565)

```diff
-   },
-   39066: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       C: () => yi,
-       G: () => Ki,
-       I: () => fi,
-       K: () => ci,
-       c: () => Gi,
-       e: () => ji,
-       h: () => li,
-       i: () => Ei,
-       l: () => ri,
-       o: () => ti,
-       s: () => Hi,
-       u: () => Vi,
-       w: () => gi,
- ... (28 more removed lines; see GitHub link above)
+       fresh() {
+         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
+       }
+       start() {
+         const ZZ = {
+           staleAt: this.now() + IZ.d,
+           games: this.fetchGames().then((fZ => {
+             let {
+               games: QZ
+             } = fZ;
+             return ZZ.settledGames = QZ, QZ
+           }), (fZ => (console.error("MemberCores: loading the games to spend MemberCores in failed:", fZ), ZZ.settledGames = null, ZZ.staleAt = this.now() + 6e4, null)))
+         };
+         return this.current = ZZ, ZZ
+       }
+     }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L568-L570` → after: `L590-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L590-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L590-L596) · [Before (L568-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L568-L570)

```diff
-       Yi.forEach((ii => {
-         ii()
-       }))
+       if (!(0, GZ.memberCorePlansSold)()) return;
+       KZ.load(!0);
+       const {
+         data: ZZ,
+         failed: fZ
+       } = pZ.c.getState();
+       null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L573-L582` → after: `L599-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L599-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L599-L607) · [Before (L573-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L573-L582)

```diff
-     function si() {
-       if (!Pi) {
-         const ii = ei.i.getItem(Ii);
-         Pi = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof ii && null !== ii ? ii : {}
+     function uZ(ZZ, fZ) {
+       const [QZ, sZ] = (0, aZ.useState)((() => ZZ ? KZ.peek(fZ) : null));
+       return (0, aZ.useEffect)((() => {
+         if (!ZZ) return;
+         let QZ = !1;
+         return KZ.load(fZ).then((ZZ => {
+           QZ || sZ(ZZ)
+         })), () => {
+           QZ = !0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L584-L585` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L609) · [Before (L584-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L584-L585)

```diff
-       }
-       return Pi
+       }), [ZZ, fZ]), ZZ ? QZ : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L588-L593` → after: `L612-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L612-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L612-L628) · [Before (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L588-L593)

```diff
-     function Oi(ii) {
-       const ui = si();
-       ui[ii] || (Pi = {
-         ...ui,
-         [ii]: !0
-       }, ei.i.setItem(Ii, Pi))
+     function qZ() {
+       let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const fZ = (0, GZ.useMemberCorePlansSold)(),
+         QZ = uZ(ZZ && fZ, !0);
+       return (0, aZ.useMemo)((() => null === QZ ? null : function(ZZ, fZ) {
+         const [QZ] = fZ;
+         return void 0 === QZ ? null : {
+           games: ZZ,
+           levels: fZ.map((ZZ => {
+             let {
+               cores: fZ
+             } = ZZ;
+             return fZ
+           })),
+           smallestPlan: QZ.pkg
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L596-L597` → after: `L631-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L631-L633) · [Before (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L596-L597)

```diff
-     function ti(ii) {
-       return "docsOverview" === ii ? Wi : "aiHelperOverview" === ii ? mi : Di ? Ri[Di] : []
+     function zZ() {
+       var ZZ, fZ;
+       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L599-L601` → after: `L635-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L635-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L635-L676) · [Before (L599-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L599-L601)

```diff
- 
-     function Ti(ii) {
-       return ("worldCodeButton" !== ii || !si().worldCodeIntroShown) && !zi.has(ii)
+   },
+   10487: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => gZ,
+       d: () => CZ,
+       e: () => IZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(4997),
+       GZ = QZ(1957),
+       pZ = QZ(2143),
+       yZ = QZ(1422),
+       rZ = QZ(1428);
+     class NZ extends sZ.e {
+       constructor() {
+         super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
+ ... (26 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L604-L606` → after: `L680-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L680-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L680-L689) · [Before (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L604-L606)

```diff
-     function qi(ii) {
-       var ui;
-       return (null === (ui = Qi) || void 0 === ui ? void 0 : ui.name) === ii ? Qi.stepsDone : Zi
+     function IZ() {
+       const {
+         userContext: ZZ
+       } = (0, yZ.d)();
+       (0, aZ.useEffect)((() => gZ.refetchWhileShown()), []);
+       const fZ = (0, sZ.i)(gZ, !0);
+       return fZ.accountId === ZZ.whamm ? fZ : {
+         ...fZ,
+         data: null
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L610-L615` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L693) · [Before (L610-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L610-L615)

```diff
-       if (! function(ii) {
-           return Qi ? Qi.name === ii : "welcome" === ii
-         }(ii) || !Ti(ui) || qi(ii).has(ui)) return !1;
-       if (Qi) return !0;
-       const Ui = vi[ui];
-       return Ui ? !si()[Ui] || Xi.has(ui) : !si()[Si[ii]]
+       return null !== ZZ && 0 === ZZ.ownedCores && fZ.loaded && null === fZ.subscription
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L618` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L708) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L618)

```diff
-     function ri(ii) {
+     function GZ(ZZ, fZ) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L620` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L710) · [Before (L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L620)

```diff
-       return null !== (ui = ti(ii).find((ui => gi(ii, ui)))) && void 0 !== ui ? ui : null
+       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L624-L625` → after: `L714-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L714-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L714-L720) · [Before (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L624-L625)

```diff
-       var ui;
-       Oi(Si[ii]), (null === (ui = Qi) || void 0 === ui ? void 0 : ui.name) === ii && (Qi = null)
+       return ZZ.flatMap((ZZ => {
+         const fZ = (0, aZ.K)(ZZ.productId);
+         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
+           cores: fZ,
+           pkg: ZZ
+         }]
+       })).sort(((ZZ, fZ) => ZZ.cores - fZ.cores))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L629-L633` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L728-L731) · [Before (L629-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L629-L633)

```diff
-       const ui = (Qi ? [Qi.name] : ["welcome", "docsOverview"]).find((ui => ri(ui) === ii));
-       if (!ui) return;
-       qi(ui).add(ii);
-       const Ui = vi[ii];
-       Ui && (Oi(Ui), Qi || Xi.add(ii)), null === ri(ui) && ki(ui), di()
+       return ZZ.flatMap((ZZ => {
+         const fZ = (0, aZ.K)(ZZ);
+         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
+       }))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L637-L641` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L735) · [Before (L637-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L637-L641)

```diff
-       const Ui = ti(ii),
-         ei = qi(ii);
-       for (let Ri = Ui.indexOf(ui) - 1; Ri >= 0; Ri--)
-         if (ei.has(Ui[Ri]) && Ti(Ui[Ri])) return Ui[Ri];
-       return null
+       return ZZ.filter((ZZ => fZ.includes(ZZ.cores)))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L644-L645` → after: `L738-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L738-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L738-L746) · [Before (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L644-L645)

```diff
-     function Vi(ii, ui) {
-       return null !== ni(ii, ui)
+     function gZ(ZZ, fZ, QZ) {
+       if (null === ZZ) return new Map;
+       let aZ = [];
+       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
+         let {
+           delegationId: QZ
+         } = fZ;
+         return [QZ, ZZ.date.at]
+       })))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L648-L650` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L763-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L763-L764) · [Before (L648-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L648-L650)

```diff
-     function Hi(ii, ui) {
-       const Ui = ni(ii, ui);
-       Ui && (qi(ii).delete(Ui), di())
+     function gZ(ZZ) {
+       return null !== ZZ && ZZ.info.store === (0, pZ.getBillingStore)()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L654-L657` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L768) · [Before (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L654-L657)

```diff
-       ki(ii), "welcome" === ii && ti("welcome").forEach((ii => {
-         const ui = vi[ii];
-         ui && Oi(ui)
-       })), di()
+       return (0, aZ.useMemo)((() => null === ZZ ? [] : (0, rZ.d)(ZZ)), [ZZ])
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L661-L664` → after: `L772-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L772-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L772-L781) · [Before (L661-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L661-L664)

```diff
-       Qi = {
-         name: ii,
-         stepsDone: new Set
-       }, di()
+       let {
+         subscription: fZ,
+         reload: QZ
+       } = ZZ;
+       const aZ = IZ(gZ(fZ) && (0, pZ.storeChangesPlansHere)() ? fZ.actions.changeTo : null);
+       return null === fZ || 0 === aZ.length ? null : {
+         subscription: fZ,
+         levels: aZ,
+         reload: QZ
+       }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L667-L668` → after: `L784-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L784-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L784-L796) · [Before (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L667-L668)

```diff
-     function Ni() {
-       (Qi || 0 !== Zi.size || 0 !== Xi.size) && (Qi = null, Zi.clear(), Xi.clear(), di())
+     function KZ(ZZ) {
+       let {
+         subscription: fZ
+       } = ZZ;
+       const QZ = gZ(fZ),
+         aZ = IZ(QZ ? fZ.actions.changeAtRenewalTo : null),
+         GZ = QZ ? fZ.info.pendingProductId : null,
+         pZ = null === GZ ? null : (0, sZ.K)(GZ);
+       return null === fZ || 0 === aZ.length && null === pZ ? null : {
+         subscription: fZ,
+         levels: aZ,
+         movingTo: pZ
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L671-L673` → after: `L806-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L806-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L806-L845) · [Before (L671-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L671-L673)

```diff
-     function yi(ii, ui) {
-       const Ui = ui ? ii : Di === ii ? null : Di;
-       Ui !== Di && (Di = Ui, di())
+     function uZ(ZZ) {
+       let {
+         inPopup: fZ = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const QZ = (0, pZ.useMemberCorePlansSold)(),
+         {
+           offer: gZ,
+           purchaseUnderWay: IZ,
+           notice: CZ,
+           subscribeHeld: KZ,
+           mountedRef: uZ,
+           checkOut: qZ,
+           retry: zZ
+         } = (0, NZ.g)(vZ, ZZ),
+         [hZ, oZ] = (0, aZ.useState)(!1);
+       let nZ = null;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L677` → after: `L868-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L868-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L868-L875) · [Before (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L677)

```diff
-       zi.has(ii) === ui && (ui ? zi.delete(ii) : zi.add(ii), di())
+       let {
+         customerInfo: QZ
+       } = ZZ;
+       const aZ = (0, pZ.e)(QZ.entitlements, fZ);
+       if (void 0 !== aZ) return Object.entries(QZ.subscriptions).find((ZZ => {
+         let [, fZ] = ZZ;
+         return fZ.productId === aZ.productId && fZ.store === aZ.store && !(0, sZ.k)(fZ.status)
+       }))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L681-L682` → after: `L879-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L879-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L879-L981) · [Before (L681-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L681-L682)

```diff
-       return Yi.add(ii), () => {
-         Yi.delete(ii)
+       var fZ;
+       return null !== (fZ = ZZ.pendingProductId) && void 0 !== fZ ? fZ : ZZ.productId
+     }
+ 
+     function hZ(ZZ, fZ) {
+       var QZ;
+       const {
+         userContext: sZ
+       } = (0, yZ.d)(), hZ = (0, NZ.usePurchasesAllowed)(), oZ = fZ && hZ, nZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.placementId) && void 0 !== QZ ? QZ : null, JZ = (0, aZ.useRef)(ZZ);
+       JZ.current = ZZ;
+       const [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)(!1), [SZ, LZ] = (0, aZ.useState)(!1), [eZ, MZ] = (0, aZ.useState)(null), [XZ, dZ] = (0, aZ.useState)(0);
+       (0, aZ.useEffect)((() => {
+         if (!oZ) return;
+         let ZZ = !1;
+         const fZ = () => {
+           (async function(ZZ) {
+ ... (87 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L686` → after: `L985-L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L985-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/183.js#L985-L1006) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/183.js#L686)

```diff
-   10240: () => {}
+   10501: (ZZ, fZ, QZ) => {
+     function aZ(ZZ, fZ) {
+       let QZ = function(ZZ) {
+         let fZ = 0;
+         for (const {
+             cores: QZ
+           }
+           of ZZ) fZ += QZ;
+         return fZ
+       }(ZZ);
+       const aZ = [],
+         sZ = [...ZZ].sort(((ZZ, fZ) => fZ.startedAt - ZZ.startedAt));
+       for (const GZ of sZ) {
+         if (QZ <= fZ) break;
+         aZ.push(GZ), QZ -= GZ.cores
+       }
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L22` → after: `L4-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L37) · [Before (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L22)

```diff
-   10324: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => zi
-     });
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(80),
-       mi = Ui(2735),
-       li = Ui(162),
-       Gi = Ui(2046),
-       Ii = Ui(10270),
-       vi = Ui(1470),
-       Si = Ui(1803),
-       Pi = Ui(2013),
-       Di = Ui(8251),
-       Zi = Ui(1939),
- ... (3 more removed lines; see GitHub link above)
+   39471: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       prefetchStoreOffers: () => yZ
+     });
+     var aZ = QZ(20),
+       sZ = QZ(5137),
+       GZ = QZ(2346),
+       pZ = QZ(10536);
+ 
+     function yZ(ZZ) {
+       let fZ = !1;
+       (0, GZ.f)((() => {
+         (0, sZ.i)();
+         (fZ || void 0 === ZZ ? "landingPage" === aZ.e.get("gameState") : ZZ) && (0, pZ.c)()
+       })), fZ = !0
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L24-L543` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L39) · [Before (L24-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L24-L543)

```diff
-       let {
-         delegation: Ui,
-         endsAt: ei,
-         compact: zi = !1
-       } = ii;
-       const {
-         t: Yi,
-         selectedLanguage: di
-       } = (0, vi.H)(), [si, Oi] = (0, Wi.useState)(!1), [ti, Ti] = (0, Wi.useState)(null), {
-         delegationId: qi,
-         game: gi,
-         membershipName: ri,
-         cores: ki,
-         lockedUntil: ji,
-         unlocked: ni
-       } = Ui, Vi = null !== (ui = null === gi || void 0 === gi ? void 0 : gi.name) && void 0 !== ui ? ui : Yi("memberCores:unavailableGame"), Hi = (0, mi.C)(ki), Ei = ni || Date.now() >= ji, fi = ii => Yi("memberCores:lockedUntil", {
- ... (504 more removed lines; see GitHub link above)
+       const aZ = null !== (QZ = ZZ.settledGames) && void 0 !== QZ ? QZ : null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L566` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L62) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L566)

```diff
-         const Ui = null !== (ui = this.fresh()) && void 0 !== ui ? ui : this.start();
+         const QZ = null !== (fZ = this.fresh()) && void 0 !== fZ ? fZ : this.start();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L574` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L70) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L574)

```diff
-           staleAt: this.now() + Si.b,
+           staleAt: this.now() + IZ.d,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L584` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L80) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L584)

```diff
-     }((async () => await Ii.d.makeSocialApiRequest("/social/membercore-games", await vi.userContextManager.getCurrentUserContext(), {}, {
+     }((async () => await NZ.c.makeSocialApiRequest("/social/membercore-games", await gZ.userContextManager.getCurrentUserContext(), {}, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L587` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L83) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L587)

```diff
-     })), (async () => (0, li.m)(await (0, Gi.h)(Ri.I))));
+     })), (async () => (0, yZ.h)(await (0, rZ.g)(sZ.O))));
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L595-L596` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L91-L92) · [Before (L595-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L595-L596)

```diff
-       } = mi.b.getState();
-       null !== ii || ui || mi.b.refreshUnlessFetching()
+       } = pZ.c.getState();
+       null !== ZZ || fZ || pZ.c.refreshUnlessFetching()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L609` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L105) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L609)

```diff
-       }), [ii, ui]), ii ? Ui : null
+       }), [ZZ, fZ]), ZZ ? QZ : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L633-L647` → after: `L129-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L129-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L129-L143) · [Before (L633-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L633-L647)

```diff
-       return null !== (ii = null === (ui = Xi(!0, !1)) || void 0 === ui ? void 0 : ui.games) && void 0 !== ii ? ii : null
-     }
-   },
-   10270: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => vi,
-       e: () => Pi,
-       g: () => Si
-     });
-     var ei = Ui(80),
-       Ri = Ui(4943),
-       Wi = Ui(1996),
-       mi = Ui(2199),
-       li = Ui(1397),
-       Gi = Ui(1399);
+       return null !== (ZZ = null === (fZ = uZ(!0, !1)) || void 0 === fZ ? void 0 : fZ.games) && void 0 !== ZZ ? ZZ : null
+     }
+   },
+   10487: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => gZ,
+       d: () => CZ,
+       e: () => IZ
+     });
+     var aZ = QZ(74),
+       sZ = QZ(4997),
+       GZ = QZ(1957),
+       pZ = QZ(2143),
+       yZ = QZ(1422),
+       rZ = QZ(1428);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L650` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L146) · [Before (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L650)

```diff
-         super("MemberCore delegations", ((ii, ui) => Wi.d.makeSocialApiRequest("/social/membercores/mine", ii, {}, {
+         super("MemberCore delegations", ((ZZ, fZ) => GZ.c.makeSocialApiRequest("/social/membercores/mine", ZZ, {}, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L656` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L152) · [Before (L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L656)

```diff
-         return this.watchAccount(), this.refreshOnPush(mi.b, "memberships")
+         return this.watchAccount(), this.refreshOnPush(pZ.e, "memberships")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L672` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L168) · [Before (L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L672)

```diff
-         return await Wi.d.makeSocialApiRequest(ii, await Gi.userContextManager.getCurrentUserContext(), ui, {
+         return await GZ.c.makeSocialApiRequest(ZZ, await rZ.userContextManager.getCurrentUserContext(), fZ, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L686` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L182) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L686)

```diff
-       return ui.accountId === ii.whamm ? ui : {
+       return fZ.accountId === ZZ.whamm ? fZ : {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L696-L699` → after: `L192-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L192-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L192-L197) · [Before (L696-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L696-L699)

```diff
-   10278: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Gi,
-       i: () => Ii,
+   10492: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => rZ,
+       f: () => NZ,
+       h: () => pZ,
+       j: () => gZ,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L701-L706` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L199-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L199-L202) · [Before (L701-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L701-L706)

```diff
-       q: () => vi,
-       u: () => li,
-       v: () => Wi
-     });
-     var ei = Ui(2735),
-       Ri = Ui(10283);
+       n: () => GZ
+     });
+     var aZ = QZ(2780),
+       sZ = QZ(10501);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L710` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L206) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L710)

```diff
-       return null !== (Ui = ii.find((ii => ii.cores >= ui))) && void 0 !== Ui ? Ui : null
+       return null !== (QZ = ZZ.find((ZZ => ZZ.cores >= fZ))) && void 0 !== QZ ? QZ : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L715-L716` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L211-L212) · [Before (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L715-L716)

```diff
-         const ui = (0, ei.E)(ii.productId);
-         return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
+         const fZ = (0, aZ.K)(ZZ.productId);
+         return null === fZ ? (console.warn(`Billing: the MemberCores placement sells ${ZZ.productId}, which is no MemberCore plan`), []) : [{
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L723-L724` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L219-L220) · [Before (L723-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L723-L724)

```diff
-       entitlementId: ei.A,
-       placementId: ei.I
+       entitlementId: aZ.E,
+       placementId: aZ.O
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L729-L730` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L225-L226) · [Before (L729-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L729-L730)

```diff
-         const ui = (0, ei.E)(ii);
-         return null === ui ? (console.warn(`Billing: a MemberCore subscription can change to ${ii}, which is no MemberCore plan`), []) : [ui]
+         const fZ = (0, aZ.K)(ZZ);
+         return null === fZ ? (console.warn(`Billing: a MemberCore subscription can change to ${ZZ}, which is no MemberCore plan`), []) : [fZ]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L741` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L237) · [Before (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L741)

```diff
-       return ii.date.renews ? null !== ui && (ei = (0, Ri.d)(Ui, ui)) : ei = Ui, new Map(ei.map((ui => {
+       return ZZ.date.renews ? null !== fZ && (aZ = (0, sZ.b)(QZ, fZ)) : aZ = QZ, new Map(aZ.map((fZ => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L749-L985` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L245) · [Before (L749-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L749-L985)

```diff
-   10292: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Xi,
-       f: () => Di,
-       g: () => Pi
-     });
-     var ei = Ui(80),
-       Ri = Ui(2735),
-       Wi = Ui(5357),
-       mi = Ui(2696),
-       li = Ui(10270),
-       Gi = Ui(10278),
-       Ii = Ui(5629);
- 
-     function vi(ii) {
-       return null !== ii && ii.info.store === (0, mi.getBillingStore)()
- ... (221 more removed lines; see GitHub link above)
+   10501: (ZZ, fZ, QZ) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1004` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/184.js#L264) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/184.js#L1004)

```diff
-       d: () => ei
+       b: () => aZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L4)

```diff
-   38919: (ii, ui, Ui) => {
+   10577: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L6)

```diff
-       prefetchStoreOffers: () => li
+       default: () => XZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L8-L18` → after: `L8-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L8-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L8-L209) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L8-L18)

```diff
-     var ei = Ui(22),
-       Ri = Ui(5011),
-       Wi = Ui(2375),
-       mi = Ui(10318);
- 
-     function li(ii) {
-       let ui = !1;
-       (0, Wi.d)((() => {
-         (0, Ri.i)();
-         (ui || void 0 === ii ? "landingPage" === ei.c.get("gameState") : ii) && (0, mi.b)()
-       })), ui = !0
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(7695),
+       pZ = QZ(74),
+       yZ = QZ(1979),
+       rZ = QZ(2637),
+       NZ = QZ(1364),
+       gZ = QZ(7703),
+       IZ = QZ(1509),
+       CZ = QZ(1829),
+       KZ = QZ(1923),
+       vZ = QZ(1970),
+       uZ = QZ(1909),
+       qZ = QZ(7483),
+       zZ = QZ(7772),
+       hZ = QZ(1422),
+ ... (186 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L21` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L212) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L21)

```diff
-   10318: (ii, ui, Ui) => {
+   10581: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L23` → after: `L214-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L214-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L214-L529) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L23)

```diff
-       b: () => Zi,
+       e: () => pZ,
+       g: () => GZ,
+       k: () => nZ,
+       l: () => rZ,
+       p: () => yZ,
+       t: () => oZ,
+       w: () => hZ,
+       y: () => CZ
+     });
+     var aZ = QZ(10586),
+       sZ = QZ(167);
+     const GZ = {
+         published: "hammer",
+         achievements: "trophy",
+         played: "gamepad",
+         streakMilestone: "fire",
+ ... (300 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L27-L35` → after: `L534-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L534-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L534-L545) · [Before (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L27-L35)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2735),
-       Wi = Ui(2696),
-       mi = Ui(10270),
-       li = Ui(10278),
-       Gi = Ui(5011),
-       Ii = Ui(1996),
-       vi = Ui(1399),
-       Si = Ui(2727);
+     var aZ = QZ(74),
+       sZ = QZ(1957),
+       GZ = QZ(10595);
+ 
+     function pZ() {
+       return QZ.e(186).then((() => QZ(44387)))
+     }
+     const yZ = "own";
+ 
+     function rZ(ZZ, fZ, QZ) {
+       return sZ.c.setFriendsFeedPrivacy(ZZ, fZ, QZ)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L39-L129` → after: `L549-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L549-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L549-L605) · [Before (L39-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L39-L129)

```diff
-       const ei = null !== (Ui = ii.settledGames) && void 0 !== Ui ? Ui : null;
-       if (null === ei) return null;
-       if (!ui) return ii.gamesOnly ??= {
-         games: ei,
-         plans: []
-       }, ii.gamesOnly;
-       const Ri = ii.settledPlans;
-       return void 0 === Ri ? null : (ii.withPlans ??= {
-         games: ei,
-         plans: Ri
-       }, ii.withPlans)
-     }
-     const Di = new class {
-       constructor(ii, ui) {
-         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.fetchGames = ii, this.fetchPlans = ui, this.now = Ui, this.current = null
- ... (75 more removed lines; see GitHub link above)
+       const [NZ, gZ] = (0, aZ.useState)(null), [IZ, CZ] = (0, aZ.useState)(null), KZ = (0, aZ.useRef)({
+         userContext: ZZ,
+         target: fZ
+       });
+       KZ.current = {
+         userContext: ZZ,
+         target: fZ
+       };
+       const vZ = (0, aZ.useRef)(0),
+         uZ = (0, aZ.useCallback)(((ZZ, fZ) => {
+           const QZ = () => KZ.current.userContext === ZZ && KZ.current.target === fZ;
+           if (!QZ()) return Promise.resolve(!1);
+           const aZ = ++vZ.current;
+           return CZ(null), sZ.c.getFriendsFeed(ZZ, fZ === yZ ? null : fZ).then((sZ => {
+             if (aZ !== vZ.current || !QZ()) return !1;
+             const GZ = null === sZ.ffEntries ? null : {
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L132-L262` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L608) · [Before (L132-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L132-L262)

```diff
-   10270: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => vi,
-       e: () => Pi,
-       g: () => Si
-     });
-     var ei = Ui(80),
-       Ri = Ui(4943),
-       Wi = Ui(1996),
-       mi = Ui(2199),
-       li = Ui(1397),
-       Gi = Ui(1399);
-     class Ii extends Ri.e {
-       constructor() {
-         super("MemberCore delegations", ((ii, ui) => Wi.d.makeSocialApiRequest("/social/membercores/mine", ii, {}, {
-           retries: ui ? 0 : 1,
- ... (115 more removed lines; see GitHub link above)
+   10595: (ZZ, fZ, QZ) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L265` → after: `L611-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L611-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/185.js#L611-L695) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/185.js#L265)

```diff
-     })
+     });
+     var aZ = QZ(74),
+       sZ = QZ(1782);
+ 
+     function GZ(ZZ, fZ, QZ) {
+       const aZ = {
+         ...ZZ
+       };
+       return aZ[fZ] = QZ, aZ
+     }
+ 
+     function pZ(ZZ, fZ, QZ, pZ, yZ) {
+       const [rZ, NZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(fZ);
+       gZ !== fZ && (IZ(fZ), NZ(null));
+       const CZ = (0, aZ.useRef)({}),
+         KZ = (0, aZ.useRef)(0),
+ ... (69 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L4)

```diff
-   10353: (ii, ui, Ui) => {
+   44387: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L21` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L10-L11) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L8-L21)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2020),
-       Wi = Ui(778),
-       mi = Ui(2616),
-       li = Ui(1329),
-       Gi = Ui(7820),
-       Ii = Ui(1470),
-       vi = Ui(1845),
-       Si = Ui(1956),
-       Pi = Ui(2013),
-       Di = Ui(1939),
-       Zi = Ui(7315),
-       Xi = Ui(1397),
-       Qi = Ui(1320),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L23-L40` → after: `L13-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L13-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L13-L64) · [Before (L23-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L23-L40)

```diff
-       Yi = Ui(1569),
-       di = Ui(1557),
-       si = Ui(2921),
-       Oi = Ui(10356),
-       ti = Ui(1366);
-     const Ti = {
-         played: "friendsFeed:filterPlayed",
-         achievements: "friendsFeed:filterAchievements",
-         published: "friendsFeed:filterPublished",
-         streakMilestone: "friendsFeed:filterStreakMilestone",
-         streakLost: "friendsFeed:filterStreakLost"
-       },
-       qi = Object.keys(Ti);
- 
-     function gi(ii) {
-       let {
- ... (2 more removed lines; see GitHub link above)
+       pZ = QZ(167),
+       yZ = QZ(757),
+       rZ = QZ(4783),
+       NZ = QZ(2003),
+       gZ = QZ(1509),
+       IZ = QZ(5594),
+       CZ = QZ(1581),
+       KZ = QZ(4500),
+       vZ = QZ(3012),
+       uZ = QZ(1970),
+       qZ = QZ(1829),
+       zZ = QZ(1415),
+       hZ = QZ(10581),
+       oZ = QZ(3146);
+     var nZ = QZ(8062),
+       JZ = QZ(1395);
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L44-L53` → after: `L68-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L68-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L68-L144) · [Before (L44-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L44-L53)

```diff
-       } = (0, Ii.H)(), [Wi, mi] = (0, ei.useState)(!1), li = (0, ei.useRef)(null), Gi = (0, ei.useRef)(null), Si = (0, ei.useCallback)((() => {
-         mi(!1)
-       }), []);
-       (0, si.b)(li, Si), (0, Yi.q)("popup", Gi, Si, Wi), (0, ei.useEffect)((() => {
-         if (!Wi) return;
-         const ii = ii => {
-           "Escape" === ii.key && (ii.stopPropagation(), Si())
-         };
-         return window.addEventListener("keydown", ii, !0), () => {
-           window.removeEventListener("keydown", ii, !0)
+       } = (0, gZ.J)(), [pZ, yZ] = (0, aZ.useState)(!1), rZ = (0, aZ.useRef)(null), NZ = WZ(fZ, QZ);
+       if ((0, aZ.useEffect)((() => {
+           var ZZ;
+           pZ && (null === (ZZ = rZ.current) || void 0 === ZZ || ZZ.focus())
+         }), [pZ]), "achievements" !== fZ.ffKind || !QZ || 0 === NZ.length) return null;
+       if (1 === NZ.length) return (0, JZ.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: QZ.getFriendsFeedAchievementDescription(NZ[0])
+       });
+       const IZ = sZ ? NZ.slice(1) : NZ,
+         CZ = NZ.length - IZ.length,
+         KZ = sZ ? 1 / 0 : hZ.e,
+         {
+           listed: vZ,
+           more: uZ,
+           canOpen: zZ
+ ... (61 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L55-L104` → after: `L146-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L146-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L146-L196) · [Before (L55-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L55-L104)

```diff
-       }), [Wi, Si]);
-       return (0, ti.jsxs)("div", {
-         ref: li,
-         className: "FriendsFeedFilter",
-         onClick: ii => {
-           ii.target === ii.currentTarget && mi(!Wi)
-         },
-         children: [(0, ti.jsxs)(Di.e, {
-           className: "FriendsFeedFilterButton",
-           ariaExpanded: Wi,
-           onClick: () => {
-             mi(!Wi)
-           },
-           children: [Ri("friendsFeed:filter"), (0, ti.jsx)(vi.e, {
-             name: Wi ? "caret-up" : "caret-down",
-             className: "FriendsFeedFilterCaret"
- ... (34 more removed lines; see GitHub link above)
+       }(GZ) : GZ), nZ = "homePage:profileTimeAgo", cZ = "streakMilestone" === fZ.ffKind || "streakLost" === fZ.ffKind ? null : IZ(nZ, {
+         time: (0, pZ.W)((0, gZ.r)(CZ.code, nZ), fZ.ffAt, yZ)
+       });
+       return (0, JZ.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, JZ.jsx)(MZ, {
+           player: QZ,
+           isYou: sZ
+         }), (0, JZ.jsx)(SZ, {
+           entry: fZ,
+           achievements: rZ,
+           listed: vZ
+         }), (0, JZ.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowText",
+           children: (0, hZ.y)(IZ, oZ).map(((ZZ, fZ) => {
+             if ("ffText" in ZZ) return (0, JZ.jsx)("span", {
+ ... (35 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L107-L114` → after: `L199-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L199-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L199-L229) · [Before (L107-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L107-L114)

```diff
-     }
-     var ri = Ui(10364);
-     const ki = new Set,
-       ji = (0, ei.lazy)((() => (0, ri.e)().then((ii => ({
-         default: ii.FriendsFeedList
-       })))));
- 
-     function ni() {
+     }));
+ 
+     function MZ(ZZ) {
+       var fZ;
+       let {
+         player: QZ,
+         isYou: aZ
+       } = ZZ;
+       const sZ = (0, JZ.jsx)(KZ.d, {
+         cosmetics: null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.ffCosmetics) && void 0 !== fZ ? fZ : {}
+       });
+       return aZ || !QZ ? (0, JZ.jsx)("span", {
+         className: "PlayerProfileFriendsFeedRowHead",
+         children: sZ
+       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedRowHead",
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L117-L133` → after: `L232-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L232-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L232-L240) · [Before (L117-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L117-L133)

```diff
-       } = (0, Ii.H)(), ui = (0, Pi.useNavigatePreserveSearch)(), Ui = (0, Ri.x)(), {
-         userContext: Qi,
-         isUserContextUpdating: zi
-       } = (0, Xi.d)(), {
-         feed: Yi,
-         answer: di,
-         refetch: si
-       } = (0, ri.k)(Qi, zi ? null : ri.h), [Oi, Ti] = (0, ei.useState)(ki);
-       (0, ei.useEffect)((() => {
-         mi.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), li.h.close({
-           gameState: "landingPage"
-         })
-       }), [Ui.key]);
-       const qi = (0, Wi.k)({
- ... (1 more removed lines; see GitHub link above)
+       } = (0, gZ.J)();
+       return QZ || !fZ ? (0, JZ.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: QZ ? aZ("friendsFeed:you") : "?"
+       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, yZ.i)({
+           urlId: fZ.ffUrlId,
+           name: fZ.ffName
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L135-L198` → after: `L242-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L242-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L242-L271) · [Before (L135-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L135-L198)

```diff
-         ji = () => {
-           const ii = (0, Pi.getPreviousLocation)();
-           zi ? (0, Pi.navigateToHomePage)() : null === ii || ii.startsWith("/play") ? ui(qi) : ui(-1)
-         };
-       (0, Zi.d)(ji);
-       const ni = "answered" === di && (null === Yi || 0 === Yi.entries.length);
-       return (0, ei.useEffect)((() => {
-         ni && ui(qi, {
-           replace: !0
-         })
-       }), [ni, ui, qi]), (0, ti.jsxs)("div", {
-         className: "FriendsFeedPage",
-         children: [(0, ti.jsx)("div", {
-           className: "FriendsFeedPageBackground",
-           children: (0, ti.jsx)("div", {
-             className: "FriendsFeedPageBackgroundTexture",
- ... (48 more removed lines; see GitHub link above)
+         children: fZ.ffName
+       })
+     }
+ 
+     function dZ(ZZ) {
+       let {
+         game: fZ
+       } = ZZ;
+       return fZ ? null === fZ.path ? (0, JZ.jsx)("span", {
+         className: "PlayerProfileFriendsFeedGame",
+         children: fZ.name
+       }) : (0, JZ.jsx)(uZ.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
+         to: fZ.path,
+         children: fZ.name
+       }) : null
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L202-L208` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L275-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L275-L281) · [Before (L202-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L202-L208)

```diff
-       } = (0, Ii.H)(), Wi = (0, ei.useMemo)((() => (0, Oi.r)(ui.entries)), [ui]), mi = (0, ei.useMemo)((() => Wi.filter((ii => !Ui.has(ii.ffKind)))), [Wi, Ui]);
-       return 0 === mi.length ? (0, ti.jsx)("div", {
-         className: "FriendsFeedPageFilteredEmpty",
-         children: Ri("friendsFeed:filteredEmpty")
-       }) : (0, ti.jsx)(ei.Suspense, {
-         fallback: (0, ti.jsx)(Si.e, {}),
-         children: (0, ti.jsx)(ji, {
+       } = (0, gZ.J)(), [sZ, GZ] = (0, aZ.useState)(cZ), pZ = (0, aZ.useMemo)((() => (0, hZ.w)(fZ.entries)), [fZ]), yZ = sZ >= pZ.length;
+       return (0, JZ.jsxs)("section", {
+         className: "PlayerProfileFriendsFeed",
+         children: [(0, JZ.jsx)("h2", {
+           className: "PlayerProfileSectionTitle SmallTextBold",
+           children: QZ(fZ.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
+         }), (0, JZ.jsx)(iZ, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L210-L212` → after: `L283-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L283-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L283-L362) · [Before (L210-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L210-L212)

```diff
-           entries: mi,
-           expanded: !0
-         })
+           entries: pZ.slice(0, fZ.isOwn ? cZ : sZ),
+           expanded: !1
+         }), pZ.length > cZ && (fZ.isOwn ? (0, JZ.jsx)(uZ.LinkPreserveSearch, {
+           className: "PlayerProfileFriendsFeedSeeAll",
+           to: nZ.d,
+           children: QZ("friendsFeed:seeAll")
+         }) : (0, JZ.jsx)(vZ.b, {
+           className: "PlayerProfileFriendsFeedMore",
+           onClick: () => {
+             GZ((ZZ => yZ ? cZ : ZZ + bZ))
+           },
+           children: QZ(yZ ? "homePage:seeLess" : "homePage:seeMore")
+         }))]
+       })
+     }
+ 
+ ... (64 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L216` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L366) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L216)

```diff
-   10356: (ii, ui, Ui) => {
+   10581: (ZZ, fZ, QZ) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L218-L221` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L368-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L368-L370) · [Before (L218-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L218-L221)

```diff
-       c: () => mi,
-       d: () => Wi,
-       f: () => si,
-       h: () => Gi,
+       e: () => pZ,
+       g: () => GZ,
+       k: () => nZ,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L224-L225` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L373-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L373-L375) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L224-L225)

```diff
-       r: () => Yi,
-       u: () => Pi
+       t: () => oZ,
+       w: () => hZ,
+       y: () => CZ
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L227-L228` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L377-L378) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L227-L228)

```diff
-     var ei = Ui(10358),
-       Ri = Ui(171);
+     var aZ = QZ(10586),
+       sZ = QZ(167);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L239` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L389) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L239)

```diff
-       const Ri = Ui ? ii : ii.slice(0, ei);
+       const sZ = QZ ? ZZ : ZZ.slice(0, aZ);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L307` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L457) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L307)

```diff
-               return (null !== (Ui = ui.minutes) && void 0 !== Ui ? Ui : -1) - (null !== (ei = ii.minutes) && void 0 !== ei ? ei : -1)
+               return (null !== (QZ = fZ.minutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.minutes) && void 0 !== aZ ? aZ : -1)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L309` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L459) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L309)

```diff
-           }((null !== (Ri = ui.ffPlays) && void 0 !== Ri ? Ri : [ui]).map((ui => ({
+           }((null !== (sZ = fZ.ffPlays) && void 0 !== sZ ? sZ : [fZ]).map((fZ => ({
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L365` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L515) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L365)

```diff
-       return "ffGame" in ei ? null !== (Ri = Ui.bloxdGame(ei.ffGame)) && void 0 !== Ri ? Ri : {
+       return "ffGame" in aZ ? null !== (sZ = QZ.bloxdGame(aZ.ffGame)) && void 0 !== sZ ? sZ : {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L393-L396` → after: `L543-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L543-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L543-L546) · [Before (L393-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L393-L396)

```diff
-         player: `${vi}player${vi}`,
-         game: `${vi}game${vi}`,
-         games: `${vi}games${vi}`,
-         more: `${vi}more${vi}`
+         player: `${gZ}player${gZ}`,
+         game: `${gZ}game${gZ}`,
+         games: `${gZ}games${gZ}`,
+         more: `${gZ}more${gZ}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L407` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L557) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L407)

```diff
-               game: `${vi}game${vi}`,
+               game: `${gZ}game${gZ}`,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L409` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L559) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L409)

```diff
-             })).map((ii => "ffText" in ii ? ii : {
+             })).map((ZZ => "ffText" in ZZ ? ZZ : {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L414` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L564) · [Before (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L414)

```diff
-         }(ii, null !== (ei = ui.games) && void 0 !== ei ? ei : []) : [{
+         }(ZZ, null !== (aZ = fZ.games) && void 0 !== aZ ? aZ : []) : [{
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L428` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L578) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L428)

```diff
-       return "ffGame" in ui || null !== ui.ffSchematicId ? "ffGame" in ui ? `g${ui.ffGame}` : `c${ui.ffSchematicId}` : null
+       return "ffGame" in fZ || null !== fZ.ffSchematicId ? "ffGame" in fZ ? `g${fZ.ffGame}` : `c${fZ.ffSchematicId}` : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L434` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L584) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L434)

```diff
-           return `${ii.ffPlayer}|played|${Di(ii.ffAt)}`;
+           return `${ZZ.ffPlayer}|played|${KZ(ZZ.ffAt)}`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L436` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L586) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L436)

```diff
-           return `${ii.ffPlayer}|achievements|${Di(ii.ffAt)}`;
+           return `${ZZ.ffPlayer}|achievements|${KZ(ZZ.ffAt)}`;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L444` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L594) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L444)

```diff
-       return (null !== (Ui = ui.ffMinutes) && void 0 !== Ui ? Ui : -1) - (null !== (ei = ii.ffMinutes) && void 0 !== ei ? ei : -1) || ui.ffAt - ii.ffAt
+       return (null !== (QZ = fZ.ffMinutes) && void 0 !== QZ ? QZ : -1) - (null !== (aZ = ZZ.ffMinutes) && void 0 !== aZ ? aZ : -1) || fZ.ffAt - ZZ.ffAt
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L463` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L613) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L463)

```diff
-         }(null !== Ui && void 0 !== Ui ? Ui : [ei], ui), Wi = Math.max(ii.ffAt, ui.ffAt);
+         }(null !== QZ && void 0 !== QZ ? QZ : [aZ], fZ), GZ = Math.max(ZZ.ffAt, fZ.ffAt);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L476` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L626) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L476)

```diff
-         const Ui = Array.from(new Set([...ii.ffKeys, ...ui.ffKeys])).slice(0, ei.b);
+         const QZ = Array.from(new Set([...ZZ.ffKeys, ...fZ.ffKeys])).slice(0, aZ.d);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L492` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/186.js#L642) · [Before (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/186.js#L492)

```diff
-             if ("streakMilestone" !== ii.ffKind && "streakLost" !== ii.ffKind || ii.ffAt % Ri.f !== Ri.f - 1) return ii;
+             if ("streakMilestone" !== ZZ.ffKind && "streakLost" !== ZZ.ffKind || ZZ.ffAt % sZ.e !== sZ.e - 1) return ZZ;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   43839: (ii, ui, Ui) => {
+   10601: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L10-L11` → after: `L8-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L8-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/187.js#L8-L117) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/187.js#L10-L11)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1320),
+     var aZ = QZ(74),
+       sZ = QZ(1979),
+       GZ = QZ(2637),
+       pZ = QZ(1364),
+       yZ = QZ(1509),
+       rZ = QZ(1829),
+       NZ = QZ(1923),
+       gZ = QZ(1970),
+       IZ = QZ(1909),
+       CZ = QZ(7772),
+       KZ = QZ(1422),
+       vZ = QZ(5343),
+       uZ = QZ(10605),
+       qZ = QZ(10733),
+       zZ = QZ(7767),
+       hZ = QZ(10735),
+ ... (94 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L13-L35` → after: `L119-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L119-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/187.js#L119-L124) · [Before (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/187.js#L13-L35)

```diff
-       mi = Ui(171),
-       li = Ui(778),
-       Gi = Ui(4733),
-       Ii = Ui(2046),
-       vi = Ui(1470),
-       Si = Ui(5438),
-       Pi = Ui(1557),
-       Di = Ui(4460),
-       Zi = Ui(2990),
-       Xi = Ui(2013),
-       Qi = Ui(1845),
-       zi = Ui(1390),
-       Yi = Ui(10356),
-       di = Ui(3120);
-     var si = Ui(7828),
-       Oi = Ui(1366);
- ... (7 more removed lines; see GitHub link above)
+       GZ = QZ(7695),
+       pZ = QZ(7703),
+       yZ = QZ(1509),
+       rZ = QZ(1909),
+       NZ = QZ(7483),
+       gZ = QZ(1395);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L39-L41` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L128-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/187.js#L128-L131) · [Before (L39-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/187.js#L39-L41)

```diff
-         entry: ui,
-         achievements: Ui,
-         listed: ei
+         title: fZ,
+         owner: QZ,
+         goBack: aZ,
+         children: IZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L43-L56` → after: `L133-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L133-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/187.js#L133-L161) · [Before (L43-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/187.js#L43-L56)

```diff
-       const Ri = ei ? void 0 : gi(ui, Ui)[0],
-         Wi = void 0 !== Ri && !0 === (null === Ui || void 0 === Ui ? void 0 : Ui.hasFriendsFeedAchievementIcon(Ri)) ? Ri : void 0;
-       if (void 0 !== Wi && Ui) return (0, Oi.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, Oi.jsx)(Ui.FriendsFeedAchievementIcon, {
-           achievementKey: Wi
-         })
-       });
-       const mi = "played" === ui.ffKind && null !== ui.ffMinutes ? "stopwatch" : Yi.d[ui.ffKind];
-       return (0, Oi.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${ui.ffKind}`,
-         children: (0, Oi.jsx)(Qi.e, {
-           name: mi
-         })
+       const {
+         t: CZ
+       } = (0, yZ.J)();
+       return (0, NZ.c)(aZ), (0, gZ.jsxs)("div", {
+         className: sZ()("MatchListPage", (0, GZ.n)()),
+         children: [(0, gZ.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, gZ.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${pZ})`
+             }
+           })
+         }), (0, gZ.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, gZ.jsx)(rZ.b, {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L62-L64` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/187.js#L167) · [Before (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/187.js#L62-L64)

```diff
-         entry: ui,
-         achievements: Ui,
-         beyondNamed: Ri
+         children: fZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L66-L211` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/187.js#L169-L170) · [Before (L66-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/187.js#L66-L211)

```diff
-       const {
-         t: Wi
-       } = (0, vi.H)(), [mi, li] = (0, ei.useState)(!1), Gi = (0, ei.useRef)(null), Ii = gi(ui, Ui);
-       if ((0, ei.useEffect)((() => {
-           var ii;
-           mi && (null === (ii = Gi.current) || void 0 === ii || ii.focus())
-         }), [mi]), "achievements" !== ui.ffKind || !Ui || 0 === Ii.length) return null;
-       if (1 === Ii.length) return (0, Oi.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: Ui.getFriendsFeedAchievementDescription(Ii[0])
-       });
-       const Si = Ri ? Ii.slice(1) : Ii,
-         Pi = Ii.length - Si.length,
-         Di = Ri ? 1 / 0 : Yi.c,
-         {
-           listed: Zi,
- ... (130 more removed lines; see GitHub link above)
+       return (0, gZ.jsx)("div", {
+         className: "MatchListPageMessage",
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L6)

```diff
-   10378: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       default: () => si
+   10605: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       c: () => LZ,
+       g: () => eZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L8-L27` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L9-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L9-L29) · [Before (L8-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L8-L27)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2020),
-       Wi = Ui(2616),
-       mi = Ui(1329),
-       li = Ui(1470),
-       Gi = Ui(1845),
-       Ii = Ui(1956),
-       vi = Ui(2013),
-       Si = Ui(1939),
-       Pi = Ui(1397),
-       Di = Ui(5203),
-       Zi = Ui(10382),
-       Xi = Ui(10504),
-       Qi = Ui(7832),
-       zi = Ui(10507),
-       Yi = Ui(10492),
- ... (4 more removed lines; see GitHub link above)
+     QZ(10609);
+     var aZ = QZ(74),
+       sZ = QZ(1509),
+       GZ = QZ(1782),
+       pZ = QZ(1599),
+       yZ = QZ(1360),
+       rZ = QZ.n(yZ),
+       NZ = QZ(1909),
+       gZ = QZ(1829),
+       IZ = QZ(1923),
+       CZ = QZ(10618),
+       KZ = QZ(10643),
+       vZ = QZ(10707),
+       uZ = QZ(10713),
+       qZ = QZ(1794),
+       zZ = QZ(1395);
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L30-L35` → after: `L32-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L32-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L32-L88) · [Before (L30-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L30-L35)

```diff
-       } = (0, li.H)(), Ui = (0, vi.useNavigatePreserveSearch)(), si = (0, Ri.x)(), {
-         urlId: Oi = ""
-       } = (0, Ri.C)(), {
-         userContext: ti,
-         isUserContextUpdating: Ti
-       } = (0, Pi.d)(), [qi, gi] = (0, ei.useState)({
+       } = (0, sZ.J)();
+       return (0, zZ.jsx)(qZ.h, {
+         delayShow: 0,
+         tapToggles: !0,
+         tooltipInner: (0, zZ.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: QZ("matchHistory:potgMeaning")
+         }),
+         children: (0, zZ.jsx)("button", {
+           type: "button",
+           className: rZ()("PotgTerm", fZ),
+           "aria-label": QZ("matchHistory:potgMeaning"),
+           children: QZ("matchHistory:potg")
+         })
+       })
+     }
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L37-L45` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L90-L91) · [Before (L37-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L37-L45)

```diff
-       }), [ri, ki] = (0, ei.useState)(0), [ji] = (0, ei.useState)(Date.now);
-       (0, ei.useEffect)((() => {
-         Wi.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), mi.h.close({
-           gameState: "landingPage"
-         })
-       }), [si.key]), (0, ei.useEffect)((() => {
-         if (Ti) return;
+       }), [KZ, uZ] = (0, aZ.useState)(0);
+       return (0, aZ.useEffect)((() => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L49-L51` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L95) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L49-L51)

```diff
-         }), Di.d.get(ti, {
-           urlId: Oi
-         }).then((ui => {
+         }), fZ.getReport(QZ).then((fZ => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L54` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L98) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L54)

```diff
-             profile: ui
+             view: fZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L57` → after: `L101-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L101-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L101-L509) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L57)

```diff
-           console.warn("Failed to load the profile of a Match history page", ui), ii || gi({
+           ZZ || CZ({
+             status: (0, vZ.r)(fZ) ? "gone" : "failed"
+           })
+         })), () => {
+           ZZ = !0
+         }
+       }), [fZ, QZ, KZ]), (0, zZ.jsxs)("div", {
+         className: "MatchReportScreen",
+         children: ["loading" === gZ.status && (0, zZ.jsx)("div", {
+           className: "MatchReportCentred",
+           children: (0, zZ.jsx)(IZ.d, {})
+         }), "gone" === gZ.status && (0, zZ.jsx)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: rZ("matchHistory:matchGone")
+         }), "failed" === gZ.status && (0, zZ.jsxs)("div", {
+           className: "MatchReportCentred SmallTextLight",
+ ... (393 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L63-L83` → after: `L515-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L515-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L515-L530) · [Before (L63-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L63-L83)

```diff
-       }), [Oi, ti, Ti, ri]);
-       const ni = "loaded" !== qi.status || Ti ? null : qi.profile,
-         Vi = null !== (ii = null === ni || void 0 === ni ? void 0 : ni.player.name) && void 0 !== ii ? ii : null,
-         Hi = null !== Vi && ti.getPlayerName().toLowerCase() === Vi.toLowerCase(),
-         Ei = (0, ei.useMemo)((() => null === Vi ? null : (0, zi.d)(ti, {
-           urlId: Oi
-         }, Hi)), [Vi, Oi, ti, Hi]),
-         fi = (0, Qi.h)(si.pathname);
-       return (0, di.jsxs)(Xi.e, {
-         title: ui("matchHistory:title"),
-         owner: null === Vi || Hi ? null : Vi,
-         goBack: () => {
-           const ii = (0, vi.getPreviousLocation)();
-           Ti ? (0, vi.navigateToHomePage)() : null === ii || ii.startsWith("/play") ? Ui(fi) : Ui(-1)
-         },
-         children: ["failed" === qi.status && (0, di.jsxs)(Xi.c, {
- ... (5 more removed lines; see GitHub link above)
+       }), [NZ, oZ, QZ]);
+       const bZ = "loaded" === qZ.status ? qZ.page : null;
+       return (0, KZ.jsxs)("div", {
+         className: `ProfileMatchList ${fZ}`,
+         children: [(0, KZ.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: QZ
+         }), !0 === (null === bZ || void 0 === bZ ? void 0 : bZ.hidden) && (0, KZ.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: rZ.hidden
+         }), null !== bZ && !bZ.hidden && 0 === bZ.entries.length && (0, KZ.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: rZ.empty
+         }), "failed" === qZ.status && (0, KZ.jsxs)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: [uZ("matchHistory:loadFailed"), (0, KZ.jsx)(yZ.g, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L87` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L534) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L87)

```diff
-             children: ui("general:tryAgain")
+             children: uZ("matchHistory:tryAgain")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L89-L104` → after: `L536-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L536-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L536-L626) · [Before (L89-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L89-L104)

```diff
-         }), "failed" !== qi.status && (null === Vi || null === Ei) && (0, di.jsx)(Xi.c, {
-           children: (0, di.jsx)(Ii.e, {})
-         }), null !== Vi && null !== Ei && (0, di.jsx)(Yi.c, {
-           texts: (0, Zi.d)(ui, Vi, Hi),
-           source: Ei,
-           now: ji,
-           onOpen: ii => {
-             null !== Vi && null !== Ei && (0, Zi.f)({
-               name: Vi,
-               isOwnProfile: Hi,
-               source: Ei,
-               start: {
-                 kind: "match",
-                 entry: ii
-               },
-               goTo: Ui
+         }), ("loading" === qZ.status || null !== bZ && bZ.entries.length > 0) && (0, KZ.jsxs)("div", {
+           className: "MatchHistoryRows",
+           children: ["loading" === qZ.status && (0, KZ.jsx)(zZ, {
+             count: sZ.h
+           }), null === bZ || void 0 === bZ ? void 0 : bZ.entries.slice(0, sZ.h).map((ZZ => (0, KZ.jsx)(vZ, {
+             entry: ZZ,
+             now: JZ,
+             onOpen: gZ
+           }, ZZ.key)))]
+         }), null !== bZ && null !== bZ.cursor && bZ.entries.length > 0 && (0, KZ.jsx)("button", {
+           type: "button",
+           className: "ProfileMatchListSeeMore SmallTextBold",
+           onClick: IZ,
+           ...(0, pZ.getAnalyticsClickAttributes)(CZ),
+           children: uZ("matchHistory:seeMore")
+         })]
+ ... (75 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L106-L156` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L628-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L628-L629) · [Before (L106-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L106-L156)

```diff
-           }
-         }, `${Oi}:${String(Hi)}`)]
-       })
-     }
-   },
-   10504: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Gi,
-       c: () => Ii
-     });
-     var ei = Ui(7820),
-       Ri = Ui(1470),
-       Wi = Ui(1939),
-       mi = Ui(7315),
-       li = Ui(1366);
- 
- ... (35 more removed lines; see GitHub link above)
+           },
+           children: NZ("matchHistory:loadMore")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L163-L167` → after: `L636-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L636-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/188.js#L636-L644) · [Before (L163-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/188.js#L163-L167)

```diff
-         children: ui
-       } = ii;
-       return (0, li.jsx)("div", {
-         className: "MatchListPageMessage",
-         children: ui
+         count: fZ
+       } = ZZ;
+       return (0, KZ.jsx)(KZ.Fragment, {
+         children: Array.from({
+           length: fZ
+         }, ((ZZ, fZ) => (0, KZ.jsx)("div", {
+           className: "MatchHistoryRow Placeholder",
+           "aria-hidden": !0
+         }, fZ)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L38` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L64) · [Before (L4-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L38)

```diff
-   10382: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => ki,
-       f: () => ji
-     });
-     Ui(10390);
-     var ei = Ui(80),
-       Ri = Ui(1470),
-       Wi = Ui(1803),
-       mi = Ui(1590),
-       li = Ui(1320),
-       Gi = Ui.n(li),
-       Ii = Ui(1939),
-       vi = Ui(1845),
-       Si = Ui(1956),
-       Pi = Ui(10397),
- ... (19 more removed lines; see GitHub link above)
+   10707: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       A: () => nZ,
+       B: () => SZ,
+       F: () => MZ,
+       G: () => eZ,
+       K: () => XZ,
+       M: () => oZ,
+       N: () => cZ,
+       Q: () => bZ,
+       T: () => dZ,
+       U: () => AZ,
+       c: () => hZ,
+       f: () => vZ,
+       j: () => WZ,
+       m: () => uZ,
+ ... (45 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L40-L90` → after: `L66-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L66-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/189.js#L66-L244) · [Before (L40-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/189.js#L40-L90)

```diff
-         children: (0, zi.jsx)("button", {
-           type: "button",
-           className: Gi()("PotgTerm", ui),
-           "aria-label": Ui("matchHistory:potgMeaning"),
-           children: Ui("matchHistory:potg")
-         })
-       })
-     }
-     var di = Ui(10489);
- 
-     function si(ii) {
-       let {
-         save: ui,
-         game: Ui,
-         className: ei
-       } = ii;
- ... (35 more removed lines; see GitHub link above)
+         stats: ZZ.stats.flatMap((ZZ => {
+           const fZ = (0, sZ.e)(KZ, ZZ.key);
+           return void 0 === fZ ? [] : [{
+             key: ZZ.key,
+             value: ZZ.value,
+             ...fZ
+           }]
+         })),
+         award: ZZ.award,
+         potg: null !== ZZ.potgEntityId,
+         saved: ZZ.saved,
+         left: ZZ.left
+       };
+       var GZ, pZ
+     }
+ 
+ ... (163 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L93-L99` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/189.js#L248-L249) · [Before (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/189.js#L93-L99)

```diff
-         return Pi({
-           status: "loading"
-         }), ui.getReport(Ui).then((ui => {
-           ii || Pi({
-             status: "loaded",
-             view: ui
-           })
+         return IZ().then((fZ => {
+           ZZ || yZ([...CZ, ...fZ.labSavedClips(Date.now())])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L101-L103` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/189.js#L251) · [Before (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/189.js#L101-L103)

```diff
-           ii || Pi({
-             status: (0, Zi.o)(ui) ? "gone" : "failed"
-           })
+           console.warn("Failed to load sample saved matches", ZZ)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L107-L129` → after: `L255-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L255-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/189.js#L255-L376) · [Before (L107-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/189.js#L107-L129)

```diff
-       }), [ui, Ui, Di]), (0, zi.jsxs)("div", {
-         className: "MatchReportScreen",
-         children: ["loading" === vi.status && (0, zi.jsx)("div", {
-           className: "MatchReportCentred",
-           children: (0, zi.jsx)(Si.e, {})
-         }), "gone" === vi.status && (0, zi.jsx)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: Gi("matchHistory:matchGone")
-         }), "failed" === vi.status && (0, zi.jsxs)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: [Gi("matchHistory:reportFailed"), (0, zi.jsx)(Ii.f, {
-             onClick: () => {
-               Xi(Di + 1)
-             },
-             children: Gi("matchHistory:tryAgain")
-           })]
- ... (7 more removed lines; see GitHub link above)
+       }), [QZ, rZ]), QZ ? {
+         clips: pZ,
+         saver: vZ,
+         sample: QZ
+       } : {
+         clips: fZ,
+         saver: ZZ ? NZ : null,
+         sample: QZ
+       }
+     }
+   },
+   10719: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => sZ,
+       h: () => GZ
+     });
+ ... (106 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L143-L244` → after: `L382-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L382-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/189.js#L382-L389) · [Before (L143-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/189.js#L143-L244)

```diff
-         t: Qi,
-         selectedLanguage: di
-       } = (0, Ri.H)(), si = (0, ei.useMemo)((() => (0, Zi.g)(Ui)), [Ui]), [Oi, ti] = (0, ei.useState)(!1), [qi, gi] = (0, ei.useState)(!1), [ri, ki] = (0, ei.useState)(null), ji = (0, Zi.H)(Ui.key, null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.savedKey) && void 0 !==  … [truncated]
-         dateStyle: "medium",
-         timeStyle: "short"
-       }), (0, Zi.b)(Ui.lengthMs)].join(" \xb7 "), Ni = si.advanced.length > 0, yi = (0, Zi.z)(Ui), Ki = (0, Zi.s)(Ui) ? Ii.j : Ii.f, ci = ii => {
-         Vi ? gi(!0) : li((0, Zi.A)(ni, Ui.game, null === ii ? {
-           from: "start",
-           followEntityId: (0, Zi.x)(Ui)
-         } : {
-           from: "playOfTheGame",
-           followEntityId: ii
-         }))
-       };
-       return (0, zi.jsxs)(zi.Fragment, {
-         children: [(0, zi.jsxs)("div", {
- ... (86 more removed lines; see GitHub link above)
+         saved: fZ,
+         removed: QZ,
+         version: aZ
+       } = NZ.get();
+       NZ.set({
+         saved: fZ,
+         removed: new Set(QZ).add(ZZ),
+         version: aZ + 1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L248-L646` → after: `L393-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L393-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/189.js#L393-L437) · [Before (L248-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/189.js#L248-L646)

```diff
-     function Ti(ii) {
-       let {
-         saver: ui,
-         matchKey: Ui,
-         game: Wi,
-         saved: mi,
-         onNote: li
-       } = ii;
-       const Gi = function(ii, ui, Ui) {
-         const {
-           t: Wi
-         } = (0, Ri.H)(), [mi, li] = (0, ei.useState)(Ui ? "saved" : "idle");
-         (0, ei.useEffect)((() => {
-           li(Ui ? "saved" : "idle")
-         }), [Ui]);
-         const Gi = (0, di.h)(mi);
- ... (383 more removed lines; see GitHub link above)
+     function CZ() {
+       return function(ZZ) {
+         const [fZ, QZ] = (0, GZ.useState)((() => ZZ.get()));
+         return (0, GZ.useEffect)((() => {
+           const fZ = () => {
+             QZ((() => ZZ.get()))
+           };
+           return fZ(), ZZ.subscribe(fZ)
+         }), [ZZ]), fZ
+       }(NZ)
+     }
+   },
+   10740: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => pZ
+     });
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L20` → after: `L4-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L4-L47) · [Before (L4-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L4-L20)

```diff
-   10507: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       d: () => Ii,
-       f: () => li
-     });
-     var ei = Ui(1996),
-       Ri = Ui(10480),
-       Wi = Ui(10489),
-       mi = Ui(10486);
-     const li = {
-       save: mi.p,
-       remove: mi.m
-     };
- 
-     function Gi(ii) {
-       const ui = new Error(`Social answered with no ${ii}`);
- ... (1 more removed lines; see GitHub link above)
+   10684: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       e: () => sZ
+     });
+     var aZ = QZ(10690);
+ 
+     function sZ() {
+       return (0, aZ.h)("Leave current game and play recording?")
+     }
+   },
+   10677: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       A: () => rZ,
+       E: () => qZ,
+       F: () => IZ,
+       G: () => yZ,
+ ... (28 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L25-L35` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L109-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L109-L111) · [Before (L25-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L25-L35)

```diff
-         async getPage(Ui, Wi) {
-           const mi = await ei.d.getMatchHistory(ii, ui, Ui, Wi);
-           if (!(0, Ri.h)(mi)) throw Gi("match history page");
-           return mi
-         },
-         async getReport(Wi) {
-           const mi = await ei.d.getMatchReport(ii, Wi, Ui ? null : ui);
-           if (!(0, Ri.q)(mi)) throw Gi("match report");
-           return mi
-         },
-         saver: Ui && (0, Wi.d)(ii.type) ? li : null
+         oC: Math.max(0, ZZ - 3 * fZ),
+         clearMark: sZ && GZ,
+         pastMark: sZ && !GZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L39-L46` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L115-L116) · [Before (L39-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L39-L46)

```diff
-   10480: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       A: () => Vi,
-       C: () => di,
-       E: () => ti,
-       H: () => Ti,
-       I: () => Hi,
-       J: () => qi,
+   10663: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L52-L158` → after: `L543-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L543-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L543-L636) · [Before (L52-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L52-L158)

```diff
-       o: () => zi,
-       q: () => Qi,
-       s: () => ki,
-       v: () => si,
-       x: () => ri,
-       y: () => ni,
-       z: () => ji
-     });
-     var ei = Ui(171),
-       Ri = Ui(159),
-       Wi = Ui(433),
-       mi = Ui(10443),
-       li = Ui(138),
-       Gi = Ui(143),
-       Ii = Ui(10430),
-       vi = Ui(10405),
- ... (91 more removed lines; see GitHub link above)
+       m: () => IZ,
+       n: () => CZ
+     });
+     var aZ = QZ(10654),
+       sZ = QZ(459),
+       GZ = QZ(1957),
+       pZ = QZ(128),
+       yZ = QZ(1428),
+       rZ = QZ(10648);
+     const NZ = "~potg",
+       gZ = "~start";
+ 
+     function IZ(ZZ, fZ) {
+       const {
+         from: QZ,
+         followEntityId: sZ
+ ... (78 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L160-L209` → after: `L638-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L638-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L638-L652) · [Before (L160-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L160-L209)

```diff
-       const Ri = null !== (ei = Ui.saved.get(ii)) && void 0 !== ei ? ei : ui;
-       return null !== Ri && Ui.removed.has(Ri) ? null : Ri
-     }
- 
-     function qi(ii, ui) {
-       const Ui = Ti(ii.key, ii.savedKey, ui),
-         ei = null !== Ui;
-       return ei === ii.saved && Ui === ii.savedKey ? ii : {
-         ...ii,
-         saved: ei,
-         savedKey: Ui
-       }
-     }
- 
-     function gi(ii) {
-       var ui;
- ... (34 more removed lines; see GitHub link above)
+       const yZ = null !== (QZ = fZ.followEntityId) && void 0 !== QZ ? QZ : null;
+       return null !== yZ ? {
+         pG: yZ,
+         whole: !0 === fZ.fromStart
+       } : void 0 === fZ.matchKey ? function(ZZ) {
+         const fZ = ZZ.length - sZ.length - 1,
+           QZ = sZ.every(((QZ, aZ) => ZZ[fZ + 1 + aZ] === QZ));
+         if (fZ < 0 || !QZ || ZZ[fZ] > fZ) return null;
+         const yZ = (new TextDecoder).decode(ZZ.subarray(fZ - ZZ[fZ], fZ)),
+           rZ = yZ.slice(1);
+         return yZ[0] !== GZ && yZ[0] !== pZ || !aZ.d.test(rZ) ? null : {
+           pG: rZ,
+           whole: yZ[0] === GZ
+         }
+       }(ZZ) : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L212` → after: `L655-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L655-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L655-L695) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L212)

```diff
-   10489: (ii, ui, Ui) => {
+   10698: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => yZ,
+       c: () => GZ,
+       g: () => sZ
+     });
+     let aZ = "/";
+ 
+     function sZ(ZZ) {
+       aZ = ZZ
+     }
+ 
+     function GZ() {
+       return aZ
+     }
+     let pZ = !1;
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L217-L261` → after: `L700-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L700-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L700-L710) · [Before (L217-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L217-L261)

```diff
-     var ei = Ui(1182);
- 
-     function Ri(ii) {
-       return null !== ii && ii !== ei.d.ANONYMOUS
-     }
- 
-     function Wi(ii) {
-       switch (ii) {
-         case "saved":
-           return {
-             saved: !0, disabled: !0, loading: !1, note: null
-           };
-         case "saving":
-           return {
-             saved: !1, disabled: !1, loading: !0, note: null
-           };
- ... (29 more removed lines; see GitHub link above)
+     var aZ = QZ(2637),
+       sZ = QZ(1782);
+     async function GZ(ZZ) {
+       return !0 === await sZ.NotificationProvider.showPromptPopup({
+         title: ZZ,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
+     }
+     async function pZ(ZZ) {
+       return null === aZ.gameBridge.latest("connectedGame").websocketUrl || GZ(ZZ)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L264-L347` → after: `L713-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L713-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L713-L741) · [Before (L264-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L264-L347)

```diff
-   10486: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => vi,
-       i: () => Si,
-       m: () => Gi,
-       p: () => li,
-       q: () => Pi
-     });
-     var ei = Ui(1996),
-       Ri = Ui(1399),
-       Wi = Ui(80),
-       mi = Ui(1605);
-     async function li(ii) {
-       try {
-         return await ei.d.saveMatchHighlight(await Ri.userContextManager.getCurrentUserContext(), ii)
-       } catch (ui) {
- ... (68 more removed lines; see GitHub link above)
+   10654: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => gZ,
+       f: () => pZ,
+       j: () => sZ,
+       k: () => CZ
+     });
+     const aZ = {
+       reason: "matchNotKept"
+     };
+ 
+     function sZ(ZZ) {
+       return "object" === typeof ZZ && null !== ZZ && ZZ.reason === aZ.reason
+     }
+     const GZ = "replays/m/",
+       pZ = 7776e6,
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L350-L359` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/190.js#L744) · [Before (L350-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/190.js#L350-L359)

```diff
-   },
-   10495: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Ri,
-       g: () => ei
-     });
-     const ei = 3,
-       Ri = 20
-   },
-   10390: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [191];
+ export const ids = [191, 192];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L4)

```diff
-   10461: (ii, ui, Ui) => {
+   10764: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L6)

```diff
-       e: () => Ri
+       d: () => sZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L8)

```diff
-     var ei = Ui(10469);
+     var aZ = QZ(1395);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L11` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L10-L24) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L10-L11)

```diff
-     function Ri() {
-       return (0, ei.g)("Leave current game and play recording?")
+     function sZ(ZZ) {
+       let {
+         href: fZ,
+         children: QZ
+       } = ZZ;
+       return (0, aZ.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: fZ,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [QZ, " ", (0, aZ.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L14` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L27) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L14)

```diff
-   10458: (ii, ui, Ui) => {
+   10757: (ZZ, fZ, QZ) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L16-L18` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L29-L31) · [Before (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L16-L18)

```diff
-       C: () => Qi,
-       G: () => Si,
-       K: () => li,
+       WorldCodeAiChatGptNotice: () => KZ,
+       WorldCodeAiDeepSeekNotice: () => CZ,
+       WorldCodeAiMistralNotice: () => IZ,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L22` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L34) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L22)

```diff
-       i: () => mi,
+       g: () => NZ,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L24-L29` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L36) · [Before (L24-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L24-L29)

```diff
-       k: () => vi,
-       o: () => Pi,
-       r: () => Zi,
-       v: () => Xi,
-       w: () => Di,
-       z: () => Gi
+       n: () => yZ
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L31-L32` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L38-L45) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L31-L32)

```diff
-     const ei = [1, 2, 4, 8, 16, 32, 64],
-       Ri = 5;
+     var aZ = QZ(1509),
+       sZ = QZ(10764),
+       GZ = QZ(1395);
+     const pZ = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       yZ = "https://openai.com/policies/terms-of-use/",
+       rZ = "https://openai.com/policies/privacy-policy/",
+       NZ = "https://openai.com/enterprise-privacy/",
+       gZ = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L34-L51` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L47-L59) · [Before (L34-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L34-L51)

```diff
-     function Wi(ii, ui) {
-       return Math.max(0, Math.min(ii, ui))
-     }
- 
-     function mi(ii) {
-       const ui = ii.maxTick + 1,
-         Ui = Math.max(1, Math.ceil(ui / ii.zoomLevel)),
-         ei = Math.floor(Ui / 2);
-       let Ri = ii.centerTick - ei;
-       Ri = Math.max(0, Math.min(Ri, ii.maxTick - Ui + 1));
-       return {
-         viewStart: Ri,
-         viewEnd: Math.min(ii.maxTick, Ri + Ui - 1)
-       }
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+     function IZ() {
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: NZ,
+           children: ZZ("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, GZ.jsx)(sZ.d, {
+           href: gZ,
+           children: ZZ("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L54-L56` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L62-L71) · [Before (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L54-L56)

```diff
-     function Gi(ii, ui, Ui) {
-       const ei = Ui - ui;
-       return Math.round(ui + ii / 100 * ei)
+     function CZ() {
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: pZ,
+           children: ZZ("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L59-L63` → after: `L74-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L74-L86) · [Before (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L59-L63)

```diff
-     function Ii(ii, ui) {
-       const Ui = Math.floor(ii / ui / 60),
-         ei = Math.floor(ii / ui % 60),
-         Ri = ii % ui;
-       return `${Ui.toString().padStart(2,"0")}:${ei.toString().padStart(2,"0")}:${Ri.toString().padStart(2,"0")}`
+     function KZ() {
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: yZ,
+           children: ZZ("aiHelperChatGpt:terms")
+         }), " ", (0, GZ.jsx)(sZ.d, {
+           href: rZ,
+           children: ZZ("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L67-L87` → after: `L108-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L108-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L108-L223) · [Before (L67-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L67-L87)

```diff
-       return Number.isInteger(ii) || ei.includes(ii) ? `${Math.round(ii)}\xd7` : `${ii.toFixed(1)}\xd7`
-     }
- 
-     function Si(ii, ui) {
-       const Ui = ei.indexOf(ii);
-       if (-1 !== Ui) return "in" === ui ? ei[Math.min(Ui + 1, ei.length - 1)] : ei[Math.max(Ui - 1, 0)];
-       if ("in" === ui) {
-         for (const ui of ei)
-           if (ui >= ii) return ui;
-         return ii
-       }
-       for (let Ri = ei.length - 1; Ri >= 0; Ri--)
-         if (ei[Ri] <= ii) return ei[Ri];
-       return ei[0]
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: fZ
+       } = ZZ;
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, uZ.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, uZ.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, uZ.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, uZ.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, uZ.jsxs)("table", {
+           children: [(0, uZ.jsxs)("tr", {
+ ... (100 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L90-L91` → after: `L226-L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L226-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L226-L585) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L90-L91)

```diff
-     function Di(ii, ui) {
-       return ui <= 0 ? 0 : ii / ui * 100
+     function zZ(ZZ) {
+       let {
+         allowsPersonalizedAds: fZ
+       } = ZZ;
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, uZ.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, uZ.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, uZ.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, uZ.jsxs)("table", {
+           children: [(0, uZ.jsxs)("tr", {
+             children: [(0, uZ.jsx)("td", {
+ ... (344 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L94-L98` → after: `L589-L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L589-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L589-L1091) · [Before (L94-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L94-L98)

```diff
-     function Zi(ii, ui, Ui) {
-       const ei = [];
-       let Ri = Math.ceil(ii / Ui) * Ui;
-       for (; Ri <= ui;) ei.push(Ri), Ri += Ui;
-       return ei
+     function oZ(ZZ) {
+       let {
+         allowsPersonalizedAds: fZ
+       } = ZZ;
+       const QZ = fZ ? ", personalized with your consent" : "";
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, uZ.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, uZ.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, uZ.jsxs)("table", {
+           children: [(0, uZ.jsxs)("tr", {
+             children: [(0, uZ.jsx)("td", {
+               children: (0, uZ.jsx)("p", {
+ ... (487 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L102-L112` → after: `L1532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1532) · [Before (L102-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L102-L112)

```diff
-       return null !== ii && null !== ui && ii.inTick === ui.inTick && ii.outTick === ui.outTick
-     }
- 
-     function Qi(ii, ui, Ui, ei) {
-       const Ri = null !== Ui && (ii < Ui.inTick || ii > Ui.outTick),
-         Wi = Xi(Ui, ei);
-       return {
-         xS: Math.max(0, ii - 3 * ui),
-         clearMark: Ri && Wi,
-         pastMark: Ri && !Wi
-       }
+       return ZZ.replace(/^the /, "").localeCompare(fZ.replace(/^the /, ""))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L114-L120` → after: `L1534-L1535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1534-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1534-L1535) · [Before (L114-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L114-L120)

```diff
-   },
-   10445: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       c: () => Di,
-       g: () => Xi,
-       i: () => Zi,
-       j: () => Qi
+     const bZ = new Intl.ListFormat("en-GB", {
+       type: "conjunction"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L366-L396` → after: `L1539-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1539-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1539-L1558) · [Before (L366-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L366-L396)

```diff
-       return Pi
-     }
-     async function Zi(ii, ui) {
-       var Ui;
-       const ei = Pi;
-       Pi = void 0 !== ui.matchKey;
-       const Ri = null !== (Ui = ui.followEntityId) && void 0 !== Ui ? Ui : null;
-       try {
-         await Si.open(ii, (() => (0, Wi.d)().open(ii, ui)), null === Ri ? null : {
-           ke: Ri,
-           whole: !0 === ui.fromStart
-         })
-       } catch (mi) {
-         throw Pi = ei, mi
-       }
-     }
- ... (15 more removed lines; see GitHub link above)
+       const {
+         countries: ZZ,
+         subdivisions: fZ
+       } = function(ZZ) {
+         const fZ = [],
+           QZ = [];
+         for (const [aZ, sZ] of Object.entries(nZ))
+           if ("bySubdivision" === sZ.status) {
+             const fZ = Object.entries(JZ).filter((fZ => {
+               let [QZ, sZ] = fZ;
+               return QZ.startsWith(`${aZ}-`) && ZZ(sZ)
+             })).map((ZZ => {
+               let [, fZ] = ZZ;
+               return fZ.name
+             }));
+             fZ.length > 0 && QZ.push({
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L398-L413` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1560-L1561) · [Before (L398-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L398-L413)

```diff
-             me: ui.ke
-           } : ii
-         }(Ri, mi, ui, Wi)), [Ri, mi, ui, Wi]),
-         Pi = Si.scopeFor(ii),
-         Di = null === Ii || null === Ii.me ? "all" : null !== Pi && void 0 !== Pi ? Pi : Ii.ownRecording ? "me" : "all",
-         Zi = (0, ei.useMemo)((() => null === Ii ? [] : function(ii, ui) {
-           const Ui = new Gi(ii, null === ii.me ? "all" : ui);
-           return ii.moments.filter((ii => Ui.shows(ii))).map((ii => Ui.marker(ii)))
-         }(Ii, Di)), [Ii, Di]),
-         Xi = (0, ei.useCallback)((ui => {
-           null !== ii && Si.chooseScope(ii, ui)
-         }), [ii]);
-       return (0, ei.useMemo)((() => {
-         if (null === Ii || 0 === Ii.moments.length) return null;
-         const ii = null === Ii.me ? null : Ii.ownRecording ? "Me" : Ii.names.get(Ii.me) || li,
-           ui = Ii.ownRecording ? null : Wi;
+             status: sZ.status
+           }) && fZ.push(sZ.name);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L415-L419` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1563-L1564) · [Before (L415-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L415-L419)

```diff
-           markers: Zi,
-           followed: ii,
-           scope: Di,
-           onScopeChange: Xi,
-           gameMark: ui
+           countries: fZ.sort(cZ),
+           subdivisions: QZ.sort(((ZZ, fZ) => cZ(ZZ.country, fZ.country)))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L421-L451` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1566-L1568) · [Before (L421-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L421-L451)

```diff
-       }), [Ii, Zi, Xi, Wi, Di])
-     }
-   },
-   10422: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       b: () => si,
-       e: () => Zi,
-       i: () => Xi,
-       m: () => Qi
-     });
-     var ei = Ui(2616),
-       Ri = Ui(2633),
-       Wi = Ui(10430),
-       mi = Ui(10435),
-       li = Ui(6901),
-       Gi = Ui(10445),
- ... (15 more removed lines; see GitHub link above)
+       }((ZZ => {
+         let {
+           status: fZ
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L453-L460` → after: `L1570-L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1570-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1570-L1583) · [Before (L453-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L453-L460)

```diff
-       await di(null === ei ? Ui : {
-         bytes: Ui.bytes,
-         source: {
-           ...Ui.source,
-           followEntityId: ei
-         }
-       }, {
-         fromStart: "start" === ui.from
+         return "off" === fZ
+       }));
+       return (0, uZ.jsxs)("ul", {
+         children: [(0, uZ.jsxs)("li", {
+           children: ["Countries and territories: ", bZ.format(ZZ), "."]
+         }), fZ.map((ZZ => {
+           let {
+             country: fZ,
+             names: QZ
+           } = ZZ;
+           return (0, uZ.jsxs)("li", {
+             children: ["In ", fZ, ": ", bZ.format(QZ), "."]
+           }, fZ)
+         }))]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L507-L564` → after: `L1588-L1621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1588-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1588-L1621) · [Before (L507-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L507-L564)

```diff
-       const {
-         websocketUrl: ii,
-         replay: ui
-       } = ei.gameBridge.latest("connectedGame");
-       return null !== ii && !ui
-     }
-     async function di(ii, ui) {
-       let {
-         fromStart: Ui
-       } = ui;
-       await Oi({
-         bytes: ii.bytes,
-         source: Ui ? {
-           ...ii.source,
-           fromStart: Ui
-         } : ii.source
- ... (42 more removed lines; see GitHub link above)
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h3", {
+           id: "session-recordings",
+           children: "2.5 Session Recordings"
+         }), (0, uZ.jsx)("p", {
+           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
+ ... (18 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L568-L590` → after: `L1625-L1633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1625-L1633) · [Before (L568-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L568-L590)

```diff
-       const ii = mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM);
-       return null === ii ? null : (mi.currentUrl.removeSearchParam(mi.MATCH_REPLAY_PARAM), function(ii) {
-         const ui = ii.includes(vi),
-           Ui = ui ? vi : Ii,
-           Ri = ii.indexOf(Ui),
-           Wi = Ri < 0 ? ii : ii.slice(0, Ri);
-         if (!(0, ei.m)(Wi)) return null;
-         if (Ri < 0) return {
-           key: Wi,
-           start: {
-             from: "start",
-             followEntityId: null
-           }
-         };
-         const mi = ii.slice(Ri + Ui.length);
-         return "" === mi || mi.startsWith("~") ? {
- ... (7 more removed lines; see GitHub link above)
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h3", {
+           children: "2.6 Our Staff Analytics Tool"
+         }), (0, uZ.jsx)("p", {
+           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
+         }), (0, uZ.jsx)("p", {
+           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
+         })]
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L594` → after: `L1639-L1718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1639-L1718) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L594)

```diff
-       return mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM)
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h2", {
+           children: "8. Your Rights"
+         }), (0, uZ.jsx)("h3", {
+           children: "8.1 Your Choices and Control"
+         }), (0, uZ.jsx)("p", {
+           children: "As a user of Bloxd.io, you have the right to:"
+         }), (0, uZ.jsxs)("ul", {
+           children: [(0, uZ.jsx)("li", {
+             children: "Access Your Data: Request a copy of the personal information we hold about you."
+           }), (0, uZ.jsx)("li", {
+             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
+           }), (0, uZ.jsx)("li", {
+             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
+           }), (0, uZ.jsx)("li", {
+             children: "Limit Data Collection: Request that we limit the collection or use of your data."
+ ... (64 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L598-L620` → after: `L1722-L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1722-L1761) · [Before (L598-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L598-L620)

```diff
-       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di();
-       if (null === ui) return ii;
-       const Ui = new URL(ii, window.location.origin);
-       return Ui.searchParams.set(mi.MATCH_REPLAY_PARAM, ui), Ui.pathname + Ui.search + Ui.hash
-     }
-     async function Xi(ii) {
-       (0, Gi.h)(Gi.c.matchDownloading);
-       try {
-         return {
-           bytes: await Wi.d.getMatchReplay(await li.userContextManager.getCurrentUserContext(), ii),
-           source: {
-             fileName: ii.slice(ii.lastIndexOf("/") + 1),
-             matchKey: ii
-           }
-         }
-       } catch (ui) {
- ... (7 more removed lines; see GitHub link above)
+       let {
+         section: fZ
+       } = ZZ;
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsxs)("h3", {
+           children: [fZ, " The AI Helper in the Code Editor"]
+         }), (0, uZ.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, uZ.jsxs)("ul", {
+           children: [(0, uZ.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: hZ.g,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, uZ.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L632` → after: `L1765-L1853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1765-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1765-L1853) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L632)

```diff
-       ei = ii
+       let {
+         section: fZ
+       } = ZZ;
+       return (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, uZ.jsx)("h4", {
+           children: "AI Helper"
+         }), (0, uZ.jsxs)("table", {
+           children: [(0, uZ.jsxs)("tr", {
+             children: [(0, uZ.jsx)("td", {
+               children: (0, uZ.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, uZ.jsx)("td", {
+               children: (0, uZ.jsx)("p", {
+                 children: "What They Collect"
+               })
+ ... (73 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L636-L693` → after: `L1857-L2025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L1857-L2025) · [Before (L636-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L636-L693)

```diff
-       return ei
-     }
-     let mi = !1;
-     async function li(ii, ui) {
-       if (!mi) {
-         mi = !0;
-         try {
-           const [{
-             reloadBloxd: ei
-           }, {
-             NotificationProvider: Ri
-           }] = await Promise.all([Promise.resolve().then((() => Ui(2365))), Promise.resolve().then((() => Ui(1803)))]);
-           if (!ii || !0 === await Ri.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
- ... (42 more removed lines; see GitHub link above)
+       const {
+         t: ZZ
+       } = (0, GZ.J)(), fZ = !(0, yZ.shouldUseUkPrivacyPolicy)(), QZ = KZ.e ? "2.7" : "2.5";
+       return (0, uZ.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, uZ.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: ZZ("homePage:privacyPolicy")
+         }), (0, uZ.jsx)("p", {
+           children: (0, uZ.jsxs)("em", {
+             children: ["Last updated: ", CZ.i.toLocaleDateString()]
+           })
+         }), (0, uZ.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, uZ.jsx)("h2", {
+           children: "1. Who We Are"
+ ... (153 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L700-L701` → after: `L2028-L2045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2028-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L2028-L2045) · [Before (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L700-L701)

```diff
-     function Ii(ii) {
-       return "string" === typeof ii && Gi.test(ii)
+     function tZ() {
+       const {
+         adMobPrivacyOptionsRequired: ZZ
+       } = (0, gZ.p)(["adMobPrivacyOptionsRequired"]);
+       if (!ZZ) return null;
+       return (0, uZ.jsx)(rZ.d, {
+         className: "PrivacyChoicesButton",
+         onClick: () => {
+           (async () => {
+             try {
+               await IZ.appBridge.request("ads.showPrivacyOptions", {})
+             } catch (ZZ) {
+               console.error("Failed to open AdMob privacy options:", ZZ)
+             }
+           })()
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L707-L710` → after: `L2048-L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR2048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L2048-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/191.js#L2048-L2065) · [Before (L707-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/191.js#L707-L710)

```diff
-     function Pi(ii) {
-       return Ii(ii) || function(ii) {
-         return "string" === typeof ii && Si.test(ii)
-       }(ii)
+     function iZ() {
+       return (0, sZ.useEffect)((() => {
+         const ZZ = window.location.hash.slice(1);
+         var fZ;
+         "" !== ZZ && (null === (fZ = document.getElementById(ZZ)) || void 0 === fZ || fZ.scrollIntoView())
+       }), []), (0, uZ.jsxs)(uZ.Fragment, {
+         children: [(0, pZ.isDiscordClient)() && (0, uZ.jsx)(uZ.Fragment, {
+           children: (0, uZ.jsx)(rZ.d, {
+             className: "PrivacyChoicesButton",
+             onClick: () => {
+               (0, NZ.o)()
+             },
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, uZ.jsx)(tZ, {}), (0, uZ.jsx)(vZ.e, {
+           className: "PrivacyPolicyLinks"
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L6)

```diff
-   13418: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       default: () => Ku
+   10757: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       WorldCodeAiChatGptNotice: () => KZ,
+       WorldCodeAiDeepSeekNotice: () => CZ,
+       WorldCodeAiMistralNotice: () => IZ,
+       b: () => pZ,
+       f: () => gZ,
+       g: () => NZ,
+       j: () => rZ,
+       n: () => yZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L8-L32` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L15-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/192.js#L15-L22) · [Before (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/192.js#L8-L32)

```diff
-     var ei = Ui(2020),
-       Ri = Ui(22),
-       Wi = Ui(7509),
-       mi = Ui(80),
-       li = Ui(1928);
-     var Gi = Ui(2616),
-       Ii = Ui(2013),
-       vi = Ui(1803),
-       Si = Ui(1470),
-       Pi = Ui(13425),
-       Di = Ui(13429),
-       Zi = Ui(13436),
-       Xi = Ui(3097),
-       Qi = Ui(433),
-       zi = Ui(1399),
-       Yi = Ui(1466),
- ... (9 more removed lines; see GitHub link above)
+     var aZ = QZ(1509),
+       sZ = QZ(10764),
+       GZ = QZ(1395);
+     const pZ = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       yZ = "https://openai.com/policies/terms-of-use/",
+       rZ = "https://openai.com/policies/privacy-policy/",
+       NZ = "https://openai.com/enterprise-privacy/",
+       gZ = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L80-L101` → after: `L27-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L27-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/192.js#L27-L35) · [Before (L80-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/192.js#L80-L101)

```diff
-       } = (0, Si.H)();
-       return Bi(), (0, wi.jsx)(Mi.j, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, wi.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [ei("customTexturePack:downloadPrompt"), (0, wi.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: ei("customTexturePack:authorWarning")
-           }), (0, wi.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: ei("customTexturePack:existingPackSaved")
-           })]
-         }),
-         confirm: {
-           text: "general:apply",
- ... (6 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: NZ,
+           children: ZZ("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, GZ.jsx)(sZ.d, {
+           href: gZ,
+           children: ZZ("aiHelperSafetyCheck:privacyPolicy")
+         })]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L317-L607` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/192.js#L42) · [Before (L317-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/192.js#L317-L607)

```diff
-       } = (0, Si.H)(), ui = (0, Ii.useNavigatePreserveSearch)(), Ui = (0, ei.x)(), Xi = (0, ei.C)(), Yi = (0, mi.useRef)({
-         t: ii,
-         navigate: ui
-       });
-       Yi.current = {
-         t: ii,
-         navigate: ui
-       };
-       const ki = (0, mi.useRef)("");
-       ki.current = Ui.pathname + Ui.search;
-       const {
-         gameState: yi,
-         clientEscMenuOptions: oi
-       } = (0, Ri.j)(["gameState", "clientEscMenuOptions"]), xi = (0, mi.useRef)(null), Ai = (0, mi.useRef)(!1), Mi = (0, mi.useRef)(!1), [Bi, Li] = (0, mi.useState)(0);
-       (0, li.h)(Yu.e, (() => {
-         Mi.current = !0, Li((ii => ii + 1))
- ... (275 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L609-L611` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L44-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/192.js#L44-L47) · [Before (L609-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/192.js#L609-L611)

```diff
-         children: [(0, Ri.g)(yi) && void 0 !== iu && (0, wi.jsx)(iu, {}), Ci.mounted && (0, wi.jsx)(Wi.InGameUi, {
-           shown: Ci.shown
-         }, Ci.key)]
+         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: pZ,
+           children: ZZ("superBotXd:deepSeekPrivacyPolicy")
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L675-L699` → after: `L52-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L52-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/192.js#L52-L62) · [Before (L675-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/192.js#L675-L699)

```diff
-       return (0, Wi.t)(Gi.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function di(ii, ui, Ui, ei, Ri) {
-       !0 === await Si.NotificationProvider.showPromptPopup({
-         icon: ui,
-         title: Ui,
-         confirmText: ei,
-         cancelText: ii("general:cancel")
-       }).getResult() && (0, Zi.navigatePreserveSearch)((0, Xi.w)((0, mi.b)(Ri), "manage"))
-     }
-     async function si(ii) {
-       try {
-         return await vi.d.getGame(await Pi.userContextManager.getCurrentUserContext(), ii, !0)
-       } catch (ui) {
-         return (0, vi.f)(ui) || console.error(`Failed to get game ${ii}`, ui), null
-       }
- ... (9 more removed lines; see GitHub link above)
+       const {
+         t: ZZ
+       } = (0, aZ.J)();
+       return (0, GZ.jsxs)(GZ.Fragment, {
+         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
+           href: yZ,
+           children: ZZ("aiHelperChatGpt:terms")
+         }), " ", (0, GZ.jsx)(sZ.d, {
+           href: rZ,
+           children: ZZ("aiHelperChatGpt:privacyPolicy")
+         })]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193, 194];
+ export const ids = [192, 193, 708];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L4)

```diff
-   10526: (ii, ui, Ui) => {
+   10764: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L6)

```diff
-       e: () => Ri
+       d: () => sZ
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L8)

```diff
-     var ei = Ui(1366);
+     var aZ = QZ(1395);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L27)

```diff
-   10520: (ii, ui, Ui) => {
+   10757: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L36)

```diff
-       l: () => li
+       n: () => yZ
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L38-L40` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L38-L40) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L38-L40)

```diff
-     var ei = Ui(1470),
-       Ri = Ui(10526),
-       Wi = Ui(1366);
+     var aZ = QZ(1509),
+       sZ = QZ(10764),
+       GZ = QZ(1395);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L50)

```diff
-       } = (0, ei.H)();
+       } = (0, aZ.J)();
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L52)

```diff
-         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
+         children: [ZZ("aiHelperSafetyCheck:notice"), " ", (0, GZ.jsx)(sZ.d, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L55)

```diff
-         }), " ", (0, Wi.jsx)(Ri.e, {
+         }), " ", (0, GZ.jsx)(sZ.d, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L65)

```diff
-       } = (0, ei.H)();
+       } = (0, aZ.J)();
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L67) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L67)

```diff
-         children: [ii("superBotXd:deepSeekNotice"), " ", (0, Wi.jsx)(Ri.e, {
+         children: [ZZ("superBotXd:deepSeekNotice"), " ", (0, GZ.jsx)(sZ.d, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L77)

```diff
-       } = (0, ei.H)();
+       } = (0, aZ.J)();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L79)

```diff
-         children: [ii("aiHelperChatGpt:notice"), " ", (0, Wi.jsx)(Ri.e, {
+         children: [ZZ("aiHelperChatGpt:notice"), " ", (0, GZ.jsx)(sZ.d, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/193.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/193.js#L82)

```diff
-         }), " ", (0, Wi.jsx)(Ri.e, {
+         }), " ", (0, GZ.jsx)(sZ.d, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/194.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/194.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L13` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L6) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L13)

```diff
-   10520: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       WorldCodeAiChatGptNotice: () => Di,
-       WorldCodeAiDeepSeekNotice: () => Pi,
-       WorldCodeAiMistralNotice: () => Si,
-       b: () => mi,
-       e: () => vi,
-       f: () => Ii,
-       j: () => Gi,
-       l: () => li
+   10769: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => GZ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L15-L22` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/194.js#L8-L9) · [Before (L15-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/194.js#L15-L22)

```diff
-     var ei = Ui(1470),
-       Ri = Ui(10526),
-       Wi = Ui(1366);
-     const mi = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       li = "https://openai.com/policies/terms-of-use/",
-       Gi = "https://openai.com/policies/privacy-policy/",
-       Ii = "https://openai.com/enterprise-privacy/",
-       vi = "https://legal.mistral.ai/terms/privacy-policy";
+     var aZ = QZ(1509),
+       sZ = QZ(1395);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L27-L61` → after: `L14-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/194.js#L14-L244) · [Before (L27-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/194.js#L27-L61)

```diff
-       } = (0, ei.H)();
-       return (0, Wi.jsxs)(Wi.Fragment, {
-         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
-           href: Ii,
-           children: ii("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Wi.jsx)(Ri.e, {
-           href: vi,
-           children: ii("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
-     }
- 
-     function Pi() {
-       const {
-         t: ii
-       } = (0, ei.H)();
- ... (19 more removed lines; see GitHub link above)
+       } = (0, aZ.J)();
+       return (0, sZ.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, sZ.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: ZZ("homePage:termsOfService")
+         }), (0, sZ.jsx)("p", {
+           children: (0, sZ.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, sZ.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, sZ.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, sZ.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+ ... (215 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/195.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/195.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359)

#### 1. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [194, 195, 708];
+ export const ids = [195];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/195.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/195.js#L4-L6)

```diff
-   10526: (ii, ui, Ui) => {
-     Ui.d(ui, {
-       e: () => Ri
+   10778: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => NZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L45` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/195.js#L8-L13) · [Before (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/195.js#L8-L45)

```diff
-     var ei = Ui(1366);
- 
-     function Ri(ii) {
-       let {
-         href: ui,
-         children: Ui
-       } = ii;
-       return (0, ei.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: ui,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [Ui, " ", (0, ei.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
- ... (22 more removed lines; see GitHub link above)
+     var aZ = QZ(1923),
+       sZ = QZ(74),
+       GZ = QZ(128),
+       pZ = QZ(1979),
+       yZ = QZ(2478),
+       rZ = QZ(1395);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L48-L85` → after: `L16-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L16-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/195.js#L16-L36) · [Before (L48-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/195.js#L48-L85)

```diff
-       const {
-         t: ii
-       } = (0, ei.H)();
-       return (0, Wi.jsxs)(Wi.Fragment, {
-         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
-           href: Ii,
-           children: ii("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Wi.jsx)(Ri.e, {
-           href: vi,
-           children: ii("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
-     }
- 
-     function Pi() {
-       const {
- ... (22 more removed lines; see GitHub link above)
+       const ZZ = (0, pZ.H)();
+       return (0, sZ.useEffect)((() => {
+         const fZ = GZ.currentUrl.getSearchParam("code");
+         GZ.currentUrl.removeSearchParam("code"), null === fZ && (console.error("No authorization code found in the URL"), window.close());
+         const QZ = {
+           type: `oauth_authentication_${ZZ.providerName}`,
+           code: fZ
+         };
+         for (const ZZ of (0, yZ.f)(window.location.origin)) {
+           var aZ;
+           null === (aZ = window.opener) || void 0 === aZ || aZ.postMessage(QZ, ZZ)
+         }
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       }), [ZZ.providerName]), (0, rZ.jsx)("div", {
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/196.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/196.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/196.js#L4)

```diff
-   10535: (ii, ui, Ui) => {
+   10780: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L11` → after: `L8-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L8-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L114) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L11)

```diff
-     var ei = Ui(1470),
-       Ri = Ui(1366);
- 
-     function Wi() {
+     var aZ = QZ(7695),
+       sZ = QZ(74),
+       GZ = QZ(1979),
+       pZ = QZ(1360),
+       yZ = QZ.n(pZ),
+       rZ = QZ(10789),
+       NZ = QZ(1829),
+       gZ = QZ(1970),
+       IZ = QZ(7489),
+       CZ = QZ(1909),
+       KZ = QZ(5697),
+       vZ = QZ(7498),
+       uZ = QZ(2253),
+       qZ = QZ(7483),
+       zZ = QZ(1422),
+       hZ = QZ(1957),
+ ... (91 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L14` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/196.js#L117) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/196.js#L14)

```diff
-       } = (0, ei.H)();
+       } = (0, JZ.J)(), NZ = (0, MZ.j)(), gZ = Date.now(), IZ = null === fZ ? 0 : "owned" === fZ.kind ? fZ.packs.length : fZ.page.results.length;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L16-L22` → after: `L119-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L119-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/196.js#L119-L198) · [Before (L16-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/196.js#L16-L22)

```diff
-         className: "LegalText",
-         children: [(0, Ri.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: ii("homePage:termsOfService")
-         }), (0, Ri.jsx)("p", {
-           children: (0, Ri.jsx)("em", {
-             children: "Last updated: December 22, 2026"
+         className: yZ()("ShaderPackBrowseResults", {
+           Loading: QZ && null !== fZ
+         }),
+         children: [QZ && null === fZ && (0, LZ.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, LZ.jsx)(cZ.d, {})
+         }), aZ && (0, LZ.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [rZ("shaderPackListing:loadFailed"), (0, LZ.jsx)(CZ.d, {
+             onClick: sZ,
+             children: rZ("general:tryAgain")
+           })]
+         }), "listing" === (null === fZ || void 0 === fZ ? void 0 : fZ.kind) && IZ > 0 && (0, LZ.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: fZ.page.results.map((ZZ => (0, LZ.jsx)(eZ, {
+             pack: {
+ ... (64 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L24-L45` → after: `L200-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L200-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/196.js#L200-L338) · [Before (L24-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/196.js#L24-L45)

```diff
-         }), (0, Ri.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, Ri.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, Ri.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, Ri.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, Ri.jsx)("p", {
-           children: (0, Ri.jsxs)("ul", {
-             children: [(0, Ri.jsx)("li", {
-               children: '"Account" means the account you create to access the Services.'
-             }), (0, Ri.jsx)("li", {
-               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
-             }), (0, Ri.jsx)("li", {
-               children: '"Services" includes the Bloxd.io website, our iOS and Android apps, games, content, and related services provided by us.'
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }
+ 
+       function rf() {
+         const ZZ = FZ.trim() || null;
+         yf({
+           searchQuery: ZZ,
+           ...null !== ZZ && !VZ.current && (0, AZ.p)(OZ) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, qZ.c)(pf), (0, sZ.useEffect)((() => {
+         if (eZ) return;
+         const ZZ = ++af.current,
+           fZ = JSON.parse(sf);
+ ... (123 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L47-L97` → after: `L340-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L340-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/196.js#L340-L396) · [Before (L47-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/196.js#L47-L97)

```diff
-           })
-         }), (0, Ri.jsx)("h3", {
-           children: "3. Age Requirements"
-         }), (0, Ri.jsx)("p", {
-           children: "To use Bloxd.io, you must be at least 13 years old. If you are under 13, you need permission from a parent or guardian. By using our Services, you confirm that you meet this age or permission requirement."
-         }), (0, Ri.jsx)("h3", {
-           children: "4. Account Creation and Security"
-         }), (0, Ri.jsx)("p", {
-           children: (0, Ri.jsxs)("ul", {
-             children: [(0, Ri.jsx)("li", {
-               children: "Account Information: You agree to provide accurate and complete information when creating your account. You are responsible for keeping your account information secure and confidential."
-             }), (0, Ri.jsx)("li", {
-               children: "Account Security: Notify us immediately if you suspect unauthorized access to your account. We are not liable for any loss or damage arising from your failure to secure your account."
-             })]
-           })
-         }), (0, Ri.jsx)("h3", {
- ... (35 more removed lines; see GitHub link above)
+           }), !Cf && UZ && (0, LZ.jsxs)("div", {
+             className: "ShaderPackBrowseFeatures",
+             children: [AZ.z.map((ZZ => {
+               const fZ = (0, AZ.m)(OZ, ZZ),
+                 QZ = cZ(AZ.I[ZZ]);
+               return (0, LZ.jsx)(CZ.U, {
+                 className: yZ()("ShaderPackBrowseFeature", {
+                   Without: "without" === fZ
+                 }),
+                 active: "with" === fZ,
+                 pressed: null !== fZ,
+                 onClick: () => {
+                   VZ.current = !0, yf((0, AZ.ab)(OZ, ZZ))
+                 },
+                 children: (0, LZ.jsxs)("span", {
+                   className: "ShaderPackBrowseFeatureLabel",
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L100-L159` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L399-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/196.js#L399-L404) · [Before (L100-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/196.js#L100-L159)

```diff
-         }), (0, Ri.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, Ri.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, Ri.jsxs)("ul", {
-             children: [(0, Ri.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, Ri.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, Ri.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, Ri.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, Ri.jsx)("li", {
-               children: "These rules apply to everyone, whether or not you have a game account, and even if you used a bot or other automated tool to do it."
-             })]
-           })]
- ... (44 more removed lines; see GitHub link above)
+         }), (!Cf || null !== Nf) && (0, LZ.jsx)("div", {
+           className: "ShaderPackBrowseScenes",
+           children: (0, LZ.jsx)(tZ.e, {
+             selected: dZ,
+             onSelect: PZ,
+             imageUrl: ZZ => null === Nf ? null : (0, rZ.q)(oZ.clientSideServerUrls.s3Url, Nf, ZZ, "thumb")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L161-L244` → after: `L406-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L406-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/196.js#L406-L429) · [Before (L161-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/196.js#L161-L244)

```diff
-         }), (0, Ri.jsx)("h3", {
-           children: "8. Modifications and Updates"
-         }), (0, Ri.jsx)("p", {
-           children: (0, Ri.jsxs)("ul", {
-             children: [(0, Ri.jsx)("li", {
-               children: "Service Changes: We may update or modify the Services at any time without prior notice. We are not liable for any changes, suspensions, or discontinuations of the Services."
-             }), (0, Ri.jsx)("li", {
-               children: "Terms Updates: These Terms may be updated periodically. We will notify you of significant changes, and your continued use of the Services constitutes your acceptance of the new Terms."
-             })]
-           })
-         }), (0, Ri.jsx)("h3", {
-           children: "9. Termination"
-         }), (0, Ri.jsx)("p", {
-           children: (0, Ri.jsxs)("ul", {
-             children: [(0, Ri.jsx)("li", {
-               children: "Termination by You: You can terminate your account at any time by contacting us."
- ... (68 more removed lines; see GitHub link above)
+         }), (0, LZ.jsx)(XZ, {
+           results: lZ,
+           loading: wZ,
+           failed: BZ,
+           onRetry: () => {
+             Qf((ZZ => ZZ + 1))
+           },
+           view: OZ,
+           previewView: dZ
+         }), "listing" === (null === lZ || void 0 === lZ ? void 0 : lZ.kind) && (0, LZ.jsx)(vZ.c, {
+           className: "ShaderPackBrowsePagination",
+           page: lZ.page.pageNumber,
+           totalPages: lZ.page.totalPages,
+           onSetPage: ZZ => {
+             YZ((fZ => {
+               (0, IZ.l)(fZ, ZZ)
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/197.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/197.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L18` → after: `L4-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L4-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L88) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L18)

```diff
-   10538: (ii, ui, Ui) => {
-     Ui.r(ui), Ui.d(ui, {
-       default: () => Zi
-     });
-     var ei = Ui(1956),
-       Ri = Ui(80),
-       Wi = Ui(135),
-       mi = Ui(2020),
-       li = Ui(771),
-       Gi = Ui(476),
-       Ii = Ui(2456);
-     const vi = new URL(li.o[Gi.b.PRODUCTION]),
-       Si = vi.origin,
-       Pi = [Ii.d, ...[vi.hostname, ...Gi.M].flatMap((ii => "bloxd.dev" === ii ? [ii] : [ii, `www.${ii}`]))].map((ii => `https://${ii}`));
-     var Di = Ui(1366);
+   10797: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => yZ
+     });
+     var aZ = QZ(1360),
+       sZ = QZ.n(aZ),
+       GZ = QZ(1509),
+       pZ = QZ(1395);
+ 
+     function yZ(ZZ) {
+       let {
+         item: fZ,
+         className: QZ
+       } = ZZ;
+       const {
+         t: aZ
+ ... (69 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L21` → after: `L91-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L91-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/197.js#L91-L111) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/197.js#L21)

```diff
-       const ii = (0, mi.C)();
+       var ZZ;
+       const [fZ, QZ] = (0, pZ.d)(rZ, sZ.I[0]);
+       return [null !== (ZZ = sZ.I.find((ZZ => ZZ === fZ))) && void 0 !== ZZ ? ZZ : sZ.I[0], QZ]
+     }
+ 
+     function IZ() {
+       return (0, pZ.d)(NZ, !1)
+     }
+ 
+     function CZ() {
+       const {
+         userContext: ZZ,
+         isUserContextUpdating: fZ
+       } = (0, yZ.d)(), [QZ, sZ] = (0, aZ.useState)(null), pZ = (0, aZ.useRef)(new Set);
+ 
+       function rZ(ZZ, fZ) {
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L23-L31` → after: `L113-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L113-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/197.js#L113-L120) · [Before (L23-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/197.js#L23-L31)

```diff
-         const ui = Wi.currentUrl.getSearchParam("code");
-         Wi.currentUrl.removeSearchParam("code"), null === ui && (console.error("No authorization code found in the URL"), window.close());
-         const Ui = {
-           type: `oauth_authentication_${ii.providerName}`,
-           code: ui
-         };
-         for (const ii of (Ri = window.location.origin) === Si ? Pi : [Ri]) {
-           var ei;
-           null === (ei = window.opener) || void 0 === ei || ei.postMessage(Ui, ii)
+         if (fZ) return;
+         let QZ = !1;
+         return GZ.c.getFavouriteShaderPacks(ZZ).then((ZZ => {
+           QZ || sZ(new Set(ZZ))
+         })).catch((ZZ => {
+           console.error("Failed to get favourite shader packs", ZZ), QZ || sZ(new Set)
+         })), () => {
+           QZ = !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L33-L41` → after: `L122-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L122-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/197.js#L122-L308) · [Before (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/197.js#L33-L41)

```diff
-         var Ri;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, Di.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, Di.jsx)(ei.e, {
-           showFace: !0,
-           loading: !0
+       }), [ZZ, fZ]), {
+         isFavourite: ZZ => null === QZ ? null : QZ.has(ZZ),
+         toggle: function(fZ) {
+           if (null === QZ || pZ.current.has(fZ)) return;
+           pZ.current.add(fZ);
+           const aZ = !QZ.has(fZ);
+           rZ(fZ, aZ), (aZ ? GZ.c.favouriteShaderPack(ZZ, fZ) : GZ.c.unfavouriteShaderPack(ZZ, fZ)).catch((ZZ => {
+             console.error("Failed to change a favourite shader pack", ZZ), rZ(fZ, !aZ)
+           })).finally((() => {
+             pZ.current.delete(fZ)
+           }))
+         }
+       }
+     }
+   },
+   10787: (ZZ, fZ, QZ) => {
+ ... (171 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L43` → after: `L310-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L310-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/197.js#L310-L428) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/197.js#L43)

```diff
-       })
+       }
+       return ZZ.listed || GZ.push({
+         tone: "info",
+         text: sZ("shaderPackListing:ownerUnlisted"),
+         detail: null
+       }), GZ
+     }
+ 
+     function iZ(ZZ) {
+       return Math.max(1, Math.round(ZZ / 1024))
+     }
+ 
+     function HZ(ZZ, fZ, QZ) {
+       return ZZ instanceof sZ.e && ZZ.errorMessageForUser ? ZZ.errorMessageForUser : fZ(QZ)
+     }
+   },
+ ... (103 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/198.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/198.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198];
+ export const ids = [198, 205];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L4)

```diff
-   10546: (ii, ui, Ui) => {
+   45135: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L6)

```diff
-       default: () => Ki
+       ShaderPackCategory: () => If
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L8-L33` → after: `L8-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L8-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L8-L70) · [Before (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L8-L33)

```diff
-     var ei = Ui(80),
-       Ri = Ui(2020),
-       Wi = Ui(1320),
-       mi = Ui.n(Wi),
-       li = Ui(476),
-       Gi = Ui(8217),
-       Ii = Ui(1845),
-       vi = Ui(2013),
-       Si = Ui(7320),
-       Pi = Ui(1939),
-       Di = Ui(5583),
-       Zi = Ui(7322),
-       Xi = Ui(2304),
-       Qi = Ui(7315),
-       zi = Ui(1397),
-       Yi = Ui(1329),
- ... (10 more removed lines; see GitHub link above)
+     var aZ = QZ(74),
+       sZ = QZ(1909),
+       GZ = QZ(1509),
+       pZ = QZ(116),
+       yZ = QZ(10843),
+       rZ = QZ(1018),
+       NZ = QZ(6251),
+       gZ = QZ(10893),
+       IZ = QZ(10875),
+       CZ = QZ(10897),
+       KZ = QZ(10884),
+       vZ = QZ(6233),
+       uZ = QZ(6261),
+       qZ = QZ(7761),
+       zZ = QZ(10899),
+       hZ = QZ(10927),
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L37-L40` → after: `L74-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L74-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L74-L81) · [Before (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L37-L40)

```diff
-         pack: ui,
-         view: Ui,
-         favourite: ei,
-         notice: Ri
+         value: fZ,
+         onChange: QZ,
+         busy: aZ,
+         presetsDisabled: sZ,
+         lowOffered: GZ = !1,
+         onlyNone: pZ,
+         ownPackName: yZ,
+         t: rZ
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L43-L46` → after: `L129-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L129-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L129-L165) · [Before (L43-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L43-L46)

```diff
-         width: Wi,
-         height: li
-       } = Gi.C.thumb, {
-         live: Si
+         pathname: ZZ,
+         search: fZ
+       } = (0, EZ.y)();
+       return function() {
+         let {
+           returnPath: QZ = `${ZZ}${fZ}`,
+           leavesGame: aZ = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, qZ.b)(QZ, !aZ && (0, kZ.o)(UZ.f.stack())), (0, PZ.g)()
+       }
+     }
+ 
+     function FZ(ZZ) {
+       const fZ = OZ(),
+         QZ = (0, tZ.useNavigatePreserveSearch)(),
+         sZ = (0, aZ.useRef)(!1);
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L48-L102` → after: `L167-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L167-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L167-L189) · [Before (L48-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L48-L102)

```diff
-       return (0, ji.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, ji.jsx)(ki.e, {
-           level: 3,
-           size: "medium",
-           interactive: !0,
-           surface: "raised",
-           className: "ShaderPackCardTile",
-           children: (0, ji.jsxs)("div", {
-             className: "ShaderPackCardClip",
-             children: [(0, ji.jsxs)(vi.LinkPreserveSearch, {
-               to: (0, gi.cb)(ui.packId),
-               className: "ShaderPackCardLink",
-               children: [Si && (0, ji.jsx)("img", {
-                 className: "ShaderPackCardImage",
-                 src: (0, Gi.G)(si.clientSideServerUrls.s3Url, Si, Ui, "thumb"),
- ... (39 more removed lines; see GitHub link above)
+       const sZ = YZ(),
+         GZ = OZ(),
+         pZ = FZ(sZ);
+       return "leaveGame" === sZ ? (0, eZ.jsx)("a", {
+         className: QZ,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+           pZ(fZ)
+         },
+         onKeyDown: ZZ => {
+           "Enter" === ZZ.key && ZZ.target === ZZ.currentTarget && (ZZ.preventDefault(), pZ(fZ))
+         },
+         children: aZ
+       }) : (0, eZ.jsx)(tZ.LinkPreserveSearch, {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L105` → after: `L192-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L192-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L192-L219) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L105)

```diff
-     var Vi = Ui(10554);
+     var RZ = QZ(1360),
+       mZ = QZ.n(RZ),
+       lZ = QZ(8598),
+       xZ = QZ(1829),
+       wZ = QZ(10828);
+     const jZ = {
+         ready: "shaderPack:statusReady",
+         readyAfterReload: "shaderPack:statusReadyAfterReload",
+         noWebGpu: "shaderPack:statusNoWebGpu",
+         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
+         failed: "shaderPack:statusFailed",
+         failedRecheck: "shaderPack:statusFailedRecheck",
+         wrongApiVersion: "shaderPack:statusWrongApiVersion",
+         checking: "shaderPack:statusChecking",
+         unchecked: "shaderPack:statusUnchecked",
+         noCompiler: "shaderPack:statusNoCompiler"
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L109-L114` → after: `L224-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L224-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L224-L229) · [Before (L109-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L109-L114)

```diff
-         results: ui,
-         loading: Ui,
-         failed: ei,
-         onRetry: Ri,
-         view: Wi,
-         previewView: li
+         stored: aZ,
+         checking: sZ,
+         webGpuUsable: GZ,
+         changePending: pZ,
+         compiler: yZ,
+         t: rZ
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L116` → after: `L231-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L231-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L231-L276) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L116)

```diff
-       const {
+       const NZ = function(ZZ, fZ, QZ, aZ, sZ) {
+           const GZ = (0, gZ.storedPackOutcome)(ZZ, sZ);
+           return "none" === GZ.kind ? "noCompiler" === GZ.reason ? fZ ? "checking" : "noCompiler" : "presetOff" === GZ.reason ? (0, gZ.shaderPackNeedsCheck)(ZZ, sZ) ? SZ(fZ, QZ) : "failedRecheck" : "otherApiVersion" === GZ.reason ? "wrongApiVersion" : "failed" : (0, JZ.q)() ? "ha … [truncated]
+         }(aZ, sZ, GZ, pZ, yZ),
+         CZ = "failed" === NZ || "failedRecheck" === NZ,
+         KZ = CZ || "wrongApiVersion" === NZ || "noCompiler" === NZ,
+         vZ = "ready" === NZ || "readyAfterReload" === NZ,
+         uZ = vZ ? aZ.validation.offInStrict : [],
+         qZ = CZ ? (0, IZ.d)(aZ.validation) : null,
+         zZ = null !== (fZ = null === qZ || void 0 === qZ ? void 0 : qZ.warnings) && void 0 !== fZ ? fZ : vZ && null !== (QZ = aZ.validation.warnings) && void 0 !== QZ ? QZ : [];
+       return (0, eZ.jsxs)(eZ.Fragment, {
+         children: [(0, eZ.jsxs)("div", {
+           className: mZ()("ShaderPackStatus", {
+             Ready: "ready" === NZ,
+             Failed: KZ
+           }),
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L118` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L278-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L278-L282) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L118)

```diff
-       } = (0, ti.H)(), Ii = (0, Vi.h)(), vi = Date.now(), Si = null === ui ? 0 : "owned" === ui.kind ? ui.packs.length : ui.page.results.length;
+       } = ZZ;
+       const sZ = function(ZZ) {
+         let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return !1 !== ZZ || cZ.d ? fZ ? "readyAfterReload" : "ready" : "offNoWebGpu"
+       }(fZ, QZ);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L120-L121` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L284-L285) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L120-L121)

```diff
-         className: mi()("ShaderPackBrowseResults", {
-           Loading: Ui && null !== ui
+         className: mZ()("ShaderPackStatus", {
+           Ready: "ready" === sZ
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L123-L128` → after: `L287-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L287-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L287-L338) · [Before (L123-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L123-L128)

```diff
-         children: [Ui && null === ui && (0, ji.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, ji.jsx)(Ti.e, {})
-         }), ei && (0, ji.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [Gi("shaderPackListing:loadFailed"), (0, ji.jsx)(Pi.e, {
+         children: ["ready" === sZ && (0, eZ.jsx)(xZ.d, {
+           name: "circle-check"
+         }), aZ(jZ[sZ])]
+       })
+     }
+     var af = QZ(1937),
+       sf = QZ(1084),
+       Gf = QZ(10787);
+ 
+     function pf(ZZ) {
+       let {
+         pack: fZ,
+         keptAside: QZ,
+         removeDisabled: aZ,
+         Zk: GZ,
+         paused: pZ,
+ ... (36 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L130` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L340) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L130)

```diff
-             children: Gi("general:tryAgain")
+             children: yZ("shaderPack:removePack")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L132-L160` → after: `L342-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L342-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L342-L345) · [Before (L132-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L132-L160)

```diff
-         }), "listing" === (null === ui || void 0 === ui ? void 0 : ui.kind) && Si > 0 && (0, ji.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: ui.page.results.map((ii => (0, ji.jsx)(ni, {
-             pack: {
-               packId: ii.packId,
-               name: ii.name,
-               live: ii
-             },
-             view: li,
-             favourite: {
-               isFavourite: Ii.isFavourite(ii.packId),
-               onToggle: () => {
-                 Ii.toggle(ii.packId)
-               }
-             }
-           }, ii.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), !QZ && !pZ && (0, eZ.jsx)(ff, {
+           stored: fZ,
+           t: yZ,
+           ...rZ
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L166` → after: `L359-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L359-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L359-L365) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L166)

```diff
-       return "mine" === ii.section ? "shaderPackListing:noOwnPacks" : (0, gi.u)(ii) ? "general:noResults" : "favourites" === ii.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       const [fZ, QZ] = (0, aZ.useState)(ZZ);
+       return (0, aZ.useEffect)((() => {
+         function fZ() {
+           QZ(ZZ())
+         }
+         return fZ(), (0, uZ.subscribeShaderPackPresetV2)(fZ)
+       }), [ZZ]), fZ
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L175-L176` → after: `L368-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L368-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L368-L376) · [Before (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L175-L176)

```diff
-     function Ki() {
-       var ii, ui, Ui, Wi;
+     function gf(ZZ) {
+       return null !== ZZ && void 0 === ZZ.preset ? ZZ : null
+     }
+ 
+     function If(ZZ) {
+       var fZ;
+       let {
+         setApplySettingsCallback: QZ
+       } = ZZ;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L179-L184` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L379) · [Before (L179-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L179-L184)

```diff
-       } = (0, ti.H)(), qi = (0, vi.useNavigatePreserveSearch)(), ri = (0, Ri.x)(), {
-         userContext: ki,
-         isUserContextUpdating: ni
-       } = (0, zi.d)(), [Ei, Ki] = (0, Vi.g)(), [ci, oi] = (0, Vi.f)(), Fi = (0, ei.useRef)(!1), [xi, ai] = (0, Si.m)(), Ai = (0, gi.E)(xi), [Mi, bi] = (0, ei.useState)(null !== (ii = Ai.searchQuery) && void 0 !== ii ? ii : ""), Ji = (0, ei.useRef)(null), {
-         searchQuery: wi
-       } = Ai;
+       } = (0, GZ.J)(), nZ = FZ(YZ()), [JZ, cZ] = (0, aZ.useState)(null), bZ = Nf(uZ.shaderPackPresetV2ShowsLow) && null === JZ, SZ = Nf(uZ.shaderPackPresetV2OffersLow), MZ = (0, aZ.useRef)(!1);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L186` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L381) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L186)

```diff
-         bi(null !== wi && void 0 !== wi ? wi : ""), Ji.current && (Ji.current.value = null !== wi && void 0 !== wi ? wi : "")
+         bZ && (MZ.current = !0)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L188-L194` → after: `L383-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L383-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L383-L394) · [Before (L188-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L188-L194)

```diff
-       const [Bi, Li] = (0, ei.useState)(null), [Ci, iu] = (0, ei.useState)(!1), [uu, Uu] = (0, ei.useState)(!1), [eu, Ru] = (0, ei.useState)(0), Wu = (0, ei.useRef)(0), mu = JSON.stringify(Ai), lu = (0, gi.m)();
- 
-       function Gu() {
-         null !== lu ? (qi(lu.path), lu.onPauseMenu && Yi.h.openEscMenu(), Yi.h.openPage(li.r.SETTINGS, {
-           openSettingsCategory: "DD"
-         })) : qi("/")
-       }
+       const [EZ, tZ] = (0, aZ.useState)(null), [iZ, HZ] = (0, aZ.useState)(null), [PZ, UZ] = (0, aZ.useState)(null), [kZ] = (0, aZ.useState)(rZ.k), [VZ, DZ] = (0, aZ.useState)(!1), [OZ, RZ] = (0, aZ.useState)(!0), [mZ, lZ] = (0, aZ.useState)(!1), xZ = (0, sf.b)(), [wZ, jZ] = (0,  … [truncated]
+         loading: BZ,
+         error: Zf,
+         setError: Gf,
+         onFiles: If
+       } = (0, dZ.e)((async ZZ => {
+         const fZ = await (0, yZ.loadPageShaderPackCompiler)();
+         if (!fZ) return void Gf(oZ("shaderPack:compilerUnavailable"));
+         HZ(fZ);
+         const QZ = (0, gZ.toStoredShaderPack)(ZZ, await (0, IZ.i)(fZ, ZZ.files));
+         await (0, gZ.saveShaderPack)(QZ, fZ) ? (tZ(null), cZ(QZ), Cf(JZ, QZ, fZ)) : Gf(oZ("shaderPack:saveFailed"))
+       }));
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L196-L203` → after: `L396-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L396-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L396-L400) · [Before (L196-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L196-L203)

```diff
-       function Iu(ii) {
-         ai((ui => {
-           (0, gi.qb)(ui, {
-             ...Ai,
-             pageNumber: 1,
-             ...ii
-           })
-         }))
+       function Cf(ZZ, fZ, aZ) {
+         (0, uZ.noteShaderPackPresetV2Changed)(),
+         function(ZZ, fZ, QZ, aZ) {
+           return QZ || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || LZ(ZZ, aZ) || LZ(fZ, aZ)
+         }(ZZ, fZ, (0, NZ.e)(), aZ, MZ.current) && ((0, NZ.g)(), QZ(hZ.i))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L205-L243` → after: `L402-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L402-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L402-L431) · [Before (L205-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L205-L243)

```diff
- 
-       function vu() {
-         const ii = Mi.trim() || null;
-         Iu({
-           searchQuery: ii,
-           ...null !== ii && !Fi.current && (0, gi.p)(Ai) && {
-             withFeatures: [],
-             withoutFeatures: []
-           }
-         })
-       }(0, Qi.d)(Gu), (0, Vi.d)(), (0, ei.useEffect)((() => {
-         if (ni) return;
-         const ii = ++Wu.current,
-           ui = JSON.parse(mu);
-         iu(!0), Uu(!1), async function(ii) {
-           if ("mine" === ii.section) return {
- ... (23 more removed lines; see GitHub link above)
+       async function Kf(ZZ, fZ) {
+         RZ(!0), jZ(ZZ), Gf(null);
+         try {
+           await fZ()
+         } catch (QZ) {
+           console.error("Failed to change the shader pack", QZ), Gf(oZ("shaderPack:unexpectedError"))
+         } finally {
+           RZ(!1), jZ(null)
+         }
+       }(0, aZ.useEffect)((() => {
+         let ZZ = !1;
+         return async function() {
+           const fZ = (0, pZ.hasUsableWebGpuAdapter)(),
+             [QZ, aZ] = await Promise.all([(0, CZ.c)(), (0, gZ.loadOwnShaderPack)()]);
+           if (ZZ) return;
+           cZ(QZ), tZ(aZ), lZ(!0), RZ(!1);
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L245-L257` → after: `L433-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L433-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L433-L446) · [Before (L245-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L245-L257)

```diff
-           Wu.current === ii && iu(!1)
-         }))
-       }), [mu, ki, ni, eu]);
-       const [Su, Pu] = (0, ei.useState)(null), Du = null !== (Ui = null === (Wi = ("listing" === (null === Bi || void 0 === Bi ? void 0 : Bi.kind) ? Bi.page.results : (null !== (ui = null === Bi || void 0 === Bi ? void 0 : Bi.packs) && void 0 !== ui ? ui : []).flatMap((ii => ii.l … [truncated]
-       (0, ei.useEffect)((() => {
-         null !== Du && Pu(Du)
-       }), [Du]);
-       const Zu = "mine" === Ai.section,
-         Xu = (0, gi.r)(ki),
-         Qu = ii => {
-           "explore" !== Ai.section && (ii.stopPropagation(), ii.preventDefault(), Iu({
-             section: "explore"
-           }))
+           ZZ || (RZ(!1), lZ(!1))
+         })), () => {
+           ZZ = !0
+         }
+       }), []);
+       const vf = null !== wZ && void 0 !== wZ ? wZ : OZ ? null : AZ(JZ, bZ),
+         uf = gf(JZ),
+         qf = null !== uf && void 0 !== uf ? uf : EZ,
+         zf = {
+           checking: mZ,
+           webGpuUsable: PZ,
+           changePending: (0, NZ.e)(),
+           compiler: iZ,
+           t: oZ
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L260-L383` → after: `L449-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L449-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L449-L492) · [Before (L260-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L260-L383)

```diff
-         className: "ShaderPackBrowse AnimFadeIn",
-         children: [(0, ji.jsx)(Pi.b, {
-           onClick: Gu,
-           children: Ti(null === lu ? "homePage:backToGames" : "shaderPackListing:backToSettings")
-         }), (0, ji.jsxs)("div", {
-           className: "ShaderPackBrowseHeader",
-           children: [(0, ji.jsxs)("div", {
-             className: "ShaderPackBrowseHeaderRow",
-             children: [(0, ji.jsx)("h1", {
-               className: "VisuallyHidden",
-               children: Ti("shaderPackListing:title")
-             }), (0, ji.jsxs)("div", {
-               className: "ShaderPackBrowseTabs",
-               children: [(0, ji.jsx)("div", {
-                 className: mi()("ShaderPackBrowseSort", {
-                   Active: "explore" === Ai.section
- ... (108 more removed lines; see GitHub link above)
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, eZ.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: oZ("shaderPack:intro")
+         }), (0, eZ.jsx)(XZ, {
+           value: vf,
+           onChange: function(ZZ) {
+             const fZ = AZ(JZ, bZ);
+             ZZ !== fZ && ("custom" === ZZ && null === EZ || (0, af.reportAnalyticsClick)({
+               id: rf[ZZ],
+               value: fZ
+             }), "custom" !== ZZ ? function(ZZ) {
+               if ("low" === ZZ && SZ) return Kf("low", (async () => {
+                 if (!await (0, gZ.switchShaderPack)(null, iZ)) return void Gf(oZ("shaderPack:saveFailed"));
+                 (0, uZ.noteShaderPackPresetV2BackToArm)();
+                 const ZZ = gf(JZ);
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L385-L407` → after: `L494-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L494-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L494-L524) · [Before (L385-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L385-L407)

```diff
-                 })
-               },
-               children: (0, ji.jsxs)("span", {
-                 className: "ShaderPackBrowseFeatureLabel",
-                 children: [(0, ji.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureReserve",
-                   children: [(0, ji.jsx)(Ii.e, {
-                     name: "check"
-                   }), " BANNED"]
-                 }), (0, ji.jsxs)("span", {
-                   children: [null !== Ai.banned && (0, ji.jsx)(Ii.e, {
-                     name: "with" === Ai.banned ? "check" : "xmark"
-                   }), " BANNED"]
-                 })]
-               })
-             })]
- ... (7 more removed lines; see GitHub link above)
+                 }
+               } else Gf(oZ("shaderPack:saveFailed"))
+             })) : nZ(qZ.f))
+           },
+           busy: OZ || BZ,
+           presetsDisabled: mZ || !0 !== PZ,
+           lowOffered: SZ,
+           onlyNone: xZ,
+           ownPackName: null !== (fZ = null === qf || void 0 === qf ? void 0 : qf.manifest.name) && void 0 !== fZ ? fZ : null,
+           t: oZ
+         }), xZ ? (0, eZ.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: oZ(null !== JZ ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
+         }) : !1 === PZ && !WZ(vf, JZ, SZ) && (0, eZ.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: oZ(kZ ? "shaderPack:needsWebGpuDisabledUntilRestart" : VZ ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
+ ... (15 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L410-L424` → after: `L527-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L527-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L527-L540) · [Before (L410-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L410-L424)

```diff
-           results: Bi,
-           loading: Ci,
-           failed: uu,
-           onRetry: () => {
-             Ru((ii => ii + 1))
-           },
-           view: Ai,
-           previewView: Ei
-         }), "listing" === (null === Bi || void 0 === Bi ? void 0 : Bi.kind) && (0, ji.jsx)(Zi.b, {
-           className: "ShaderPackBrowsePagination",
-           page: Bi.page.pageNumber,
-           totalPages: Bi.page.totalPages,
-           onSetPage: ii => {
-             ai((ui => {
-               (0, Si.i)(ui, ii)
+           to: qZ.f,
+           className: "ShaderPackBrowseLink",
+           children: (0, eZ.jsx)(sZ.k, {
+             className: "ShaderPackBrowseButton",
+             children: oZ("shaderPackListing:browse")
+           })
+         }), qf && (0, eZ.jsx)(pf, {
+           pack: qf,
+           keptAside: null === uf,
+           removeDisabled: OZ || BZ,
+           Zk: function() {
+             return Kf(null, (async () => {
+               if (null === gf(JZ)) return await (0, gZ.forgetOwnShaderPack)(), void tZ(null);
+               await (0, gZ.removeShaderPack)(), cZ(null), Cf(xZ ? null : JZ, null, iZ)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L427-L432` → after: `L543-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L543-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L543-L551) · [Before (L427-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L427-L432)

```diff
-           getPageHref: function(ii) {
-             const ui = new URLSearchParams(xi);
-             (0, Si.i)(ui, ii);
-             const Ui = ui.toString();
-             return Ui ? `${ri.pathname}?${Ui}` : ri.pathname
-           }
+           paused: xZ,
+           ...zf
+         }), (0, eZ.jsx)(dZ.d, {
+           busy: OZ || BZ || mZ,
+           disabled: OZ || BZ || mZ || !0 !== PZ || xZ,
+           onFiles: If,
+           footer: pZ.featureFlags.isOwnTopLevelSite && (0, eZ.jsx)(zZ.b, {
+             className: "ShaderPackCategoryHelp"
+           })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L437` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L556) · [Before (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L437)

```diff
-   10550: (ii, ui, Ui) => {
+   10828: (ZZ, fZ, QZ) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L439` → after: `L558-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L558-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L558-L559) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L439)

```diff
-       b: () => li
+       d: () => yZ,
+       g: () => rZ
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L441-L444` → after: `L561-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L561-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L561-L571) · [Before (L441-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L441-L444)

```diff
-     var ei = Ui(1320),
-       Ri = Ui.n(ei),
-       Wi = Ui(1470),
-       mi = Ui(1366);
+     var aZ = QZ(1829),
+       sZ = QZ(8596),
+       GZ = QZ(1395);
+     const pZ = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L448-L449` → after: `L575-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L575-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L575-L577) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L448-L449)

```diff
-         item: ui,
-         className: Ui
+         diagnostics: fZ,
+         more: QZ = 0,
+         t: aZ
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L451` → after: `L579-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L579-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L579-L611) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L451)

```diff
-       const {
+       return (0, GZ.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [fZ.map(((ZZ, fZ) => {
+           const QZ = (0, sZ.e)(ZZ),
+             yZ = function(ZZ, fZ) {
+               const QZ = (0, sZ.c)(null !== ZZ && void 0 !== ZZ ? ZZ : []);
+               if (0 === QZ.length) return null;
+               return QZ.map((ZZ => ZZ.map((ZZ => fZ(pZ[ZZ]))).join(", "))).join("; ")
+             }(ZZ.variants, aZ);
+           return (0, GZ.jsxs)("li", {
+             children: [QZ && (0, GZ.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: QZ
+             }), ZZ.message, yZ && (0, GZ.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: aZ("shaderPack:onlyIn", {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L453-L459` → after: `L613-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L613-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L613-L624) · [Before (L453-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L453-L459)

```diff
-       } = (0, Wi.H)();
-       return null === ui.renderId || ui.previewsOutdated ? (0, mi.jsx)("div", {
-         className: Ri()("ShaderPackPreviewsNotice", Ui),
-         children: (0, mi.jsx)("span", {
-           children: ei(null === ui.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = ZZ;
+       return 0 === sZ.length ? null : (0, GZ.jsxs)(GZ.Fragment, {
+         children: [(0, GZ.jsxs)("div", {
+           className: fZ,
+           children: [(0, GZ.jsx)(aZ.d, {
+             name: "triangle-exclamation"
+           }), " ", pZ(QZ)]
+         }), (0, GZ.jsx)(yZ, {
+           diagnostics: sZ,
+           t: pZ
+         })]
+       })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L462` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L627) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L462)

```diff
-   10571: (ii, ui, Ui) => {
+   10831: (ZZ, fZ, QZ) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L464` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L629-L630) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L464)

```diff
-       c: () => Ii
+       d: () => uZ,
+       e: () => qZ
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L466` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L632-L633) · [Before (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L466)

```diff
-     var ei = Ui(1320),
+     var aZ = QZ(74),
+       sZ = QZ(1360),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L468-L471` → after: `L635-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L635-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L635-L643) · [Before (L468-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L468-L471)

```diff
-       Wi = Ui(8217),
-       mi = Ui(1470),
-       li = Ui(8208),
-       Gi = Ui(1366);
+       pZ = QZ(8552),
+       yZ = QZ(1923),
+       rZ = QZ(1829),
+       NZ = QZ(1509),
+       gZ = QZ(10837),
+       IZ = QZ(6574),
+       CZ = QZ(8596),
+       KZ = QZ(8610),
+       vZ = QZ(1395);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L475-L477` → after: `L647-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L647-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L647-L650) · [Before (L475-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L475-L477)

```diff
-         selected: ui,
-         onSelect: Ui,
-         imageUrl: ei
+         busy: fZ,
+         disabled: QZ,
+         onFiles: aZ,
+         footer: sZ
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L481-L502` → after: `L654-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L654-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L654-L691) · [Before (L481-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L481-L502)

```diff
-       } = (0, mi.H)();
-       return (0, Gi.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Wi.Q.map((ii => {
-           const Wi = ei(ii);
-           return (0, Gi.jsxs)("button", {
-             type: "button",
-             "aria-pressed": ii === ui,
-             className: Ri()("ShaderPackViewOption", {
-               Selected: ii === ui
-             }),
-             onClick: () => {
-               Ui(ii)
-             },
-             children: [null !== Wi && (0, Gi.jsx)("img", {
-               src: Wi,
- ... (6 more removed lines; see GitHub link above)
+       } = (0, NZ.J)(), {
+         getRootProps: IZ,
+         getInputProps: CZ,
+         isDragActive: uZ,
+         open: qZ
+       } = (0, pZ.c)({
+         onDrop: aZ,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: QZ
+       });
+       return (0, vZ.jsxs)("div", {
+         ...IZ({
+           className: GZ()("ShaderPackDropZone", {
+             ActiveDrag: uZ,
+ ... (22 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L504-L505` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L693-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/198.js#L693-L700) · [Before (L504-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/198.js#L504-L505)

```diff
-           }, ii)
-         }))
+           })]
+         }), sZ && (0, vZ.jsx)("div", {
+           className: "ShaderPackDropZoneFooter",
+           onDrop: ZZ => {
+             ZZ.preventDefault()
+           },
+           children: sZ
+         })]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L4)

```diff
-   10690: (ii, ui, Ui) => {
+   44397: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L6-L7) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L6-L9)

```diff
-       d: () => zi,
-       f: () => Ti,
-       h: () => Yi,
-       j: () => ti
+       c: () => KZ,
+       installListedShaderPack: () => CZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L11-L70` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L9-L28) · [Before (L11-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L11-L70)

```diff
-     var ei = Ui(80),
-       Ri = Ui(10698),
-       Wi = Ui(7103),
-       mi = Ui(1815),
-       li = Ui(5328),
-       Gi = Ui(1320),
-       Ii = Ui.n(Gi),
-       vi = Ui(22),
-       Si = Ui(2190),
-       Pi = Ui(1803),
-       Di = Ui(2365),
-       Zi = Ui(10685),
-       Xi = Ui(10719),
-       Qi = Ui(1366);
- 
-     function zi(ii) {
- ... (44 more removed lines; see GitHub link above)
+     var aZ = QZ(10789),
+       sZ = QZ(8604),
+       GZ = QZ(1514),
+       pZ = QZ(10843),
+       yZ = QZ(8598),
+       rZ = QZ(6251),
+       NZ = QZ(6261),
+       gZ = QZ(10893),
+       IZ = QZ(10875);
+     async function CZ(ZZ) {
+       const fZ = await (0, pZ.loadPageShaderPackCompiler)();
+       if (null === fZ) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const QZ = await KZ(ZZ, fZ);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L72-L92` → after: `L30-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/6600bbcedf502c4f37cd6d096f60114c4939aec5...build/preprod.bloxd.io/vulf6.a745cd61#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L30-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/199.js#L30-L55) · [Before (L72-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/6600bbcedf502c4f37cd6d096f60114c4939aec5/bundles/preprod.bloxd.io/chunks/js/199.js#L72-L92)

```diff
- 
-     function Yi(ii) {
-       let {
-         name: ui,
-         onChange: Ui,
-         min: Ri,
-         max: Wi,
-         step: li,
-         initValue: Gi,
-         circleInfoText: vi,
-         format: Si,
-         formatLabel: Pi = Si,
-         className: Di,
-         padStep: Zi,
-         disabled: Xi = !1,
-         selectableMax: zi,
- ... (5 more removed lines; see GitHub link above)
+     async function KZ(ZZ, fZ) {
+       const QZ = await async function(ZZ) {
+         let {
+           packId: fZ,
+           sourceHash: QZ
+         } = ZZ;
+         try {
+           const ZZ = await fetch(`${GZ.clientSideServerUrls.s3Url}/${(0,aZ.P)(fZ,QZ)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!ZZ.ok) return console.error(`Failed to download shader pack ${fZ} (${ZZ.status})`), null;
+           const sZ = await ZZ.json();
+           return "object" !== typeof sZ || null === sZ ? (console.error(`Shader pack ${fZ}'s source isn't an object`), null) : sZ
+         } catch (sZ) {
+ ... (10 more added lines; see GitHub link above)
```
