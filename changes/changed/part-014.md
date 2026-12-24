# Changed — Bundle Modifications Report (Part 014 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `14 / 87` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L116-L123` → after: `L540-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L540-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L540-L615) · [Before (L116-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L116-L123)

```diff
-         }), (0, eV.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [CV && (0, eV.jsx)(jV.N, {
-             className: "MemberCoreDelegationButton",
-             loading: oV,
-             padDestructive: !0,
-             onClick: () => {
-               EV()
+         })]
+       })
+     }
+     var Du = Ui(5438);
+ 
+     function Zu(ii) {
+       var ui;
+       let {
+         profile: Ui
+       } = ii;
+       const {
+         t: ei,
+         selectedLanguage: Ri
+       } = (0, Ti.H)();
+       let Wi = ei("homePage:profileUnknown");
+       if (Ui.lastOnline) {
+ ... (60 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L125-L126` → after: `L617-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L617-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L617-L621) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L125-L126)

```diff
-             children: YV("memberCores:end")
-           }), !1]
+             gameWidth: "100%",
+             useLongRatio: !0,
+             hideFavourites: !0,
+             entrySource: "other"
+           }, ii.schematicId)))
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L129-L150` → after: `L624-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L624-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L624-L630) · [Before (L129-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L129-L150)

```diff
-     }))
-   },
-   10115: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => YV,
-       h: () => oV,
-       l: () => gV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(2762),
-       KV = FV(5106),
-       yV = FV(10068),
-       IV = FV(1565),
-       dV = FV(5038),
- ... (6 more removed lines; see GitHub link above)
+     }
+     var zu = Ui(38995),
+       Yu = Ui(7233);
+     var du = Ui(5583),
+       su = Ui(1815),
+       Ou = Ui(7306),
+       tu = Ui(7312);
```

#### 15. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L152-L155` → after: `L632-L974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L632-L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L632-L974) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L152-L155)

```diff
-     function gV(VV, GV) {
-       var FV, kV, iV;
-       let lV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === VV ? null : null !== (FV = null !== (kV = null !== (iV = VV.find((VV => VV.cores === GV))) && void 0 !== iV ? iV : (0, yV.k)(VV, lV)) && void 0 !== kV ? kV : VV.at(-1)) && void 0 !== FV ? FV : null
+     function Tu(ii, ui, Ui) {
+       const ei = [];
+       for (let Ri = Ui - (0, Yu.t)(Ui); Ri + Yu.d > ui; Ri -= Yu.d) {
+         const Wi = [];
+         for (let ei = Ri; ei < Ri + Yu.d; ei++) Wi.push(ei < ui || ei > Ui ? null : {
+           day: ei,
+           played: ii.has(ei)
+         });
+         ei.push({
+           start: Ri,
+           days: Wi
+         })
+       }
+       return ei
+     }
+     const qu = {
+ ... (327 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L161-L172` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L980) · [Before (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L161-L172)

```diff
-         plans: FV,
-         loadingLevels: kV = fV.v,
-         actionLabel: iV,
-         busy: yV,
-         paymentPending: MV = !1,
-         notice: YV,
-         closed: oV = !1,
-         analyticsClick: OV,
-         quiet: tV = !1,
-         startOnCores: qV = 0,
-         Rj: AV,
-         onChoose: TV
+         profileTags: Ui
```

#### 17. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L176-L183` → after: `L984-L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L984-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L984-L986) · [Before (L176-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L176-L183)

```diff
-       } = (0, IV.D)(), pV = tV ? jV.d : jV.h, [aV, BV] = (0, lV.useState)(null), mV = void 0 === AV ? aV : AV.cores, DV = gV(FV, mV, qV), CV = null === DV ? "\u2026" : (0, KV.d)(cV, DV.pkg, "short"), UV = null !== (GV = null === FV || void 0 === FV ? void 0 : FV.map((VV => ({
-         cores: VV.cores,
-         pkg: VV.pkg
-       })))) && void 0 !== GV ? GV : kV.map((VV => ({
-         cores: VV,
-         pkg: null
-       })));
-       return (0, eV.jsxs)(eV.Fragment, {
+       } = (0, Ti.H)(), Ri = yu(), Wi = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.tags.filter(nu)) && void 0 !== ui ? ui : [];
+       return Ui && 0 !== Wi.length ? (0, ri.jsxs)("div", {
+         className: "PlayerProfileTags",
```

#### 18. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L185` → after: `L988-L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L988-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L988-L991) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L185)

```diff
-           className: "MemberCorePlans",
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: ei("homePage:profileTagsTitle")
+         }), (0, ri.jsx)("div", {
+           className: "PlayerProfileTagsList",
```

#### 19. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L187-L197` → after: `L993-L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L993-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L993-L1008) · [Before (L187-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L187-L197)

```diff
-             let {
-               cores: GV,
-               pkg: kV
-             } = VV;
-             return (0, eV.jsx)(wV, {
-               cores: GV,
-               pkg: kV,
-               picked: !oV && GV === (null === DV || void 0 === DV ? void 0 : DV.cores),
-               off: oV,
-               disabled: null === FV || yV || MV || oV,
-               onPick: void 0 === AV ? BV : AV.set
+             const ui = Ri(ii);
+             return (0, ri.jsx)("button", {
+               type: "button",
+               className: ti()("PlayerProfileTag", Nu[Vu(ii).rarity]),
+               onClick: () => {
+                 var ui;
+                 Eu.NotificationProvider.showCustomPopup({
+                   body: (0, ri.jsx)(ou, {
+                     tag: ii,
+                     holders: Ui.holders[ii],
+                     detail: null === (ui = Ui.details) || void 0 === ui ? void 0 : ui[ii]
+                   }),
+                   middleScreenPopupClassName: "PlayerProfileTagPopup"
+                 })
+               },
+               children: ui
```

#### 20. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L200-L224` → after: `L1011-L1070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1011-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1011-L1070) · [Before (L200-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L200-L224)

```diff
-         }), (0, eV.jsx)(pV, {
-           className: "MemberCoresButton MemberCorePlanAction",
-           disabled: null === DV || MV || oV,
-           loading: yV,
-           onClick: () => {
-             const VV = DV;
-             BV(VV.cores), TV(VV)
-           },
-           analyticsClick: OV,
-           children: (0, eV.jsxs)("span", {
-             className: "MemberCorePlanActionLabel",
-             children: [(0, eV.jsx)("span", {
-               children: (0, eV.jsx)(RV.e, {
-                 label: iV(CV),
-                 price: null === DV ? CV : (0, dV.g)(DV.pkg)
-               })
- ... (9 more removed lines; see GitHub link above)
+         })]
+       }) : null
+     }
+     const cu = {
+       sun: {
+         team: "homePage:profileTagDetailTeamSun",
+         won: "homePage:profileTagDetailTeamSunWon",
+         lost: "homePage:profileTagDetailTeamSunLost"
+       },
+       moon: {
+         team: "homePage:profileTagDetailTeamMoon",
+         won: "homePage:profileTagDetailTeamMoonWon",
+         lost: "homePage:profileTagDetailTeamMoonLost"
+       }
+     };
+ 
+ ... (44 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L227` → after: `L1073-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1073-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1073-L1076) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L227)

```diff
-     const wV = (0, lV.memo)((function(VV) {
+     var Fu = Ui(10382),
+       xu = Ui(10492);
+ 
+     function au(ii) {
```

#### 22. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L229-L234` → after: `L1078-L1083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1078-L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1078-L1083) · [Before (L229-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L229-L234)

```diff
-         cores: GV,
-         pkg: FV,
-         picked: kV,
-         off: lV,
-         disabled: yV,
-         onPick: XV
+         name: ui,
+         isOwnProfile: Ui,
+         source: ei,
+         goTo: Ri,
+         openFullList: Wi,
+         openOverlay: mi = Fu.f
```

#### 23. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L238-L240` → after: `L1087-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1087-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1087-L1137) · [Before (L238-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L238-L240)

```diff
-       } = (0, IV.D)(), jV = null === FV ? null : {
-         price: (0, dV.g)(FV),
-         label: (0, KV.d)(LV, FV, "short")
+       } = (0, Ti.H)();
+       return (0, ri.jsx)(xu.d, {
+         className: "PlayerProfileMatchHistory",
+         title: li("matchHistory:title"),
+         texts: (0, Fu.d)(li, ui, Ui),
+         source: ei,
+         onOpen: ii => {
+           mi({
+             name: ui,
+             isOwnProfile: Ui,
+             source: ei,
+             start: {
+               kind: "match",
+               entry: ii
+             },
+             goTo: Ri
+ ... (35 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L242` → after: `L1139-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1139-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1139-L1275) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L242)

```diff
-       return (0, eV.jsxs)("button", {
+ 
+     function WU(ii) {
+       let {
+         labelKey: ui,
+         noteKey: Ui,
+         values: ei,
+         valueLabelKeys: Ri,
+         value: Wi,
+         onChange: mi,
+         className: li
+       } = ii;
+       const {
+         t: Gi
+       } = (0, Ti.H)();
+       return (0, ri.jsxs)("div", {
+         className: void 0 === li ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${li}`,
+ ... (121 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L244-L250` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1277) · [Before (L244-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L244-L250)

```diff
-         className: iV()("MemberCorePlan", {
-           Selected: kV,
-           Off: lV
-         }),
-         "aria-pressed": kV,
-         "aria-label": null === jV ? (0, fV.G)(GV) : `${(0,fV.G)(GV)}, ${jV.label}`,
-         disabled: yV,
+         className: "PlayerProfilePrivacyRow",
```

#### 26. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L252` → after: `L1279-L1290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1279-L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1279-L1290) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L252)

```diff
-           XV(GV)
+           var ii;
+           null === (ii = vi.current) || void 0 === ii || ii.tearDownNotification(), vi.current = Eu.NotificationProvider.showCustomPopup({
+             body: (0, ri.jsx)(lU, {
+               privacy: li,
+               setVisibility: (ii, ui) => {
+                 Gi.current(ii, ui)
+               },
+               setFeedPrivacy: (ii, ui) => {
+                 Ii.current(ii, ui)
+               }
+             })
+           })
```

#### 27. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L254-L256` → after: `L1292-L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1292-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1292-L1296) · [Before (L254-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L254-L256)

```diff
-         children: [(0, eV.jsx)(MV.e, {
-           amount: GV,
-           className: "MemberCorePlanCount"
+         children: [(0, ri.jsx)("span", {
+           className: "PlayerProfilePrivacyRowIcon",
+           children: (0, ri.jsx)(qi.e, {
+             name: "lock"
+           })
```

#### 28. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L258-L260` → after: `L1298-L1304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1298-L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1298-L1304) · [Before (L258-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L258-L260)

```diff
-           className: "MemberCorePlanPrice",
-           children: [null === jV && "\u2026", null !== jV && (0, eV.jsx)(RV.e, {
-             ...jV
+           className: "PlayerProfilePrivacyRowText",
+           children: [(0, ri.jsx)("span", {
+             className: "PlayerProfilePrivacyRowTitle SmallTextBold",
+             children: mi("homePage:profilePrivacy")
+           }), (0, ri.jsx)("span", {
+             className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
+             children: mi("homePage:profilePrivacyRowSubtitle")
```

#### 29. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L264` → after: `L1311-L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1311-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1311-L1312) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L264)

```diff
-     }));
+     }
+     const IU = (0, ei.lazy)(fi.e);
```

#### 30. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L268` → after: `L1317-L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1317-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1317-L1328) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L268)

```diff
-         retry: GV
+         profile: Ri,
+         isOwnProfile: Wi,
+         userContext: mi,
+         loginMode: li,
+         ownPrivacy: {
+           privacy: Gi,
+           setVisibility: Ii
+         },
+         friendsFeed: vi,
+         ownAchievementsPlayer: Si,
+         refetchProfile: Pi,
+         matchHistorySource: Di
```

#### 31. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L270-L277` → after: `L1330-L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1330-L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1330-L1338) · [Before (L270-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L270-L277)

```diff
-       return (0, eV.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, eV.jsx)(XV.c, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: GV,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
+       const Zi = (0, Ru.useNavigatePreserveSearch)(),
+         Xi = (0, ei.useCallback)((ii => {
+           Ii("playDays", ii)
+         }), [Ii]);
+       if (!Ri) return (0, ri.jsx)("div", {
+         className: "PlayerProfileRight",
+         children: (0, ri.jsx)("div", {
+           className: "PlayerProfileCentredMessage",
+           children: (0, ri.jsx)(Qi.e, {})
```

#### 32. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L281-L292` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1422) · [Before (L281-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L281-L292)

```diff
-   },
-   10126: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => dV
-     });
-     var kV = FV(10068),
-       iV = FV(4886),
-       lV = FV(4964),
-       fV = FV(10076),
-       KV = FV(1565),
-       yV = FV(10115),
-       IV = FV(1444);
+     var SU = Ui(96);
```

#### 33. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L294-L301` → after: `L1424-L1435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1424-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1424-L1435) · [Before (L294-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L294-L301)

```diff
-     function dV(VV) {
-       let {
-         upgrading: GV,
-         quiet: FV = !1,
-         Rj: dV,
-         startOnCores: XV = 0,
-         saysWhyClosed: MV = !0
-       } = VV;
+     function PU() {
+       var ii, ui, Ui, Oi;
+       const Ti = (0, Ii.y)(),
+         {
+           playerName: qi,
+           playerUrlName: gi
+         } = (0, Ri.C)(),
+         Vi = (0, Ri.x)(),
+         oi = (0, Wi.g)(Vi.pathname),
+         xi = oi && ("urlId" in oi ? `urlId:${oi.urlId}` : `name:${oi.lowerCaseName}`),
+         ai = (0, ei.useRef)(xi);
+       ai.current = xi;
```

#### 34. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L303-L346` → after: `L1437-L1691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1437-L1691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1437-L1691) · [Before (L303-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L303-L346)

```diff
-         t: LV
-       } = (0, KV.D)(), {
-         plans: jV,
-         loadFailed: RV,
-         retry: eV,
-         purchaseUnderWay: gV,
-         subscribeHeld: YV,
-         notice: wV,
-         changePlan: oV
-       } = (0, fV.e)(lV.c), OV = null === jV ? null : (0, kV.d)(jV, GV.levels), tV = GV.subscription.actions.planChangedToday;
-       return RV ? (0, IV.jsx)(yV.h, {
-         retry: eV
-       }) : 0 === (null === OV || void 0 === OV ? void 0 : OV.length) ? null : (0, IV.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, IV.jsx)("h2", {
-           className: "MemberCoresSectionTitle",
- ... (28 more removed lines; see GitHub link above)
+         userContext: Ai,
+         isUserContextUpdating: Mi
+       } = (0, Di.d)(), wi = (0, ei.useRef)(null), Bi = (0, ei.useRef)(null), Li = (0, ei.useRef)(null), Ci = (0, ei.useRef)(!1), eu = (0, ei.useRef)(null), [Wu, mu] = (0, ei.useState)((() => {
+         const ii = oi && Yi.d.peek(Ai, oi);
+         return ii ? {
+           status: "loaded",
+           profile: ii,
+           playerKey: xi
+         } : {
+           status: "loading"
+         }
+       })), [lu, Gu] = (0, ei.useState)(0);
+       (0, ei.useEffect)(zi.g, []), (0, Pi.b)();
+       const [Iu] = (0, ei.useState)(di.n), {
+         isOwnPath: vu,
+         ownNamePlayer: Su,
+ ... (239 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L352` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1745) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L352)

```diff
-   10108: (VV, GV, FV) => {
+   10515: (ii, ui, Ui) => {
```

#### 36. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L354` → after: `L1747-L1749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1747-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1747-L1749) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L354)

```diff
-       e: () => fV
+       b: () => Di,
+       e: () => Xi,
+       i: () => Zi
```

#### 37. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L356-L358` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1751-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1751-L1761) · [Before (L356-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L356-L358)

```diff
-     var kV = FV(1565),
-       iV = FV(4260),
-       lV = FV(1444);
+     Ui(10390);
+     var ei = Ui(80),
+       Ri = Ui(10495),
+       Wi = Ui(1470),
+       mi = Ui(1803),
+       li = Ui(1970),
+       Gi = Ui(1939),
+       Ii = Ui(1845),
+       vi = Ui(10486),
+       Si = Ui(10480),
+       Pi = Ui(1366);
```

#### 38. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L362-L363` → after: `L1765-L1768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1765-L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1765-L1768) · [Before (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L362-L363)

```diff
-         mine: GV,
-         amountClassName: FV
+         clips: ui,
+         saver: Ui,
+         goTo: mi,
+         openFullList: Gi
```

#### 39. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L367-L373` → after: `L1772-L1793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1772-L1793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1772-L1793) · [Before (L367-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L367-L373)

```diff
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [(0, lV.jsx)(iV.e, {
-           amount: GV.freeCores,
-           className: FV
-         }), fV(1 === GV.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(GV.ownedCores)
+       } = (0, Wi.H)(), [vi, Si] = (0, ei.useState)(!1), Di = Zi(ui);
+       if (0 === Di.length) return null;
+       const Qi = Di.length > Ri.g && !vi;
+       return (0, Pi.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, Pi.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: Ii("matchHistory:savedMatches")
+         }), (0, Pi.jsx)(Xi, {
+           clips: Qi ? Di.slice(0, Ri.g) : Di,
+           saver: Ui,
+           goTo: mi
+         }), Qi && (0, Pi.jsx)("button", {
+           type: "button",
+           className: "ProfileMatchListSeeMore SmallTextBold",
+           onClick: () => {
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L377-L396` → after: `L1797-L1803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1797-L1803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1797-L1803) · [Before (L377-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L377-L396)

```diff
-   },
-   10083: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV
-     });
-     var kV = FV(1565),
-       iV = FV(5143),
-       lV = FV(1444);
-     const fV = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       KV = {
-         appStore: {
-           manage: "memberCores:changeOrCancelInStore"
-         },
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Zi(ii) {
+       const {
+         removed: ui
+       } = (0, vi.q)();
+       return ii.filter((ii => !ui.has(ii.key)))
+     }
```

#### 41. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L400-L401` → after: `L1807-L1809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1807-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1807-L1809) · [Before (L400-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L400-L401)

```diff
-         management: GV,
-         backsMemberships: FV
+         clips: ui,
+         saver: Ui,
+         goTo: Ri
```

#### 42. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L404-L410` → after: `L1812-L1886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1812-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1812-L1886) · [Before (L404-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L404-L410)

```diff
-         t: yV
-       } = (0, kV.D)();
-       return (0, lV.jsx)(iV.i, {
-         management: GV,
-         name: yV("memberCores:planName"),
-         cancelSubtitleKeys: FV ? fV : void 0,
-         storePageKeys: KV
+         t: Di,
+         selectedLanguage: Zi
+       } = (0, Wi.H)(), [Xi, Qi] = (0, ei.useState)(new Set), [zi] = (0, ei.useState)(Date.now), Yi = (0, Wi.s)(Zi.code, "homePage:profileTimeAgo");
+       return (0, Pi.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: ui.map((ii => {
+           const ui = (0, Si.v)(ii.game);
+           return (0, Pi.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, Pi.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Ri((0, Si.A)(ii.key, ii.game))
+               },
+               ...(0, li.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L414` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1890) · [Before (L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L414)

```diff
-   10106: (VV, GV, FV) => {
+   38995: (ii, ui, Ui) => {
```

#### 44. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L418` → after: `L1894-L1931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1894-L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1894-L1931) · [Before (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L418)

```diff
-     var kV = FV(1565);
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(7393),
+       mi = Ui(1470),
+       li = Ui(1845),
+       Gi = Ui(1939),
+       Ii = Ui(1996),
+       vi = Ui(1803),
+       Si = Ui(4707),
+       Pi = Ui(1557),
+       Di = Ui(1366);
+     const Zi = {
+       youtube: {
+         icon: "youtube",
+         color: "#FF0033",
+         name: "YouTube"
+ ... (22 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L420-L425` → after: `L1933-L1947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1933-L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1933-L1947) · [Before (L420-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L420-L425)

```diff
-     function iV(VV, GV, FV) {
-       return (0, kV.i)(VV, GV, function(VV) {
-         return 6e4 * Math.ceil(VV / 6e4)
-       }(FV), {
-         month: "short",
-         day: "numeric"
+     function Xi(ii) {
+       let {
+         platform: ui
+       } = ii;
+       const Ui = "youtube" === ui;
+       return (0, Di.jsxs)("span", {
+         className: Ri()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Ui
+         }),
+         children: [Ui && (0, Di.jsx)(Si.c, {
+           variant: "white"
+         }), !Ui && (0, Di.jsx)(li.e, {
+           name: Zi[ui].icon,
+           kit: "brands"
+         })]
```

#### 46. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L428-L442` → after: `L1950-L1951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1950-L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1950-L1951) · [Before (L428-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L428-L442)

```diff
-   },
-   10091: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => LV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(76),
-       fV = FV(167),
-       KV = FV(2076),
-       yV = FV(1996),
-       IV = FV(2043),
-       dV = FV(7988),
-       XV = FV(1444);
-     const MV = (0, lV.memo)((function(VV) {
+ 
+     function Qi(ii) {
```

#### 47. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L444-L449` → after: `L1953-L1957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1953-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1953-L1957) · [Before (L444-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L444-L449)

```diff
-         entry: {
-           game: GV
-         },
-         lit: FV,
-         analyticsValue: kV,
-         onClick: lV
+         platform: ui,
+         link: Ui,
+         editable: ei,
+         userContext: Ri,
+         onLinksUpdated: Si
```

#### 48. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L452-L472` → after: `L1960-L2032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L1960-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L1960-L2032) · [Before (L452-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L452-L472)

```diff
-         schematicId: MV,
-         name: LV
-       } = GV;
-       return (0, XV.jsx)("li", {
-         className: iV()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: FV
-         }),
-         children: (0, XV.jsxs)(IV.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, KV.x)((0, fV.C)(MV), GV),
-           showPress: !0,
-           title: LV,
-           ...(0, yV.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: kV
-           }),
- ... (5 more removed lines; see GitHub link above)
+         t: Qi
+       } = (0, mi.H)(), zi = Zi[ui];
+       if (!Ui && !ei) return null;
+ 
+       function Yi() {
+         var ii;
+         if (!Ri || !Si) return;
+         vi.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: zi.name
+             }
+           },
+           prefixText: Wi.v[ui],
+           placeholderText: "playBloxd",
+ ... (57 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L480` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2070) · [Before (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L480)

```diff
-     }));
+     }
```

#### 50. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L484-L488` → after: `L2074-L2077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2074-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2074-L2077) · [Before (L484-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L484-L488)

```diff
-         games: GV,
-         layout: FV,
-         joinable: kV,
-         analyticsValue: lV,
-         onClick: fV
+         socialLinks: ui,
+         editable: Ui = !1,
+         userContext: ei,
+         onLinksUpdated: Ri
```

#### 51. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L490-L503` → after: `L2079-L2093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2079-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2079-L2093) · [Before (L490-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L490-L503)

```diff
-       return (0, XV.jsx)("ul", {
-         className: iV()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === FV,
-           MemberCoresGameTilesFew: "card" === FV && GV.length <= 3
-         }),
-         children: GV.map((VV => {
-           var GV;
-           return (0, XV.jsx)(MV, {
-             entry: VV,
-             lit: null !== (GV = null === kV || void 0 === kV ? void 0 : kV(VV)) && void 0 !== GV && GV,
-             analyticsValue: lV,
-             onClick: fV
-           }, VV.game.schematicId)
-         }))
+       if (!Ui && 0 === ui.length) return null;
+       const mi = new Map(ui.map((ii => [ii.platform, ii]))),
+         li = Ui ? Wi.r : ui.map((ii => ii.platform));
+       return (0, Di.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
+         children: (0, Di.jsx)("div", {
+           className: "PlayerProfileSocialLinksList",
+           children: li.map((ii => (0, Di.jsx)(Qi, {
+             platform: ii,
+             link: mi.get(ii),
+             editable: Ui,
+             userContext: ei,
+             onLinksUpdated: Ri
+           }, ii)))
+         })
```

#### 52. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L507` → after: `L2097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2097) · [Before (L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L507)

```diff
-   10102: (VV, GV, FV) => {
+   10364: (ii, ui, Ui) => {
```

#### 53. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L511` → after: `L2100-L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2100-L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2100-L2101) · [Before (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L511)

```diff
-       h: () => eV
+       h: () => li,
+       k: () => Ii
```

#### 54. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L513-L521` → after: `L2103-L2105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2103-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2103-L2105) · [Before (L513-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L513-L521)

```diff
-     var kV = FV(76),
-       iV = FV(2762),
-       lV = FV(2727),
-       fV = FV(10066),
-       KV = FV(10068),
-       yV = FV(4801),
-       IV = FV(2019),
-       dV = FV(1475),
-       XV = FV(2760);
+     var ei = Ui(80),
+       Ri = Ui(1996),
+       Wi = Ui(10372);
```

#### 55. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L523-L535` → after: `L2107-L2108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2107-L2108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2107-L2108) · [Before (L523-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L523-L535)

```diff
-     function MV(VV, GV) {
-       var FV;
-       const kV = null !== (FV = VV.settledGames) && void 0 !== FV ? FV : null;
-       if (null === kV) return null;
-       if (!GV) return VV.gamesOnly ??= {
-         games: kV,
-         plans: []
-       }, VV.gamesOnly;
-       const iV = VV.settledPlans;
-       return void 0 === iV ? null : (VV.withPlans ??= {
-         games: kV,
-         plans: iV
-       }, VV.withPlans)
+     function mi() {
+       return Ui.e(187).then((() => Ui(43839)))
```

#### 56. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L537-L569` → after: `L2110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2110) · [Before (L537-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L537-L569)

```diff
-     const LV = new class {
-       constructor(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.fetchGames = VV, this.fetchPlans = GV, this.now = FV, this.current = null
-       }
-       peek(VV) {
-         const GV = this.fresh();
-         return null === GV ? null : MV(GV, VV)
-       }
-       async load(VV) {
-         var GV;
-         const FV = null !== (GV = this.fresh()) && void 0 !== GV ? GV : this.start();
-         return VV && (FV.plans ??= this.fetchPlans().then((VV => (FV.settledPlans = VV, VV)))), await Promise.all([FV.games, VV ? FV.plans : null]), MV(FV, VV)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
- ... (17 more removed lines; see GitHub link above)
+     const li = "own";
```

#### 57. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L571-L578` → after: `L2112-L2113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2112-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2112-L2113) · [Before (L571-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L571-L578)

```diff
-     function jV() {
-       if (!(0, lV.memberCorePlansSold)()) return;
-       LV.load(!0);
-       const {
-         data: VV,
-         failed: GV
-       } = fV.b.getState();
-       null !== VV || GV || fV.b.refreshUnlessFetching()
+     function Gi(ii, ui, Ui) {
+       return Ri.d.setFriendsFeedPrivacy(ii, ui, Ui)
```

#### 58. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L582-L591` → after: `L2117-L2174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2117-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2117-L2174) · [Before (L582-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L582-L591)

```diff
-       const [FV, iV] = (0, kV.useState)((() => VV ? LV.peek(GV) : null));
-       return (0, kV.useEffect)((() => {
-         if (!VV) return;
-         let FV = !1;
-         return LV.load(GV).then((VV => {
-           FV || iV(VV)
-         })), () => {
-           FV = !0
-         }
-       }), [VV, GV]), VV ? FV : null
+       var Ui;
+       const [Ii, vi] = (0, ei.useState)(null), [Si, Pi] = (0, ei.useState)(null), Di = (0, ei.useRef)({
+         userContext: ii,
+         target: ui
+       });
+       Di.current = {
+         userContext: ii,
+         target: ui
+       };
+       const Zi = (0, ei.useRef)(0),
+         Xi = (0, ei.useCallback)(((ii, ui) => {
+           const Ui = () => Di.current.userContext === ii && Di.current.target === ui;
+           if (!Ui()) return Promise.resolve(!1);
+           const ei = ++Zi.current;
+           return Pi(null), Ri.d.getFriendsFeed(ii, ui === li ? null : ui).then((Ri => {
+             if (ei !== Zi.current || !Ui()) return !1;
+ ... (42 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L594-L610` → after: `L2184-L2253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2184-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2184-L2253) · [Before (L594-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L594-L610)

```diff
-     function eV() {
-       let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const GV = (0, lV.useMemberCorePlansSold)(),
-         FV = RV(VV && GV, !0);
-       return (0, kV.useMemo)((() => null === FV ? null : function(VV, GV) {
-         const [FV] = GV;
-         return void 0 === FV ? null : {
-           games: VV,
-           levels: GV.map((VV => {
-             let {
-               cores: GV
-             } = VV;
-             return GV
-           })),
-           smallestPlan: FV.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Wi(ii, ui, Ui) {
+       const ei = {
+         ...ii
+       };
+       return ei[ui] = Ui, ei
+     }
+ 
+     function mi(ii, ui, Ui, mi, li) {
+       const [Gi, Ii] = (0, ei.useState)(null), [vi, Si] = (0, ei.useState)(ui);
+       vi !== ui && (Si(ui), Ii(null));
+       const Pi = (0, ei.useRef)({}),
+         Di = (0, ei.useRef)(0),
+         Zi = (0, ei.useRef)(null),
+         Xi = (0, ei.useRef)({}),
+         Qi = (0, ei.useRef)(!0);
+       (0, ei.useEffect)((() => (Qi.current = !0, () => {
+ ... (54 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L614-L615` → after: `L2266-L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2266-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2266-L2273) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L614-L615)

```diff
-       var VV, GV;
-       return null !== (VV = null === (GV = RV(!0, !1)) || void 0 === GV ? void 0 : GV.games) && void 0 !== VV ? VV : null
+       const ii = (0, Ri.x)();
+       (0, ei.useEffect)((() => {
+         Wi.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), mi.h.close({
+           gameState: "landingPage"
+         })
+       }), [ii.key])
```

#### 61. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L618` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2276) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L618)

```diff
-   10066: (VV, GV, FV) => {
+   38983: (ii, ui, Ui) => {
```

#### 62. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L620-L622` → after: `L2278-L2279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2278-L2279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2278-L2279) · [Before (L620-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L620-L622)

```diff
-       b: () => dV,
-       f: () => MV,
-       j: () => XV
+       e: () => li,
+       h: () => mi
```

#### 63. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L624-L630` → after: `L2281-L2283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2281-L2283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2281-L2283) · [Before (L624-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L624-L630)

```diff
-     var kV = FV(76),
-       iV = FV(4722),
-       lV = FV(2019),
-       fV = FV(2223),
-       KV = FV(1472),
-       yV = FV(1475);
-     class IV extends iV.d {
+     var ei = Ui(2616),
+       Ri = Ui(1996);
+     const Wi = new class {
```

#### 64. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L632-L635` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2285) · [Before (L632-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L632-L635)

```diff
-         super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
-           retries: GV ? 0 : 1,
-           minTimeout: 3e3
-         })))
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L637-L638` → after: `L2287-L2296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2287-L2296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2287-L2296) · [Before (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L637-L638)

```diff
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
+       save(ii, ui) {
+         ii !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = ii;
+         for (const [ei, Ri] of ui) this.pending.set(ei, Ri);
+         if (null !== this.timer) return;
+         const Ui = this.lastSentAt + 1100 - Date.now();
+         Ui <= 0 ? this.send(ii) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Ui), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 66. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L640-L642` → after: `L2298-L2319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2298-L2319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2298-L2319) · [Before (L640-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L640-L642)

```diff
-       async end(VV) {
-         const GV = {
-             delegationId: VV
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+       send(ii) {
+         const ui = Array.from(this.pending, (ii => {
+           let [ui, Ui] = ii;
+           return {
+             lU: ui,
+             GU: Ui
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const Ui = ++this.sends;
+         for (const {
+             lU: Ri
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L644-L645` → after: `L2321-L2330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2321-L2330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2321-L2330) · [Before (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L644-L645)

```diff
-           FV = await this.send("/social/membercores/end", GV);
-         return "ended" === FV.outcome && this.refresh(), FV
+           Wi = this.heldWaiters;
+         this.heldWaiters = [];
+         const mi = Ri.d.updateCosmetics(ii, ui).then((() => (ei(!0), !0)), (ii => (console.error("Failed to update cosmetics", ii), ei(!1), !1))),
+           li = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([li, mi]).then((ii => {
+           let [ui, Ui] = ii;
+           return this.sendsInFlight--, ui && Ui
+         })), this.inFlight.then((ii => {
+           for (const ui of Wi) ui(ii)
+         }))
```

#### 68. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L647-L651` → after: `L2332-L2333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2332-L2333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2332-L2333) · [Before (L647-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L647-L651)

```diff
-       async endLockNow(VV) {
-         const GV = {
-           delegationId: VV
-         };
-         await this.send("/social/membercores/end-lock-now", GV), this.refresh()
+       get sendCount() {
+         return this.sends
```

#### 69. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L653-L657` → after: `L2335-L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2335-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2335-L2336) · [Before (L653-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L653-L657)

```diff
-       async send(VV, GV) {
-         return await lV.e.makeSocialApiRequest(VV, await yV.userContextManager.getCurrentUserContext(), GV, {
-           retries: 0,
-           minTimeout: 3e3
-         })
+       failedSince(ii) {
+         return [...this.unsaved.values()].some((ui => ui > ii))
```

#### 70. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L659-L660` → after: `L2338-L2343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2338-L2343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2338-L2343) · [Before (L659-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L659-L660)

```diff
-     }
-     const dV = new IV;
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((ii => {
+           this.heldWaiters.push(ii)
+         }))
+       }
+     };
```

#### 71. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L663-L670` → after: `L2346-L2351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2346-L2351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2346-L2351) · [Before (L663-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L663-L670)

```diff
-       const {
-         userContext: VV
-       } = (0, KV.e)();
-       (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
-       const GV = (0, iV.i)(dV, !0);
-       return GV.accountId === VV.whamm ? GV : {
-         ...GV,
-         data: null
+       const ii = Wi.sendCount;
+       return {
+         whenSaved: async () => {
+           const ui = await Wi.whenSaved();
+           return Wi.failedSince(ii) ? "failed" : ui ? "saved" : "unsaved"
+         }
```

#### 72. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L675` → after: `L2356-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2356-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2356-L2362) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L675)

```diff
-       return null !== VV && 0 === VV.ownedCores && GV.loaded && null === GV.subscription
+       for (const [Ui, ei] of ui) ii.setPlayerCosmetics(Ui, ei);
+       if (null === ei.gameBridge.latest("connectedGame").websocketUrl) Wi.save(ii, ui);
+       else
+         for (const [Ui, Ri] of ui) ei.gameBridge.send("updateMyCosmetic", {
+           lU: Ui,
+           GU: Ri
+         })
```

#### 73. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L678` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2365) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L678)

```diff
-   10068: (VV, GV, FV) => {
+   38974: (ii, ui, Ui) => {
```

#### 74. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L685` → after: `L2369-L2370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2369-L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2369-L2370) · [Before (L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L685)

```diff
-       k: () => lV
+       l: () => Xi,
+       n: () => Zi
```

#### 75. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L687-L703` → after: `L2372-L2376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2372-L2376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2372-L2376) · [Before (L687-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L687-L703)

```diff
-     var kV = FV(2762),
-       iV = FV(10071);
- 
-     function lV(VV, GV) {
-       var FV;
-       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
-     }
- 
-     function fV(VV) {
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV.productId);
-         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
-           cores: GV,
-           pkg: VV
-         }]
-       })).sort(((VV, GV) => VV.cores - GV.cores))
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(433),
+       Ri = Ui(1545),
+       Wi = Ui(1478),
+       mi = Ui(1399),
+       li = Ui(2363);
```

#### 76. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L705-L706` → after: `L2378-L2381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2378-L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2378-L2381) · [Before (L705-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L705-L706)

```diff
-       entitlementId: kV.C,
-       placementId: kV.J
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
```

#### 77. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L710-L713` → after: `L2385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2385) · [Before (L710-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L710-L713)

```diff
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV);
-         return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
-       }))
+       return Gi[ii]
```

#### 78. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L716-L717` → after: `L2388-L2389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2388-L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2388-L2389) · [Before (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L716-L717)

```diff
-     function IV(VV, GV) {
-       return VV.filter((VV => GV.includes(VV.cores)))
+     function vi(ii) {
+       return (0, li.b)(ii) ? "outdated" : ii instanceof ei.d ? 429 === ii.httpCode ? "busy" : "server" : "offline"
```

#### 79. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L721-L727` → after: `L2393-L2397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2393-L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2393-L2397) · [Before (L721-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L721-L727)

```diff
-       if (null === VV) return new Map;
-       let kV = [];
-       return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
-         let {
-           delegationId: FV
-         } = GV;
-         return [FV, VV.date.at]
+       return (0, mi.postJsonWithMetricsCookiesAndJsonResponse)(`${Wi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
+         retries: 3
+       }, ii.getMetricsCookies()).catch((ii => (console.error("Bad response from the server when trying to change name:", ui, ii), {
+         outcome: "failed",
+         failure: vi(ii)
```

#### 80. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L750` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2402) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L750)

```diff
-       return (0, kV.useMemo)((() => null === VV ? [] : (0, yV.b)(VV)), [VV])
+       return "outcome" in ii && "failed" === ii.outcome
```

#### 81. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L754-L762` → after: `L2406-L2408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2406-L2408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2406-L2408) · [Before (L754-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L754-L762)

```diff
-       let {
-         subscription: GV,
-         reload: FV
-       } = VV;
-       const kV = XV(dV(GV) ? GV.actions.changeTo : null);
-       return null === GV || 0 === kV.length ? null : {
-         subscription: GV,
-         levels: kV,
-         reload: FV
+       return console.error("Error when trying to get with new name from DB", ii), {
+         outcome: "refused",
+         message: ii
```

#### 82. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L765-L778` → after: `L2411-L2416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2411-L2416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2411-L2416) · [Before (L765-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L765-L778)

```diff
- 
-     function LV(VV) {
-       let {
-         subscription: GV
-       } = VV;
-       const FV = dV(GV),
-         kV = XV(FV ? GV.actions.changeAtRenewalTo : null),
-         lV = FV ? GV.info.pendingProductId : null,
-         fV = null === lV ? null : (0, iV.I)(lV);
-       return null === GV || 0 === kV.length && null === fV ? null : {
-         subscription: GV,
-         levels: kV,
-         movingTo: fV
-       }
+     async function Zi(ii) {
+       const ui = await Si(ii, "/index/name/random", {});
+       return Pi(ui) ? ui : "err" in ui ? Di(ui.err) : (ii.setPlayerName(ui.name), {
+         outcome: "changed",
+         name: ui.name
+       })
```

#### 83. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L780-L825` → after: `L2418-L2427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2418-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2418-L2427) · [Before (L780-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L780-L825)

```diff
-     const jV = {
-       placementId: iV.J,
-       plan: {
-         item: iV.J
-       },
-       loadPreview: null
-     };
- 
-     function RV(VV) {
-       let {
-         inPopup: GV = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const FV = (0, fV.useMemberCorePlansSold)(),
-         {
-           offer: dV,
-           purchaseUnderWay: XV,
- ... (30 more removed lines; see GitHub link above)
+     async function Xi(ii, ui) {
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

#### 84. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L848-L860` → after: `L2431-L2434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2431-L2434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2431-L2434) · [Before (L848-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L848-L860)

```diff
-       let {
-         customerInfo: FV
-       } = VV;
-       const kV = (0, fV.d)(FV.entitlements, GV);
-       if (void 0 !== kV) return Object.entries(FV.subscriptions).find((VV => {
-         let [, GV] = VV;
-         return GV.productId === kV.productId && GV.store === kV.store && !(0, iV.k)(GV.status)
-       }))
-     }
- 
-     function gV(VV) {
-       var GV;
-       return null !== (GV = VV.pendingProductId) && void 0 !== GV ? GV : VV.productId
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const ei = 1 === ui ? 1 : 10 ** (ui - 1),
+         Wi = String(ei + Math.floor(Ui() * (10 ** ui - ei)));
+       return `${ii.slice(0,Ri.k-ui)}${Wi}`
```

#### 85. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L862-L911` → after: `L2436-L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2436-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2436-L2444) · [Before (L862-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L862-L911)

```diff
- 
-     function YV(VV, GV) {
-       var FV;
-       const {
-         userContext: iV
-       } = (0, KV.e)(), YV = (0, IV.usePurchasesAllowed)(), wV = GV && YV, oV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.placementId) && void 0 !== FV ? FV : null, OV = (0, kV.useRef)(VV);
-       OV.current = VV;
-       const [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(!1), [aV, BV] = (0, kV.useState)(null), [mV, DV] = (0, kV.useState)(0);
-       (0, kV.useEffect)((() => {
-         if (!wV) return;
-         let VV = !1;
-         const GV = () => {
-           (async function(VV) {
-             var GV, FV;
-             const [kV, iV] = await Promise.all([(0, RV.getBillingClient)().getSubscriptions(), null === VV ? [] : (0, jV.i)(VV.placementId)]), lV = void 0 === (null === VV || void 0 === VV ? void 0 : VV.renewalPlacementIdOf) ? void 0 : eV(kV, VV.entitlementId), fV = void 0 === lV … [truncated]
-             return [kV, null === fV ? iV : await (0, jV.i)(fV)]
- ... (34 more removed lines; see GitHub link above)
+     const zi = [1, 2, 3, 4];
+     async function Yi(ii, ui) {
+       const Ui = await Xi(ii, ui);
+       if ("taken" !== Ui.outcome) return Ui;
+       for (const ei of zi) {
+         const Ui = Qi(ui, ei),
+           Ri = await Xi(ii, Ui);
+         if ("taken" !== Ri.outcome) return Ri
+       }
```

#### 86. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L913-L961` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2446) · [Before (L913-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L913-L961)

```diff
-         subscription: UV,
-         loaded: CV,
-         loading: wV && null !== VV && !CV && !JV,
-         loadFailed: JV,
-         busy: cV,
-         errorKey: aV,
-         change: async function(VV, GV) {
-           if (null === UV || cV || (0, MV.e)(iV)) return !1;
-           if (void 0 !== GV && !await GV()) return !1;
-           pV(!0), BV(null);
-           try {
-             const GV = await
-             function(VV, GV) {
-               const FV = (0, RV.getBillingClient)();
-               switch (GV) {
-                 case "cancel":
- ... (33 more removed lines; see GitHub link above)
+         outcome: "taken"
```

#### 87. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L965-L982` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2450) · [Before (L965-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L965-L982)

```diff
-   10071: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       let FV = function(VV) {
-         let GV = 0;
-         for (const {
-             cores: FV
-           }
-           of VV) GV += FV;
-         return GV
-       }(VV);
-       const kV = [],
-         iV = [...VV].sort(((VV, GV) => GV.startedAt - VV.startedAt));
-       for (const lV of iV) {
-         if (FV <= GV) break;
-         kV.push(lV), FV -= lV.cores
-       }
- ... (2 more removed lines; see GitHub link above)
+   10358: (ii, ui, Ui) => {
```

#### 88. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L984-L986` → after: `L2452-L2460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR2452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L2452-L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/182.js#L2452-L2460) · [Before (L984-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/182.js#L984-L986)

```diff
-       d: () => kV
-     })
-   }
+       b: () => ei,
+       c: () => Ri,
+       f: () => Wi
+     });
+     const ei = 50,
+       Ri = ["gameAndTime", "gameOnly", "hidden"],
+       Wi = ["shown", "hidden"]
+   },
+   10240: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   38892: (VV, GV, FV) => {
+   39052: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L6)

```diff
-       prefetchStoreOffers: () => KV
+       MetaInventoryTutorial: () => Ei
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L18` → after: `L8-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L8-L176) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L8-L18)

```diff
-     var kV = FV(21),
-       iV = FV(4801),
-       lV = FV(2444),
-       fV = FV(10102);
- 
-     function KV(VV) {
-       let GV = !1;
-       (0, lV.d)((() => {
-         (0, iV.l)();
-         (GV || void 0 === VV ? "landingPage" === kV.e.get("gameState") : VV) && (0, fV.d)()
-       })), GV = !0
+     Ui(10240);
+     var ei = Ui(80),
+       Ri = Ui(96),
+       Wi = Ui(2020),
+       mi = Ui(22),
+       li = Ui(13188),
+       Gi = Ui(1470),
+       Ii = Ui(1939),
+       vi = Ui(1815),
+       Si = Ui(39059),
+       Pi = Ui(1397),
+       Di = Ui(6956),
+       Zi = Ui(476),
+       Xi = Ui(1329),
+       Qi = Ui(1347),
+       zi = Ui(1803),
+ ... (153 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L21` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L179) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L21)

```diff
-   10102: (VV, GV, FV) => {
+   39059: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L25-L135` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L183) · [Before (L25-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L25-L135)

```diff
-       h: () => eV
-     });
-     var kV = FV(76),
-       iV = FV(2762),
-       lV = FV(2727),
-       fV = FV(10066),
-       KV = FV(10068),
-       yV = FV(4801),
-       IV = FV(2019),
-       dV = FV(1475),
-       XV = FV(2760);
- 
-     function MV(VV, GV) {
-       var FV;
-       const kV = null !== (FV = VV.settledGames) && void 0 !== FV ? FV : null;
-       if (null === kV) return null;
- ... (95 more removed lines; see GitHub link above)
+       h: () => Ti,
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L138-L170` → after: `L186-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L186-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L186-L446) · [Before (L138-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L138-L170)

```diff
-     var kV = FV(76),
-       iV = FV(4722),
-       lV = FV(2019),
-       fV = FV(2223),
-       KV = FV(1472),
-       yV = FV(1475);
-     class IV extends iV.d {
-       constructor() {
-         super("MemberCore delegations", ((VV, GV) => lV.e.makeSocialApiRequest("/social/membercores/mine", VV, {}, {
-           retries: GV ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(fV.c, "memberships")
-       }
- ... (17 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(80),
+       mi = Ui(96),
+       li = Ui(1818),
+       Gi = Ui(1939),
+       Ii = Ui(1815),
+       vi = Ui(1569),
+       Si = Ui(1470),
+       Pi = Ui(39066),
+       Di = Ui(1366);
+ 
+     function Zi(ii) {
+       const [ui, Ui] = (0, Wi.useState)((() => (0, Pi.l)(ii)));
+       return (0, Wi.useEffect)((() => (Ui((0, Pi.l)(ii)), (0, Pi.K)((() => {
+         Ui((0, Pi.l)(ii))
+ ... (245 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L172-L189` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L448) · [Before (L172-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L172-L189)

```diff
-       }
-     }
-     const dV = new IV;
- 
-     function XV() {
-       const {
-         userContext: VV
-       } = (0, KV.e)();
-       (0, kV.useEffect)((() => dV.refetchWhileShown()), []);
-       const GV = (0, iV.i)(dV, !0);
-       return GV.accountId === VV.whamm ? GV : {
-         ...GV,
-         data: null
-       }
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+       }), (0, Ii.k)()) : null
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L192` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L451) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L192)

```diff
-   10068: (VV, GV, FV) => {
+   13188: (ii, ui, Ui) => {
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L199` → after: `L533-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L533-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L533-L538) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L199)

```diff
-       k: () => lV
+       l: () => ri,
+       o: () => ti,
+       s: () => Hi,
+       u: () => Vi,
+       w: () => gi,
+       z: () => Ni
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L201-L217` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L540) · [Before (L201-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L201-L217)

```diff
-     var kV = FV(2762),
-       iV = FV(10071);
- 
-     function lV(VV, GV) {
-       var FV;
-       return null !== (FV = VV.find((VV => VV.cores >= GV))) && void 0 !== FV ? FV : null
-     }
- 
-     function fV(VV) {
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV.productId);
-         return null === GV ? (console.warn(`Billing: the MemberCores placement sells ${VV.productId}, which is no MemberCore plan`), []) : [{
-           cores: GV,
-           pkg: VV
-         }]
-       })).sort(((VV, GV) => VV.cores - GV.cores))
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(45);
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L219-L226` → after: `L542-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L542-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L542-L569) · [Before (L219-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L219-L226)

```diff
-       entitlementId: kV.C,
-       placementId: kV.J
-     };
- 
-     function yV(VV) {
-       return VV.flatMap((VV => {
-         const GV = (0, kV.I)(VV);
-         return null === GV ? (console.warn(`Billing: a MemberCore subscription can change to ${VV}, which is no MemberCore plan`), []) : [GV]
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       Wi = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       mi = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       li = Wi.filter((ii => "docsButton" !== ii)),
+       Gi = mi.filter((ii => "aiHelperButton" !== ii)),
+       Ii = "codeEditorTutorials",
+       vi = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       Si = {
+         welcome: "welcomeComplete",
+         docsOverview: "docsOverviewComplete",
+         aiHelperOverview: "aiHelperOverviewComplete"
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L230-L259` → after: `L573-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L573-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L573-L583) · [Before (L230-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L230-L259)

```diff
-     function IV(VV, GV) {
-       return VV.filter((VV => GV.includes(VV.cores)))
-     }
- 
-     function dV(VV, GV, FV) {
-       if (null === VV) return new Map;
-       let kV = [];
-       return VV.date.renews ? null !== GV && (kV = (0, iV.d)(FV, GV)) : kV = FV, new Map(kV.map((GV => {
-         let {
-           delegationId: FV
-         } = GV;
-         return [FV, VV.date.at]
-       })))
-     }
-   },
-   10071: (VV, GV, FV) => {
- ... (14 more removed lines; see GitHub link above)
+     function si() {
+       if (!Pi) {
+         const ii = ei.i.getItem(Ii);
+         Pi = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof ii && null !== ii ? ii : {}
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L263-L266` → after: `L587-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L587-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/183.js#L587-L686) · [Before (L263-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/183.js#L263-L266)

```diff
-     FV.d(GV, {
-       d: () => kV
-     })
-   }
+ 
+     function Oi(ii) {
+       const ui = si();
+       ui[ii] || (Pi = {
+         ...ui,
+         [ii]: !0
+       }, ei.i.setItem(Ii, Pi))
+     }
+ 
+     function ti(ii) {
+       return "docsOverview" === ii ? Wi : "aiHelperOverview" === ii ? mi : Di ? Ri[Di] : []
+     }
+ 
+     function Ti(ii) {
+       return ("worldCodeButton" !== ii || !si().worldCodeIntroShown) && !zi.has(ii)
+     }
+ ... (84 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   10131: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => BV
+   10324: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => zi
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L21` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L8) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L8-L21)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(797),
-       fV = FV(2645),
-       KV = FV(1422),
-       yV = FV(7623),
-       IV = FV(1565),
-       dV = FV(1897),
-       XV = FV(1988),
-       MV = FV(2043),
-       LV = FV(1979),
-       jV = FV(7053),
-       RV = FV(1472),
-       eV = FV(1414),
+     var ei = Ui(1320),
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L23-L35` → after: `L10-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L10-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L10-L156) · [Before (L23-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L23-L35)

```diff
-       YV = FV(1664),
-       wV = FV(1649),
-       oV = FV(2941),
-       OV = FV(10137),
-       tV = FV(1444);
-     const qV = {
-         played: "friendsFeed:filterPlayed",
-         achievements: "friendsFeed:filterAchievements",
-         published: "friendsFeed:filterPublished",
-         streakMilestone: "friendsFeed:filterStreakMilestone",
-         streakLost: "friendsFeed:filterStreakLost"
-       },
-       AV = Object.keys(qV);
+       Wi = Ui(80),
+       mi = Ui(2735),
+       li = Ui(162),
+       Gi = Ui(2046),
+       Ii = Ui(10270),
+       vi = Ui(1470),
+       Si = Ui(1803),
+       Pi = Ui(2013),
+       Di = Ui(8251),
+       Zi = Ui(1939),
+       Xi = Ui(10332),
+       Qi = Ui(1366);
+     const zi = (0, Wi.memo)((function(ii) {
+       var ui;
+       let {
+         delegation: Ui,
+ ... (131 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L39-L40` → after: `L161-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L161-L172) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L39-L40)

```diff
-         hidden: GV,
-         setHidden: FV
+         plans: Ui,
+         loadingLevels: ei = mi.v,
+         actionLabel: Ri,
+         busy: Gi,
+         paymentPending: Pi = !1,
+         notice: Yi,
+         closed: si = !1,
+         analyticsClick: Oi,
+         quiet: ti = !1,
+         startOnCores: Ti = 0,
+         wD: qi,
+         onChoose: gi
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L44-L64` → after: `L176-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L176-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L176-L203) · [Before (L44-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L44-L64)

```diff
-       } = (0, IV.D)(), [lV, fV] = (0, kV.useState)(!1), KV = (0, kV.useRef)(null), yV = (0, kV.useRef)(null), XV = (0, kV.useCallback)((() => {
-         fV(!1)
-       }), []);
-       (0, oV.e)(KV, XV), (0, YV.v)("popup", yV, XV, lV), (0, kV.useEffect)((() => {
-         if (!lV) return;
-         const VV = VV => {
-           "Escape" === VV.key && (VV.stopPropagation(), XV())
-         };
-         return window.addEventListener("keydown", VV, !0), () => {
-           window.removeEventListener("keydown", VV, !0)
-         }
-       }), [lV, XV]);
-       return (0, tV.jsxs)("div", {
-         ref: KV,
-         className: "FriendsFeedFilter",
-         onClick: VV => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, Ii.H)(), ki = ti ? Zi.e : Zi.j, [ji, ni] = (0, Wi.useState)(null), Vi = void 0 === qi ? ji : qi.cores, Hi = zi(Ui, Vi, Ti), Ei = null === Hi ? "\u2026" : (0, li.d)(ri, Hi.pkg, "short"), fi = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.map((ii => ({
+         cores: ii.cores,
+         pkg: ii.pkg
+       })))) && void 0 !== ui ? ui : ei.map((ii => ({
+         cores: ii,
+         pkg: null
+       })));
+       return (0, Qi.jsxs)(Qi.Fragment, {
+         children: [(0, Qi.jsx)("div", {
+           className: "MemberCorePlans",
+           children: fi.map((ii => {
+             let {
+               cores: ui,
+               pkg: ei
+             } = ii;
+             return (0, Qi.jsx)(di, {
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L66` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L205-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L205-L206) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L66)

```diff
-             fV(!lV)
+             const ii = Hi;
+             ni(ii.cores), gi(ii)
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L68-L98` → after: `L208-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L208-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L208-L214) · [Before (L68-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L68-L98)

```diff
-           children: [iV("friendsFeed:filter"), (0, tV.jsx)(dV.e, {
-             name: lV ? "caret-up" : "caret-down",
-             className: "FriendsFeedFilterCaret"
-           })]
-         }), lV && (0, tV.jsx)(wV.e, {
-           level: 3,
-           surface: "raised",
-           ref: yV,
-           className: "FriendsFeedFilterMenu",
-           children: AV.map((VV => (0, tV.jsxs)("label", {
-             className: "FriendsFeedFilterEntry",
-             "data-pad-focusable": !0,
-             children: [(0, tV.jsxs)("span", {
-               className: gV()("FriendsFeedFilterTick", !GV.has(VV) && "FriendsFeedFilterTickChecked"),
-               children: [(0, tV.jsx)("input", {
-                 type: "checkbox",
- ... (15 more removed lines; see GitHub link above)
+           analyticsClick: Oi,
+           children: (0, Qi.jsxs)("span", {
+             className: "MemberCorePlanActionLabel",
+             children: [(0, Qi.jsx)("span", {
+               children: (0, Qi.jsx)(Xi.c, {
+                 label: Ri(Ei),
+                 price: null === Hi ? Ei : (0, vi.e)(Hi.pkg)
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L101-L102` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L217-L218) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L101-L102)

```diff
-               className: "FriendsFeedFilterName",
-               children: iV(qV[VV])
+               className: "MemberCorePlanRecurring",
+               children: ri("payments:recurring")
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L104-L105` → after: `L220-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L220-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L220-L224) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L104-L105)

```diff
-           }, VV)))
-         })]
+           })
+         }), (0, Qi.jsx)(Si.e, {
+           notice: Yi,
+           className: "SmallTextBold MemberCorePlansNotice"
+         }), (null === Yi || void 0 === Yi ? void 0 : Yi.offersRestore) && (0, Qi.jsx)(Di.d, {})]
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L108-L114` → after: `L227-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L227-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L227-L235) · [Before (L108-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L108-L114)

```diff
-     var cV = FV(10151);
-     const pV = new Set,
-       aV = (0, kV.lazy)((() => (0, cV.c)().then((VV => ({
-         default: VV.FriendsFeedList
-       })))));
- 
-     function BV() {
+     const di = (0, Wi.memo)((function(ii) {
+       let {
+         cores: ui,
+         pkg: Ui,
+         picked: ei,
+         off: Wi,
+         disabled: Gi,
+         onPick: Si
+       } = ii;
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L117-L133` → after: `L238-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L238-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L238-L246) · [Before (L117-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L117-L133)

```diff
-       } = (0, IV.D)(), GV = (0, MV.useNavigatePreserveSearch)(), FV = (0, iV.o)(), {
-         userContext: eV,
-         isUserContextUpdating: gV
-       } = (0, RV.e)(), {
-         feed: YV,
-         answer: wV,
-         refetch: oV
-       } = (0, cV.e)(eV, gV ? null : cV.d), [OV, qV] = (0, kV.useState)(pV);
-       (0, kV.useEffect)((() => {
-         fV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), KV.f.close({
-           gameState: "landingPage"
-         })
-       }), [FV.key]);
-       const AV = (0, lV.h)({
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Ii.H)(), Zi = null === Ui ? null : {
+         price: (0, vi.e)(Ui),
+         label: (0, li.d)(Di, Ui, "short")
+       };
+       return (0, Qi.jsxs)("button", {
+         type: "button",
+         className: Ri()("MemberCorePlan", {
+           Selected: ei,
+           Off: Wi
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L135-L189` → after: `L248-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L248-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L248-L260) · [Before (L135-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L135-L189)

```diff
-         aV = () => {
-           const VV = (0, MV.getPreviousLocation)();
-           gV ? (0, MV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? GV(AV) : GV(-1)
-         };
-       (0, jV.e)(aV);
-       const BV = "answered" === wV && (null === YV || 0 === YV.entries.length);
-       return (0, kV.useEffect)((() => {
-         BV && GV(AV, {
-           replace: !0
-         })
-       }), [BV, GV, AV]), (0, tV.jsxs)("div", {
-         className: "FriendsFeedPage",
-         children: [(0, tV.jsx)("div", {
-           className: "FriendsFeedPageBackground",
-           children: (0, tV.jsx)("div", {
-             className: "FriendsFeedPageBackgroundTexture",
- ... (39 more removed lines; see GitHub link above)
+         "aria-pressed": ei,
+         "aria-label": null === Zi ? (0, mi.C)(ui) : `${(0,mi.C)(ui)}, ${Zi.label}`,
+         disabled: Gi,
+         onClick: () => {
+           Si(ui)
+         },
+         children: [(0, Qi.jsx)(Pi.b, {
+           amount: ui,
+           className: "MemberCorePlanCount"
+         }), (0, Qi.jsxs)("span", {
+           className: "MemberCorePlanPrice",
+           children: [null === Zi && "\u2026", null !== Zi && (0, Qi.jsx)(Xi.c, {
+             ...Zi
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L197-L198` → after: `L297-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L297-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L297-L301) · [Before (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L197-L198)

```diff
-         feed: GV,
-         hiddenKinds: FV
+         upgrading: ui,
+         quiet: Ui = !1,
+         wD: Si,
+         startOnCores: Pi = 0,
+         saysWhyClosed: Di = !0
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L202-L212` → after: `L305-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L305-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L305-L376) · [Before (L202-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L202-L212)

```diff
-       } = (0, IV.D)(), lV = (0, kV.useMemo)((() => (0, OV.u)(GV.entries)), [GV]), fV = (0, kV.useMemo)((() => lV.filter((VV => !FV.has(VV.ffKind)))), [lV, FV]);
-       return 0 === fV.length ? (0, tV.jsx)("div", {
-         className: "FriendsFeedPageFilteredEmpty",
-         children: iV("friendsFeed:filteredEmpty")
-       }) : (0, tV.jsx)(kV.Suspense, {
-         fallback: (0, tV.jsx)(XV.c, {}),
-         children: (0, tV.jsx)(aV, {
-           feed: GV,
-           entries: fV,
-           expanded: !0
-         })
+       } = (0, Gi.H)(), {
+         plans: Xi,
+         loadFailed: Qi,
+         retry: zi,
+         purchaseUnderWay: Yi,
+         subscribeHeld: di,
+         notice: si,
+         changePlan: Oi
+       } = (0, li.d)(mi.d), ti = null === Xi ? null : (0, Ri.i)(Xi, ui.levels), Ti = ui.subscription.actions.planChangedToday;
+       return Qi ? (0, vi.jsx)(Ii.h, {
+         retry: zi
+       }) : 0 === (null === ti || void 0 === ti ? void 0 : ti.length) ? null : (0, vi.jsxs)("section", {
+         className: "MemberCoresSection",
+         children: [(0, vi.jsx)("h2", {
+           className: "MemberCoresSectionTitle",
+           children: Zi("memberCores:biggerPlans")
+ ... (56 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L216` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L380) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L216)

```diff
-   10137: (VV, GV, FV) => {
+   10304: (ii, ui, Ui) => {
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L218-L225` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L382) · [Before (L218-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L218-L225)

```diff
-       b: () => fV,
-       f: () => lV,
-       j: () => oV,
-       n: () => yV,
-       p: () => KV,
-       r: () => wV,
-       u: () => YV,
-       y: () => MV
+       b: () => Si
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L227-L228` → after: `L384-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L384-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L384-L388) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L227-L228)

```diff
-     var kV = FV(10145),
-       iV = FV(169);
+     var ei = Ui(2735),
+       Ri = Ui(2696),
+       Wi = Ui(1470),
+       mi = Ui(5401),
+       li = Ui(1366);
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L230-L234` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L390-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L390-L391) · [Before (L230-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L230-L234)

```diff
-         published: "hammer",
-         achievements: "trophy",
-         played: "gamepad",
-         streakMilestone: "fire",
-         streakLost: "heart-crack"
+         keepsUntil: "memberCores:cancelKeepsUntil",
+         endsNow: "memberCores:cancelEndsNow"
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L236` → after: `L393-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L393-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L393-L400) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L236)

```diff
-       fV = 3;
+       Ii = {
+         appStore: {
+           manage: "memberCores:changeOrCancelInStore"
+         },
+         googlePlay: {
+           renewingNote: "memberCores:newPlanAfterCancel"
+         }
+       };
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L238-L239` → after: `L402-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L402-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L402-L407) · [Before (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L238-L239)

```diff
-     function KV(VV, GV, FV, kV) {
-       const iV = FV ? VV : VV.slice(0, kV);
+     function vi(ii) {
+       let {
+         subscription: ui
+       } = ii;
+       if ("googlePlay" !== (0, Ri.getBillingStore)() || null === ui || 0 === ui.actions.changeTo.length || !(0, Ri.storeChangesPlansHere)()) return Ii;
+       const Ui = (0, ei.E)(ui.info.productId) === ei.v[0];
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L241-L243` → after: `L409-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L409-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L409-L412) · [Before (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L241-L243)

```diff
-         listed: iV,
-         more: Math.max(0, GV - iV.length),
-         canOpen: iV.length < VV.length
+         ...Ii,
+         googlePlay: Ui ? {} : {
+           renewingNote: "memberCores:smallerPlanAfterCancel"
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L247-L359` → after: `L416-L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L416-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L416-L429) · [Before (L247-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L247-L359)

```diff
-     function yV(VV, GV, FV, kV) {
-       switch (GV.ffKind) {
-         case "published": {
-           const VV = kV.customGamePath({
-             schematicId: GV.ffSchematicId,
-             urlId: GV.ffGameUrlId,
-             name: GV.ffGameName
-           });
-           return {
-             key: "friendsFeed:published",
-             values: {},
-             game: {
-               name: GV.ffGameName,
-               path: VV
-             }
-           }
- ... (97 more removed lines; see GitHub link above)
+     function Si(ii) {
+       let {
+         management: ui,
+         backsMemberships: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Wi.H)();
+       return (0, li.jsx)(mi.f, {
+         management: ui,
+         name: ei("memberCores:planName"),
+         cancelSubtitleKeys: Ui ? Gi : void 0,
+         storePageKeys: vi(ui)
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L363-L378` → after: `L439-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L439-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L439-L444) · [Before (L363-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L363-L378)

```diff
-       const kV = GV.ffPlayed;
-       var iV;
-       return "ffGame" in kV ? null !== (iV = FV.bloxdGame(kV.ffGame)) && void 0 !== iV ? iV : {
-         name: VV("friendsFeed:aGame"),
-         path: null
-       } : null === kV.ffGameName || null === kV.ffSchematicId ? {
-         name: VV("friendsFeed:aWorld"),
-         path: null
-       } : {
-         name: kV.ffGameName,
-         path: FV.customGamePath({
-           schematicId: kV.ffSchematicId,
-           urlId: kV.ffGameUrlId,
-           name: kV.ffGameName
-         })
-       }
+       return (0, ei.g)(ii, ui, function(ii) {
+         return 6e4 * Math.ceil(ii / 6e4)
+       }(Ui), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L380` → after: `L446-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L446-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L446-L498) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L380)

```diff
-     const dV = "\0";
+   },
+   10313: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Di
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(80),
+       mi = Ui(162),
+       li = Ui(2046),
+       Gi = Ui(1970),
+       Ii = Ui(2013),
+       vi = Ui(8251),
+       Si = Ui(1366);
+     const Pi = (0, Wi.memo)((function(ii) {
+       let {
+ ... (37 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L383-L387` → after: `L501-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L501-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L501-L522) · [Before (L383-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L383-L387)

```diff
-       return VV.split(dV).map(((VV, GV) => GV % 2 === 1 ? {
-         ffSlotName: VV
-       } : {
-         ffText: VV
-       }))
+       let {
+         games: ui,
+         layout: Ui,
+         joinable: ei,
+         analyticsValue: Wi,
+         onClick: mi
+       } = ii;
+       return (0, Si.jsx)("ul", {
+         className: Ri()("MemberCoresGameTiles", {
+           MemberCoresGameTilesPage: "page" === Ui,
+           MemberCoresGameTilesFew: "card" === Ui && ui.length <= 3
+         }),
+         children: ui.map((ii => {
+           var ui;
+           return (0, Si.jsx)(Pi, {
+             entry: ii,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L391-L418` → after: `L542-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L542-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L542-L553) · [Before (L391-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L391-L418)

```diff
-       return XV(VV(GV.key, {
-         ...GV.values,
-         player: `${dV}player${dV}`,
-         game: `${dV}game${dV}`,
-         games: `${dV}games${dV}`,
-         more: `${dV}more${dV}`
-       })).flatMap((FV => {
-         return "ffText" in FV ? [FV] : "games" === FV.ffSlotName ? function(VV, GV) {
-           return GV.flatMap(((GV, FV) => {
-             const kV = 0 === FV ? [] : [{
-               ffText: VV("friendsFeed:listSeparator")
-             }];
-             if (null === GV.time) return [...kV, {
-               ffGame: GV.game
-             }];
-             const iV = XV(VV("friendsFeed:gameFor", {
- ... (12 more removed lines; see GitHub link above)
+       var Ui;
+       const ei = null !== (Ui = ii.settledGames) && void 0 !== Ui ? Ui : null;
+       if (null === ei) return null;
+       if (!ui) return ii.gamesOnly ??= {
+         games: ei,
+         plans: []
+       }, ii.gamesOnly;
+       const Ri = ii.settledPlans;
+       return void 0 === Ri ? null : (ii.withPlans ??= {
+         games: ei,
+         plans: Ri
+       }, ii.withPlans)
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L421-L423` → after: `L589-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L589-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L589-L596) · [Before (L421-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L421-L423)

```diff
-     function LV(VV) {
-       const GV = new Date(VV);
-       return GV.setHours(0, 0, 0, 0), GV.getTime()
+     function Zi() {
+       if (!(0, Wi.memberCorePlansSold)()) return;
+       Di.load(!0);
+       const {
+         data: ii,
+         failed: ui
+       } = mi.b.getState();
+       null !== ii || ui || mi.b.refreshUnlessFetching()
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L426-L428` → after: `L599-L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L599-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L599-L609) · [Before (L426-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L426-L428)

```diff
-     function jV(VV) {
-       const GV = VV.ffPlayed;
-       return "ffGame" in GV || null !== GV.ffSchematicId ? "ffGame" in GV ? `g${GV.ffGame}` : `c${GV.ffSchematicId}` : null
+     function Xi(ii, ui) {
+       const [Ui, Ri] = (0, ei.useState)((() => ii ? Di.peek(ui) : null));
+       return (0, ei.useEffect)((() => {
+         if (!ii) return;
+         let Ui = !1;
+         return Di.load(ui).then((ii => {
+           Ui || Ri(ii)
+         })), () => {
+           Ui = !0
+         }
+       }), [ii, ui]), ii ? Ui : null
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L431-L439` → after: `L612-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L612-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L612-L628) · [Before (L431-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L431-L439)

```diff
-     function RV(VV) {
-       switch (VV.ffKind) {
-         case "played":
-           return `${VV.ffPlayer}|played|${LV(VV.ffAt)}`;
-         case "achievements":
-           return `${VV.ffPlayer}|achievements|${LV(VV.ffAt)}`;
-         default:
-           return null
-       }
+     function Qi() {
+       let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const ui = (0, Wi.useMemberCorePlansSold)(),
+         Ui = Xi(ii && ui, !0);
+       return (0, ei.useMemo)((() => null === Ui ? null : function(ii, ui) {
+         const [Ui] = ui;
+         return void 0 === Ui ? null : {
+           games: ii,
+           levels: ui.map((ii => {
+             let {
+               cores: ui
+             } = ii;
+             return ui
+           })),
+           smallestPlan: Ui.pkg
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L442` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L631) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L442)

```diff
-     function eV(VV, GV) {
+     function zi() {
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L444` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L633) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L444)

```diff
-       return (null !== (FV = GV.ffMinutes) && void 0 !== FV ? FV : -1) - (null !== (kV = VV.ffMinutes) && void 0 !== kV ? kV : -1) || GV.ffAt - VV.ffAt
+       return null !== (ii = null === (ui = Xi(!0, !1)) || void 0 === ui ? void 0 : ui.games) && void 0 !== ii ? ii : null
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L446-L466` → after: `L635-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L635-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L635-L667) · [Before (L446-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L446-L466)

```diff
- 
-     function gV(VV, GV) {
-       if ("played" === VV.ffKind && "played" === GV.ffKind) {
-         const {
-           ffPlays: FV,
-           ...kV
-         } = VV, iV = function(VV, GV) {
-           const FV = jV(GV),
-             kV = null === FV ? -1 : VV.findIndex((VV => jV(VV) === FV));
-           if (-1 === kV) return [...VV, GV];
-           const iV = VV[kV],
-             lV = null === iV.ffMinutes || null === GV.ffMinutes ? null : iV.ffMinutes + GV.ffMinutes;
-           return VV.map(((VV, FV) => FV === kV ? {
-             ...iV,
-             ffAt: Math.max(iV.ffAt, GV.ffAt),
-             ffMinutes: lV
- ... (5 more removed lines; see GitHub link above)
+   },
+   10270: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => vi,
+       e: () => Pi,
+       g: () => Si
+     });
+     var ei = Ui(80),
+       Ri = Ui(4943),
+       Wi = Ui(1996),
+       mi = Ui(2199),
+       li = Ui(1397),
+       Gi = Ui(1399);
+     class Ii extends Ri.e {
+       constructor() {
+         super("MemberCore delegations", ((ii, ui) => Wi.d.makeSocialApiRequest("/social/membercores/mine", ii, {}, {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L468-L473` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L669) · [Before (L468-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L468-L473)

```diff
-         const fV = [...iV].sort(eV);
-         return {
-           ...fV[0],
-           ffAt: lV,
-           ffPlays: fV
-         }
+         await this.send("/social/membercores/end-lock-now", ui), this.refresh()
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L475-L482` → after: `L671-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L671-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L671-L675) · [Before (L475-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L475-L482)

```diff
-       if ("achievements" === VV.ffKind && "achievements" === GV.ffKind) {
-         const FV = Array.from(new Set([...VV.ffKeys, ...GV.ffKeys])).slice(0, kV.e);
-         return {
-           ...VV,
-           ffAt: Math.max(VV.ffAt, GV.ffAt),
-           ffKeys: FV,
-           ffCount: VV.ffCount + GV.ffCount
-         }
+       async send(ii, ui) {
+         return await Wi.d.makeSocialApiRequest(ii, await Gi.userContextManager.getCurrentUserContext(), ui, {
+           retries: 0,
+           minTimeout: 3e3
+         })
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L487-L503` → after: `L680-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L680-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L680-L688) · [Before (L487-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L487-L503)

```diff
-     function YV(VV) {
-       const GV = [],
-         FV = new Map;
-       for (const kV of function(VV) {
-           return VV.map((VV => {
-             if ("streakMilestone" !== VV.ffKind && "streakLost" !== VV.ffKind || VV.ffAt % iV.f !== iV.f - 1) return VV;
-             const GV = new Date(VV.ffAt),
-               FV = new Date(GV.getUTCFullYear(), GV.getUTCMonth(), GV.getUTCDate(), 12).getTime();
-             return {
-               ...VV,
-               ffAt: Math.min(VV.ffAt, FV)
-             }
-           })).sort(((VV, GV) => GV.ffAt - VV.ffAt))
-         }(VV)) {
-         const VV = RV(kV),
-           iV = null === VV ? void 0 : FV.get(VV);
- ... (1 more removed lines; see GitHub link above)
+     function Si() {
+       const {
+         userContext: ii
+       } = (0, li.d)();
+       (0, ei.useEffect)((() => vi.refetchWhileShown()), []);
+       const ui = (0, Ri.i)(vi, !0);
+       return ui.accountId === ii.whamm ? ui : {
+         ...ui,
+         data: null
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L505` → after: `L690-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L690-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L690-L710) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L505)

```diff
-       return GV
+     }
+ 
+     function Pi(ii, ui) {
+       return null !== ii && 0 === ii.ownedCores && ui.loaded && null === ui.subscription
+     }
+   },
+   10278: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Gi,
+       i: () => Ii,
+       m: () => mi,
+       q: () => vi,
+       u: () => li,
+       v: () => Wi
+     });
+     var ei = Ui(2735),
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L509-L518` → after: `L714-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L714-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L714-L720) · [Before (L509-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L509-L518)

```diff
-       const GV = [];
-       for (const FV of VV) {
-         const VV = LV(FV.ffAt),
-           kV = GV[GV.length - 1];
-         (null === kV || void 0 === kV ? void 0 : kV.dayStart) === VV ? kV.entries.push(FV) : GV.push({
-           dayStart: VV,
-           entries: [FV]
-         })
-       }
-       return GV
+       return ii.flatMap((ii => {
+         const ui = (0, ei.E)(ii.productId);
+         return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
+           cores: ui,
+           pkg: ii
+         }]
+       })).sort(((ii, ui) => ii.cores - ui.cores))
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L521-L529` → after: `L727-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L727-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L727-L746) · [Before (L521-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L521-L529)

```diff
-     function oV(VV, GV, FV, kV) {
-       const iV = LV(kV);
-       if (FV >= iV) return VV("friendsFeed:today");
-       const lV = new Date(iV);
-       return lV.setDate(lV.getDate() - 1), FV >= lV.getTime() ? VV("friendsFeed:yesterday") : new Date(FV).toLocaleDateString(GV, {
-         weekday: "short",
-         month: "short",
-         day: "numeric"
-       })
+     function Gi(ii) {
+       return ii.flatMap((ii => {
+         const ui = (0, ei.E)(ii);
+         return null === ui ? (console.warn(`Billing: a MemberCore subscription can change to ${ii}, which is no MemberCore plan`), []) : [ui]
+       }))
+     }
+ 
+     function Ii(ii, ui) {
+       return ii.filter((ii => ui.includes(ii.cores)))
+     }
+ 
+     function vi(ii, ui, Ui) {
+       if (null === ii) return new Map;
+       let ei = [];
+       return ii.date.renews ? null !== ui && (ei = (0, Ri.d)(Ui, ui)) : ei = Ui, new Map(ei.map((ui => {
+         let {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L532` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L749) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L532)

```diff
-   10151: (VV, GV, FV) => {
+   10292: (ii, ui, Ui) => {
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L536` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L752-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L752-L753) · [Before (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L536)

```diff
-       e: () => IV
+       f: () => Di,
+       g: () => Pi
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L538-L540` → after: `L755-L761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L755-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L755-L761) · [Before (L538-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L538-L540)

```diff
-     var kV = FV(76),
-       iV = FV(2019),
-       lV = FV(10158);
+     var ei = Ui(80),
+       Ri = Ui(2735),
+       Wi = Ui(5357),
+       mi = Ui(2696),
+       li = Ui(10270),
+       Gi = Ui(10278),
+       Ii = Ui(5629);
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L542-L543` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L763-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L763-L764) · [Before (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L542-L543)

```diff
-     function fV() {
-       return FV.e(185).then((() => FV(43859)))
+     function vi(ii) {
+       return null !== ii && ii.info.store === (0, mi.getBillingStore)()
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L547-L548` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L767-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L767-L768) · [Before (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L547-L548)

```diff
-     function yV(VV, GV, FV) {
-       return iV.e.setFriendsFeedPrivacy(VV, GV, FV)
+     function Si(ii) {
+       return (0, ei.useMemo)((() => null === ii ? [] : (0, Gi.e)(ii)), [ii])
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L551-L589` → after: `L771-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L771-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L771-L810) · [Before (L551-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L551-L589)

```diff
-     function IV(VV, GV) {
-       var FV;
-       const [IV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), LV = (0, kV.useRef)({
-         userContext: VV,
-         target: GV
-       });
-       LV.current = {
-         userContext: VV,
-         target: GV
-       };
-       const jV = (0, kV.useRef)(0),
-         RV = (0, kV.useCallback)(((VV, GV) => {
-           const FV = () => LV.current.userContext === VV && LV.current.target === GV;
-           if (!FV()) return Promise.resolve(!1);
-           const kV = ++jV.current;
-           return MV(null), iV.e.getFriendsFeed(VV, GV === KV ? null : GV).then((iV => {
- ... (23 more removed lines; see GitHub link above)
+     function Pi(ii) {
+       let {
+         subscription: ui,
+         reload: Ui
+       } = ii;
+       const ei = Si(vi(ui) && (0, mi.storeChangesPlansHere)() ? ui.actions.changeTo : null);
+       return null === ui || 0 === ei.length ? null : {
+         subscription: ui,
+         levels: ei,
+         reload: Ui
+       }
+     }
+ 
+     function Di(ii) {
+       let {
+         subscription: ui
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L591-L608` → after: `L812-L844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L812-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L812-L844) · [Before (L591-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L591-L608)

```diff
-           picks: YV,
-           setPick: wV
-         } = (0, lV.c)(VV, GV, yV, gV, "Failed to set friends feed privacy");
-       (0, kV.useEffect)((() => {
-         if (null !== GV) return fV(), RV(VV, GV), eV
-       }), [VV, GV, RV, eV]);
-       const oV = (null === IV || void 0 === IV ? void 0 : IV.target) === GV && IV.userContext === VV ? IV : null,
-         OV = (0, kV.useMemo)((() => null !== oV && void 0 !== oV && oV.privacy ? {
-           ...oV.privacy,
-           ...YV
-         } : null), [oV, YV]);
-       let tV = "waiting";
-       return oV ? tV = "answered" : (null === XV || void 0 === XV ? void 0 : XV.target) === GV && XV.userContext === VV && (tV = "failed"), {
-         feed: null !== (FV = null === oV || void 0 === oV ? void 0 : oV.feed) && void 0 !== FV ? FV : null,
-         privacy: OV,
-         answer: tV,
- ... (2 more removed lines; see GitHub link above)
+           offer: vi,
+           purchaseUnderWay: Si,
+           notice: Pi,
+           subscribeHeld: Di,
+           mountedRef: Xi,
+           checkOut: Qi,
+           retry: zi
+         } = (0, Ii.g)(Zi, ii),
+         [Yi, di] = (0, ei.useState)(!1);
+       let si = null;
+       async function Oi(ii) {
+         if (!(0, Wi.f)() || ui) return !0;
+         di(!0);
+         const Ui = await (0, Wi.g)((0, Ri.C)(ii.cores), ii.pkg);
+         return Xi.current && di(!1), Ui && Xi.current
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L612` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L848) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L612)

```diff
-   10158: (VV, GV, FV) => {
+   10297: (ii, ui, Ui) => {
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L614` → after: `L850-L851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L850-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L850-L851) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L614)

```diff
-       c: () => fV
+       b: () => zi,
+       d: () => Yi
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L616-L617` → after: `L853-L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L853-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L853-L865) · [Before (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L616-L617)

```diff
-     var kV = FV(76),
-       iV = FV(1863);
+     var ei = Ui(80),
+       Ri = Ui(5036),
+       Wi = Ui(5028),
+       mi = Ui(159),
+       li = Ui(1397),
+       Gi = Ui(2199),
+       Ii = Ui(2696),
+       vi = Ui(5087),
+       Si = Ui(5393),
+       Pi = Ui(5397),
+       Di = Ui(5377),
+       Zi = Ui(5011),
+       Xi = Ui(5020);
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L619-L623` → after: `L867-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L867-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L867-L875) · [Before (L619-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L619-L623)

```diff
-     function lV(VV, GV, FV) {
-       const kV = {
-         ...VV
-       };
-       return kV[GV] = FV, kV
+     function Qi(ii, ui) {
+       let {
+         customerInfo: Ui
+       } = ii;
+       const ei = (0, mi.e)(Ui.entitlements, ui);
+       if (void 0 !== ei) return Object.entries(Ui.subscriptions).find((ii => {
+         let [, ui] = ii;
+         return ui.productId === ei.productId && ui.store === ei.store && !(0, Ri.g)(ui.status)
+       }))
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L626-L657` → after: `L878-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L878-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L878-L904) · [Before (L626-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L626-L657)

```diff
-     function fV(VV, GV, FV, fV, KV) {
-       const [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(GV);
-       dV !== GV && (XV(GV), IV(null));
-       const MV = (0, kV.useRef)({}),
-         LV = (0, kV.useRef)(0),
-         jV = (0, kV.useRef)(null),
-         RV = (0, kV.useRef)({}),
-         eV = (0, kV.useRef)(!0);
-       (0, kV.useEffect)((() => (eV.current = !0, () => {
-         eV.current = !1
-       })), []);
-       const gV = (0, kV.useCallback)(((VV, GV, FV) => {
-           IV((kV => {
-             const iV = (null === kV || void 0 === kV ? void 0 : kV.userContext) === VV ? kV.bySection : {};
-             return {
-               userContext: VV,
- ... (16 more removed lines; see GitHub link above)
+     function zi(ii) {
+       var ui;
+       return null !== (ui = ii.pendingProductId) && void 0 !== ui ? ui : ii.productId
+     }
+ 
+     function Yi(ii, ui) {
+       var Ui;
+       const {
+         userContext: Ri
+       } = (0, li.d)(), Yi = (0, Ii.usePurchasesAllowed)(), di = ui && Yi, si = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.placementId) && void 0 !== Ui ? Ui : null, Oi = (0, ei.useRef)(ii);
+       Oi.current = ii;
+       const [ti, Ti] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)(!1), [ri, ki] = (0, ei.useState)(!1), [ji, ni] = (0, ei.useState)(null), [Vi, Hi] = (0, ei.useState)(0);
+       (0, ei.useEffect)((() => {
+         if (!di) return;
+         let ii = !1;
+         const ui = () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L659-L674` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L906) · [Before (L659-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L659-L674)

```diff
-             if (console.error(KV, GV, FV), dV()) {
-               if (eV.current) {
-                 gV(VV, GV, (() => {
-                   var FV;
-                   return (null === (FV = jV.current) || void 0 === FV ? void 0 : FV.userContext) === VV ? jV.current.bySection[GV] : void 0
-                 })());
-                 const kV = null === FV || void 0 === FV ? void 0 : FV.errorMessageForUser;
-                 iV.NotificationProvider.showAlertPopup({
-                   title: null !== kV && void 0 !== kV ? kV : "general:error",
-                   confirmText: "general:ok"
-                 })
-               }
-               fV(GV).then((FV => {
-                 FV && eV.current && dV() && gV(VV, GV, void 0)
-               }))
-             }
+             console.error("Billing: loading the player's subscriptions failed:", ui), ii || gi(!0)
```

#### 52. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L676` → after: `L908-L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L908-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L908-L931) · [Before (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L676)

```diff
-         }), [VV, FV, fV, KV, gV]);
+         };
+         ui();
+         const Ui = Gi.b.addRefetchListener("billing", ui);
+         return () => {
+           ii = !0, Ui()
+         }
+       }), [di, Ri, si, Vi]);
+       const Ei = di && null !== ii && null !== ti && ti.for === Ri,
+         fi = Ei ? function(ii, ui, Ui, ei) {
+           var Ri, li;
+           const Gi = (0, Di.b)(ii.customerInfo, ui, ei),
+             vi = null === Gi ? void 0 : Qi(ii, ui);
+           if (null === Gi || void 0 === vi) return null;
+           const [Pi, Zi] = vi, Xi = (0, Ii.getBillingStore)(), Yi = (0, Ii.getBillingSurface)(), di = zi(Zi), si = Zi.store === Xi && null !== (Ri = Ui.find((ii => ii.productId === di))) && void 0 !== Ri ? Ri : null;
+           return {
+             key: Pi,
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L678-L683` → after: `L933-L976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L933-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L933-L976) · [Before (L678-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L678-L683)

```diff
-         picks: (0, kV.useMemo)((() => {
-           const GV = {},
-             FV = (null === yV || void 0 === yV ? void 0 : yV.userContext) === VV ? yV.bySection : {};
-           for (const VV of Object.keys(FV)) {
-             const kV = FV[VV];
-             void 0 !== kV && (GV[VV] = kV)
+         subscription: fi,
+         loaded: Ei,
+         loading: di && null !== ii && !Ei && !Ni,
+         loadFailed: Ni,
+         busy: ri,
+         errorKey: ji,
+         change: async function(ii, ui) {
+           if (null === fi || ri || (0, Pi.b)(Ri)) return !1;
+           if (void 0 !== ui && !await ui()) return !1;
+           ki(!0), ni(null);
+           try {
+             const ui = await
+             function(ii, ui) {
+               const Ui = (0, Xi.getBillingClient)();
+               switch (ui) {
+                 case "cancel":
+ ... (28 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L685-L687` → after: `L978-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L978-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L978-L981) · [Before (L685-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L685-L687)

```diff
-           return GV
-         }), [yV, VV]),
-         setPick: YV
+         },
+         reload: function() {
+           gi(!1), Hi((ii => ii + 1))
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L691` → after: `L985-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L985-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L985-L1002) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L691)

```diff
-   10145: (VV, GV, FV) => {
+   10283: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       let Ui = function(ii) {
+         let ui = 0;
+         for (const {
+             cores: Ui
+           }
+           of ii) ui += Ui;
+         return ui
+       }(ii);
+       const ei = [],
+         Ri = [...ii].sort(((ii, ui) => ui.startedAt - ii.startedAt));
+       for (const Wi of Ri) {
+         if (Ui <= ui) break;
+         ei.push(Wi), Ui -= Wi.cores
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L693-L699` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1004-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L1004-L1005) · [Before (L693-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/184.js#L693-L699)

```diff
-       e: () => kV,
-       i: () => iV,
-       m: () => lV
-     });
-     const kV = 50,
-       iV = ["gameAndTime", "gameOnly", "hidden"],
-       lV = ["shown", "hidden"]
+       d: () => ei
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   43859: (VV, GV, FV) => {
+   38919: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L35` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L6-L11) · [Before (L6-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/185.js#L6-L35)

```diff
-       FeedRowAchievements: () => pV,
-       FriendsFeedList: () => JV,
-       default: () => CV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(169),
-       KV = FV(797),
-       yV = FV(4503),
-       IV = FV(2076),
-       dV = FV(1565),
-       XV = FV(5171),
-       MV = FV(1649),
-       LV = FV(4254),
-       jV = FV(2991),
- ... (14 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => li
+     });
+     var ei = Ui(22),
+       Ri = Ui(5011),
+       Wi = Ui(2375),
+       mi = Ui(10318);
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L38-L48` → after: `L14-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L14-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L14-L170) · [Before (L38-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/185.js#L38-L48)

```diff
-       let {
-         entry: GV,
-         achievements: FV,
-         listed: kV
-       } = VV;
-       const iV = kV ? void 0 : TV(GV, FV)[0],
-         lV = void 0 !== iV && !0 === (null === FV || void 0 === FV ? void 0 : FV.hasFriendsFeedAchievementIcon(iV)) ? iV : void 0;
-       if (void 0 !== lV && FV) return (0, OV.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, OV.jsx)(FV.FriendsFeedAchievementIcon, {
-           achievementKey: lV
+       let ui = !1;
+       (0, Wi.d)((() => {
+         (0, Ri.i)();
+         (ui || void 0 === ii ? "landingPage" === ei.c.get("gameState") : ii) && (0, mi.b)()
+       })), ui = !0
+     }
+   },
+   10318: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Zi,
+       c: () => zi,
+       g: () => Qi
+     });
+     var ei = Ui(80),
+       Ri = Ui(2735),
+       Wi = Ui(2696),
+ ... (141 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L50-L57` → after: `L172-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L172-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L172-L206) · [Before (L50-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/185.js#L50-L57)

```diff
-       });
-       const fV = "played" === GV.ffKind && null !== GV.ffMinutes ? "stopwatch" : YV.f[GV.ffKind];
-       return (0, OV.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${GV.ffKind}`,
-         children: (0, OV.jsx)(eV.e, {
-           name: fV
-         })
-       })
+       }
+     }
+     const vi = new Ii;
+ 
+     function Si() {
+       const {
+         userContext: ii
+       } = (0, li.d)();
+       (0, ei.useEffect)((() => vi.refetchWhileShown()), []);
+       const ui = (0, Ri.i)(vi, !0);
+       return ui.accountId === ii.whamm ? ui : {
+         ...ui,
+         data: null
+       }
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L61-L199` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L210-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L210-L221) · [Before (L61-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/185.js#L61-L199)

```diff
-       let {
-         entry: GV,
-         achievements: FV,
-         beyondNamed: iV
-       } = VV;
-       const {
-         t: lV
-       } = (0, dV.D)(), [fV, KV] = (0, kV.useState)(!1), yV = (0, kV.useRef)(null), IV = TV(GV, FV);
-       if ((0, kV.useEffect)((() => {
-           var VV;
-           fV && (null === (VV = yV.current) || void 0 === VV || VV.focus())
-         }), [fV]), "achievements" !== GV.ffKind || !FV || 0 === IV.length) return null;
-       if (1 === IV.length) return (0, OV.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: FV.getFriendsFeedAchievementDescription(IV[0])
-       });
- ... (123 more removed lines; see GitHub link above)
+       return ii.flatMap((ii => {
+         const ui = (0, ei.E)(ii.productId);
+         return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
+           cores: ui,
+           pkg: ii
+         }]
+       })).sort(((ii, ui) => ii.cores - ui.cores))
+     }
+     const li = {
+       entitlementId: ei.A,
+       placementId: ei.I
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L202-L317` → after: `L224-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L224-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L224-L250) · [Before (L202-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/185.js#L202-L317)

```diff
-       var GV;
-       let {
-         player: FV,
-         isYou: kV
-       } = VV;
-       const iV = (0, OV.jsx)(LV.d, {
-         cosmetics: null !== (GV = null === FV || void 0 === FV ? void 0 : FV.ffCosmetics) && void 0 !== GV ? GV : {}
-       });
-       return kV || !FV ? (0, OV.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowHead",
-         children: iV
-       }) : (0, OV.jsx)(RV.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedRowHead",
-         to: (0, KV.h)({
-           urlId: FV.ffUrlId,
-           name: FV.ffName
- ... (100 more removed lines; see GitHub link above)
+       return ii.flatMap((ii => {
+         const ui = (0, ei.E)(ii);
+         return null === ui ? (console.warn(`Billing: a MemberCore subscription can change to ${ii}, which is no MemberCore plan`), []) : [ui]
+       }))
+     }
+ 
+     function Ii(ii, ui) {
+       return ii.filter((ii => ui.includes(ii.cores)))
+     }
+ 
+     function vi(ii, ui, Ui) {
+       if (null === ii) return new Map;
+       let ei = [];
+       return ii.date.renews ? null !== ui && (ei = (0, Ri.d)(Ui, ui)) : ei = Ui, new Map(ei.map((ui => {
+         let {
+           delegationId: Ui
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L319-L632` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L252-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L252-L259) · [Before (L319-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/185.js#L319-L632)

```diff
-         }), []), VV
-       }(), LV = GV.fetchedAt, jV = (0, kV.useMemo)((() => ({
-         bloxdGame: VV => function(VV, GV) {
-           const FV = (0, wV.t)(GV),
-             kV = (0, wV.d)(VV, FV);
-           return null === kV ? null : {
-             name: kV,
-             path: "classic_worlds" === FV ? null : (0, IV.x)(FV)
-           }
-         }(fV, VV),
-         customGamePath: IV.i,
-         achievementTitle: VV => {
-           var GV;
-           return null !== (GV = null === yV || void 0 === yV ? void 0 : yV.getFriendsFeedAchievementTitle(VV)) && void 0 !== GV ? GV : null
-         },
-         formatMinutes: XV.c
- ... (298 more removed lines; see GitHub link above)
+           of ii) ui += Ui;
+         return ui
+       }(ii);
+       const ei = [],
+         Ri = [...ii].sort(((ii, ui) => ui.startedAt - ii.startedAt));
+       for (const Wi of Ri) {
+         if (Ui <= ui) break;
+         ei.push(Wi), Ui -= Wi.cores
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L636-L680` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L263-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L263-L265) · [Before (L636-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/185.js#L636-L680)

```diff
- 
-     function YV(VV) {
-       const GV = [],
-         FV = new Map;
-       for (const kV of function(VV) {
-           return VV.map((VV => {
-             if ("streakMilestone" !== VV.ffKind && "streakLost" !== VV.ffKind || VV.ffAt % iV.f !== iV.f - 1) return VV;
-             const GV = new Date(VV.ffAt),
-               FV = new Date(GV.getUTCFullYear(), GV.getUTCMonth(), GV.getUTCDate(), 12).getTime();
-             return {
-               ...VV,
-               ffAt: Math.min(VV.ffAt, FV)
-             }
-           })).sort(((VV, GV) => GV.ffAt - VV.ffAt))
-         }(VV)) {
-         const VV = RV(kV),
- ... (29 more removed lines; see GitHub link above)
+     Ui.d(ui, {
+       d: () => ei
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L4)

```diff
-   10165: (VV, GV, FV) => {
+   10353: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L27` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L8-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L8-L41) · [Before (L8-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L8-L27)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(2645),
-       fV = FV(1422),
-       KV = FV(1565),
-       yV = FV(1897),
-       IV = FV(1988),
-       dV = FV(2043),
-       XV = FV(1979),
-       MV = FV(1472),
-       LV = FV(4987),
-       jV = FV(10169),
-       RV = FV(10269),
-       eV = FV(7641),
-       gV = FV(10278),
-       YV = FV(10254),
- ... (4 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(778),
+       mi = Ui(2616),
+       li = Ui(1329),
+       Gi = Ui(7820),
+       Ii = Ui(1470),
+       vi = Ui(1845),
+       Si = Ui(1956),
+       Pi = Ui(2013),
+       Di = Ui(1939),
+       Zi = Ui(7315),
+       Xi = Ui(1397),
+       Qi = Ui(1320),
+       zi = Ui.n(Qi),
+       Yi = Ui(1569),
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L30-L32` → after: `L44-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L44-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L44-L117) · [Before (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L30-L32)

```diff
-       } = (0, KV.D)(), FV = (0, dV.useNavigatePreserveSearch)(), oV = (0, iV.o)(), {
-         urlId: OV = ""
-       } = (0, iV.r)(), {
+       } = (0, Ii.H)(), [Wi, mi] = (0, ei.useState)(!1), li = (0, ei.useRef)(null), Gi = (0, ei.useRef)(null), Si = (0, ei.useCallback)((() => {
+         mi(!1)
+       }), []);
+       (0, si.b)(li, Si), (0, Yi.q)("popup", Gi, Si, Wi), (0, ei.useEffect)((() => {
+         if (!Wi) return;
+         const ii = ii => {
+           "Escape" === ii.key && (ii.stopPropagation(), Si())
+         };
+         return window.addEventListener("keydown", ii, !0), () => {
+           window.removeEventListener("keydown", ii, !0)
+         }
+       }), [Wi, Si]);
+       return (0, ti.jsxs)("div", {
+         ref: li,
+         className: "FriendsFeedFilter",
+         onClick: ii => {
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L35-L37` → after: `L120-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L120-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L120-L124) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L35-L37)

```diff
-       } = (0, MV.e)(), [AV, TV] = (0, kV.useState)({
-         status: "loading"
-       }), [cV, pV] = (0, kV.useState)(0), [aV] = (0, kV.useState)(Date.now);
+       } = (0, Xi.d)(), {
+         feed: Yi,
+         answer: di,
+         refetch: si
+       } = (0, ri.k)(Qi, zi ? null : ri.h), [Oi, Ti] = (0, ei.useState)(ki);
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L41` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L128) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L41)

```diff
-         }), fV.f.close({
+         }), li.h.close({
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L44-L74` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L131-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L131-L135) · [Before (L44-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L44-L74)

```diff
-       }), [oV.key]), (0, kV.useEffect)((() => {
-         if (qV) return;
-         let VV = !1;
-         return TV({
-           status: "loading"
-         }), LV.e.get(tV, {
-           urlId: OV
-         }).then((GV => {
-           VV || TV({
-             status: "loaded",
-             profile: GV
-           })
-         }), (GV => {
-           console.warn("Failed to load the profile of a Match history page", GV), VV || TV({
-             status: "failed"
-           })
- ... (15 more removed lines; see GitHub link above)
+       }), [Ui.key]);
+       const qi = (0, Wi.k)({
+           name: Qi.getPlayerName()
+         }),
+         ji = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L77-L133` → after: `L138-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L138-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L138-L146) · [Before (L77-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L77-L133)

```diff
-         },
-         children: ["failed" === AV.status && (0, wV.jsxs)(RV.b, {
-           children: [(0, wV.jsx)(yV.e, {
-             name: "face-dizzy"
-           }), (0, wV.jsx)("div", {
-             children: GV("matchHistory:loadFailed")
-           }), (0, wV.jsx)(XV.d, {
-             onClick: () => {
-               pV(cV + 1)
-             },
-             children: GV("general:tryAgain")
-           })]
-         }), "failed" !== AV.status && (null === mV || null === CV) && (0, wV.jsx)(RV.b, {
-           children: (0, wV.jsx)(IV.c, {})
-         }), null !== mV && null !== CV && (0, wV.jsx)(YV.c, {
-           texts: (0, jV.d)(GV, mV, DV),
- ... (41 more removed lines; see GitHub link above)
+         };
+       (0, Zi.d)(ji);
+       const ni = "answered" === di && (null === Yi || 0 === Yi.entries.length);
+       return (0, ei.useEffect)((() => {
+         ni && ui(qi, {
+           replace: !0
+         })
+       }), [ni, ui, qi]), (0, ti.jsxs)("div", {
+         className: "FriendsFeedPage",
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L135` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L148) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L135)

```diff
-           className: "MatchListPageBackground",
+           className: "FriendsFeedPageBackground",
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L137` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L150) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L137)

```diff
-             className: "MatchListPageBackgroundTexture",
+             className: "FriendsFeedPageBackgroundTexture",
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L139` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L152) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L139)

```diff
-               backgroundImage: `url(${kV})`
+               backgroundImage: `url(${Gi})`
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L143-L144` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L156-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L156-L157) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L143-L144)

```diff
-           className: "MatchListPageHeader",
-           children: (0, KV.jsx)(lV.c, {
+           className: "FriendsFeedPageHeader",
+           children: (0, ti.jsx)(Di.b, {
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L149-L154` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L162-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L162-L170) · [Before (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L149-L154)

```diff
-           className: "MatchListPageBody",
-           children: [(0, KV.jsxs)("h1", {
-             className: "MatchListPageTitle FullyFancyText",
-             children: [GV, null !== FV && (0, KV.jsx)("span", {
-               className: "MatchListPageOwner SmallTextLight",
-               children: FV
+           className: "FriendsFeedPageBody",
+           children: [(0, ti.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, ti.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: ii("friendsFeed:title")
+             }), Yi && Yi.entries.length > 0 && (0, ti.jsx)(gi, {
+               hidden: Oi,
+               setHidden: Ti
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L156` → after: `L172-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L172-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L172-L190) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L156)

```diff
-           }), IV]
+           }), "failed" === di && (0, ti.jsxs)("div", {
+             className: "FriendsFeedPageMessage",
+             children: [(0, ti.jsx)(vi.e, {
+               name: "face-dizzy"
+             }), (0, ti.jsx)("div", {
+               children: ii("friendsFeed:loadFailed")
+             }), (0, ti.jsx)(Di.e, {
+               onClick: () => {
+                 si()
+               },
+               children: ii("general:tryAgain")
+             })]
+           }), "waiting" === di && (0, ti.jsx)("div", {
+             className: "FriendsFeedPageMessage",
+             children: (0, ti.jsx)(Si.e, {})
+           }), Yi && Yi.entries.length > 0 && (0, ti.jsx)(Vi, {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L163` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L197-L198) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L163)

```diff
-         children: GV
+         feed: ui,
+         hiddenKinds: Ui
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L165-L167` → after: `L200-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L200-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L200-L212) · [Before (L165-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/186.js#L165-L167)

```diff
-       return (0, KV.jsx)("div", {
-         className: "MatchListPageMessage",
-         children: GV
+       const {
+         t: Ri
+       } = (0, Ii.H)(), Wi = (0, ei.useMemo)((() => (0, Oi.r)(ui.entries)), [ui]), mi = (0, ei.useMemo)((() => Wi.filter((ii => !Ui.has(ii.ffKind)))), [Wi, Ui]);
+       return 0 === mi.length ? (0, ti.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: Ri("friendsFeed:filteredEmpty")
+       }) : (0, ti.jsx)(ei.Suspense, {
+         fallback: (0, ti.jsx)(Si.e, {}),
+         children: (0, ti.jsx)(ji, {
+           feed: ui,
+           entries: mi,
+           expanded: !0
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L4-L7)

```diff
-   10169: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => pV,
-       h: () => aV
+   43839: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       FeedRowAchievements: () => ki,
+       FriendsFeedList: () => Ni,
+       default: () => Ei
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L9-L14` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L10-L11) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L9-L14)

```diff
-     FV(10176);
-     var kV = FV(76),
-       iV = FV(1565),
-       lV = FV(1863),
-       fV = FV(1683),
-       KV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L16-L28` → after: `L13-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L13-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L13-L64) · [Before (L16-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L16-L28)

```diff
-       IV = FV(1979),
-       dV = FV(1897),
-       XV = FV(1988),
-       MV = FV(10184),
-       LV = FV(10200),
-       jV = FV(10237),
-       RV = FV(10242),
-       eV = FV(1878),
-       gV = FV(1444);
- 
-     function YV(VV) {
-       let {
-         className: GV
+       mi = Ui(171),
+       li = Ui(778),
+       Gi = Ui(4733),
+       Ii = Ui(2046),
+       vi = Ui(1470),
+       Si = Ui(5438),
+       Pi = Ui(1557),
+       Di = Ui(4460),
+       Zi = Ui(2990),
+       Xi = Ui(2013),
+       Qi = Ui(1845),
+       zi = Ui(1390),
+       Yi = Ui(10356),
+       di = Ui(3120);
+     var si = Ui(7828),
+       Oi = Ui(1366);
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L32-L81` → after: `L68-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L68-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L68-L129) · [Before (L32-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L32-L81)

```diff
-       } = (0, iV.D)();
-       return (0, gV.jsx)(eV.i, {
-         delayShow: 0,
-         tapToggles: !0,
-         tooltipInner: (0, gV.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: FV("matchHistory:potgMeaning")
-         }),
-         children: (0, gV.jsx)("button", {
-           type: "button",
-           className: yV()("PotgTerm", GV),
-           "aria-label": FV("matchHistory:potgMeaning"),
-           children: FV("matchHistory:potg")
-         })
-       })
-     }
- ... (34 more removed lines; see GitHub link above)
+       } = (0, vi.H)(), [mi, li] = (0, ei.useState)(!1), Gi = (0, ei.useRef)(null), Ii = gi(ui, Ui);
+       if ((0, ei.useEffect)((() => {
+           var ii;
+           mi && (null === (ii = Gi.current) || void 0 === ii || ii.focus())
+         }), [mi]), "achievements" !== ui.ffKind || !Ui || 0 === Ii.length) return null;
+       if (1 === Ii.length) return (0, Oi.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: Ui.getFriendsFeedAchievementDescription(Ii[0])
+       });
+       const Si = Ri ? Ii.slice(1) : Ii,
+         Pi = Ii.length - Si.length,
+         Di = Ri ? 1 / 0 : Yi.c,
+         {
+           listed: Zi,
+           more: Xi,
+           canOpen: zi
+ ... (46 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L83-L140` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L131-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L131-L136) · [Before (L83-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L83-L140)

```diff
-         now: fV,
-         goTo: KV
-       } = VV;
-       const {
-         t: yV
-       } = (0, iV.D)(), [dV, MV] = (0, kV.useState)({
-         status: "loading"
-       }), [LV, RV] = (0, kV.useState)(0);
-       return (0, kV.useEffect)((() => {
-         let VV = !1;
-         return MV({
-           status: "loading"
-         }), GV.getReport(FV).then((GV => {
-           VV || MV({
-             status: "loaded",
-             view: GV
- ... (42 more removed lines; see GitHub link above)
+         player: Ui,
+         isYou: Ri,
+         names: Wi,
+         nowMs: li,
+         achievements: Gi,
+         expanded: Ii
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L145-L168` → after: `L141-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L141-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L141-L177) · [Before (L145-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L145-L168)

```diff
-       } = (0, iV.D)(), oV = (0, kV.useMemo)((() => (0, jV.k)(FV)), [FV]), [OV, tV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(null), aV = (0, jV.O)(FV.key, null !== (GV = null === lV || void 0 === lV ? void 0 : lV.savedKey) && void 0 !==  … [truncated]
-         dateStyle: "medium",
-         timeStyle: "short"
-       }), (0, jV.c)(FV.lengthMs)].join(" \xb7 "), JV = oV.advanced.length > 0, EV = (0, jV.C)(FV), uV = (0, jV.v)(FV) ? IV.h : IV.e, rV = VV => {
-         mV ? TV(!0) : KV((0, jV.F)(BV, FV.game, VV))
-       };
-       return (0, gV.jsxs)(gV.Fragment, {
-         children: [(0, gV.jsxs)("div", {
-           className: yV()("MatchReportHeader", `Result-${oV.result}`),
-           children: [(0, gV.jsxs)("div", {
-             className: "MatchReportTitle",
-             children: [(0, gV.jsx)("div", {
-               className: "MatchReportResult FullyFancyText",
-               children: eV(MV.e[oV.result])
-             }), (0, gV.jsx)("div", {
-               className: "MatchReportInfo SmallTextLight",
- ... (8 more removed lines; see GitHub link above)
+       } = (0, vi.H)(), Di = gi(ui, Gi).length, Zi = Ii && Di >= 2, [Xi, Qi] = (0, ei.useState)(!1), zi = !Zi && Di >= 2, di = (0, Yi.h)(Si, ui, Ri, Zi ? function(ii) {
+         return {
+           ...ii,
+           achievementTitle: () => null
+         }
+       }(Wi) : Wi), si = "homePage:profileTimeAgo", ti = "streakMilestone" === ui.ffKind || "streakLost" === ui.ffKind ? null : Si(si, {
+         time: (0, mi.W)((0, vi.s)(Pi.code, si), ui.ffAt, li)
+       });
+       return (0, Oi.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, Oi.jsx)(ni, {
+           player: Ui,
+           isYou: Ri
+         }), (0, Oi.jsx)(ri, {
+           entry: ui,
+           achievements: Gi,
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L170-L237` → after: `L179-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L179-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L179-L196) · [Before (L170-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L170-L237)

```diff
-               })]
-             })]
-           }), (0, gV.jsxs)("div", {
-             className: "MatchReportActions",
-             children: [(0, gV.jsxs)(IV.e, {
-               className: yV()("MatchReportAction", {
-                 Expired: mV
-               }),
-               onClick: () => {
-                 rV(null)
-               },
-               title: mV ? eV(DV) : void 0,
-               analyticsClick: {
-                 id: "match_history.watch",
-                 value: mV ? "expired" : FV.game
-               },
- ... (52 more removed lines; see GitHub link above)
+               }, ui) : (0, Oi.jsx)("span", {
+                 children: ii
+               }, ui)
+             }
+             return "player" === ii.ffSlot ? (0, Oi.jsx)(Vi, {
+               player: Ui,
+               isYou: Ri
+             }, ui) : (0, Oi.jsx)(Hi, {
+               game: di.game
+             }, ui)
+           }))
+         }), null !== ti && (0, Oi.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowTime",
+           children: ti
+         }), (Ii || zi && Xi) && (0, Oi.jsx)(ki, {
+           entry: ui,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L240-L287` → after: `L199-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L199-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L199-L228) · [Before (L240-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L240-L287)

```diff
-     }
- 
-     function qV(VV) {
-       let {
-         saver: GV,
-         matchKey: FV,
-         game: lV,
-         saved: fV,
-         onNote: KV
-       } = VV;
-       const yV = function(VV, GV, FV) {
-         const {
-           t: lV
-         } = (0, iV.D)(), [fV, KV] = (0, kV.useState)(FV ? "saved" : "idle");
-         (0, kV.useEffect)((() => {
-           KV(FV ? "saved" : "idle")
- ... (32 more removed lines; see GitHub link above)
+     }));
+ 
+     function ni(ii) {
+       var ui;
+       let {
+         player: Ui,
+         isYou: ei
+       } = ii;
+       const Ri = (0, Oi.jsx)(Di.b, {
+         cosmetics: null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.ffCosmetics) && void 0 !== ui ? ui : {}
+       });
+       return ei || !Ui ? (0, Oi.jsx)("span", {
+         className: "PlayerProfileFriendsFeedRowHead",
+         children: Ri
+       }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedRowHead",
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L291-L327` → after: `L232-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L232-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L232-L240) · [Before (L291-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L291-L327)

```diff
-       } = (0, iV.D)(), [MV, LV] = (0, kV.useState)("match" === KV.kind ? KV.entry : null), [jV] = (0, kV.useState)(Date.now), RV = "list" === KV.kind, eV = (0, kV.useRef)(null), YV = (0, kV.useRef)(0);
-       (0, kV.useLayoutEffect)((() => {
-         null !== eV.current && (eV.current.scrollTop = null === MV ? YV.current : 0)
-       }), [MV]), dV.current = () => !(!RV || null === MV) && (LV(null), !0);
-       return (0, gV.jsxs)("div", {
-         ref: eV,
-         className: "MatchHistoryOverlay",
-         children: [RV && (0, gV.jsxs)("div", {
-           className: "MatchHistoryOverlayList",
-           hidden: null !== MV,
-           children: [(0, gV.jsx)(fV.d, {
-             children: XV("matchHistory:title")
-           }), (0, gV.jsx)(AV.c, {
-             texts: pV(XV, GV, FV),
-             source: lV,
-             now: jV,
- ... (21 more removed lines; see GitHub link above)
+       } = (0, vi.H)();
+       return Ui || !ui ? (0, Oi.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: Ui ? ei("friendsFeed:you") : "?"
+       }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, li.k)({
+           urlId: ui.ffUrlId,
+           name: ui.ffName
```

#### 10. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L329-L376` → after: `L242-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L242-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L242-L303) · [Before (L329-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L329-L376)

```diff
-         empty: VV(FV ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
-       }
-     }
- 
-     function aV(VV) {
-       const GV = {
-         current: () => !1
-       };
-       let FV = () => {};
-       const kV = () => {
-         GV.current() || FV()
-       };
-       lV.NotificationProvider.showCustomPopup({
-         body: kV => (FV = kV, (0, gV.jsx)(cV, {
-           ...VV,
-           close: kV,
- ... (32 more removed lines; see GitHub link above)
+         children: ui.ffName
+       })
+     }
+ 
+     function Hi(ii) {
+       let {
+         game: ui
+       } = ii;
+       return ui ? null === ui.path ? (0, Oi.jsx)("span", {
+         className: "PlayerProfileFriendsFeedGame",
+         children: ui.name
+       }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
+         to: ui.path,
+         children: ui.name
+       }) : null
+ ... (46 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L381-L388` → after: `L308-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L308-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L308-L332) · [Before (L381-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L381-L388)

```diff
-       } = (0, lV.D)(), eV = (0, XV.T)(iV, (0, MV.n)()), gV = (0, XV.g)(eV), YV = (0, lV.p)(RV.code, "homePage:profileTimeAgo"), wV = (0, XV.y)(eV.game), oV = [null === wV ? eV.game : jV(wV), jV("homePage:profileTimeAgo", {
-         time: (0, XV.G)(YV, eV.endedAt, KV)
-       }), (0, XV.c)(eV.lengthMs)].join(" \xb7 ");
-       return (0, LV.jsxs)("button", {
-         type: "button",
-         className: IV()("MatchHistoryRow", `Result-${null!==(GV=gV.result)&&void 0!==GV?GV:"none"}`),
-         onClick: () => {
-           yV(eV)
+       } = (0, vi.H)(), Gi = function() {
+         const [ii, ui] = (0, ei.useState)(null);
+         return (0, ei.useEffect)((() => {
+           let ii = !1;
+           return null === qi || void 0 === qi || qi().then((Ui => {
+             ii || ui(Ui)
+           })).catch((ii => {
+             console.error("Failed to load achievement titles", ii)
+           })), () => {
+             ii = !0
+           }
+         }), []), ii
+       }(), Di = ui.fetchedAt, Zi = (0, ei.useMemo)((() => ({
+         bloxdGame: ii => function(ii, ui) {
+           const Ui = (0, di.q)(ui),
+             ei = (0, di.c)(ii, Ui);
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L390-L392` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L334-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L334-L340) · [Before (L390-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L390-L392)

```diff
-         ...(0, fV.getAnalyticsClickAttributes)({
-           id: "profile.match_history_open",
-           value: eV.game
+         formatMinutes: Si.c
+       })), [li.code, Gi]), Xi = ui.viewerName.toLowerCase(), Qi = (0, Yi.p)(Ui), si = (0, vi.s)(li.code, "friendsFeed:today"), ti = (0, zi.y)();
+       return (0, Oi.jsx)(Pi.e, {
+         level: 2,
+         surface: "panel",
+         className: Wi()("PlayerProfileFriendsFeedList", {
+           PlayerProfileFriendsFeedListPortrait: ti
```

#### 13. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L394-L404` → after: `L342-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L342-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L342-L452) · [Before (L394-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L394-L404)

```diff
-         children: [(0, LV.jsxs)("span", {
-           className: "MatchHistoryRowMain",
-           children: [(0, LV.jsxs)("span", {
-             className: "MatchHistoryRowTop",
-             children: [null !== gV.resultKey && (0, LV.jsx)("span", {
-               className: "MatchHistoryRowResult",
-               children: jV(gV.resultKey)
-             }), null !== gV.place && (0, LV.jsx)("span", {
-               className: "MatchHistoryRowPlace",
-               children: jV("matchHistory:place", {
-                 place: gV.place
+         children: Qi.map((ii => (0, Oi.jsxs)("div", {
+           className: "PlayerProfileFriendsFeedDay",
+           children: [(0, Oi.jsx)("div", {
+             className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
+             children: (0, Yi.f)(mi, si, ii.dayStart, Di)
+           }), (0, Oi.jsx)("ul", {
+             className: "PlayerProfileFriendsFeedRows",
+             children: ii.entries.map(((ii, Ui) => {
+               const ei = ui.players[ii.ffPlayer];
+               return (0, Oi.jsx)(ji, {
+                 entry: ii,
+                 player: ei,
+                 isYou: (null === ei || void 0 === ei ? void 0 : ei.ffName.toLowerCase()) === Xi,
+                 names: Zi,
+                 nowMs: Di,
+                 achievements: Gi,
+ ... (95 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L406-L499` → after: `L454-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L454-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L454-L562) · [Before (L406-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L406-L499)

```diff
-             }), null !== gV.teamColour && (0, LV.jsx)("span", {
-               className: "MatchHistoryRowTeam",
-               style: {
-                 "--teamColour": gV.teamColour
-               },
-               title: null !== (FV = gV.teamName) && void 0 !== FV ? FV : void 0,
-               children: (0, LV.jsx)("span", {
-                 className: "VisuallyHidden",
-                 children: jV("matchHistory:teamName", {
-                   team: gV.teamName
-                 })
-               })
-             }), null !== gV.award && (0, LV.jsx)("span", {
-               className: IV()("PostMatchTag", `Tag-${gV.award}`),
-               children: jV("mvp" === gV.award ? "postMatch:mvp" : "postMatch:svp")
-             }), gV.potg && (0, LV.jsxs)("span", {
- ... (78 more removed lines; see GitHub link above)
+             }
+             return ui.sort(((ii, ui) => {
+               var Ui, ei;
+               return (null !== (Ui = ui.minutes) && void 0 !== Ui ? Ui : -1) - (null !== (ei = ii.minutes) && void 0 !== ei ? ei : -1)
+             }))
+           }((null !== (Ri = ui.ffPlays) && void 0 !== Ri ? Ri : [ui]).map((ui => ({
+             game: Ii(ii, ui, ei),
+             minutes: ui.ffMinutes
+           }))));
+           if (Ui.length >= 2) {
+             const ii = Ui.map((ii => {
+               let {
+                 game: ui,
+                 minutes: Ui
+               } = ii;
+               return {
+ ... (93 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L501-L506` → after: `L564-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L564-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L564-L622) · [Before (L501-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L501-L506)

```diff
-         }), (GV => {
-           console.warn(`Failed to load ${FV}`, GV), VV || YV({
-             status: "failed"
-           })
-         })), () => {
-           VV = !0
+         }(ii, null !== (ei = ui.games) && void 0 !== ei ? ei : []) : [{
+           ffSlot: Ui.ffSlotName
+         }];
+         var ei
+       })).filter((ii => !("ffText" in ii) || "" !== ii.ffText))
+     }
+ 
+     function Di(ii) {
+       const ui = new Date(ii);
+       return ui.setHours(0, 0, 0, 0), ui.getTime()
+     }
+ 
+     function Zi(ii) {
+       const ui = ii.ffPlayed;
+       return "ffGame" in ui || null !== ui.ffSchematicId ? "ffGame" in ui ? `g${ui.ffGame}` : `c${ui.ffSchematicId}` : null
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L508-L568` → after: `L624-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L624-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L624-L627) · [Before (L508-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L508-L568)

```diff
-       }), [IV, wV, FV]);
-       const qV = "loaded" === eV.status ? eV.page : null;
-       return (0, LV.jsxs)("div", {
-         className: `ProfileMatchList ${GV}`,
-         children: [(0, LV.jsx)("div", {
-           className: "ProfileMatchListTitle SmallTextBold",
-           children: FV
-         }), !0 === (null === qV || void 0 === qV ? void 0 : qV.hidden) && (0, LV.jsx)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: yV.hidden
-         }), null !== qV && !qV.hidden && 0 === qV.entries.length && (0, LV.jsx)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: yV.empty
-         }), "failed" === eV.status && (0, LV.jsxs)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: [RV("matchHistory:loadFailed"), (0, LV.jsx)(KV.e, {
- ... (45 more removed lines; see GitHub link above)
+       }
+       if ("achievements" === ii.ffKind && "achievements" === ui.ffKind) {
+         const Ui = Array.from(new Set([...ii.ffKeys, ...ui.ffKeys])).slice(0, ei.b);
+         return {
```

#### 17. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L570-L584` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L629-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L629-L631) · [Before (L570-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L570-L584)

```diff
-           status: "loading"
-         }))), FV.getPage(MV.cursor, iV.e).then((GV => {
-           VV || XV((VV => ({
-             entries: null === MV.cursor ? GV.entries : [...VV.entries, ...GV.entries],
-             cursor: GV.cursor,
-             status: "loaded",
-             hidden: GV.hidden
-           })))
-         }), (() => {
-           VV || XV((VV => ({
-             ...VV,
-             status: "failed"
-           })))
-         })), () => {
-           VV = !0
+           ffAt: Math.max(ii.ffAt, ui.ffAt),
+           ffKeys: Ui,
+           ffCount: ii.ffCount + ui.ffCount
```

#### 18. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L586-L637` → after: `L633-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L633-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L633-L678) · [Before (L586-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/187.js#L586-L637)

```diff
-       }), [FV, MV]), (0, LV.jsxs)("div", {
-         className: "MatchListPaged",
-         children: [dV.hidden && (0, LV.jsx)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: GV.hidden
-         }), !dV.hidden && "loaded" === dV.status && 0 === dV.entries.length && (0, LV.jsx)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: GV.empty
-         }), (0, LV.jsxs)("div", {
-           className: "MatchHistoryRows",
-           children: [dV.entries.map((VV => (0, LV.jsx)(jV, {
-             entry: VV,
-             now: fV,
-             onOpen: yV
-           }, VV.key))), "loading" === dV.status && (0, LV.jsx)(gV, {
-             count: 0 === dV.entries.length ? 5 : 2
- ... (36 more removed lines; see GitHub link above)
+       }
+       return ii
+     }
+ 
+     function Yi(ii) {
+       const ui = [],
+         Ui = new Map;
+       for (const ei of function(ii) {
+           return ii.map((ii => {
+             if ("streakMilestone" !== ii.ffKind && "streakLost" !== ii.ffKind || ii.ffAt % Ri.f !== Ri.f - 1) return ii;
+             const ui = new Date(ii.ffAt),
+               Ui = new Date(ui.getUTCFullYear(), ui.getUTCMonth(), ui.getUTCDate(), 12).getTime();
+             return {
+               ...ii,
+               ffAt: Math.min(ii.ffAt, Ui)
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L4-L111) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/188.js#L4)

```diff
-   10278: (VV, GV, FV) => {
+   10378: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => si
+     });
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(2616),
+       mi = Ui(1329),
+       li = Ui(1470),
+       Gi = Ui(1845),
+       Ii = Ui(1956),
+       vi = Ui(2013),
+       Si = Ui(1939),
+       Pi = Ui(1397),
+       Di = Ui(5203),
+       Zi = Ui(10382),
+ ... (92 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L6-L7` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L113-L114) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/188.js#L6-L7)

```diff
-       b: () => IV,
-       d: () => KV
+       e: () => Gi,
+       c: () => Ii
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L16` → after: `L116-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L116-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L116-L120) · [Before (L9-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/188.js#L9-L16)

```diff
-     var kV = FV(2019),
-       iV = FV(10237),
-       lV = FV(10247),
-       fV = FV(10242);
-     const KV = {
-       save: fV.j,
-       remove: fV.h
-     };
+     var ei = Ui(7820),
+       Ri = Ui(1470),
+       Wi = Ui(1939),
+       mi = Ui(7315),
+       li = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L19-L234` → after: `L123-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L123-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L123-L139) · [Before (L19-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/188.js#L19-L234)

```diff
-       const GV = new Error(`Social answered with no ${VV}`);
-       return console.error(GV), GV
-     }
- 
-     function IV(VV, GV, FV) {
-       return {
-         async getPage(FV, lV) {
-           const fV = await kV.e.getMatchHistory(VV, GV, FV, lV);
-           if (!(0, iV.n)(fV)) throw yV("match history page");
-           return fV
-         },
-         async getReport(lV) {
-           const fV = await kV.e.getMatchReport(VV, lV, FV ? null : GV);
-           if (!(0, iV.s)(fV)) throw yV("match report");
-           return fV
-         },
- ... (200 more removed lines; see GitHub link above)
+       let {
+         title: ui,
+         owner: Ui,
+         goBack: Gi,
+         children: Ii
+       } = ii;
+       const {
+         t: vi
+       } = (0, Ri.H)();
+       return (0, mi.d)(Gi), (0, li.jsxs)("div", {
+         className: "MatchListPage",
+         children: [(0, li.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, li.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L236-L320` → after: `L141-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L141-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L141-L157) · [Before (L236-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/188.js#L236-L320)

```diff
-           };
-         case "notKept":
-           return {
-             saved: !1, disabled: !0, loading: !1, note: {
-               key: "matchHistory:saveNotKept"
-             }
-           };
-         case "dailyLimit":
-           return {
-             saved: !1, disabled: !0, loading: !1, note: {
-               key: "matchHistory:saveDailyLimit"
-             }
-           };
-         case "failed":
-           return {
-             saved: !1, disabled: !1, loading: !1, note: {
- ... (69 more removed lines; see GitHub link above)
+           })
+         }), (0, li.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, li.jsx)(Wi.b, {
+             onClick: Gi,
+             children: vi("general:back")
+           })
+         }), (0, li.jsxs)("div", {
+           className: "MatchListPageBody",
+           children: [(0, li.jsxs)("h1", {
+             className: "MatchListPageTitle FullyFancyText",
+             children: [ui, null !== Ui && (0, li.jsx)("span", {
+               className: "MatchListPageOwner SmallTextLight",
+               children: Ui
+             })]
+           }), Ii]
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L325-L333` → after: `L162-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L162-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L162-L167) · [Before (L325-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/188.js#L325-L333)

```diff
-       const {
-         saved: GV,
-         removed: FV,
-         version: kV
-       } = IV.get();
-       IV.set({
-         saved: GV,
-         removed: new Set(FV).add(VV),
-         version: kV + 1
+       let {
+         children: ui
+       } = ii;
+       return (0, li.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: ui
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L336-L357` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L170) · [Before (L336-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/188.js#L336-L357)

```diff
- 
-     function MV() {
-       return function(VV) {
-         const [GV, FV] = (0, lV.useState)((() => VV.get()));
-         return (0, lV.useEffect)((() => {
-           const GV = () => {
-             FV((() => VV.get()))
-           };
-           return GV(), VV.subscribe(GV)
-         }), [VV]), GV
-       }(IV)
-     }
-   },
-   10263: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => iV,
- ... (6 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L4)

```diff
-   10224: (VV, GV, FV) => {
+   10382: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L6)

```diff
-       b: () => iV
+       d: () => ki,
+       f: () => ji
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L8-L30` → after: `L9-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L9-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L9-L256) · [Before (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L8-L30)

```diff
-     var kV = FV(10231);
- 
-     function iV() {
-       return (0, kV.i)("Leave current game and play recording?")
-     }
-   },
-   10215: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => MV,
-       c: () => jV,
-       g: () => LV,
-       k: () => RV
-     });
-     var kV = FV(76),
-       iV = FV(2645),
-       lV = FV(10221),
- ... (7 more removed lines; see GitHub link above)
+     Ui(10390);
+     var ei = Ui(80),
+       Ri = Ui(1470),
+       Wi = Ui(1803),
+       mi = Ui(1590),
+       li = Ui(1320),
+       Gi = Ui.n(li),
+       Ii = Ui(1939),
+       vi = Ui(1845),
+       Si = Ui(1956),
+       Pi = Ui(10397),
+       Di = Ui(10422),
+       Zi = Ui(10480),
+       Xi = Ui(10486),
+       Qi = Ui(1815),
+       zi = Ui(1366);
+ ... (232 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L32-L110` → after: `L258-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L258-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L258-L270) · [Before (L32-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L32-L110)

```diff
-           me: GV,
-           myTeam: FV
-         } = this, kV = "me" === this.scope;
-         switch (VV.kind) {
-           case "kill":
-             return !kV || VV.killer === GV || VV.victim === GV;
-           case "death":
-             return !kV || VV.victim === GV;
-           case "bed":
-             return !kV || VV.breaker === GV || VV.team === FV;
-           case "feed":
-             return !kV || VV.actor === GV || VV.targetId === GV;
-           case "armour":
-             return !kV && !this.found.ownRecording || VV.player === GV;
-           case "upgrade":
-             return !kV && !this.found.ownRecording || VV.team === FV
- ... (63 more removed lines; see GitHub link above)
+           t: Wi
+         } = (0, Ri.H)(), [mi, li] = (0, ei.useState)(Ui ? "saved" : "idle");
+         (0, ei.useEffect)((() => {
+           li(Ui ? "saved" : "idle")
+         }), [Ui]);
+         const Gi = (0, di.h)(mi);
+         return {
+           view: Gi,
+           note: null === Gi.note ? null : Wi(Gi.note.key),
+           save: () => {
+             li("saving"), ii.save(ui).then((ii => {
+               "ok" in ii ? (li("saved"), (0, Xi.e)(ui, ii.clip.key)) : "notPlayed" === ii.error ? li("failed") : li(ii.error)
+             }))
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L114-L296` → after: `L337-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L337-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L337-L356) · [Before (L114-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L114-L296)

```diff
-       name(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
-         return VV === this.me && this.found.ownRecording ? GV : this.found.names.get(VV) || KV
-       }
-     }
-     var IV = FV(1692);
-     const dV = new class {
-       constructor(VV, GV, FV) {
-         this.scan = VV, this.replayId = GV, this.playbackMark = FV, this.listeners = new IV.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
-       }
-       async open(VV, GV) {
-         var FV, kV;
-         const iV = ++this.opens;
-         this.opening.add(iV), this.crop = null;
-         const lV = this.startScan(VV, iV);
-         try {
- ... (167 more removed lines; see GitHub link above)
+     }
+ 
+     function ji(ii) {
+       const ui = {
+         current: () => !1
+       };
+       let Ui = () => {};
+       const ei = () => {
+         ui.current() || Ui()
+       };
+       Wi.NotificationProvider.showCustomPopup({
+         body: ei => (Ui = ei, (0, zi.jsx)(ri, {
+           ...ii,
+           close: ei,
+           back: ui
+         })),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L299` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L359) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L299)

```diff
-   10200: (VV, GV, FV) => {
+   10492: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L302-L304` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L362) · [Before (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L302-L304)

```diff
-       e: () => jV,
-       g: () => RV,
-       i: () => eV
+       d: () => Xi
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L306-L326` → after: `L364-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L364-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L364-L570) · [Before (L306-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L306-L326)

```diff
-     var kV = FV(2645),
-       iV = FV(2674),
-       lV = FV(10203),
-       fV = FV(10210),
-       KV = FV(6640),
-       yV = FV(10215),
-       IV = FV(10224),
-       dV = FV(10234),
-       XV = FV(2208);
-     let MV = !1;
-     const LV = new Set;
- 
-     function jV(VV) {
-       return LV.has(VV)
-     }
-     async function RV(VV, GV) {
- ... (5 more removed lines; see GitHub link above)
+     Ui(10390);
+     var ei = Ui(80),
+       Ri = Ui(10495),
+       Wi = Ui(1470),
+       mi = Ui(1970),
+       li = Ui(1939),
+       Gi = Ui(1320),
+       Ii = Ui.n(Gi),
+       vi = Ui(1845),
+       Si = Ui(10480),
+       Pi = Ui(10486),
+       Di = Ui(1366);
+ 
+     function Zi(ii) {
+       var ui, Ui, ei;
+       let {
+ ... (191 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L328-L333` → after: `L572-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L572-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L572-L590) · [Before (L328-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L328-L333)

```diff
-       const kV = GV.followEntityId;
-       await wV(null === kV ? FV : {
-         bytes: FV.bytes,
-         source: {
-           ...FV.source,
-           followEntityId: kV
+       return (0, ei.useEffect)((() => {
+         let ii = !1;
+         return Si((ii => ({
+           ...ii,
+           status: "loading"
+         }))), Ui.getPage(Pi.cursor, Ri.e).then((ui => {
+           ii || Si((ii => ({
+             entries: null === Pi.cursor ? ui.entries : [...ii.entries, ...ui.entries],
+             cursor: ui.cursor,
+             status: "loaded",
+             hidden: ui.hidden
+           })))
+         }), (() => {
+           ii || Si((ii => ({
+             ...ii,
+             status: "failed"
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L335-L366` → after: `L592-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L592-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L592-L625) · [Before (L335-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L335-L366)

```diff
-       }, {
-         fromStart: !1
-       })
-     }
-     async function eV(VV, GV) {
-       if (!MV && gV(VV)) {
-         MV = !0;
-         try {
-           if (!await (0, IV.b)() || !gV(VV)) return;
-           const kV = await (0, lV.e)(VV).catch((GV => {
-             var FV;
-             GV instanceof Error && GV.message === fV.b.matchNotKept.text && (LV.add(VV), (null === (FV = iV.b.values.matchReplay) || void 0 === FV ? void 0 : FV.key) === VV && iV.b.apply({
-               matchReplay: null
-             }));
-             throw GV
-           }));
- ... (16 more removed lines; see GitHub link above)
+       }), [Ui, Pi]), (0, Di.jsxs)("div", {
+         className: "MatchListPaged",
+         children: [vi.hidden && (0, Di.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: ui.hidden
+         }), !vi.hidden && "loaded" === vi.status && 0 === vi.entries.length && (0, Di.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: ui.empty
+         }), (0, Di.jsxs)("div", {
+           className: "MatchHistoryRows",
+           children: [vi.entries.map((ii => (0, Di.jsx)(Zi, {
+             entry: ii,
+             now: mi,
+             onOpen: Gi
+           }, ii.key))), "loading" === vi.status && (0, Di.jsx)(zi, {
+             count: 0 === vi.entries.length ? 5 : 2
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L368-L578` → after: `L627-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L627-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L627-L644) · [Before (L368-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/189.js#L368-L578)

```diff
-           } catch (FV) {
-             throw YV() && (0, dV.h)("/"), FV
-           }
-         } finally {
-           MV = !1
-         }
-       }
-     }
- 
-     function gV(VV) {
-       var GV;
-       return (null === (GV = iV.b.values.matchReplay) || void 0 === GV ? void 0 : GV.key) === VV && YV() && !(0, KV.g)()
-     }
- 
-     function YV() {
-       const {
- ... (195 more removed lines; see GitHub link above)
+           },
+           children: Ii("matchHistory:loadMore")
+         })]
+       })
+     }
+ 
+     function zi(ii) {
+       let {
+         count: ui
+       } = ii;
+       return (0, Di.jsx)(Di.Fragment, {
+         children: Array.from({
+           length: ui
+         }, ((ii, ui) => (0, Di.jsx)("div", {
+           className: "MatchHistoryRow Placeholder",
+           "aria-hidden": !0
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L4-L6)

```diff
-   13115: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => EG
+   10507: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ii,
+       f: () => li
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L8-L32` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L9-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L9-L16) · [Before (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L8-L32)

```diff
-     var kV = FV(2054),
-       iV = FV(21),
-       lV = FV(7277),
-       fV = FV(76),
-       KV = FV(1966);
-     var yV = FV(2645),
-       IV = FV(2043),
-       dV = FV(1863),
-       XV = FV(1565),
-       MV = FV(13123),
-       LV = FV(13126),
-       jV = FV(13133),
-       RV = FV(3108),
-       eV = FV(453),
-       gV = FV(1475),
-       YV = FV(1558),
- ... (9 more removed lines; see GitHub link above)
+     var ei = Ui(1996),
+       Ri = Ui(10480),
+       Wi = Ui(10489),
+       mi = Ui(10486);
+     const li = {
+       save: mi.p,
+       remove: mi.m
+     };
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L34-L37` → after: `L18-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L18-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L18-L28) · [Before (L34-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L34-L37)

```diff
-     function aV() {
-       (0, cV.h)();
-       const VV = () => {
-           setTimeout(cV.v, 0)
+     function Gi(ii) {
+       const ui = new Error(`Social answered with no ${ii}`);
+       return console.error(ui), ui
+     }
+ 
+     function Ii(ii, ui, Ui) {
+       return {
+         async getPage(Ui, Wi) {
+           const mi = await ei.d.getMatchHistory(ii, ui, Ui, Wi);
+           if (!(0, Ri.h)(mi)) throw Gi("match history page");
+           return mi
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L39-L45` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L30-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L30-L35) · [Before (L39-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L39-L45)

```diff
-         GV = GV => {
-           (function(VV) {
-             return !/^F\d+$/.test(VV.key) && (0, pV.e)(VV)
-           })(GV) && VV()
-         };
-       return window.addEventListener("click", VV), window.addEventListener("keydown", GV), () => {
-         window.removeEventListener("click", VV), window.removeEventListener("keydown", GV)
+         async getReport(Wi) {
+           const mi = await ei.d.getMatchReport(ii, Wi, Ui ? null : ui);
+           if (!(0, Ri.q)(mi)) throw Gi("match report");
+           return mi
+         },
+         saver: Ui && (0, Wi.d)(ii.type) ? li : null
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L48-L53` → after: `L38-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L38-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L38-L63) · [Before (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L48-L53)

```diff
-     var BV = FV(6450),
-       mV = FV(7005),
-       DV = FV(6808),
-       CV = FV(6712),
-       UV = FV(6276),
-       JV = FV(3122),
+   },
+   10480: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => Vi,
+       C: () => di,
+       E: () => ti,
+       H: () => Ti,
+       I: () => Hi,
+       J: () => qi,
+       b: () => Yi,
+       e: () => Zi,
+       g: () => gi,
+       h: () => Xi,
+       k: () => Oi,
+       o: () => zi,
+       q: () => Qi,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L55-L96` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L65-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L65-L78) · [Before (L55-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L55-L96)

```diff
-       uV = FV(10203),
-       rV = FV(146),
-       ZV = FV(790),
-       WV = FV(167),
-       vV = FV(6735),
-       SV = FV(786),
-       PV = FV(2019),
-       HV = FV(1870),
-       nV = FV(13140),
-       xV = FV(6054),
-       sV = FV(1444);
- 
-     function NV() {
-       (0, fV.useEffect)((() => {
-         xV.d.skipPlayWait()
-       }), [])
- ... (26 more removed lines; see GitHub link above)
+       Gi = Ui(143),
+       Ii = Ui(10430),
+       vi = Ui(10405),
+       Si = Ui(10417);
+     const Pi = {
+         win: "matchHistory:win",
+         loss: "matchHistory:loss",
+         draw: "matchHistory:draw"
+       },
+       Di = {
+         finalKills: {
+           icon: "skull",
+           labelKey: "postMatch:finalKills",
+           shortLabelKey: "matchHistory:finalsShort"
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L98-L100` → after: `L80-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L80-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L80-L83) · [Before (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L98-L100)

```diff
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: FV
+         bedKills: {
+           icon: "bed",
+           labelKey: "postMatch:bedsBroken",
+           shortLabelKey: "matchHistory:bedsShort"
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L102-L103` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L85) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L102-L103)

```diff
-       })
-     }
+       };
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L106-L131` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L88-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L88-L99) · [Before (L106-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L106-L131)

```diff
-       let {
-         onRetry: GV,
-         onSkip: FV
-       } = VV;
-       return NV(), (0, sV.jsx)(HV.k, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: GV
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: FV
-         }
- ... (10 more removed lines; see GitHub link above)
+       const ui = null === ii.team ? void 0 : (0, ei.lb)(ii.team),
+         Ui = void 0 === ui ? null : (0, Si.e)(ui);
+       return {
+         result: ii.result,
+         resultKey: null === ii.result ? null : Pi[ii.result],
+         teamColour: Ui,
+         teamName: null === Ui ? null : ii.team,
+         place: ii.left ? null : ii.place,
+         kd: (Wi = ii.kills, mi = ii.deaths, null === Wi || null === mi ? null : {
+           kills: Wi,
+           deaths: mi,
+           ratio: 0 === mi ? 0 === Wi ? "0.00" : null : (Wi / mi).toFixed(2)
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L133-L138` → after: `L101-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L101-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L101-L114) · [Before (L133-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L133-L138)

```diff
-         iV = () => {
-           kV.tearDownNotification()
-         };
-       return null === GV || void 0 === GV || GV.addEventListener("abort", iV, {
-         once: !0
-       }), await kV.getResult(), null === GV || void 0 === GV || GV.removeEventListener("abort", iV), FV && !(null !== GV && void 0 !== GV && GV.aborted)
+         stats: ii.stats.flatMap((ii => {
+           const ui = (0, Ri.e)(Di, ii.key);
+           return void 0 === ui ? [] : [{
+             key: ii.key,
+             value: ii.value,
+             ...ui
+           }]
+         })),
+         award: ii.award,
+         potg: null !== ii.potgEntityId,
+         saved: ii.saved,
+         left: ii.left
+       };
+       var Wi, mi
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L160-L175` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L118) · [Before (L160-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L160-L175)

```diff
-       VV.setGamePackConfirm(QV), GG = VV
-     }
-     var kG = FV(1244),
-       iG = FV(6726),
-       lG = FV(6703),
-       fG = FV(2490),
-       KG = FV(13144),
-       yG = FV(2461),
-       IG = FV(13150),
-       dG = FV(3032),
-       XG = FV(13153),
-       MG = FV(6490);
-     class LG extends Error {
-       constructor() {
-         super("A later join started before matchmaking ahead could")
-       }
+       return Array.isArray(null === ii || void 0 === ii ? void 0 : ii.entries)
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L206-L211` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L122-L124) · [Before (L206-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L206-L211)

```diff
-       return RV.d.setupDiscordLobby(VV, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: VV
-       }))).catch((VV => (console.error("Failed to setup discord lobby", VV), {
-         next: "back"
-       })))
+       const ui = ii,
+         Ui = null === ui || void 0 === ui ? void 0 : ui.report;
+       return void 0 !== (null === ui || void 0 === ui ? void 0 : ui.potg) && [null === Ui || void 0 === Ui ? void 0 : Ui.players, null === Ui || void 0 === Ui ? void 0 : Ui.winnerIndices, null === Ui || void 0 === Ui ? void 0 : Ui.svpIndices, null === Ui || void 0 === Ui ? void 0 … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L215-L226` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L128) · [Before (L215-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L215-L226)

```diff
-       switch (VV.next) {
-         case "joinWithContext":
-           return mG(VV.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
-           };
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
-       }
+       return ii instanceof Wi.d && 435 === ii.httpCode && (0, mi.k)(ii.responseBody)
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L230-L232` → after: `L132-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L132-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L132-L136) · [Before (L230-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L230-L232)

```diff
-       if (null === VV || void 0 === VV || !VV.isError()) return !1;
-       const GV = VV.asError();
-       return GV.code === eV.o.REQUEST_TO_MATCHMAKING && !(0, gG.e)(GV.debugResult.error)
+       const ui = Math.max(0, Math.round(ii / 1e3)),
+         Ui = Math.floor(ui / 3600),
+         ei = Math.floor(ui % 3600 / 60),
+         Ri = String(ui % 60).padStart(2, "0");
+       return Ui > 0 ? `${Ui}:${String(ei).padStart(2,"0")}:${Ri}` : `${ei}:${Ri}`
```

#### 15. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L235-L311` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L139-L140) · [Before (L235-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L235-L311)

```diff
-     function UG(VV) {
-       return !0 === (null === VV || void 0 === VV ? void 0 : VV.isError()) && !0 === VV.asError().debugResult.serverWaitEnded
-     }
-     async function JG(VV, GV, FV, kV) {
-       const fV = (0, jG.J)(GV);
-       async function KV(VV, GV, FV, KV) {
-         if (KV.aborted) return null;
-         null === iV.e.get("gameEntrySource") && (0, iV.j)("directPlayUrl"), (0, nV.loadWasmPlay)().catch((() => {})), iV.e.set({
-           gameState: "findingLobby"
-         }), wV.i.wX("loadingScreenState", "loadingPage:findingLobby");
-         const IV = await gV.userContextManager.getCurrentUserContext();
-         IV.markTrafficCodeWanted(), IV.playerHasRank("admin") || yV.gameBridge.send("setRequestedReview", null), yV.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: GV,
-           discordContext: VV instanceof ZV.g ? VV.getSerialisableParams() : null
-         });
-         const dV = xV.d.playInputAt();
- ... (61 more removed lines; see GitHub link above)
+     function di(ii, ui, Ui) {
+       return (0, ei.W)(ii, ui, Ui)
```

#### 16. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L314-L612` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L143-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L143-L147) · [Before (L314-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L314-L612)

```diff
-     function EG() {
-       const {
-         t: VV
-       } = (0, XV.D)(), GV = (0, IV.useNavigatePreserveSearch)(), FV = (0, kV.o)(), RV = (0, kV.r)(), YV = (0, fV.useRef)({
-         t: VV,
-         navigate: GV
-       });
-       YV.current = {
-         t: VV,
-         navigate: GV
-       };
-       const pV = (0, fV.useRef)("");
-       pV.current = FV.pathname + FV.search;
-       const {
-         gameState: EV,
-         clientEscMenuOptions: ZV
- ... (283 more removed lines; see GitHub link above)
+     function si(ii) {
+       var ui, Ui;
+       const ei = Gi.d,
+         Wi = null !== (ui = (0, Ri.e)(ei, ii)) && void 0 !== ui ? ui : (0, Ri.e)(ei, ii.split("_")[0]);
+       return null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.title) && void 0 !== Ui ? Ui : null
```

#### 17. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L634-L665` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L150-L151) · [Before (L634-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L634-L665)

```diff
-     function eV(VV, GV) {
-       const FV = !0 === GV.debugResult.gameRefused,
-         lV = FV || GV.code === kV.o.REQUEST_TO_MATCHMAKING ? (0, LV.p)(GV.message) : null;
-       if (null !== lV) return OV(VV, VV((0, LV.v)(lV)), VV(LV.t[lV])), !0;
-       if (FV) return async function(VV) {
-         const {
-           gameNameWithVariation: GV,
-           lobbyName: FV,
-           shownLobbyName: kV
-         } = yV.gameBridge.latest("connectedGame"), iV = "classic" === GV && (0, KV.w)(FV) ? kV : await (0, IV.k)(VV, GV, FV);
-         return "" !== iV ? VV("general:cantJoinGame", {
-           game: iV
-         }) : VV("general:cantJoinThisGame")
-       }(VV).then((FV => {
-         OV(VV, FV, GV.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function Oi(ii, ui, Ui) {
+       return !ui && ii + mi.i < Ui
```

#### 18. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L669-L690` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L155) · [Before (L669-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L669-L690)

```diff
-       !0 !== (null === GV || void 0 === GV ? void 0 : GV.takenDown) ? OV(VV, VV("general:cantJoinThisGame"), iV.e.customGameTakenDown.text) : wV(VV, "lock", VV("studio:gameTakenDownTitle", {
-         game: GV.name
-       }), VV("studio:viewInStudio"), GV.schematicId)
-     }
- 
-     function YV() {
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
- ... (6 more removed lines; see GitHub link above)
+       return null !== ui && void 0 !== ui ? ui : ii
```

#### 19. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L694-L700` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L159-L161) · [Before (L694-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L694-L700)

```diff
-       XV.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: GV,
-         subtitle: FV,
-         confirmText: VV("general:ok"),
-         cancelText: ""
-       })
+       var ei;
+       const Ri = null !== (ei = Ui.saved.get(ii)) && void 0 !== ei ? ei : ui;
+       return null !== Ri && Ui.removed.has(Ri) ? null : Ri
```

#### 20. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L720-L743` → after: `L165-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L165-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L165-L171) · [Before (L720-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L720-L743)

```diff
-       return "start" === GV.from ? VV : null !== GV.followEntityId && kV.d.test(GV.followEntityId) ? `${VV}${IV}~${GV.followEntityId}` : `${VV}${IV}`
-     }
- 
-     function XV() {
-       const VV = fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM);
-       return null === VV ? null : (fV.currentUrl.removeSearchParam(fV.MATCH_REPLAY_PARAM), function(VV) {
-         const GV = VV.indexOf(IV),
-           FV = GV < 0 ? VV : VV.slice(0, GV);
-         if (!(0, kV.i)(FV)) return null;
-         if (GV < 0) return {
-           key: FV,
-           start: {
-             from: "start"
-           }
-         };
-         const iV = VV.slice(GV + IV.length);
- ... (8 more removed lines; see GitHub link above)
+       const Ui = Ti(ii.key, ii.savedKey, ui),
+         ei = null !== Ui;
+       return ei === ii.saved && Ui === ii.savedKey ? ii : {
+         ...ii,
+         saved: ei,
+         savedKey: Ui
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L746-L747` → after: `L174-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L174-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L174-L177) · [Before (L746-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L746-L747)

```diff
-     function MV() {
-       return fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM)
+     function gi(ii) {
+       var ui;
+       const Ui = null === ii.viewerIndex || ii.viewerIndex === ii.ownerIndex ? void 0 : ii.report.players[ii.viewerIndex];
+       return (0, vi.h)(ii.report, ri(ii), null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null)
```

#### 22. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L751-L754` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L181-L182) · [Before (L751-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L751-L754)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
-       if (null === GV) return VV;
-       const FV = new URL(VV, window.location.origin);
-       return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
+       var ui, Ui;
+       return null === ii.ownerIndex ? null : null !== (ui = null === (Ui = ii.report.players[ii.ownerIndex]) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null
```

#### 23. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L898` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L186) · [Before (L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L898)

```diff
-       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
+       return null !== ii.potg && null !== ii.potg.playerIndex && ii.potg.playerIndex === ii.viewerIndex
```

#### 24. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L902` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L190-L192) · [Before (L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L902)

```diff
-       kV.i.wX("hideBottomMessage", VV.text)
+       var ui, Ui, ei, Ri;
+       const Wi = null !== (ui = null === (Ui = ii.potg) || void 0 === Ui ? void 0 : Ui.playerIndex) && void 0 !== ui ? ui : null;
+       return null === Wi ? null : null !== (ei = null === (Ri = ii.report.players[Wi]) || void 0 === Ri ? void 0 : Ri.name) && void 0 !== ei ? ei : null
```

#### 25. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L907-L912` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L197) · [Before (L907-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L907-L912)

```diff
-       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
-       kV.i.wX("showBottomMessage", {
-         message: VV.text,
-         timeoutLength: FV,
-         type: VV.type
-       })
+       return null === ii.potg ? null : null !== (ui = Reflect.get(ii.potg, "entityId")) && void 0 !== ui ? ui : null
```

#### 26. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L925-L928` → after: `L200-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L200-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L200-L203) · [Before (L925-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L925-L928)

```diff
-     function lV(VV) {
-       kV = VV, iV = !1;
-       const GV = () => {
-         kV === VV && (iV = !1)
+     function Vi(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
+         from: "start",
+         followEntityId: null
```

#### 27. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L930-L938` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L205) · [Before (L930-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L930-L938)

```diff
-       VV.then(GV, GV)
-     }
- 
-     function fV() {
-       return kV
-     }
- 
-     function KV() {
-       iV = !0
+       return (0, Ii.h)((0, li.b)(ui), (0, Ii.o)(ii, Ui))
```

#### 28. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L941-L942` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L208-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L208-L209) · [Before (L941-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L941-L942)

```diff
-     function yV() {
-       return iV
+     function Hi(ii) {
+       return void 0 === ii.highlights || !0 === ii.savedMatchesHidden ? null : ii.highlights
```

#### 29. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L945` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L212) · [Before (L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L945)

```diff
-   13126: (VV, GV, FV) => {
+   10489: (ii, ui, Ui) => {
```

#### 30. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L947-L953` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L214-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L214-L215) · [Before (L947-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L947-L953)

```diff
-       b: () => lV,
-       f: () => yV,
-       i: () => fV,
-       m: () => dV,
-       p: () => XV,
-       t: () => LV,
-       v: () => MV
+       d: () => Ri,
+       h: () => Wi
```

#### 31. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L955-L960` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L217) · [Before (L955-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L955-L960)

```diff
-     var kV = FV(948),
-       iV = FV(7126);
- 
-     function lV(VV) {
-       return fV(VV) === kV.e.gameOrPluginOnPlayerAuthRejected.code
-     }
+     var ei = Ui(1182);
```

#### 32. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L963` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L220) · [Before (L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L963)

```diff
-       return "object" === typeof VV && null !== VV ? VV.code : void 0
+       return null !== ii && ii !== ei.d.ANONYMOUS
```

#### 33. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L968-L988` → after: `L224-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L224-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L224-L261) · [Before (L968-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L968-L988)

```diff
-       return "refused" === (null === VV || void 0 === VV ? void 0 : VV.at) && KV.has(VV.code)
-     }
-     let IV = 0;
- 
-     function dV() {
-       return IV++, 1 === IV ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
-     }
- 
-     function XV(VV) {
-       var GV;
-       return null !== (GV = Object.keys(iV.b).find((GV => iV.b[GV] === VV))) && void 0 !== GV ? GV : null
-     }
- 
-     function MV(VV) {
-       return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
- ... (5 more removed lines; see GitHub link above)
+       switch (ii) {
+         case "saved":
+           return {
+             saved: !0, disabled: !0, loading: !1, note: null
+           };
+         case "saving":
+           return {
+             saved: !1, disabled: !1, loading: !0, note: null
+           };
+         case "full":
+           return {
+             saved: !1, disabled: !1, loading: !1, note: {
+               key: "matchHistory:savedFull"
+             }
+           };
+         case "notKept":
+ ... (22 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L991` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L264) · [Before (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L991)

```diff
-   13166: (VV, GV, FV) => {
+   10486: (ii, ui, Ui) => {
```

#### 35. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L993` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L266-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L266-L270) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L993)

```diff
-       c: () => fV
+       e: () => vi,
+       i: () => Si,
+       m: () => Gi,
+       p: () => li,
+       q: () => Pi
```

#### 36. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L995-L1001` → after: `L272-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L272-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L272-L283) · [Before (L995-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L995-L1001)

```diff
-     var kV = FV(21),
-       iV = FV(1184),
-       lV = FV(116);
- 
-     function fV() {
-       const VV = kV.e.get("clientEscMenuOptions");
-       return kV.e.get("isTouchScreen") || (0, lV.isMobile)() ? (0, iV.t)(VV) : VV.mouseSensitivity
+     var ei = Ui(1996),
+       Ri = Ui(1399),
+       Wi = Ui(80),
+       mi = Ui(1605);
+     async function li(ii) {
+       try {
+         return await ei.d.saveMatchHighlight(await Ri.userContextManager.getCurrentUserContext(), ii)
+       } catch (ui) {
+         return console.warn("Couldn't save the match", ui), {
+           error: "failed"
+         }
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1003-L1013` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L285) · [Before (L1003-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1003-L1013)

```diff
-   },
-   13123: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => IV,
-       h: () => yV
-     });
-     var kV = FV(169);
- 
-     function iV(VV) {
-       if (!VV.startsWith("{")) return VV;
-       let GV;
+     async function Gi(ii) {
```

#### 38. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1015-L1017` → after: `L287-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L287-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L287-L289) · [Before (L1015-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1015-L1017)

```diff
-         GV = JSON.parse(VV)
-       } catch {
-         return VV
+         return await ei.d.removeMatchHighlight(await Ri.userContextManager.getCurrentUserContext(), ii), !0
+       } catch (ui) {
+         return console.warn("Couldn't remove the saved match", ui), !1
```

#### 39. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1027-L1028` → after: `L292-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L292-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L292-L311) · [Before (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1027-L1028)

```diff
-     var lV = FV(1565),
-       fV = FV(1623);
+     const Ii = new class {
+       constructor(ii) {
+         this.value = ii, this.listeners = new mi.b
+       }
+       get() {
+         return this.value
+       }
+       set(ii) {
+         this.value = ii, this.listeners.forEach((ii => {
+           ii()
+         }))
+       }
+       subscribe(ii) {
+         return this.listeners.add(ii)
+       }
+     }({
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1030-L1031` → after: `L313-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L313-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L313-L323) · [Before (L1030-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1030-L1031)

```diff
-     function KV(VV) {
-       return (0, lV.A)(fV.f.get().getCurrentLanguageCode(), VV.translationKey, VV.params)
+     function vi(ii, ui) {
+       const {
+         saved: Ui,
+         removed: ei,
+         version: Ri
+       } = Ii.get(), Wi = new Set(ei);
+       Wi.delete(ui), Ii.set({
+         saved: new Map(Ui).set(ii, ui),
+         removed: Wi,
+         version: Ri + 1
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1035-L1036` → after: `L327-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L327-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L327-L336) · [Before (L1035-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1035-L1036)

```diff
-       const GV = iV(VV);
-       return "string" === typeof GV ? GV : KV(GV)
+       const {
+         saved: ui,
+         removed: Ui,
+         version: ei
+       } = Ii.get();
+       Ii.set({
+         saved: ui,
+         removed: new Set(Ui).add(ii),
+         version: ei + 1
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1039-L1046` → after: `L339-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L339-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L339-L348) · [Before (L1039-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1039-L1046)

```diff
-     function IV(VV) {
-       const GV = iV(VV);
-       return "string" === typeof GV ? GV : KV({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: KV(GV)
-         }
-       })
+     function Pi() {
+       return function(ii) {
+         const [ui, Ui] = (0, Wi.useState)((() => ii.get()));
+         return (0, Wi.useEffect)((() => {
+           const ui = () => {
+             Ui((() => ii.get()))
+           };
+           return ui(), ii.subscribe(ui)
+         }), [ii]), ui
+       }(Ii)
```

#### 43. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1049` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L351) · [Before (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1049)

```diff
-   10212: (VV, GV, FV) => {
+   10495: (ii, ui, Ui) => {
```

#### 44. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1053-L1054` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L354) · [Before (L1053-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1053-L1054)

```diff
-       g: () => iV,
-       i: () => MV
+       g: () => ei
```

#### 45. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1056-L1080` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L356-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L356-L359) · [Before (L1056-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/190.js#L1056-L1080)

```diff
-     const kV = {
-       reason: "matchNotKept"
-     };
- 
-     function iV(VV) {
-       return "object" === typeof VV && null !== VV && VV.reason === kV.reason
-     }
-     const lV = "replays/m/",
-       fV = 7776e6,
-       KV = "A-Za-z0-9_",
-       yV = new RegExp(`^${lV.replace(/\//g,"\\/")}\\d{8}\\/[${KV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
- 
-     function IV(VV) {
-       return "string" === typeof VV && yV.test(VV)
-     }
-     const dV = /^[0-9A-Za-z_-]{1,24}$/;
- ... (9 more removed lines; see GitHub link above)
+     const ei = 3,
+       Ri = 20
+   },
+   10390: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [191, 192];
+ export const ids = [191];
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   10303: (VV, GV, FV) => {
+   10461: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L6)

```diff
-       c: () => iV
+       e: () => Ri
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L8)

```diff
-     var kV = FV(1444);
+     var ei = Ui(10469);
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L24` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L10-L11) · [Before (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L10-L24)

```diff
-     function iV(VV) {
-       let {
-         href: GV,
-         children: FV
-       } = VV;
-       return (0, kV.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: GV,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [FV, " ", (0, kV.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+     function Ri() {
+       return (0, ei.g)("Leave current game and play recording?")
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L27` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L14) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L27)

```diff
-   10300: (VV, GV, FV) => {
+   10458: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L29-L32` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L16-L20) · [Before (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L29-L32)

```diff
-       WorldCodeAiChatGptNotice: () => LV,
-       WorldCodeAiDeepSeekNotice: () => MV,
-       WorldCodeAiMistralNotice: () => XV,
-       c: () => fV,
+       C: () => Qi,
+       G: () => Si,
+       K: () => li,
+       b: () => Ri,
+       e: () => ei,
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L36` → after: `L23-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L23-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L23-L29) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L36)

```diff
-       k: () => KV
+       j: () => Ii,
+       k: () => vi,
+       o: () => Pi,
+       r: () => Zi,
+       v: () => Xi,
+       w: () => Di,
+       z: () => Gi
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L38-L45` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L31-L32) · [Before (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L38-L45)

```diff
-     var kV = FV(1565),
-       iV = FV(10303),
-       lV = FV(1444);
-     const fV = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       KV = "https://openai.com/policies/terms-of-use/",
-       yV = "https://openai.com/policies/privacy-policy/",
-       IV = "https://openai.com/enterprise-privacy/",
-       dV = "https://legal.mistral.ai/terms/privacy-policy";
+     const ei = [1, 2, 4, 8, 16, 32, 64],
+       Ri = 5;
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L47-L59` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L34-L35) · [Before (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L47-L59)

```diff
-     function XV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("aiHelperSafetyCheck:notice"), " ", (0, lV.jsx)(iV.c, {
-           href: IV,
-           children: VV("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, lV.jsx)(iV.c, {
-           href: dV,
-           children: VV("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function Wi(ii, ui) {
+       return Math.max(0, Math.min(ii, ui))
```

#### 11. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L62-L71` → after: `L38-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L38-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L38-L47) · [Before (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L62-L71)

```diff
-     function MV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("superBotXd:deepSeekNotice"), " ", (0, lV.jsx)(iV.c, {
-           href: fV,
-           children: VV("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function mi(ii) {
+       const ui = ii.maxTick + 1,
+         Ui = Math.max(1, Math.ceil(ui / ii.zoomLevel)),
+         ei = Math.floor(Ui / 2);
+       let Ri = ii.centerTick - ei;
+       Ri = Math.max(0, Math.min(Ri, ii.maxTick - Ui + 1));
+       return {
+         viewStart: Ri,
+         viewEnd: Math.min(ii.maxTick, Ri + Ui - 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L74-L86` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L50-L51) · [Before (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L74-L86)

```diff
-     function LV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("aiHelperChatGpt:notice"), " ", (0, lV.jsx)(iV.c, {
-           href: KV,
-           children: VV("aiHelperChatGpt:terms")
-         }), " ", (0, lV.jsx)(iV.c, {
-           href: yV,
-           children: VV("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function li(ii, ui, Ui) {
+       return Ui <= ui ? 0 : (ii - ui) / (Ui - ui) * 100
```

#### 13. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L107-L223` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L54-L56) · [Before (L107-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L107-L223)

```diff
-     function eV(VV) {
-       let {
-         allowsPersonalizedAds: GV
-       } = VV;
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, RV.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, RV.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, RV.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, RV.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, RV.jsxs)("table", {
- ... (101 more removed lines; see GitHub link above)
+     function Gi(ii, ui, Ui) {
+       const ei = Ui - ui;
+       return Math.round(ui + ii / 100 * ei)
```

#### 14. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L226-L585` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L59-L63) · [Before (L226-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L226-L585)

```diff
-     function gV(VV) {
-       let {
-         allowsPersonalizedAds: GV
-       } = VV;
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, RV.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, RV.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, RV.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, RV.jsxs)("table", {
-           children: [(0, RV.jsxs)("tr", {
-             children: [(0, RV.jsx)("td", {
- ... (344 more removed lines; see GitHub link above)
+     function Ii(ii, ui) {
+       const Ui = Math.floor(ii / ui / 60),
+         ei = Math.floor(ii / ui % 60),
+         Ri = ii % ui;
+       return `${Ui.toString().padStart(2,"0")}:${ei.toString().padStart(2,"0")}:${Ri.toString().padStart(2,"0")}`
```

#### 15. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L590-L1091` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L67-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L67-L80) · [Before (L590-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: GV
-       } = VV;
-       const FV = GV ? ", personalized with your consent" : "";
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, RV.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, RV.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, RV.jsxs)("table", {
-           children: [(0, RV.jsxs)("tr", {
-             children: [(0, RV.jsx)("td", {
-               children: (0, RV.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       return Number.isInteger(ii) || ei.includes(ii) ? `${Math.round(ii)}\xd7` : `${ii.toFixed(1)}\xd7`
+     }
+ 
+     function Si(ii, ui) {
+       const Ui = ei.indexOf(ii);
+       if (-1 !== Ui) return "in" === ui ? ei[Math.min(Ui + 1, ei.length - 1)] : ei[Math.max(Ui - 1, 0)];
+       if ("in" === ui) {
+         for (const ui of ei)
+           if (ui >= ii) return ui;
+         return ii
+       }
+       for (let Ri = ei.length - 1; Ri >= 0; Ri--)
+         if (ei[Ri] <= ii) return ei[Ri];
+       return ei[0]
```

#### 16. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1532` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L84-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L84-L87) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1532)

```diff
-       return VV.replace(/^the /, "").localeCompare(GV.replace(/^the /, ""))
+       const Ui = ui.getBoundingClientRect();
+       if (Ui.width <= 0) return 0;
+       const ei = (ii - Ui.left) / Ui.width * 100;
+       return Math.max(0, Math.min(100, ei))
```

#### 17. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1534-L1535` → after: `L89-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L89-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L89-L120) · [Before (L1534-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1534-L1535)

```diff
-     const qV = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+ 
+     function Di(ii, ui) {
+       return ui <= 0 ? 0 : ii / ui * 100
+     }
+ 
+     function Zi(ii, ui, Ui) {
+       const ei = [];
+       let Ri = Math.ceil(ii / Ui) * Ui;
+       for (; Ri <= ui;) ei.push(Ri), Ri += Ui;
+       return ei
+     }
+ 
+     function Xi(ii, ui) {
+       return null !== ii && null !== ui && ii.inTick === ui.inTick && ii.outTick === ui.outTick
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1539-L1558` → after: `L366-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L366-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L366-L396) · [Before (L1539-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1539-L1558)

```diff
-       const {
-         countries: VV,
-         subdivisions: GV
-       } = function(VV) {
-         const GV = [],
-           FV = [];
-         for (const [kV, iV] of Object.entries(oV))
-           if ("bySubdivision" === iV.status) {
-             const GV = Object.entries(OV).filter((GV => {
-               let [FV, iV] = GV;
-               return FV.startsWith(`${kV}-`) && VV(iV)
-             })).map((VV => {
-               let [, GV] = VV;
-               return GV.name
-             }));
-             GV.length > 0 && FV.push({
- ... (4 more removed lines; see GitHub link above)
+       return Pi
+     }
+     async function Zi(ii, ui) {
+       var Ui;
+       const ei = Pi;
+       Pi = void 0 !== ui.matchKey;
+       const Ri = null !== (Ui = ui.followEntityId) && void 0 !== Ui ? Ui : null;
+       try {
+         await Si.open(ii, (() => (0, Wi.d)().open(ii, ui)), null === Ri ? null : {
+           ke: Ri,
+           whole: !0 === ui.fromStart
+         })
+       } catch (mi) {
+         throw Pi = ei, mi
+       }
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1560-L1561` → after: `L398-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L398-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L398-L413) · [Before (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1560-L1561)

```diff
-             status: iV.status
-           }) && GV.push(iV.name);
+             me: ui.ke
+           } : ii
+         }(Ri, mi, ui, Wi)), [Ri, mi, ui, Wi]),
+         Pi = Si.scopeFor(ii),
+         Di = null === Ii || null === Ii.me ? "all" : null !== Pi && void 0 !== Pi ? Pi : Ii.ownRecording ? "me" : "all",
+         Zi = (0, ei.useMemo)((() => null === Ii ? [] : function(ii, ui) {
+           const Ui = new Gi(ii, null === ii.me ? "all" : ui);
+           return ii.moments.filter((ii => Ui.shows(ii))).map((ii => Ui.marker(ii)))
+         }(Ii, Di)), [Ii, Di]),
+         Xi = (0, ei.useCallback)((ui => {
+           null !== ii && Si.chooseScope(ii, ui)
+         }), [ii]);
+       return (0, ei.useMemo)((() => {
+         if (null === Ii || 0 === Ii.moments.length) return null;
+         const ii = null === Ii.me ? null : Ii.ownRecording ? "Me" : Ii.names.get(Ii.me) || li,
+           ui = Ii.ownRecording ? null : Wi;
```

#### 20. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1563-L1564` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L415-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L415-L419) · [Before (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1563-L1564)

```diff
-           countries: GV.sort(tV),
-           subdivisions: FV.sort(((VV, GV) => tV(VV.country, GV.country)))
+           markers: Zi,
+           followed: ii,
+           scope: Di,
+           onScopeChange: Xi,
+           gameMark: ui
```

#### 21. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1566-L1568` → after: `L421-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L421-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L421-L451) · [Before (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1566-L1568)

```diff
-       }((VV => {
-         let {
-           status: GV
+       }), [Ii, Zi, Xi, Wi, Di])
+     }
+   },
+   10422: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => si,
+       e: () => Zi,
+       i: () => Xi,
+       m: () => Qi
+     });
+     var ei = Ui(2616),
+       Ri = Ui(2633),
+       Wi = Ui(10430),
+       mi = Ui(10435),
+       li = Ui(6901),
+       Gi = Ui(10445),
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1570-L1583` → after: `L453-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L453-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L453-L460) · [Before (L1570-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1570-L1583)

```diff
-         return "off" === GV
-       }));
-       return (0, RV.jsxs)("ul", {
-         children: [(0, RV.jsxs)("li", {
-           children: ["Countries and territories: ", qV.format(VV), "."]
-         }), GV.map((VV => {
-           let {
-             country: GV,
-             names: FV
-           } = VV;
-           return (0, RV.jsxs)("li", {
-             children: ["In ", GV, ": ", qV.format(FV), "."]
-           }, GV)
-         }))]
+       await di(null === ei ? Ui : {
+         bytes: Ui.bytes,
+         source: {
+           ...Ui.source,
+           followEntityId: ei
+         }
+       }, {
+         fromStart: "start" === ui.from
```

#### 23. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1588-L1621` → after: `L507-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L507-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L507-L564) · [Before (L1588-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1588-L1621)

```diff
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, RV.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
- ... (18 more removed lines; see GitHub link above)
+       const {
+         websocketUrl: ii,
+         replay: ui
+       } = ei.gameBridge.latest("connectedGame");
+       return null !== ii && !ui
+     }
+     async function di(ii, ui) {
+       let {
+         fromStart: Ui
+       } = ui;
+       await Oi({
+         bytes: ii.bytes,
+         source: Ui ? {
+           ...ii.source,
+           fromStart: Ui
+         } : ii.source
+ ... (42 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1625-L1633` → after: `L568-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L568-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L568-L590) · [Before (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1625-L1633)

```diff
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, RV.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+       const ii = mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM);
+       return null === ii ? null : (mi.currentUrl.removeSearchParam(mi.MATCH_REPLAY_PARAM), function(ii) {
+         const ui = ii.includes(vi),
+           Ui = ui ? vi : Ii,
+           Ri = ii.indexOf(Ui),
+           Wi = Ri < 0 ? ii : ii.slice(0, Ri);
+         if (!(0, ei.m)(Wi)) return null;
+         if (Ri < 0) return {
+           key: Wi,
+           start: {
+             from: "start",
+             followEntityId: null
+           }
+         };
+         const mi = ii.slice(Ri + Ui.length);
+         return "" === mi || mi.startsWith("~") ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1639-L1718` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L594) · [Before (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1639-L1718)

```diff
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, RV.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, RV.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, RV.jsxs)("ul", {
-           children: [(0, RV.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, RV.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, RV.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, RV.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       return mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM)
```

#### 26. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1722-L1761` → after: `L598-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L598-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L598-L601) · [Before (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1722-L1761)

```diff
-       let {
-         section: GV
-       } = VV;
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsxs)("h3", {
-           children: [GV, " The AI Helper in the Code Editor"]
-         }), (0, RV.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, RV.jsxs)("ul", {
-           children: [(0, RV.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: YV.g,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, RV.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di();
+       if (null === ui) return ii;
+       const Ui = new URL(ii, window.location.origin);
+       return Ui.searchParams.set(mi.MATCH_REPLAY_PARAM, ui), Ui.pathname + Ui.search + Ui.hash
```

#### 27. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1765-L1853` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L632) · [Before (L1765-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1765-L1853)

```diff
-       let {
-         section: GV
-       } = VV;
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, RV.jsxs)("table", {
-           children: [(0, RV.jsxs)("tr", {
-             children: [(0, RV.jsx)("td", {
-               children: (0, RV.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, RV.jsx)("td", {
-               children: (0, RV.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       ei = ii
```

#### 28. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1857-L2025` → after: `L636-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L636-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L636-L675) · [Before (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L1857-L2025)

```diff
-       const {
-         t: VV
-       } = (0, lV.D)(), GV = !(0, KV.shouldUseUkPrivacyPolicy)(), FV = LV.d ? "2.7" : "2.5";
-       return (0, RV.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, RV.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: VV("homePage:privacyPolicy")
-         }), (0, RV.jsx)("p", {
-           children: (0, RV.jsxs)("em", {
-             children: ["Last updated: ", MV.i.toLocaleDateString()]
-           })
-         }), (0, RV.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, RV.jsx)("h2", {
-           children: "1. Who We Are"
- ... (153 more removed lines; see GitHub link above)
+       return ei
+     }
+     let mi = !1;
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
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2028-L2045` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L692-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L692-L693) · [Before (L2028-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L2028-L2045)

```diff
-     function UV() {
-       const {
-         adMobPrivacyOptionsRequired: VV
-       } = (0, dV.l)(["adMobPrivacyOptionsRequired"]);
-       if (!VV) return null;
-       return (0, RV.jsx)(yV.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await XV.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (VV) {
-               console.error("Failed to open AdMob privacy options:", VV)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function Ri(ii) {
+       return "object" === typeof ii && null !== ii && ii.reason === ei.reason
```

#### 30. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2048-L2065` → after: `L700-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L700-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L700-L710) · [Before (L2048-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/191.js#L2048-L2065)

```diff
-     function JV() {
-       return (0, iV.useEffect)((() => {
-         const VV = window.location.hash.slice(1);
-         var GV;
-         "" !== VV && (null === (GV = document.getElementById(VV)) || void 0 === GV || GV.scrollIntoView())
-       }), []), (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, fV.isDiscordClient)() && (0, RV.jsx)(RV.Fragment, {
-           children: (0, RV.jsx)(yV.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, IV.p)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, RV.jsx)(UV, {}), (0, RV.jsx)(jV.d, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function Ii(ii) {
+       return "string" === typeof ii && Gi.test(ii)
+     }
+     const vi = /^[0-9A-Za-z_-]{1,24}$/;
+     const Si = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${Gi.source})|(${Si.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+ 
+     function Pi(ii) {
+       return Ii(ii) || function(ii) {
+         return "string" === typeof ii && Si.test(ii)
+       }(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/192.js#L4-L615) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   10300: (VV, GV, FV) => {
+   13418: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => Ku
+     });
+     var ei = Ui(2020),
+       Ri = Ui(22),
+       Wi = Ui(7509),
+       mi = Ui(80),
+       li = Ui(1928);
+     var Gi = Ui(2616),
+       Ii = Ui(2013),
+       vi = Ui(1803),
+       Si = Ui(1470),
+       Pi = Ui(13425),
+       Di = Ui(13429),
+       Zi = Ui(13436),
+ ... (596 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L6-L8` → after: `L617-L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L617-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/192.js#L617-L785) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/192.js#L6-L8)

```diff
-       WorldCodeAiChatGptNotice: () => LV,
-       WorldCodeAiDeepSeekNotice: () => MV,
-       WorldCodeAiMistralNotice: () => XV,
+       d: () => Qi,
+       g: () => zi
+     });
+     var ei = Ui(433),
+       Ri = Ui(914),
+       Wi = Ui(162),
+       mi = Ui(1294),
+       li = Ui(764),
+       Gi = Ui(2616),
+       Ii = Ui(3120),
+       vi = Ui(1996),
+       Si = Ui(1803),
+       Pi = Ui(1399),
+       Di = Ui(13429),
+       Zi = Ui(2013),
+       Xi = Ui(2038);
+ ... (153 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L15-L35` → after: `L930-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L930-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/192.js#L930-L1053) · [Before (L15-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/192.js#L15-L35)

```diff
-     var kV = FV(1565),
-       iV = FV(10303),
-       lV = FV(1444);
-     const fV = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       KV = "https://openai.com/policies/terms-of-use/",
-       yV = "https://openai.com/policies/privacy-policy/",
-       IV = "https://openai.com/enterprise-privacy/",
-       dV = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function XV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("aiHelperSafetyCheck:notice"), " ", (0, lV.jsx)(iV.c, {
-           href: IV,
- ... (5 more removed lines; see GitHub link above)
+     let ei = Promise.resolve(),
+       Ri = !1;
+ 
+     function Wi(ii) {
+       ei = ii, Ri = !1;
+       const ui = () => {
+         ei === ii && (Ri = !1)
+       };
+       ii.then(ui, ui)
+     }
+ 
+     function mi() {
+       return ei
+     }
+ 
+     function li() {
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L38-L63` → after: `L1056-L1086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1056-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/192.js#L1056-L1086) · [Before (L38-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/192.js#L38-L63)

```diff
- 
-     function MV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("superBotXd:deepSeekNotice"), " ", (0, lV.jsx)(iV.c, {
-           href: fV,
-           children: VV("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
-     }
- 
-     function LV() {
-       const {
-         t: VV
- ... (10 more removed lines; see GitHub link above)
+   },
+   10443: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => vi,
+       i: () => mi,
+       k: () => Ri,
+       m: () => Pi
+     });
+     const ei = {
+       reason: "matchNotKept"
+     };
+ 
+     function Ri(ii) {
+       return "object" === typeof ii && null !== ii && ii.reason === ei.reason
+     }
+     const Wi = "replays/m/",
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [192, 193, 706];
+ export const ids = [193, 194];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10303: (VV, GV, FV) => {
+   10526: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L6)

```diff
-       c: () => iV
+       e: () => Ri
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L8)

```diff
-     var kV = FV(1444);
+     var ei = Ui(1366);
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L27)

```diff
-   10300: (VV, GV, FV) => {
+   10520: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L32` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L32-L33) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L32)

```diff
-       c: () => fV,
+       b: () => mi,
+       e: () => vi,
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L34-L36` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L35-L36) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L34-L36)

```diff
-       g: () => IV,
-       i: () => yV,
-       k: () => KV
+       j: () => Gi,
+       l: () => li
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L38-L40` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L38-L40) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L38-L40)

```diff
-     var kV = FV(1565),
-       iV = FV(10303),
-       lV = FV(1444);
+     var ei = Ui(1470),
+       Ri = Ui(10526),
+       Wi = Ui(1366);
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L50)

```diff
-       } = (0, kV.D)();
+       } = (0, ei.H)();
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L52)

```diff
-         children: [VV("aiHelperSafetyCheck:notice"), " ", (0, lV.jsx)(iV.c, {
+         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L55) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L55)

```diff
-         }), " ", (0, lV.jsx)(iV.c, {
+         }), " ", (0, Wi.jsx)(Ri.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L65)

```diff
-       } = (0, kV.D)();
+       } = (0, ei.H)();
```

#### 13. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L67) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L67)

```diff
-         children: [VV("superBotXd:deepSeekNotice"), " ", (0, lV.jsx)(iV.c, {
+         children: [ii("superBotXd:deepSeekNotice"), " ", (0, Wi.jsx)(Ri.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L77)

```diff
-       } = (0, kV.D)();
+       } = (0, ei.H)();
```

#### 15. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L79)

```diff
-         children: [VV("aiHelperChatGpt:notice"), " ", (0, lV.jsx)(iV.c, {
+         children: [ii("aiHelperChatGpt:notice"), " ", (0, Wi.jsx)(Ri.e, {
```

#### 16. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/193.js#L82)

```diff
-         }), " ", (0, lV.jsx)(iV.c, {
+         }), " ", (0, Wi.jsx)(Ri.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/194.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   10310: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => lV
+   10520: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       WorldCodeAiChatGptNotice: () => Di,
+       WorldCodeAiDeepSeekNotice: () => Pi,
+       WorldCodeAiMistralNotice: () => Si,
+       b: () => mi,
+       e: () => vi,
+       f: () => Ii,
+       j: () => Gi,
+       l: () => li
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L9` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L15-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/194.js#L15-L22) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/194.js#L8-L9)

```diff
-     var kV = FV(1565),
-       iV = FV(1444);
+     var ei = Ui(1470),
+       Ri = Ui(10526),
+       Wi = Ui(1366);
+     const mi = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       li = "https://openai.com/policies/terms-of-use/",
+       Gi = "https://openai.com/policies/privacy-policy/",
+       Ii = "https://openai.com/enterprise-privacy/",
+       vi = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L14-L244` → after: `L27-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L27-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/194.js#L27-L61) · [Before (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/194.js#L14-L244)

```diff
-       } = (0, kV.D)();
-       return (0, iV.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, iV.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: VV("homePage:termsOfService")
-         }), (0, iV.jsx)("p", {
-           children: (0, iV.jsx)("em", {
-             children: "Last updated: December 22, 2026"
-           })
-         }), (0, iV.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, iV.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, iV.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (215 more removed lines; see GitHub link above)
+       } = (0, ei.H)();
+       return (0, Wi.jsxs)(Wi.Fragment, {
+         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
+           href: Ii,
+           children: ii("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Wi.jsx)(Ri.e, {
+           href: vi,
+           children: ii("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function Pi() {
+       const {
+         t: ii
+       } = (0, ei.H)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [195];
+ export const ids = [194, 195, 708];
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/195.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/195.js#L4-L6)

```diff
-   10316: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => jV
+   10526: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Ri
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L18` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/195.js#L8-L45) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/195.js#L8-L18)

```diff
-     var kV = FV(1988),
-       iV = FV(76),
-       lV = FV(130),
-       fV = FV(2054),
-       KV = FV(790),
-       yV = FV(481),
-       IV = FV(2517);
-     const dV = new URL(KV.m[yV.b.PRODUCTION]),
-       XV = dV.origin,
-       MV = [IV.e, ...[dV.hostname, ...yV.D].flatMap((VV => "bloxd.dev" === VV ? [VV] : [VV, `www.${VV}`]))].map((VV => `https://${VV}`));
-     var LV = FV(1444);
+     var ei = Ui(1366);
+ 
+     function Ri(ii) {
+       let {
+         href: ui,
+         children: Ui
+       } = ii;
+       return (0, ei.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: ui,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Ui, " ", (0, ei.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L21-L42` → after: `L48-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L48-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/195.js#L48-L85) · [Before (L21-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/195.js#L21-L42)

```diff
-       const VV = (0, fV.r)();
-       return (0, iV.useEffect)((() => {
-         const GV = lV.currentUrl.getSearchParam("code");
-         lV.currentUrl.removeSearchParam("code"), null === GV && (console.error("No authorization code found in the URL"), window.close());
-         const FV = {
-           type: `oauth_authentication_${VV.providerName}`,
-           code: GV
-         };
-         for (const VV of (iV = window.location.origin) === XV ? MV : [iV]) {
-           var kV;
-           null === (kV = window.opener) || void 0 === kV || kV.postMessage(FV, VV)
-         }
-         var iV;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: ii
+       } = (0, ei.H)();
+       return (0, Wi.jsxs)(Wi.Fragment, {
+         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
+           href: Ii,
+           children: ii("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Wi.jsx)(Ri.e, {
+           href: vi,
+           children: ii("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function Pi() {
+       const {
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   10318: (VV, GV, FV) => {
+   10535: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L33` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L8-L9) · [Before (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/196.js#L8-L33)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(1414),
-       fV = FV.n(lV),
-       KV = FV(481),
-       yV = FV(7961),
-       IV = FV(1897),
-       dV = FV(2043),
-       XV = FV(7061),
-       MV = FV(1979),
-       LV = FV(5288),
-       jV = FV(7064),
-       RV = FV(2351),
-       eV = FV(7053),
-       gV = FV(1472),
-       YV = FV(1422),
- ... (10 more removed lines; see GitHub link above)
+     var ei = Ui(1470),
+       Ri = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L35-L115` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L11) · [Before (L35-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/196.js#L35-L115)

```diff
-     function BV(VV) {
-       let {
-         pack: GV,
-         view: FV,
-         favourite: kV,
-         notice: iV
-       } = VV;
-       const {
-         width: lV,
-         height: KV
-       } = yV.A.thumb, {
-         live: XV
-       } = GV;
-       return (0, aV.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, aV.jsx)(pV.e, {
- ... (65 more removed lines; see GitHub link above)
+     function Wi() {
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L118` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L14) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/196.js#L118)

```diff
-       } = (0, tV.D)(), IV = (0, mV.m)(), dV = Date.now(), XV = null === GV ? 0 : "owned" === GV.kind ? GV.packs.length : GV.page.results.length;
+       } = (0, ei.H)();
```
