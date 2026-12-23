# Changed — Bundle Modifications Report (Part 022 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `22 / 199` (**314** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L202-L251` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L185-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L185-L201) · [Before (L202-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L202-L251)

```diff
-       } = (0, KI.C)();
-       return (0, UI.jsx)("ul", {
-         className: "StudioMonetiseRequirementList",
-         children: cI.h.map((II => {
-           const XI = LI.requirements[II];
-           return (0, UI.jsxs)(pI.b, {
-             level: 2,
-             surface: "card",
-             as: "li",
-             className: DI()("StudioMonetiseRequirement", {
-               StudioMonetiseRequirementMet: XI
-             }),
-             children: [(0, UI.jsx)("span", {
-               className: "StudioMonetiseRequirementIcon",
-               children: (0, UI.jsx)(SI.d, {
-                 name: XI ? "check" : "xmark"
- ... (34 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
+         let [FV, kV] = VV;
+         return (0, yV.jsx)(XV, {
+           plugin: FV,
+           callbacks: kV,
+           disabled: GV
+         }, FV)
+       }));
+       return FV ? (0, yV.jsx)("div", {
+         className: "PluginsGrid",
+         children: iV
+       }) : (0, yV.jsxs)("div", {
+         className: "BloxdForm",
+         children: [(0, yV.jsx)("div", {
+           className: "SectionTitle",
+           children: kV("worldBuilder:pluginsSection")
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L253-L327` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L203-L204) · [Before (L253-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L253-L327)

```diff
-           surface: "panel",
-           as: "section",
-           className: "StudioMonetiseOnboarding",
-           children: [(0, UI.jsx)(GI.J, {}), (0, UI.jsxs)("header", {
-             className: "StudioMonetiseHero",
-             children: [(0, UI.jsx)("span", {
-               className: "StudioMonetiseHeroIcon",
-               children: (0, UI.jsx)(SI.d, {
-                 name: "sparkle"
-               })
-             }), (0, UI.jsx)("h1", {
-               className: "StudioMonetiseHeroTitle",
-               children: eI ? fI("creatorMonetise:onboardingTitle") : (0, cI.o)(fI, LI)
-             })]
-           }), (0, UI.jsx)("ul", {
-             className: "StudioMonetisePerks",
- ... (59 more removed lines; see GitHub link above)
+           className: "PluginsGrid SectionBody",
+           children: iV
```

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L454-L498` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L211-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L211-L214) · [Before (L454-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L454-L498)

```diff
-         visible: eI,
-         fading: AI
-       } = LI;
-       const {
-         milestones: XI,
-         rolledOver: aI,
-         barPosition: KI
-       } = II, SI = XI.length - 1, fI = Math.max(0, SI - (eI - 1)), GI = 0 === fI ? 0 : XI[fI - 1].payoutUsd, uI = 0 === fI ? 0 : XI[fI - 1].barSuperGems, yI = eI + AI, TI = [];
-       for (let wI = fI, mI = GI; TI.length < yI; wI++) {
-         var HI, vI;
-         const II = wI < XI.length ? XI[wI] : null;
-         mI = null !== (HI = null === II || void 0 === II ? void 0 : II.payoutUsd) && void 0 !== HI ? HI : kI(mI);
-         const LI = wI < SI ? "reached" : wI === SI ? "next" : "ahead",
-           AI = Math.max(0, TI.length + 1 - eI);
-         TI.push({
-           usd: mI,
- ... (29 more removed lines; see GitHub link above)
+         plugin: GV,
+         callbacks: {
+           isEnabled: FV,
+           Um: kV
```

#### 15. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L500-L511` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L216) · [Before (L500-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L500-L511)

```diff
-         unlockedUsd: 0 === SI ? 0 : XI[SI - 1].payoutUsd,
-         nextUsd: XI[SI].payoutUsd
-       }
-     }
- 
-     function aL(II) {
-       return II < 1e4 ? II.toLocaleString() : (0, eL.e)(II)
-     }
- 
-     function KL(II) {
-       let {
-         line: LI
+         disabled: lV
```

#### 16. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L515-L520` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L220-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L220-L225) · [Before (L515-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L515-L520)

```diff
-       } = (0, KI.C)(), AI = function(II) {
-         return null !== II.priceSuperGems && II.barSuperGems < II.priceSuperGems ? II.priceSuperGems : null
-       }(LI);
-       return (0, UI.jsxs)("span", {
-         className: DI()("CreatorPayoutLineCount", {
-           CreatorPayoutLineCountLost: null !== AI && LI.barSuperGems <= 0
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
+         level: 2,
+         className: iV()("PluginCard", {
+           PluginCardEnabled: dV,
+           PluginCardDisabledForm: lV
```

#### 17. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L522-L632` → after: `L227-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L227-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L227-L245) · [Before (L522-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L522-L632)

```diff
-         children: [(0, UI.jsx)(NI.l, {}), null !== AI && (0, UI.jsx)("s", {
-           className: "CreatorPayoutLineStruck",
-           children: AI.toLocaleString()
-         }), LI.barSuperGems.toLocaleString(), null !== LI.reason && (0, UI.jsx)("span", {
-           className: "CreatorPayoutLineReason",
-           children: eI(`creatorPayout:reason_${LI.reason}`)
-         })]
-       })
-     }
- 
-     function SL(II, LI) {
-       var eI;
-       switch (LI.kind) {
-         case "adjustment":
-           return II("creatorPayout:lineAdjustment");
-         case "superGemSale":
- ... (95 more removed lines; see GitHub link above)
+         "data-pad-focusable": !0,
+         "aria-disabled": lV || void 0,
+         onClick: () => {
+           lV || kV(!dV)
+         },
+         children: [(0, yV.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, yV.jsx)("img", {
+             src: `/textures/games/classic/customGames/${GV}.png`,
+             alt: GV
+           })
+         }), (0, yV.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, yV.jsx)("div", {
+             className: "PluginCardTitle",
+             children: IV(MV[GV])
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L638-L655` → after: `L254-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L254-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L254-L260) · [Before (L638-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L638-L655)

```diff
-       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
-       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
-       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
-     };
- 
-     function cL(II) {
-       let {
-         part: LI
-       } = II;
-       return (0, UI.jsx)("span", {
-         className: vL[LI]
-       })
-     }
-     var JL = eI(1871);
-     const BL = 4,
-       hL = {
- ... (2 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 19. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L658-L695` → after: `L263-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L263-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L263-L283) · [Before (L658-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L658-L695)

```diff
-         visible: 3,
-         fading: 1
-       };
-     const zL = (0, AI.memo)((function(II) {
-       let {
-         usd: LI,
-         barSuperGems: eI,
-         state: XI,
-         leftPercent: aI,
-         distance: fI
-       } = II;
-       const {
-         t: GI
-       } = (0, KI.C)(), uI = (0, AI.useRef)(null), yI = "next" === XI;
-       return (0, JL.e)(uI, yI), (0, UI.jsxs)("li", {
-         ref: uI,
- ... (22 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
+       }
+   },
+   38876: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => XV
+     });
+     var kV = FV(1649),
+       iV = (FV(76), FV(1414)),
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L699` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L287-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L287-L290) · [Before (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L699)

```diff
-         track: LI
+         value: GV,
+         onChange: FV,
+         showAll: iV,
+         disabled: dV = !1
```

#### 21. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L703-L730` → after: `L294-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L294-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L294-L308) · [Before (L703-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L703-L730)

```diff
-       } = (0, KI.C)(), {
-         milestones: AI,
-         fill: XI,
-         filled: aI,
-         startUsd: fI,
-         fadeFrom: GI,
-         nextUsd: uI
-       } = LI, yI = AI.length, TI = {
-         transform: `translateX(${0===aI?"-100%":`max(${100*(aI-1)}%, -100% + ${BL}px)`})`
-       };
-       return (0, UI.jsx)("div", {
-         className: "CreatorPayoutTrack",
-         children: (0, UI.jsxs)("div", {
-           className: "CreatorPayoutTrackRoad",
-           children: [aI > 0 && (0, UI.jsx)("div", {
-             className: "CreatorPayoutTrackGlow",
- ... (12 more removed lines; see GitHub link above)
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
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
```

#### 22. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L732-L789` → after: `L310-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L310-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L310-L313) · [Before (L732-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L732-L789)

```diff
-             children: (0, UI.jsxs)("div", {
-               className: "CreatorPayoutTrackFill",
-               style: TI,
-               children: [XI.rolledOver > 0 && (0, UI.jsx)("span", {
-                 className: "CreatorPayoutFillRolledOver",
-                 style: {
-                   width: 100 * XI.rolledOver + "%"
-                 }
-               }), XI.memberCores > 0 && (0, UI.jsx)("span", {
-                 className: "CreatorPayoutFillCores",
-                 style: {
-                   width: 100 * XI.memberCores + "%"
-                 }
-               }), XI.superGems > 0 && (0, UI.jsx)("span", {
-                 className: "CreatorPayoutFillGems",
-                 style: {
- ... (42 more removed lines; see GitHub link above)
+             disabled: dV,
+             onClick: () => {
+               FV(VV)
+             },
```

#### 23. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L791-L948` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L315-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L315-L318) · [Before (L791-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L791-L948)

```diff
-               left: 100 * GI + "%"
-             }
-           })]
-         })
-       })
-     }
- 
-     function CL(II) {
-       let {
-         progress: LI,
-         joined: eI
-       } = II;
-       const {
-         t: AI
-       } = (0, KI.C)(), XI = XL(LI, (0, TI.m)(uI.m) ? pL : hL), {
-         fill: aI,
- ... (142 more removed lines; see GitHub link above)
+               "--background-image": `url(${KV.y[VV]})`
+             },
+             children: KV.u[VV]
+           }, VV) : null))
```

#### 24. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L955-L961` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L325-L330) · [Before (L955-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L955-L961)

```diff
-         load: {
-           state: LI,
-           loadingMore: eI,
-           loadMore: XI,
-           onProduct: aI,
-           onDeleted: uI
-         }
+         mapTypes: GV,
+         value: FV,
+         onChange: iV,
+         showAll: dV,
+         disabled: XV = !1,
+         children: MV
```

#### 25. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L965-L1121` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L334) · [Before (L965-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L965-L1121)

```diff
-       } = (0, KI.C)(), TI = (0, UL.b)(), HI = "loaded" === LI.status ? LI.data : null, vI = (0, AI.useMemo)((() => null === HI ? [] : function(II) {
-         let {
-           items: LI,
-           games: eI
-         } = II;
-         return eI.flatMap((II => {
-           const eI = LI.filter((LI => LI.product.schematicId === II));
-           return 0 === eI.length ? [] : [{
-             schematicId: II,
-             items: eI
-           }]
-         }))
-       }(HI)), [HI]);
-       return (0, UI.jsxs)(pI.b, {
-         level: 2,
-         surface: "panel",
- ... (141 more removed lines; see GitHub link above)
+       } = (0, yV.D)();
```

#### 26. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1123-L1131` → after: `L336-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L336-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L336-L350) · [Before (L1123-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L1123-L1131)

```diff
-         className: "StudioPage StudioMonetise AnimFadeIn",
-         children: [DI && (0, UI.jsxs)("div", {
-           className: "StudioPageHeader",
-           children: [(0, UI.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: sI ? II("creatorMonetise:tab") : (0, cI.o)(II, RI)
-           }), qI && (0, UI.jsxs)(GI.g, {
-             onPointerEnter: mI,
-             onPointerDown: mI,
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

#### 27. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1133` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L352) · [Before (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L1133)

```diff
-               mI(), wI.current = null, CI(!0)
+               iV(VV)
```

#### 28. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1135-L1197` → after: `L354-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L354-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L354-L359) · [Before (L1135-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L1135-L1197)

```diff
-             children: [(0, UI.jsx)(SI.d, {
-               name: "file-lines"
-             }), II("creatorMonetise:agreementTitle")]
-           })]
-         }), EI && YI && tI, "monetiseOnboarding" === RI.tab && (0, UI.jsx)(VI, {
-           status: RI,
-           isOwn: sI,
-           onAccepted: () => {
-             zI(!0)
-           }
-         }), "monetiseRevoked" === RI.tab && sI && (0, UI.jsx)(vI.c, {
-           status: RI
-         }), QI && gI, (nI || "monetiseOnboarding" === RI.tab && sI) && (0, UI.jsx)(wL, {
-           isOwn: sI,
-           joined: nI,
-           state: MI
- ... (47 more removed lines; see GitHub link above)
+             style: {
+               "--background-image": `url(${KV.i[VV]})`
+             },
+             children: KV.g[VV]
+           }, VV) : null))
+         }), MV]
```

#### 29. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L1201-L1547` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L363-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/150.js#L363-L364) · [Before (L1201-L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/150.js#L1201-L1547)

```diff
-   9698: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => XI,
-       i: () => KI
-     });
-     const AI = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
- ... (331 more removed lines; see GitHub link above)
+   8027: () => {},
+   38864: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L4) · [Before (L4-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L4-L19)

```diff
-   7892: (II, LI) => {
-     LI.b = function(II, LI) {
-       if (II && LI) {
-         var eI = Array.isArray(LI) ? LI : LI.split(","),
-           AI = II.name || "",
-           XI = (II.type || "").toLowerCase(),
-           aI = XI.replace(/\/.*$/, "");
-         return eI.some((function(II) {
-           var LI = II.trim().toLowerCase();
-           return "." === LI.charAt(0) ? AI.toLowerCase().endsWith(LI) : LI.endsWith("/*") ? aI === LI.replace(/\/.*$/, "") : XI === LI
-         }))
-       }
-       return !0
-     }
-   },
-   7862: (II, LI, eI) => {
+   38885: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L23-L270` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L8-L12) · [Before (L23-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L23-L270)

```diff
-     var AI = eI(73),
-       XI = eI(7870),
-       aI = eI.n(XI);
- 
-     function KI(II, LI, eI, AI) {
-       return new(eI || (eI = Promise))((function(XI, aI) {
-         function KI(II) {
-           try {
-             fI(AI.next(II))
-           } catch (LI) {
-             aI(LI)
-           }
-         }
- 
-         function SI(II) {
-           try {
- ... (232 more removed lines; see GitHub link above)
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L273` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L15-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L15-L29) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L273)

```diff
-       return "object" === typeof II && null !== II
+       let {
+         locked: GV,
+         children: FV
+       } = VV;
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
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L277-L279` → after: `L53-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L53-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L53-L75) · [Before (L277-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L277-L279)

```diff
-       return hI(II.target.files).map((function(II) {
-         return yI(II)
-       }))
+       const GV = {
+         requested: !1,
+         closed: !1,
+         requestClose: () => {}
+       };
+       KV.NotificationProvider.showCustomPopup({
+         body: FV => (0, eV.jsx)(YV, {
+           flow: GV,
+           close: FV,
+           ...VV
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           GV.requestClose("x")
+         },
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L283-L313` → after: `L79-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L79-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L79-L106) · [Before (L283-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L283-L313)

```diff
-       return KI(this, void 0, void 0, (function() {
-         return SI(this, (function(LI) {
-           switch (LI.label) {
-             case 0:
-               return [4, Promise.all(II.map((function(II) {
-                 return II.getFile()
-               })))];
-             case 1:
-               return [2, LI.sent().map((function(II) {
-                 return yI(II)
-               }))]
-           }
-         }))
-       }))
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       let {
+         flow: GV,
+         close: FV,
+         onCreating: KV,
+         onCreated: gV,
+         onFailedClosed: YV,
+         join: wV
+       } = VV;
+       const {
+         t: oV
+       } = (0, fV.D)(), [OV, tV] = (0, iV.useState)(kV.u), [qV, AV] = (0, iV.useState)(!1), [TV, cV] = (0, iV.useState)(!1), [pV, aV] = (0, iV.useState)(""), BV = (0, iV.useRef)(performance.now()), mV = (0, LV.d)();
+       (0, iV.useEffect)((() => {
+         (0, RV.w)()
+       }), []);
+       const DV = () => (performance.now() - BV.current) / 1e3,
+         CV = VV => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L315-L391` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L108-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L108-L116) · [Before (L315-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L315-L391)

```diff
-         }))
-       }))
-     }
- 
-     function BI(II) {
-       return II.filter((function(II) {
-         return -1 === TI.indexOf(II.name)
-       }))
-     }
- 
-     function hI(II) {
-       if (null === II) return [];
-       for (var LI = [], eI = 0; eI < II.length; eI++) {
-         var AI = II[eI];
-         LI.push(AI)
-       }
- ... (61 more removed lines; see GitHub link above)
+         }),
+         UV = VV => {
+           (0, RV.h)(VV, DV()), GV.requested = !0, cV(!0), KV(!0), aV(""), (0, RV.s)(OV), lV.d.createPersonalWorld(OV).then((VV => {
+             KV(!1);
+             const kV = gV(VV);
+             !GV.closed && mV.current ? (FV(), wV(VV)) : kV || (0, RV.m)("tX")
+           }), (VV => {
+             if (console.error("Failed to create personal world:", VV), KV(!1), GV.requested = !1, GV.closed || !mV.current) return (0, RV.m)("none"), void YV(VV);
+             aV(VV.message), cV(!1)
```

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L393-L409` → after: `L118-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L118-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L118-L198) · [Before (L393-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L393-L409)

```diff
-         }()
-       }))
-     }
- 
-     function mI(II) {
-       return KI(this, void 0, void 0, (function() {
-         return SI(this, (function(LI) {
-           return [2, new Promise((function(LI, eI) {
-             II.file((function(eI) {
-               var AI = yI(eI, II.fullPath);
-               LI(AI)
-             }), (function(II) {
-               eI(II)
-             }))
-           }))]
-         }))
- ... (1 more removed lines; see GitHub link above)
+         };
+       (0, iV.useLayoutEffect)((() => {
+         GV.requestClose = VV => {
+           if (GV.requested || pV) return (0, RV.h)(VV, DV()), void FV();
+           UV(VV)
+         }
+       }));
+       const JV = (0, RV.e)(OV, oV);
+       return (0, eV.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, eV.jsx)(MV.d, {
+           children: oV("homePage:myWorld")
+         }), (0, eV.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, eV.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+ ... (65 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L411` → after: `L200-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L200-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L200-L211) · [Before (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L411)

```diff
-     var UI = eI(7892);
+   },
+   8036: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => dV
+     });
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(7126),
+       fV = FV(1565),
+       KV = FV(1649),
+       yV = FV(1444);
+     const IV = [...lV.k, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L414-L431` → after: `L214-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L214-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L214-L240) · [Before (L414-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L414-L431)

```diff
-       return function(II) {
-         if (Array.isArray(II)) return OI(II)
-       }(II) || function(II) {
-         if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
-       }(II) || DI(II) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function WI(II, LI) {
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
- ... (2 more removed lines; see GitHub link above)
+       const {
+         disabled: GV,
+         hideWrapper: FV
+       } = VV, {
+         t: kV
+       } = (0, fV.D)(), iV = (VV.advancedMode ? IV.map((GV => [GV, VV.callbacks[GV]])) : lV.k.map((GV => [GV, VV.callbacks[GV]]))).map((VV => {
+         let [FV, kV] = VV;
+         return (0, yV.jsx)(XV, {
+           plugin: FV,
+           callbacks: kV,
+           disabled: GV
+         }, FV)
+       }));
+       return FV ? (0, yV.jsx)("div", {
+         className: "PluginsGrid",
+         children: iV
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L435-L492` → after: `L244-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L244-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L244-L285) · [Before (L435-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L435-L492)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? WI(Object(eI), !0).forEach((function(LI) {
-           lI(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : WI(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
-       }
-       return II
-     }
- 
-     function lI(II, LI, eI) {
-       return LI in II ? Object.defineProperty(II, LI, {
-         value: eI,
-         enumerable: !0,
-         configurable: !0,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         plugin: GV,
+         callbacks: {
+           isEnabled: FV,
+           Um: kV
+         },
+         disabled: lV
+       } = VV;
+       const {
+         t: IV
+       } = (0, fV.D)(), dV = FV();
+       return (0, yV.jsxs)(KV.e, {
+         level: 2,
+         className: iV()("PluginCard", {
+           PluginCardEnabled: dV,
+           PluginCardDisabledForm: lV
+ ... (26 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L494-L516` → after: `L287-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L287-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L287-L294) · [Before (L494-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L494-L516)

```diff
-     var MI = "file-invalid-type",
-       NI = "file-too-large",
-       ZI = "file-too-small",
-       jI = "too-many-files",
-       QI = function(II) {
-         II = Array.isArray(II) && 1 === II.length ? II[0] : II;
-         var LI = Array.isArray(II) ? "one of ".concat(II.join(", ")) : II;
-         return {
-           code: MI,
-           message: "File type must be ".concat(LI)
-         }
-       },
-       iI = function(II) {
-         return {
-           code: NI,
-           message: "File is larger than ".concat(II, " ").concat(1 === II ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+     const MV = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L519-L563` → after: `L297-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L297-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L297-L303) · [Before (L519-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L519-L563)

```diff
-         code: jI,
-         message: "Too many files"
-       };
- 
-     function xI(II, LI) {
-       var eI = "application/x-moz-file" === II.type || (0, UI.b)(II, LI);
-       return [eI, eI ? null : QI(LI)]
-     }
- 
-     function YI(II, LI, eI) {
-       if (rI(II.size))
-         if (rI(LI) && rI(eI)) {
-           if (II.size > eI) return [!1, iI(eI)];
-           if (II.size < LI) return [!1, VI(LI)]
-         } else {
-           if (rI(LI) && II.size < LI) return [!1, VI(LI)];
- ... (29 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 13. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L565-L577` → after: `L305-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L305-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L305-L317) · [Before (L565-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L565-L577)

```diff
-     }
- 
-     function PI(II) {
-       return "audio/*" === II || "video/*" === II || "image/*" === II || "text/*" === II || /\w+\/[-+.\w]+/g.test(II)
-     }
- 
-     function bI(II) {
-       return /^.*\.[\w]+$/.test(II)
-     }
-     var kI = ["children"],
-       oI = ["open"],
-       IL = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       LL = ["refKey", "onChange", "onClick"];
+   },
+   38876: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => XV
+     });
+     var kV = FV(1649),
+       iV = (FV(76), FV(1414)),
+       lV = FV.n(iV),
+       fV = FV(7126),
+       KV = FV(481),
+       yV = FV(1565),
+       IV = FV(1444);
```

#### 14. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L580-L637` → after: `L320-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L320-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L320-L354) · [Before (L580-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L580-L637)

```diff
-       return function(II) {
-         if (Array.isArray(II)) return aL(II)
-       }(II) || function(II) {
-         if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
-       }(II) || XL(II) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function AL(II, LI) {
-       return function(II) {
-         if (Array.isArray(II)) return II
-       }(II) || function(II, LI) {
-         var eI = null == II ? null : "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
-         if (null == eI) return;
-         var AI, XI, aI = [],
- ... (42 more removed lines; see GitHub link above)
+       let {
+         value: GV,
+         onChange: FV,
+         showAll: iV,
+         disabled: dV = !1
+       } = VV;
+       const {
+         t: XV
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
+         className: lV()("BloxdForm GamemodeForm", {
+           BasicOptions: !iV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: XV("classic:defaultGamemode")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L641-L653` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L358-L359) · [Before (L641-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L641-L653)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? KL(Object(eI), !0).forEach((function(LI) {
-           fL(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : KL(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
-       }
-       return II
-     }
- 
-     function fL(II, LI, eI) {
-       return LI in II ? Object.defineProperty(II, LI, {
+       let {
+         mapTypes: GV,
```

#### 16. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L655-L1075` → after: `L361-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L361-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L361-L393) · [Before (L655-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L655-L1075)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : II[LI] = eI, II
-     }
- 
-     function GL(II, LI) {
-       if (null == II) return {};
-       var eI, AI, XI = function(II, LI) {
-         if (null == II) return {};
-         var eI, AI, XI = {},
-           aI = Object.keys(II);
-         for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || (XI[eI] = II[eI]);
-         return XI
-       }(II, LI);
-       if (Object.getOwnPropertySymbols) {
- ... (405 more removed lines; see GitHub link above)
+         onChange: iV,
+         showAll: dV,
+         disabled: XV = !1,
+         children: MV
+       } = VV;
+       const {
+         t: LV
+       } = (0, yV.D)();
+       return (0, IV.jsxs)("div", {
+         className: lV()("BloxdForm MapTypeForm", {
+           BasicOptions: !dV
+         }),
+         children: [(0, IV.jsx)("div", {
+           className: "SectionTitle",
+           children: LV("customLobby:mapType")
+         }), (0, IV.jsx)(kV.e, {
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1078-L1116` → after: `L396-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L396-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/151.js#L396-L398) · [Before (L1078-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/151.js#L1078-L1116)

```diff
- 
-     function vL(II, LI) {
-       switch (LI.type) {
-         case "focus":
-           return SL(SL({}, II), {}, {
-             kF: !0
-           });
-         case "blur":
-           return SL(SL({}, II), {}, {
-             kF: !1
-           });
-         case "openDialog":
-           return SL(SL({}, TL), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (23 more removed lines; see GitHub link above)
+   },
+   8027: () => {},
+   38864: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L5-L18198` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L4-L6) · [Before (L5-L18198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L5-L18198)

```diff
-   9047: function(II, LI, eI) {
-     var AI;
-     ! function() {
-       var XI, aI = 1e9,
-         KI = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         SI = !0,
-         fI = "[DecimalError] ",
-         GI = fI + "Invalid argument: ",
-         uI = fI + "Exponent out of range: ",
-         yI = Math.floor,
- ... (18178 more removed lines; see GitHub link above)
+   9721: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => UG
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18200-L18399` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L8-L32) · [Before (L18200-L18399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18200-L18399)

```diff
-     var va = eI(9068),
-       ca = eI(8934);
- 
-     function Ja(II) {
-       for (var LI = II.length, eI = new Array(LI); --LI >= 0;) eI[LI] = LI;
-       return eI
-     }
- 
-     function Ba(II, LI) {
-       return II[LI]
-     }
- 
-     function ha(II) {
-       const LI = [];
-       return LI.key = II, LI
-     }
- ... (184 more removed lines; see GitHub link above)
+     FV(7981);
+     var kV = FV(76),
+       iV = FV(2054),
+       lV = FV(7972),
+       fV = FV(1565),
+       KV = FV(1897),
+       yV = FV(1988),
+       IV = FV(1979),
+       dV = FV(1463),
+       XV = FV(1472),
+       MV = FV(1186),
+       LV = FV(9727),
+       jV = FV(9733),
+       RV = FV(7969),
+       eV = FV(9741),
+       gV = (FV(9736), FV(9755)),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18402-L18448` → after: `L35-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L35-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L35-L55) · [Before (L18402-L18448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18402-L18448)

```diff
-       var LI = KK(II, 2),
-         eI = LI[0],
-         AI = LI[1],
-         XI = eI,
-         aI = AI;
-       return eI > AI && (XI = AI, aI = eI), [XI, aI]
-     }
- 
-     function uK(II, LI, eI) {
-       if (II.lte(0)) return new(Ya())(0);
-       var AI = XK.getDigitCount(II.toNumber()),
-         XI = new(Ya())(10).pow(AI),
-         aI = II.div(XI),
-         KI = 1 !== AI ? .05 : .1,
-         SI = new(Ya())(Math.ceil(aI.div(KI).toNumber())).add(eI).mul(KI).mul(XI);
-       return LI ? SI : new(Ya())(Math.ceil(SI))
- ... (31 more removed lines; see GitHub link above)
+       let {
+         canEdit: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)();
+       return (0, TV.jsxs)(wV.e, {
+         level: 2,
+         surface: "panel",
+         className: "StudioMonetiseSection StudioMonetiseNoGames",
+         children: [(0, TV.jsx)(KV.e, {
+           name: "gamepad"
+         }), (0, TV.jsx)("p", {
+           children: FV(GV ? "creatorMonetise:noGames" : "creatorMonetise:noGamesDev")
+         }), GV && (0, TV.jsxs)(YV.LinkPreserveSearch, {
+           className: "StudioMonetiseLink StudioMonetiseNoGamesLink",
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18517-L18521` → after: `L60-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L60-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L60-L98) · [Before (L18517-L18521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18517-L18521)

```diff
-       return pK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, pK(II)
+       let {
+         game: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), kV = GV.products.filter((VV => "membership" === VV.kind)).length, iV = GV.products.filter(gV.f).length, lV = GV.products.filter(qV.v).length;
+       return (0, TV.jsx)("li", {
+         children: (0, TV.jsxs)(YV.LinkPreserveSearch, {
+           className: "StudioMonetiseGame",
+           to: (0, AV.d)(GV.schematicId),
+           children: [(0, TV.jsxs)("span", {
+             className: "StudioMonetiseGameText",
+             children: [(0, TV.jsx)("span", {
+               className: "StudioMonetiseGameTitle",
+               children: GV.published ? GV.name : FV("creatorMonetise:gameDraft", {
+                 name: GV.name
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18525-L18544` → after: `L102-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L102-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L102-L154) · [Before (L18525-L18544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18525-L18544)

```diff
-       return function(II) {
-         if (Array.isArray(II)) return dK(II)
-       }(II) || function(II) {
-         if ("undefined" !== typeof Symbol && null != II[Symbol.iterator] || null != II["@@iterator"]) return Array.from(II)
-       }(II) || function(II, LI) {
-         if (!II) return;
-         if ("string" === typeof II) return dK(II, LI);
-         var eI = Object.prototype.toString.call(II).slice(8, -1);
-         "Object" === eI && II.constructor && (eI = II.constructor.name);
-         if ("Map" === eI || "Set" === eI) return Array.from(II);
-         if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return dK(II, LI)
-       }(II) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       let {
+         owner: GV,
+         justAccepted: FV,
+         state: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)(), lV = null === GV, IV = "loaded" === kV.status ? kV.data : null, dV = null === IV ? 0 : (0, tV.c)(IV);
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [FV && (0, TV.jsxs)("div", {
+           className: "StudioMonetiseNotice StudioMonetiseNoticeSuccess",
+           children: [(0, TV.jsx)(KV.e, {
+             name: "circle-check"
+           }), iV("creatorMonetise:accepted")]
+         }), "monetiseRevoked" === (null === GV || void 0 === GV ? void 0 : GV.tab) && (0, TV.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18547-L18555` → after: `L178-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L178-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L178-L192) · [Before (L18547-L18555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18547-L18555)

```diff
-     function CK(II, LI) {
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
-       }
-       return eI
+     function rV() {
+       const {
+         t: VV
+       } = (0, fV.D)(), {
+         userContext: GV
+       } = (0, XV.e)(), FV = GV.isLoggedIn();
+       return (0, TV.jsx)(IV.W, {
+         className: "StudioMonetiseFix",
+         onClick: () => {
+           FV ? CV.f.openAccountSettings() : (0, UV.d)({
+             titleKey: "creatorMonetise:logInTitle"
+           })
+         },
+         children: VV(FV ? "creatorMonetise:accountLoginLink" : "creatorMonetise:accountLoginLogIn")
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18559-L18564` → after: `L196-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L196-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L196-L229) · [Before (L18559-L18564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18559-L18564)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? CK(Object(eI), !0).forEach((function(LI) {
-           mK(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : CK(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
+       let {
+         status: GV,
+         isOwn: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)();
+       return (0, TV.jsx)("ul", {
+         className: "StudioMonetiseRequirementList",
+         children: RV.f.map((VV => {
+           const iV = GV.requirements[VV];
+           return (0, TV.jsxs)(wV.e, {
+             level: 2,
+             surface: "card",
+             as: "li",
+             className: DV()("StudioMonetiseRequirement", {
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18566-L18592` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L231) · [Before (L18566-L18592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18566-L18592)

```diff
-       }
-       return II
-     }
- 
-     function mK(II, LI, eI) {
-       return (LI = function(II) {
-         var LI = function(II, LI) {
-           if ("object" != pK(II) || !II) return II;
-           var eI = II[Symbol.toPrimitive];
-           if (void 0 !== eI) {
-             var AI = eI.call(II, LI || "default");
-             if ("object" != pK(AI)) return AI;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === LI ? String : Number)(II)
-         }(II, "string");
- ... (11 more removed lines; see GitHub link above)
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18595-L18697` → after: `L234-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L234-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L234-L261) · [Before (L18595-L18697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18595-L18697)

```diff
-     function sK(II, LI, eI, AI) {
-       var XI = Oa()(II, (function(II) {
-         return UK(II, LI)
-       }));
-       if ("number" === eI) {
-         var aI = XI.filter((function(II) {
-           return (0, JK.y)(II) || parseFloat(II)
-         }));
-         return aI.length ? [Ca()(aI), za()(aI)] : [1 / 0, -1 / 0]
-       }
-       return (AI ? XI.filter((function(II) {
-         return !ma()(II)
-       })) : XI).map((function(II) {
-         return (0, JK.w)(II) || II instanceof Date ? II : ""
-       }))
-     }
- ... (87 more removed lines; see GitHub link above)
+     function WV(VV) {
+       let {
+         status: GV,
+         isOwn: FV,
+         onAccepted: iV
+       } = VV;
+       const {
+         t: yV
+       } = (0, fV.D)(), [dV, MV] = (0, kV.useState)(!1), [jV, eV] = (0, kV.useState)(!1), [gV, YV] = (0, kV.useState)(!1), oV = null !== GV.agreement, {
+         unmetCount: OV,
+         canAccept: tV
+       } = (0, RV.r)(GV, FV), qV = function(VV) {
+         return 0 === VV ? null : 1 === VV ? "creatorMonetise:acceptNeedsOne" : "creatorMonetise:acceptNeedsBoth"
+       }(OV), {
+         userContext: AV
+       } = (0, XV.e)();
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18699-L18731` → after: `L263-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L263-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L263-L310) · [Before (L18699-L18731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18699-L18731)

```diff
-             }
-           }
-         return aI
-       },
-       nK = function(II) {
-         var LI = II.barGap,
-           eI = II.barCategoryGap,
-           AI = II.bandSize,
-           XI = II.sizeList,
-           aI = void 0 === XI ? [] : XI,
-           KI = II.maxBarSize,
-           SI = aI.length;
-         if (SI < 1) return null;
-         var fI, GI = (0, JK.k)(LI, AI, 0, !0),
-           uI = [];
-         if (aI[0].barSize === +aI[0].barSize) {
- ... (17 more removed lines; see GitHub link above)
+             }), (0, TV.jsx)("h1", {
+               className: "StudioMonetiseHeroTitle",
+               children: FV ? yV("creatorMonetise:onboardingTitle") : (0, RV.l)(yV, GV)
+             })]
+           }), (0, TV.jsx)("ul", {
+             className: "StudioMonetisePerks",
+             children: uV.map((VV => {
+               let {
+                 id: GV,
+                 icon: FV,
+                 titleKey: kV,
+                 bodyKey: iV
+               } = VV;
+               return (0, TV.jsxs)(wV.e, {
+                 level: 2,
+                 surface: "card",
+ ... (32 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18733-L19001` → after: `L312-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L312-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L312-L326) · [Before (L18733-L19001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L18733-L19001)

```diff
-               AI = [].concat(zK(II), [eI]);
-             return vI = AI[AI.length - 1].position, LI.stackList && LI.stackList.length && LI.stackList.forEach((function(II) {
-               AI.push({
-                 item: II,
-                 position: vI
-               })
-             })), AI
-           }), uI)
-         } else {
-           var cI = (0, JK.k)(eI, AI, 0, !0);
-           AI - 2 * cI - (SI - 1) * GI <= 0 && (GI = 0);
-           var JI = (AI - 2 * cI - (SI - 1) * GI) / SI;
-           JI > 1 && (JI >>= 0);
-           var BI = KI === +KI ? Math.min(JI, KI) : JI;
-           fI = aI.reduce((function(II, LI, eI) {
-             var AI = [].concat(zK(II), [{
- ... (253 more removed lines; see GitHub link above)
+               children: [(0, TV.jsx)(KV.e, {
+                 name: tV ? RV.o.icon : "lock"
+               }), yV(null !== qV && void 0 !== qV ? qV : RV.o.labelKey)]
+             }), gV && (0, TV.jsx)("div", {
+               className: "StudioMonetiseAcceptError",
+               children: yV("creatorMonetise:enableFailed")
+             })]
+           })]
+         }), dV && (0, TV.jsx)(LV.b, {
+           close: () => {
+             MV(!1)
+           },
+           mode: {
+             kind: "accept",
+             onAccepted: iV
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19003-L19023` → after: `L328-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L328-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L328-L345) · [Before (L19003-L19023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19003-L19023)

```diff
-         },
-         positive: function(II) {
-           var LI = II.length;
-           if (!(LI <= 0))
-             for (var eI = 0, AI = II[0].length; eI < AI; ++eI)
-               for (var XI = 0, aI = 0; aI < LI; ++aI) {
-                 var KI = Na()(II[aI][eI][1]) ? II[aI][eI][0] : II[aI][eI][1];
-                 KI >= 0 ? (II[aI][eI][0] = XI, II[aI][eI][1] = XI + KI, XI = II[aI][eI][1]) : (II[aI][eI][0] = 0, II[aI][eI][1] = 0)
-               }
-         }
-       },
-       tK = function(II, LI, eI) {
-         var AI = LI.map((function(II) {
-             return II.props.dataKey
-           })),
-           XI = qK[eI],
- ... (5 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+     var vV = FV(1870),
+       SV = FV(8051);
+     const PV = [{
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
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19025-L19111` → after: `L347-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L347-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L347-L351) · [Before (L19025-L19111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19025-L19111)

```diff
-             function XI(XI) {
-               var aI, KI, SI = Array.from(II.apply(this, arguments), ha),
-                 fI = SI.length,
-                 GI = -1;
-               for (const II of XI)
-                 for (aI = 0, ++GI; aI < fI; ++aI)(SI[aI][GI] = [0, +AI(II, SI[aI].key, GI, XI)]).data = II;
-               for (aI = 0, KI = (0, va.c)(LI(SI)); aI < fI; ++aI) SI[KI[aI]].index = aI;
-               return eI(SI, KI), SI
-             }
-             return XI.keys = function(LI) {
-               return arguments.length ? (II = "function" === typeof LI ? LI : (0, ca.c)(Array.from(LI)), XI) : II
-             }, XI.value = function(II) {
-               return arguments.length ? (AI = "function" === typeof II ? II : (0, ca.c)(+II), XI) : AI
-             }, XI.order = function(II) {
-               return arguments.length ? (LI = null == II ? Ja : "function" === typeof II ? II : (0, ca.c)(Array.from(II)), XI) : LI
-             }, XI.offset = function(II) {
- ... (71 more removed lines; see GitHub link above)
+     function HV() {
+       const {
+         t: VV
+       } = (0, fV.D)(), [GV, FV] = (0, kV.useState)(!1), iV = () => {
+         FV(!1)
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19113-L19129` → after: `L353-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L353-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L353-L399) · [Before (L19113-L19129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19113-L19129)

```diff
- 
-     function bK(II) {
-       var LI = II.axis,
-         eI = II.ticks,
-         AI = II.bandSize,
-         XI = II.entry,
-         aI = II.index,
-         KI = II.dataKey;
-       if ("category" === LI.type) {
-         if (!LI.allowDuplicatedCategory && LI.dataKey && !ma()(XI[LI.dataKey])) {
-           var SI = (0, JK.d)(eI, "value", XI[LI.dataKey]);
-           if (SI) return SI.coordinate + AI / 2
-         }
-         return eI[aI] ? eI[aI].coordinate + AI / 2 : null
-       }
-       var fI = UK(XI, ma()(KI) ? LI.dataKey : KI);
- ... (1 more removed lines; see GitHub link above)
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [(0, TV.jsx)("button", {
+           type: "button",
+           className: "CreatorPayoutHelpButton",
+           "aria-label": VV("creatorPayout:help"),
+           onClick: () => {
+             FV(!0)
+           },
+           children: (0, TV.jsx)(KV.e, {
+             name: "circle-question"
+           })
+         }), GV && (0, TV.jsx)(vV.i, {
+           close: iV,
+           exitButton: !0,
+           tone: "neutral",
+           title: "creatorPayout:helpTitle",
+ ... (31 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19131-L19242` → after: `L401-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L401-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L401-L412) · [Before (L19131-L19242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19131-L19242)

```diff
-     var kK = function(II) {
-         var LI = II.axis,
-           eI = II.ticks,
-           AI = II.offset,
-           XI = II.bandSize,
-           aI = II.entry,
-           KI = II.index;
-         if ("category" === LI.type) return eI[KI] ? eI[KI].coordinate + AI : null;
-         var SI = UK(aI, LI.dataKey, LI.domain[KI]);
-         return ma()(SI) ? null : LI.scale(SI) - XI / 2 + AI
-       },
-       oK = function(II) {
-         var LI = II.numericAxis,
-           eI = LI.scale.domain();
-         if ("number" === LI.type) {
-           var AI = Math.min(eI[0], eI[1]),
- ... (96 more removed lines; see GitHub link above)
+     var nV = FV(7231);
+     const xV = 110.01100110011001,
+       sV = xV / .23,
+       NV = 5.99;
+     const zV = [50, 100, 150, 250, 500, 750, 1e3],
+       bV = [{
+         fromUsd: 1e3,
+         stepUsd: 250
+       }, {
+         fromUsd: 1e4,
+         stepUsd: 1e3
+       }];
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19245-L19249` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L415-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L415-L421) · [Before (L19245-L19249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19245-L19249)

```diff
-       return XI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, XI(II)
+       const GV = zV.find((GV => GV > VV));
+       if (void 0 !== GV) return GV;
+       const {
+         fromUsd: FV,
+         stepUsd: kV
+       } = bV.reduce(((GV, FV) => FV.fromUsd <= VV ? FV : GV));
+       return FV + (Math.floor((VV - FV) / kV) + 1) * kV
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19252-L19260` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L424-L425) · [Before (L19252-L19260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19252-L19260)

```diff
-     function aI(II, LI) {
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
-       }
-       return eI
+     function QV(VV) {
+       return Math.round(VV * sV)
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19264-L19270` → after: `L429-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L429-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L429-L437) · [Before (L19264-L19270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19264-L19270)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? aI(Object(eI), !0).forEach((function(LI) {
-           SI(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : aI(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
+       const GV = [];
+       for (let FV = hV(0);; FV = hV(FV)) {
+         const kV = QV(FV),
+           iV = VV >= kV;
+         if (GV.push({
+             payoutUsd: FV,
+             barSuperGems: kV,
+             reached: iV
+           }), !iV) return GV
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19295-L19426` → after: `L440-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L440-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L440-L450) · [Before (L19295-L19426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19295-L19426)

```diff
-     var fI = {
-         widthCache: {},
-         cacheCount: 0
-       },
-       GI = {
-         position: "absolute",
-         top: "-20000px",
-         left: 0,
-         padding: 0,
-         margin: 0,
-         border: "none",
-         whiteSpace: "pre"
-       },
-       uI = "recharts_measurement_span";
-     var yI = function(II) {
-         var LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (116 more removed lines; see GitHub link above)
+     var GG = FV(2603),
+       FG = FV(9974);
+     const kG = {
+       superGems: 0,
+       memberCoreDays: 0,
+       barPosition: 0,
+       rolledOver: 0,
+       periodStart: null,
+       milestones: VG(0),
+       transactions: []
+     };
```

#### 20. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19428-L19445` → after: `L452-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L452-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L452-L473) · [Before (L19428-L19445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19428-L19445)

```diff
-     function mI(II, LI, eI) {
-       return II && II.length ? II.find((function(II) {
-         return II && ("function" === typeof LI ? LI(II) : fI()(II, LI)) === eI
-       })) : null
-     }
-     var UI = function(II) {
-         if (!II || !II.length) return null;
-         for (var LI = II.length, eI = 0, AI = 0, XI = 0, aI = 0, KI = 1 / 0, SI = -1 / 0, fI = 0, GI = 0, uI = 0; uI < LI; uI++) eI += fI = II[uI].cx || 0, AI += GI = II[uI].cy || 0, XI += fI * GI, aI += fI * fI, KI = Math.min(KI, fI), SI = Math.max(SI, fI);
-         var yI = LI * aI !== eI * eI ? (LI * XI - eI * AI) / (LI * aI - eI * eI) : 0;
-         return {
-           xmin: KI,
-           xmax: SI,
-           a: yI,
-           b: (AI - yI * eI) / LI
-         }
-       },
- ... (2 more removed lines; see GitHub link above)
+     function iG(VV, GV) {
+       let {
+         visible: FV,
+         fading: kV
+       } = GV;
+       const {
+         milestones: iV,
+         rolledOver: lV,
+         barPosition: fV
+       } = VV, KV = iV.length - 1, yV = Math.max(0, KV - (FV - 1)), IV = 0 === yV ? 0 : iV[yV - 1].payoutUsd, dV = 0 === yV ? 0 : iV[yV - 1].barSuperGems, XV = FV + kV, MV = [];
+       for (let qV = yV, AV = IV; MV.length < XV; qV++) {
+         var LV, jV;
+         const VV = qV < iV.length ? iV[qV] : null;
+         AV = null !== (LV = null === VV || void 0 === VV ? void 0 : VV.payoutUsd) && void 0 !== LV ? LV : hV(AV);
+         const GV = qV < KV ? "reached" : qV === KV ? "next" : "ahead",
+           kV = Math.max(0, MV.length + 1 - FV);
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19447-L19464` → after: `L475-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L475-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L475-L501) · [Before (L19447-L19464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19447-L19464)

```diff
-   },
-   8818: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => AI
-     });
-     var AI = {
-       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
-       get: function(II) {
-         return AI[II]
-       },
-       set: function(II, LI) {
-         if ("string" === typeof II) AI[II] = LI;
-         else {
-           var eI = Object.keys(II);
-           eI && eI.length && eI.forEach((function(LI) {
-             AI[LI] = II[LI]
- ... (2 more removed lines; see GitHub link above)
+       const RV = VV => {
+           let GV = dV;
+           for (const [FV, kV] of MV.entries()) {
+             if (VV < kV.barSuperGems) return (0, GG.d)((FV + (VV - GV) / (kV.barSuperGems - GV)) / XV, 0, 1);
+             GV = kV.barSuperGems
+           }
+           return 1
+         },
+         eV = RV(fV),
+         gV = Math.min(eV, RV(lV)),
+         YV = Math.max(0, VV.superGems),
+         wV = (oV = VV.memberCoreDays, Math.round(oV * NV * xV / 7));
+       var oV;
+       const OV = YV + wV === 0 ? 0 : wV / (YV + wV),
+         tV = eV - gV;
+       return {
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19467-L19483` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L504-L506) · [Before (L19467-L19483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19467-L19483)

```diff
-   },
-   9086: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => AI
-     });
-     var AI = function(II, LI) {
-       var eI = II.alwaysShow,
-         AI = II.ifOverflow;
-       return eI && (AI = "extendDomain"), AI === LI
-     }
-   },
-   8296: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => AI
-     });
-     var AI = function(II, LI) {
- ... (1 more removed lines; see GitHub link above)
+ 
+     function lG(VV) {
+       return VV < 1e4 ? VV.toLocaleString() : (0, FG.b)(VV)
```

#### 23. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19485-L19492` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L508-L509) · [Before (L19485-L19492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19485-L19492)

```diff
-   },
-   9077: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => SI,
-       i: () => TI,
-       j: () => GI
-     });
-     eI(8293), eI(73), eI(8156);
+     var fG = FV(9981),
+       KG = FV(9986);
```

#### 24. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19495-L19499` → after: `L512-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L512-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L512-L531) · [Before (L19495-L19499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19495-L19499)

```diff
-       return AI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, AI(II)
+       let {
+         line: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), kV = function(VV) {
+         return null !== VV.priceSuperGems && VV.barSuperGems < VV.priceSuperGems ? VV.priceSuperGems : null
+       }(GV);
+       return (0, TV.jsxs)("span", {
+         className: DV()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== kV && GV.barSuperGems <= 0
+         }),
+         children: [(0, TV.jsx)(JV.l, {}), null !== kV && (0, TV.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: kV.toLocaleString()
+         }), GV.barSuperGems.toLocaleString(), null !== GV.reason && (0, TV.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19503-L19508` → after: `L535-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L535-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L535-L540) · [Before (L19503-L19508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19503-L19508)

```diff
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
+       var FV, kV;
+       switch (GV.kind) {
+         case "adjustment":
+           return null !== (FV = GV.note) && void 0 !== FV ? FV : VV("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (kV = GV.productName) && void 0 !== kV ? kV : GV.sku
```

#### 26. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19514-L19522` → after: `L588-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L588-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L588-L593) · [Before (L19514-L19522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19514-L19522)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? XI(Object(eI), !0).forEach((function(LI) {
-           KI(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : XI(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
-       }
-       return II
+       let {
+         children: GV
+       } = VV;
+       return (0, TV.jsx)(TV.Fragment, {
+         children: (0, nV.b)() && GV
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19526-L19543` → after: `L597-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L597-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L597-L600) · [Before (L19526-L19543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19526-L19543)

```diff
-       return (LI = function(II) {
-         var LI = function(II, LI) {
-           if ("object" != AI(II) || !II) return II;
-           var eI = II[Symbol.toPrimitive];
-           if (void 0 !== eI) {
-             var XI = eI.call(II, LI || "default");
-             if ("object" != AI(XI)) return XI;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === LI ? String : Number)(II)
-         }(II, "string");
-         return "symbol" == AI(LI) ? LI : LI + ""
-       }(LI)) in II ? Object.defineProperty(II, LI, {
-         value: eI,
-         enumerable: !0,
-         configurable: !0,
- ... (2 more removed lines; see GitHub link above)
+       return (0, TV.jsx)(dG, {
+         line: VV,
+         isOwn: FV
+       }, GV)
```

#### 28. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19664-L19679` → after: `L603-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L603-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L603-L643) · [Before (L19664-L19679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19664-L19679)

```diff
-     function zI(II, LI) {
-       if (null == II) return {};
-       var eI, AI, XI = function(II, LI) {
-         if (null == II) return {};
-         var eI = {};
-         for (var AI in II)
-           if (Object.prototype.hasOwnProperty.call(II, AI)) {
-             if (LI.indexOf(AI) >= 0) continue;
-             eI[AI] = II[AI]
-           } return eI
-       }(II, LI);
-       if (Object.getOwnPropertySymbols) {
-         var aI = Object.getOwnPropertySymbols(II);
-         for (AI = 0; AI < aI.length; AI++) eI = aI[AI], LI.indexOf(eI) >= 0 || Object.prototype.propertyIsEnumerable.call(II, eI) && (XI[eI] = II[eI])
-       }
-       return XI
+     function RG(VV) {
+       let {
+         progress: GV,
+         isOwn: FV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)(), [lV, yV] = (0, kV.useState)(!1), {
+         transactions: IV
+       } = GV, dV = IV.slice(0, lV ? MG : XG);
+       return (0, TV.jsxs)("div", {
+         className: "CreatorPayoutSales",
+         children: [(0, TV.jsx)("h3", {
+           className: "CreatorPayoutSubTitle",
+           children: iV(null === GV.periodStart ? "creatorPayout:salesTitle" : "creatorPayout:salesTitleMonth")
+         }), 0 === IV.length && (0, TV.jsx)("p", {
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19683-L19687` → after: `L652-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L652-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L652-L657) · [Before (L19683-L19687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19683-L19687)

```diff
-       return dI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, dI(II)
+       let {
+         part: GV
+       } = VV;
+       return (0, TV.jsx)("span", {
+         className: eG[GV]
+       })
```

#### 30. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19689-L19706` → after: `L659-L663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L659-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L659-L663) · [Before (L19689-L19706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19689-L19706)

```diff
-     var CI = {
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
- ... (2 more removed lines; see GitHub link above)
+     var YG = FV(1990);
+     const wG = 4,
+       oG = {
+         visible: 7,
+         fading: 2
```

#### 31. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19708-L19715` → after: `L665-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L665-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L665-L667) · [Before (L19708-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19708-L19715)

```diff
-       mI = null,
-       UI = null,
-       sI = function II(LI) {
-         if (LI === mI && Array.isArray(UI)) return UI;
-         var eI = [];
-         return HI.Children.forEach(LI, (function(LI) {
-           KI()(LI) || ((0, vI.isFragment)(LI) ? eI = eI.concat(II(LI.props.children)) : eI.push(LI))
-         })), UI = eI, mI = LI, eI
+       OG = {
+         visible: 3,
+         fading: 1
```

#### 32. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19718-L19725` → after: `L705-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L705-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L705-L803) · [Before (L19718-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19718-L19725)

```diff
-     function WI(II, LI) {
-       var eI = [],
-         AI = [];
-       return AI = Array.isArray(LI) ? LI.map((function(II) {
-         return wI(II)
-       })) : [wI(LI)], sI(II).forEach((function(II) {
-         var LI = XI()(II, "type.displayName") || XI()(II, "type.name"); - 1 !== AI.indexOf(LI) && eI.push(II)
-       })), eI
+     function qG(VV) {
+       let {
+         track: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), {
+         milestones: kV,
+         fill: iV,
+         filled: lV,
+         startUsd: yV,
+         fadeFrom: IV,
+         nextUsd: dV
+       } = GV, XV = kV.length, MV = {
+         transform: `translateX(${0===lV?"-100%":`max(${100*(lV-1)}%, -100% + ${wG}px)`})`
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19728-L19818` → after: `L806-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L806-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L806-L862) · [Before (L19728-L19818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19728-L19818)

```diff
-     function FI(II, LI) {
-       var eI = WI(II, LI);
-       return eI && eI[0]
-     }
-     var lI = function(II) {
-         if (!II || !II.props) return !1;
-         var LI = II.props,
-           eI = LI.width,
-           AI = LI.height;
-         return !(!(0, cI.y)(eI) || eI <= 0 || !(0, cI.y)(AI) || AI <= 0)
-       },
-       nI = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       DI = function(II) {
-         return II && II.type && fI()(II.type) && nI.indexOf(II.type) >= 0
-       },
-       OI = function(II) {
- ... (75 more removed lines; see GitHub link above)
+     function AG(VV) {
+       let {
+         progress: GV,
+         joined: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)(), iV = iG(GV, (0, MV.g)(dV.s) ? OG : oG), {
+         fill: lV,
+         unlockedUsd: yV
+       } = iV;
+       return (0, TV.jsxs)(TV.Fragment, {
+         children: [(0, TV.jsx)(qG, {
+           track: iV
+         }), FV && (0, TV.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+ ... (41 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19833-L19837` → after: `L866-L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L866-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L866-L906) · [Before (L19833-L19837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19833-L19837)

```diff
-       return KI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, KI(II)
+       let {
+         isOwn: GV,
+         joined: FV,
+         state: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)();
+       let lV = kG;
+       return FV && (lV = "loaded" === kV.status ? kV.data : null), (0, TV.jsxs)(wV.e, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, TV.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (25 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19841-L19848` → after: `L914-L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L914-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L914-L916) · [Before (L19841-L19848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19841-L19848)

```diff
-       var eI = Object.keys(II);
-       if (Object.getOwnPropertySymbols) {
-         var AI = Object.getOwnPropertySymbols(II);
-         LI && (AI = AI.filter((function(LI) {
-           return Object.getOwnPropertyDescriptor(II, LI).enumerable
-         }))), eI.push.apply(eI, AI)
-       }
-       return eI
+       const FV = new Set(VV);
+       for (const kV of GV) FV.add(kV.product.schematicId);
+       return [...FV]
```

#### 36. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19852-L19860` → after: `L920-L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L920-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L920-L959) · [Before (L19852-L19860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19852-L19860)

```diff
-       for (var LI = 1; LI < arguments.length; LI++) {
-         var eI = null != arguments[LI] ? arguments[LI] : {};
-         LI % 2 ? SI(Object(eI), !0).forEach((function(LI) {
-           GI(II, LI, eI[LI])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(II, Object.getOwnPropertyDescriptors(eI)) : SI(Object(eI)).forEach((function(LI) {
-           Object.defineProperty(II, LI, Object.getOwnPropertyDescriptor(eI, LI))
-         }))
-       }
-       return II
+       let {
+         game: {
+           schematicId: GV,
+           items: FV
+         },
+         assets: kV,
+         onProduct: iV,
+         onDeleted: lV
+       } = VV;
+       const {
+         t: yV
+       } = (0, fV.D)(), [{
+         product: IV,
+         gameName: dV,
+         ownerName: XV
+       }] = FV;
+ ... (24 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19863-L19881` → after: `L962-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L962-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L962-L1021) · [Before (L19863-L19881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19863-L19881)

```diff
-     function GI(II, LI, eI) {
-       return (LI = function(II) {
-         var LI = function(II, LI) {
-           if ("object" != KI(II) || !II) return II;
-           var eI = II[Symbol.toPrimitive];
-           if (void 0 !== eI) {
-             var AI = eI.call(II, LI || "default");
-             if ("object" != KI(AI)) return AI;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === LI ? String : Number)(II)
-         }(II, "string");
-         return "symbol" == KI(LI) ? LI : LI + ""
-       }(LI)) in II ? Object.defineProperty(II, LI, {
-         value: eI,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function CG(VV) {
+       let {
+         load: {
+           state: GV,
+           loadingMore: FV,
+           loadMore: iV,
+           onProduct: lV,
+           onDeleted: dV
+         }
+       } = VV;
+       const {
+         t: XV
+       } = (0, fV.D)(), MV = (0, pG.c)(), LV = "loaded" === GV.status ? GV.data : null, jV = (0, kV.useMemo)((() => null === LV ? [] : function(VV) {
+         let {
+           items: GV,
+           games: FV
+ ... (44 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19883-L19896` → after: `L1023-L1065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1023-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1023-L1065) · [Before (L19883-L19896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19883-L19896)

```diff
-     var uI = function(II) {
-       var LI = II.children,
-         eI = II.formattedGraphicalItems,
-         KI = II.legendWidth,
-         SI = II.legendContent,
-         GI = (0, aI.l)(LI, AI.e);
-       if (!GI) return null;
-       var uI, yI = AI.e.defaultProps,
-         TI = void 0 !== yI ? fI(fI({}, yI), GI.props) : {};
-       return uI = GI.props && GI.props.payload ? GI.props && GI.props.payload : "children" === SI ? (eI || []).reduce((function(II, LI) {
-         var eI = LI.item,
-           AI = LI.props,
-           XI = AI.sectors || AI.data || [];
-         return II.concat(XI.map((function(II) {
+ 
+     function UG() {
+       const {
+         t: VV
+       } = (0, fV.D)(), {
+         dbId: GV
+       } = (0, iV.r)(), {
+         userContext: FV
+       } = (0, XV.e)(), YV = (0, RV.v)(GV, {
+         refresh: !0
+       }), [wV, oV] = (0, kV.useState)(!1), [OV, tV] = (0, kV.useState)(!1), qV = (0, kV.useRef)(null), AV = () => {
+         qV.current ??= RV.d.prefetch(FV)
+       };
+       (0, kV.useEffect)((() => () => {
+         var VV;
+         null === (VV = qV.current) || void 0 === VV || VV.call(qV)
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19898-L19901` → after: `L1067-L1169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1067-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1067-L1169) · [Before (L19898-L19901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19898-L19901)

```diff
-             type: GI.props.iconType || eI.props.legendType,
-             value: II.name,
-             color: II.fill,
-             payload: II
+             state: lV,
+             loadingMore: KV,
+             loadMore: VV => {
+               yV(!0), (0, eV.j)(FV, VV).then((VV => {
+                 fV((GV => ({
+                   items: [...GV.items, ...VV.items],
+                   cursor: VV.cursor,
+                   games: mG(GV.games, VV.items)
+                 })))
+               })).catch((VV => {
+                 console.error("Failed to load more of the creator product review queue", VV), cG.NotificationProvider.showAlertPopup({
+                   title: "creatorMonetise:queueFailed"
+                 })
+               })).finally((() => {
+                 yV(!1)
+               }))
+ ... (87 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19903-L19921` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1171) · [Before (L19903-L19921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19903-L19921)

```diff
-         })))
-       }), []) : (eI || []).map((function(II) {
-         var LI = II.item,
-           eI = LI.type.defaultProps,
-           AI = void 0 !== eI ? fI(fI({}, eI), LI.props) : {},
-           aI = AI.dataKey,
-           KI = AI.name,
-           SI = AI.legendType;
-         return {
-           inactive: AI.hide,
-           dataKey: aI,
-           type: TI.iconType || SI || "square",
-           color: (0, XI.L)(LI),
-           value: KI || aI,
-           payload: AI
-         }
- ... (3 more removed lines; see GitHub link above)
+         })]
```

#### 41. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19925` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1175) · [Before (L19925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19925)

```diff
-   8827: (II, LI, eI) => {
+   8051: (VV, GV, FV) => {
```

#### 42. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19929` → after: `L1179-L1180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1179-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1179-L1180) · [Before (L19929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19929)

```diff
-     var AI = eI(8833),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 43. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19931-L19932` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1182-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1182-L1183) · [Before (L19931-L19932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19931-L19932)

```diff
-       aI = eI(8156),
-       KI = eI.n(aI);
+       fV = FV(7080),
+       KV = FV(1444);
```

#### 44. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19934-L19935` → after: `L1185-L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1185-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1185-L1207) · [Before (L19934-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19934-L19935)

```diff
-     function SI(II, LI, eI) {
-       return !0 === LI ? XI()(II, eI) : KI()(LI) ? XI()(II, LI) : II
+     function yV(VV) {
+       let {
+         children: GV,
+         className: FV,
+         padDefaultFocus: iV = !1,
+         onScrolledToEnd: yV
+       } = VV;
+       const IV = (0, kV.useRef)(null),
+         {
+           after: dV
+         } = (0, fV.g)(IV, "y");
+       return (0, kV.useEffect)((() => {
+         dV || null === yV || void 0 === yV || yV()
+       }), [dV, yV]), (0, KV.jsx)("div", {
+         ref: IV,
+         className: lV()("ScrollToEndText", FV, {
+ ... (7 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19938` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1210) · [Before (L19938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19938)

```diff
-   8326: (II, LI, eI) => {
+   9974: (VV, GV, FV) => {
```

#### 46. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19940-L19944` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1212-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1212-L1213) · [Before (L19940-L19944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19940-L19944)

```diff
-       c: () => uI,
-       f: () => GI,
-       i: () => SI,
-       m: () => yI,
-       q: () => TI
+       b: () => iV,
+       f: () => fV
```

#### 47. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19946-L19955` → after: `L1215-L1424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1215-L1424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1215-L1424) · [Before (L19946-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19946-L19955)

```diff
-     var AI = eI(73),
-       XI = eI(7987),
-       aI = eI.n(XI);
- 
-     function KI(II) {
-       return KI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(II) {
-         return typeof II
-       } : function(II) {
-         return II && "function" == typeof Symbol && II.constructor === Symbol && II !== Symbol.prototype ? "symbol" : typeof II
-       }, KI(II)
+     const kV = [{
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
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (194 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19957-L19986` → after: `L1426-L1433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1426-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1426-L1433) · [Before (L19957-L19986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19957-L19986)

```diff
-     var SI = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       fI = ["points", "pathLength"],
-       GI = {
-         svg: ["viewBox", "children"],
-         polygon: fI,
-         polyline: fI
-       },
-       uI = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       yI = function(II, LI) {
-         if (!II || "function" === typeof II || "boolean" === typeof II) return null;
-         var eI = II;
-         if ((0, AI.isValidElement)(II) && (eI = II.props), !aI()(eI)) return null;
-         var XI = {};
-         return Object.keys(eI).forEach((function(II) {
-           uI.includes(II) && (XI[II] = LI || function(LI) {
-             return eI[II](eI, LI)
- ... (14 more removed lines; see GitHub link above)
+     const lV = kV.map((VV => {
+       let {
+         threshold: GV,
+         suffix: FV
+       } = VV;
+       return {
+         threshold: Number(GV),
+         suffix: FV
```

#### 49. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L19988-L20003` → after: `L1435-L1440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1435-L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1435-L1440) · [Before (L19988-L20003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L19988-L20003)

```diff
-   },
-   8314: (II, LI) => {
-     var eI, AI = Symbol.for("react.element"),
-       XI = Symbol.for("react.portal"),
-       aI = Symbol.for("react.fragment"),
-       KI = Symbol.for("react.strict_mode"),
-       SI = Symbol.for("react.profiler"),
-       fI = Symbol.for("react.provider"),
-       GI = Symbol.for("react.context"),
-       uI = Symbol.for("react.server_context"),
-       yI = Symbol.for("react.forward_ref"),
-       TI = Symbol.for("react.suspense"),
-       HI = Symbol.for("react.suspense_list"),
-       vI = Symbol.for("react.memo"),
-       cI = Symbol.for("react.lazy"),
-       JI = Symbol.for("react.offscreen");
+     })).filter((VV => {
+       let {
+         threshold: GV
+       } = VV;
+       return Number.isFinite(GV)
+     }));
```

#### 50. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20006-L20031` → after: `L1443-L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1443-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1443-L1447) · [Before (L20006-L20031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20006-L20031)

```diff
-       if ("object" === typeof II && null !== II) {
-         var LI = II.$$typeof;
-         switch (LI) {
-           case AI:
-             switch (II = II.type) {
-               case aI:
-               case SI:
-               case KI:
-               case TI:
-               case HI:
-                 return II;
-               default:
-                 switch (II = II && II.$$typeof) {
-                   case uI:
-                   case GI:
-                   case yI:
- ... (10 more removed lines; see GitHub link above)
+       const GV = Math.abs(VV),
+         FV = VV < 0 ? "-" : "";
+       for (const {
+           threshold: kV,
+           suffix: iV
```

#### 51. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20033-L20059` → after: `L1449-L1455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1449-L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1449-L1455) · [Before (L20033-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20033-L20059)

```diff
-       }
-     }
-     eI = Symbol.for("react.module.reference"), LI.isFragment = function(II) {
-       return BI(II) === aI
-     }
-   },
-   8305: (II, LI, eI) => {
-     II.exports = eI(8314)
-   },
-   7970: (II, LI, eI) => {
-     function AI(II) {
-       var LI, eI, XI = "";
-       if ("string" == typeof II || "number" == typeof II) XI += II;
-       else if ("object" == typeof II)
-         if (Array.isArray(II)) {
-           var aI = II.length;
- ... (11 more removed lines; see GitHub link above)
+         of lV)
+         if (GV >= kV) {
+           const VV = GV / kV;
+           if (VV >= 1e3) return `${FV}${GV.toExponential(2).replace("e+","e")}`;
+           let lV;
+           return lV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${FV}${lV}${iV}`
+         } return `${FV}${GV}`
```

#### 52. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20062` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1458) · [Before (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20062)

```diff
-   8975: (II, LI, eI) => {
+   9577: (VV, GV, FV) => {
```

#### 53. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20064-L20065` → after: `L1460-L1476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1460-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1460-L1476) · [Before (L20064-L20065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20064-L20065)

```diff
-       e: () => aI,
-       f: () => SI
+       C: () => wV,
+       F: () => OV,
+       J: () => YV,
+       K: () => XV,
+       O: () => IV,
+       S: () => LV,
+       b: () => jV,
+       d: () => KV,
+       f: () => fV,
+       h: () => RV,
+       k: () => MV,
+       o: () => dV,
+       p: () => lV,
+       r: () => iV,
+       u: () => oV,
+       y: () => tV,
+ ... (1 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20067-L20079` → after: `L1478-L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1478-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1478-L1480) · [Before (L20067-L20079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20067-L20079)

```diff
-     var AI = eI(8981),
-       XI = eI(8987);
- 
-     function aI() {
-       var II, LI, eI = (0, XI.b)().unknown(void 0),
-         KI = eI.domain,
-         SI = eI.range,
-         fI = 0,
-         GI = 1,
-         uI = !1,
-         yI = 0,
-         TI = 0,
-         HI = .5;
+     var kV = FV(7954);
+     const iV = 2e3,
+       lV = 2e4;
```

#### 55. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20081-L20118` → after: `L1482-L1483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1482-L1483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1482-L1483) · [Before (L20081-L20118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20081-L20118)

```diff
-       function vI() {
-         var eI = KI().length,
-           AI = GI < fI,
-           XI = AI ? GI : fI,
-           aI = AI ? fI : GI;
-         II = (aI - XI) / Math.max(1, eI - yI + 2 * TI), uI && (II = Math.floor(II)), XI += (aI - XI - II * (eI - yI)) * HI, LI = II * (1 - yI), uI && (XI = Math.round(XI), LI = Math.round(LI));
-         var vI = function(II, LI, eI) {
-           II = +II, LI = +LI, eI = (XI = arguments.length) < 2 ? (LI = II, II = 0, 1) : XI < 3 ? 1 : +eI;
-           for (var AI = -1, XI = 0 | Math.max(0, Math.ceil((LI - II) / eI)), aI = new Array(XI); ++AI < XI;) aI[AI] = II + AI * eI;
-           return aI
-         }(eI).map((function(LI) {
-           return XI + II * LI
-         }));
-         return SI(AI ? vI.reverse() : vI)
-       }
-       return delete eI.unknown, eI.domain = function(II) {
- ... (22 more removed lines; see GitHub link above)
+     function fV(VV) {
+       return VV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 56. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20122-L20125` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1487) · [Before (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20122-L20125)

```diff
-       var LI = II.copy;
-       return II.padding = II.paddingOuter, delete II.paddingInner, delete II.paddingOuter, II.copy = function() {
-         return KI(LI())
-       }, II
+       return VV.replace(/\$/g, "\\$")
```

#### 57. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20134-L20143` → after: `L1492-L1494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1492-L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1492-L1494) · [Before (L20134-L20143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20134-L20143)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(II);
-           break;
-         default:
-           this.range(LI).domain(II)
-       }
-       return this
+       yV.lastIndex = GV;
+       const FV = yV.exec(VV);
+       return FV.index + FV[0].length
```

#### 58. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20146-L20192` → after: `L1497-L1498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1497-L1498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1497-L1498) · [Before (L20146-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20146-L20192)

```diff
-     function XI(II, LI) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof II ? this.interpolator(II) : this.range(II);
-           break;
-         default:
-           this.domain(II), "function" === typeof LI ? this.interpolator(LI) : this.range(LI)
-       }
-       return this
-     }
-     eI.d(LI, {
-       b: () => XI,
-       f: () => AI
-     })
- ... (31 more removed lines; see GitHub link above)
+     function dV(VV) {
+       return (0, kV.s)(VV, /\s+/g, (0, kV.q)(".!?")).flatMap((VV => VV.split("\n")))
```

#### 59. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20197-L20202` → after: `L1502-L1506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1502-L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1502-L1506) · [Before (L20197-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20197-L20202)

```diff
-       let {
-         _intern: eI,
-         _key: AI
-       } = II;
-       const XI = AI(LI);
-       return eI.has(XI) ? eI.get(XI) : LI
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV;
+       const kV = [...VV.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((VV => VV.index)),
+         iV = kV.filter((VV => VV < GV)),
+         lV = kV.find((VV => VV >= FV));
+       return [0 === iV.length ? 0 : iV.at(-1) + 1, void 0 === lV ? VV.length : lV + 1]
```

#### 60. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20206-L20211` → after: `L1510-L1511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1510-L1511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1510-L1511) · [Before (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20206-L20211)

```diff
-       let {
-         _intern: eI,
-         _key: AI
-       } = II;
-       const XI = AI(LI);
-       return eI.has(XI) ? eI.get(XI) : (eI.set(XI, LI), LI)
+       const FV = VV.charCodeAt(GV - 1);
+       return VV.slice(0, GV > 0 && GV < VV.length && FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
```

#### 61. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20215-L20220` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1515) · [Before (L20215-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20215-L20220)

```diff
-       let {
-         _intern: eI,
-         _key: AI
-       } = II;
-       const XI = AI(LI);
-       return eI.has(XI) && (LI = eI.get(XI), eI.delete(XI)), LI
+       return `${GV}${VV.replace(/\\/g,"\\\\").split(GV).join(`\\${GV}`)}${GV}`
```

#### 62. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20224` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1519) · [Before (L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20224)

```diff
-       return null !== II && "object" === typeof II ? II.valueOf() : II
+       return VV.charAt(0).toUpperCase() + VV.slice(1)
```

#### 63. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20235-L20254` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1522-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1522-L1523) · [Before (L20235-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20235-L20254)

```diff
-       function aI(AI) {
-         let aI = II.get(AI);
-         if (void 0 === aI) {
-           if (XI !== GI) return XI;
-           II.set(AI, aI = LI.push(AI) - 1)
-         }
-         return eI[aI % eI.length]
-       }
-       return aI.domain = function(eI) {
-         if (!arguments.length) return LI.slice();
-         LI = [], II = new AI;
-         for (const AI of eI) II.has(AI) || II.set(AI, LI.push(AI) - 1);
-         return aI
-       }, aI.range = function(II) {
-         return arguments.length ? (eI = Array.from(II), aI) : eI.slice()
-       }, aI.unknown = function(II) {
- ... (4 more removed lines; see GitHub link above)
+     function RV(VV) {
+       return Math.round(VV).toLocaleString("en-US")
```

#### 64. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20264` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1527) · [Before (L20264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20264)

```diff
-       return "object" === typeof II && "length" in II ? II : Array.from(II)
+       return VV.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((VV => "" !== VV))
```

#### 65. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20266-L20271` → after: `L1529-L1532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1529-L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1529-L1532) · [Before (L20266-L20271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20266-L20271)

```diff
-   },
-   8934: (II, LI, eI) => {
-     function AI(II) {
-       return function() {
-         return II
-       }
+     const gV = 3;
+ 
+     function YV(VV, GV) {
+       return eV(VV).filter((VV => VV.length >= gV && !/\d/.test(VV))).map((VV => `${VV} ${GV}`))
```

#### 66. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20287-L20288` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1536) · [Before (L20287-L20288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20287-L20288)

```diff
-       this._ += II[0];
-       for (let LI = 1, eI = II.length; LI < eI; ++LI) this._ += arguments[LI] + II[LI]
+       return VV.split(/[\s:_]+/).filter((VV => "" !== VV)).map(fV).join("[`:_\\s]+")
```

#### 67. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20290-L20358` → after: `L1538-L1540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1538-L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1538-L1540) · [Before (L20290-L20358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20290-L20358)

```diff
-     class fI {
-       constructor(II) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == II ? SI : function(II) {
-           let LI = Math.floor(II);
-           if (!(LI >= 0)) throw new Error(`invalid digits: ${II}`);
-           if (LI > 15) return SI;
-           const eI = 10 ** LI;
-           return function(II) {
-             this._ += II[0];
-             for (let LI = 1, AI = II.length; LI < AI; ++LI) this._ += Math.round(arguments[LI] * eI) / eI + II[LI]
-           }
-         }(II)
-       }
-       moveTo(II, LI) {
-         this._append`M${this._x0=this._x1=+II},${this._y0=this._y1=+LI}`
-       }
- ... (53 more removed lines; see GitHub link above)
+ 
+     function oV(VV) {
+       return eV(VV.split(".").pop())
```

#### 68. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20362-L20372` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1544) · [Before (L20362-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20362-L20372)

```diff
-       let LI = 3;
-       return II.digits = function(eI) {
-         if (!arguments.length) return LI;
-         if (null == eI) LI = null;
-         else {
-           const II = Math.floor(eI);
-           if (!(II >= 0)) throw new RangeError(`invalid digits: ${eI}`);
-           LI = II
-         }
-         return II
-       }, () => new fI(LI)
+       return VV.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
```

#### 69. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L20383-L20388` → after: `L1547-L1553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1547-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/152.js#L1547-L1553) · [Before (L20383-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/152.js#L20383-L20388)

```diff
-     function aI(II, LI) {
-       if (!II) {
-         if (AI) throw new Error(XI);
-         var eI = "function" === typeof LI ? LI() : LI,
-           aI = eI ? "".concat(XI, ": ").concat(eI) : XI;
-         throw new Error(aI)
+     function tV(VV) {
+       let GV = null;
+       return () => {
+         const FV = GV ??= VV();
+         return FV.catch((() => {
+           GV === FV && (GV = null)
+         })), FV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153, 709];
+ export const ids = [153];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L6` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L4-L21) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/153.js#L4-L6)

```diff
-   10074: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => uI
+   8093: (VV, GV) => {
+     GV.d = function(VV, GV) {
+       if (VV && GV) {
+         var FV = Array.isArray(GV) ? GV : GV.split(","),
+           kV = VV.name || "",
+           iV = (VV.type || "").toLowerCase(),
+           lV = iV.replace(/\/.*$/, "");
+         return FV.some((function(VV) {
+           var GV = VV.trim().toLowerCase();
+           return "." === GV.charAt(0) ? kV.toLowerCase().endsWith(GV) : GV.endsWith("/*") ? lV === GV.replace(/\/.*$/, "") : iV === GV
+         }))
+       }
+       return !0
+     }
+   },
+   8070: (VV, GV, FV) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L14` → after: `L23-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L23-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L23-L555) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/153.js#L8-L14)

```diff
-     var AI = eI(1921),
-       XI = eI(1853),
-       aI = eI(1438),
-       KI = eI(10083),
-       SI = eI(10056),
-       fI = eI(7748),
-       GI = eI(1336);
+     var kV = FV(76),
+       iV = FV(8078),
+       lV = FV.n(iV);
+ 
+     function fV(VV, GV, FV, kV) {
+       return new(FV || (FV = Promise))((function(iV, lV) {
+         function fV(VV) {
+           try {
+             yV(kV.next(VV))
+           } catch (GV) {
+             lV(GV)
+           }
+         }
+ 
+         function KV(VV) {
+           try {
+ ... (517 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17-L28` → after: `L558-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L558-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L558-L950) · [Before (L17-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/153.js#L17-L28)

```diff
-       const {
-         t: II
-       } = (0, aI.C)(), LI = (0, AI.useNavigatePreserveSearch)();
-       return (0, SI.b)(), (0, GI.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, GI.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, GI.jsx)(XI.e, {
-             onClick: () => {
-               LI(fI.V)
-             },
-             children: II("shaderPackListing:backToPacks")
+       for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+       return function(VV) {
+         for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
+         return GV.some((function(GV) {
+           return !nV(VV) && GV && GV.apply(void 0, [VV].concat(kV)), nV(VV)
+         }))
+       }
+     }
+ 
+     function zV(VV) {
+       return "audio/*" === VV || "video/*" === VV || "image/*" === VV || "text/*" === VV || /\w+\/[-+.\w]+/g.test(VV)
+     }
+ 
+     function bV(VV) {
+       return /^.*\.[\w]+$/.test(VV)
+     }
+ ... (377 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L30-L38` → after: `L952-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L952-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L952-L1042) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/153.js#L30-L38)

```diff
-         }), (0, GI.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: II("shaderPackListing:publishTitle")
-         }), (0, GI.jsx)(KI.ShaderPackPublishForm, {
-           existing: null,
-           onPublished: II => {
-             LI((0, fI._)(II.packId), {
-               replace: !0
-             })
+         }), [lV, wG, LG, AV]),
+         OG = (0, kV.useCallback)((function() {
+           if (iG.current) {
+             WV({
+               type: "openDialog"
+             }), UV();
+             var VV = {
+               multiple: yV,
+               types: CV
+             };
+             window.showOpenFilePicker(VV).then((function(VV) {
+               return lV(VV)
+             })).then((function(VV) {
+               wG(VV, null), WV({
+                 type: "closeDialog"
+               })
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L40` → after: `L1044-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1044-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L1044-L1075) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/153.js#L40)

```diff
-         })]
+         }), [EV, tG, qG, AG, TG, eG, gG, YG, oG, tV, qV, iV]),
+         DG = (0, kV.useCallback)((function(VV) {
+           VV.stopPropagation()
+         }), []),
+         CG = (0, kV.useMemo)((function() {
+           return function() {
+             var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               GV = VV.refKey,
+               FV = void 0 === GV ? "ref" : GV,
+               kV = VV.onChange,
+               iV = VV.onClick,
+               lV = IG(VV, GG);
+             return KG(KG({}, yG({
+               accept: DV,
+               multiple: yV,
+               type: "file",
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L43-L58` → after: `L1078-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1078-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/153.js#L1078-L1113) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/153.js#L43-L58)

```diff
-   },
-   10150: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => XI,
-       g: () => aI
-     });
-     var AI = eI(42);
-     const XI = "shaderPack";
-     async function aI() {
-       var II;
-       let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (II = await AI.d.getItem(XI, LI)) && void 0 !== II ? II : null
-     }
-   },
-   7876: (II, LI, eI) => {
-     var AI = eI(7884);
+ 
+     function jG(VV, GV) {
+       switch (GV.type) {
+         case "focus":
+           return KG(KG({}, VV), {}, {
+             pC: !0
+           });
+         case "blur":
+           return KG(KG({}, VV), {}, {
+             pC: !1
+           });
+         case "openDialog":
+           return KG(KG({}, MG), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+ ... (20 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L5-L19493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L5-L19493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L5-L19493) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   10191: (II, LI, eI) => {
+   9329: function(VV, GV, FV) {
+     var kV;
+     ! function() {
+       var iV, lV = 1e9,
+         fV = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         KV = !0,
+         yV = "[DecimalError] ",
+         IV = yV + "Invalid argument: ",
+         dV = yV + "Exponent out of range: ",
+         XV = Math.floor,
+ ... (19473 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L12-L15` → after: `L19501-L19554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19501-L19554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19501-L19554) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L12-L15)

```diff
-     Object.defineProperty(LI, "__esModule", {
-       value: !0
-     }), LI.default = void 0;
-     var XI = yI(eI(1309)),
+ 
+     function iV(VV, GV) {
+       var FV = Object.keys(VV);
+       if (Object.getOwnPropertySymbols) {
+         var kV = Object.getOwnPropertySymbols(VV);
+         GV && (kV = kV.filter((function(GV) {
+           return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+         }))), FV.push.apply(FV, kV)
+       }
+       return FV
+     }
+ 
+     function lV(VV) {
+       for (var GV = 1; GV < arguments.length; GV++) {
+         var FV = null != arguments[GV] ? arguments[GV] : {};
+         GV % 2 ? iV(Object(FV), !0).forEach((function(GV) {
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L17-L19` → after: `L19556-L19574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19556-L19574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19556-L19574) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L17-L19)

```diff
-         if (!LI && II && II.__esModule) return II;
-         if (null === II || "object" !== AI(II) && "function" !== typeof II) return {
-           default: II
+         var FV = VV.x,
+           kV = VV.y,
+           iV = GV.cx,
+           lV = GV.cy,
+           fV = function(VV, GV) {
+             var FV = VV.x,
+               kV = VV.y,
+               iV = GV.x,
+               lV = GV.y;
+             return Math.sqrt(Math.pow(FV - iV, 2) + Math.pow(kV - lV, 2))
+           }({
+             x: FV,
+             y: kV
+           }, {
+             x: iV,
+             y: lV
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L21-L24` → after: `L19576-L19668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19576-L19668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19576-L19668) · [Before (L21-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L21-L24)

```diff
-         var eI = uI(LI);
-         if (eI && eI.has(II)) return eI.get(II);
-         var XI = {},
-           aI = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         var KV = (FV - iV) / fV,
+           IV = Math.acos(KV);
+         return kV > lV && (IV = 2 * Math.PI - IV), {
+           radius: fV,
+           angle: yV(IV),
+           angleInRadian: IV
+         }
+       },
+       XV = function(VV, GV) {
+         var FV = GV.startAngle,
+           kV = GV.endAngle,
+           iV = Math.floor(FV / 360),
+           lV = Math.floor(kV / 360);
+         return VV + 360 * Math.min(iV, lV)
+       },
+       MV = function(VV, GV) {
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L26-L35` → after: `L19670-L19680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19670-L19680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19670-L19680) · [Before (L26-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L26-L35)

```diff
-           if ("default" !== KI && Object.prototype.hasOwnProperty.call(II, KI)) {
-             var SI = aI ? Object.getOwnPropertyDescriptor(II, KI) : null;
-             SI && (SI.get || SI.set) ? Object.defineProperty(XI, KI, SI) : XI[KI] = II[KI]
-           } XI.default = II, eI && eI.set(II, XI);
-         return XI
-       }(eI(73)),
-       KI = yI(eI(7870)),
-       SI = yI(eI(10196)),
-       fI = eI(10199),
-       GI = eI(1336);
+           if (Object.prototype.hasOwnProperty.call(VV, kV)) {
+             if (GV.indexOf(kV) >= 0) continue;
+             FV[kV] = VV[kV]
+           } return FV
+       }(VV, GV);
+       if (Object.getOwnPropertySymbols) {
+         var lV = Object.getOwnPropertySymbols(VV);
+         for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
+       }
+       return iV
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L38-L43` → after: `L19683-L19725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19683-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19683-L19725) · [Before (L38-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var LI = new WeakMap,
-         eI = new WeakMap;
-       return (uI = function(II) {
-         return II ? eI : LI
-       })(II)
+       return OV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
+         return typeof VV
+       } : function(VV) {
+         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
+       }, OV(VV)
+     }
+     var tV = {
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

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L46-L48` → after: `L19728-L19809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19728-L19809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19728-L19809) · [Before (L46-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L46-L48)

```diff
-     function yI(II) {
-       return II && II.__esModule ? II : {
-         default: II
+     function aV(VV, GV) {
+       var FV = pV(VV, GV);
+       return FV && FV[0]
+     }
+     var BV = function(VV) {
+         if (!VV || !VV.props) return !1;
+         var GV = VV.props,
+           FV = GV.width,
+           kV = GV.height;
+         return !(!(0, RV.s)(FV) || FV <= 0 || !(0, RV.s)(kV) || kV <= 0)
+       },
+       mV = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       DV = function(VV) {
+         return VV && VV.type && yV()(VV.type) && mV.indexOf(VV.type) >= 0
+       },
+       CV = function(VV) {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L53-L65` → after: `L19841-L19896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19841-L19896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19841-L19896) · [Before (L53-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L53-L65)

```diff
-       var eI = "undefined" !== typeof Symbol && II[Symbol.iterator] || II["@@iterator"];
-       if (!eI) {
-         if (Array.isArray(II) || (eI = function(II, LI) {
-             if (!II) return;
-             if ("string" === typeof II) return HI(II, LI);
-             var eI = Object.prototype.toString.call(II).slice(8, -1);
-             "Object" === eI && II.constructor && (eI = II.constructor.name);
-             if ("Map" === eI || "Set" === eI) return Array.from(II);
-             if ("Arguments" === eI || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eI)) return HI(II, LI)
-           }(II)) || LI && II && "number" === typeof II.length) {
-           eI && (II = eI);
-           var AI = 0,
-             XI = function() {};
+       var FV = Object.keys(VV);
+       if (Object.getOwnPropertySymbols) {
+         var kV = Object.getOwnPropertySymbols(VV);
+         GV && (kV = kV.filter((function(GV) {
+           return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+         }))), FV.push.apply(FV, kV)
+       }
+       return FV
+     }
+ 
+     function yV(VV) {
+       for (var GV = 1; GV < arguments.length; GV++) {
+         var FV = null != arguments[GV] ? arguments[GV] : {};
+         GV % 2 ? KV(Object(FV), !0).forEach((function(GV) {
+           IV(VV, GV, FV[GV])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : KV(Object(FV)).forEach((function(GV) {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L67-L79` → after: `L19898-L19901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19898-L19901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19898-L19901) · [Before (L67-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L67-L79)

```diff
-             s: XI,
-             n: function() {
-               return AI >= II.length ? {
-                 done: !0
-               } : {
-                 done: !1,
-                 value: II[AI++]
-               }
-             },
-             e: function(II) {
-               throw II
-             },
-             f: XI
+             type: IV.props.iconType || FV.props.legendType,
+             value: VV.name,
+             color: VV.fill,
+             payload: VV
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L82` → after: `L19919-L19986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19919-L19986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19919-L19986) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L82)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       })), yV(yV(yV({}, MV), kV.e.getWithHeight(IV, fV)), {}, {
+         payload: dV,
+         item: IV
+       })
+     }
+   },
+   9104: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => KV
+     });
+     var kV = FV(9108),
+       iV = FV.n(kV),
+       lV = FV(8353),
+       fV = FV.n(lV);
+ 
+     function KV(VV, GV, FV) {
+ ... (52 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L84-L102` → after: `L19988-L20031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR19988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L19988-L20031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L19988-L20031) · [Before (L84-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L84-L102)

```diff
-       var aI, KI = !0,
-         SI = !1;
-       return {
-         s: function() {
-           eI = eI.call(II)
-         },
-         n: function() {
-           var II = eI.next();
-           return KI = II.done, II
-         },
-         e: function(II) {
-           SI = !0, aI = II
-         },
-         f: function() {
-           try {
-             KI || null == eI.return || eI.return()
- ... (3 more removed lines; see GitHub link above)
+   },
+   8542: (VV, GV) => {
+     var FV, kV = Symbol.for("react.element"),
+       iV = Symbol.for("react.portal"),
+       lV = Symbol.for("react.fragment"),
+       fV = Symbol.for("react.strict_mode"),
+       KV = Symbol.for("react.profiler"),
+       yV = Symbol.for("react.provider"),
+       IV = Symbol.for("react.context"),
+       dV = Symbol.for("react.server_context"),
+       XV = Symbol.for("react.forward_ref"),
+       MV = Symbol.for("react.suspense"),
+       LV = Symbol.for("react.suspense_list"),
+       jV = Symbol.for("react.memo"),
+       RV = Symbol.for("react.lazy"),
+       eV = Symbol.for("react.offscreen");
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L107-L110` → after: `L20121-L20125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20121-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20121-L20125) · [Before (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L107-L110)

```diff
-     function HI(II, LI) {
-       (null == LI || LI > II.length) && (LI = II.length);
-       for (var eI = 0, AI = new Array(LI); eI < LI; eI++) AI[eI] = II[eI];
-       return AI
+     function fV(VV) {
+       var GV = VV.copy;
+       return VV.padding = VV.paddingOuter, delete VV.paddingInner, delete VV.paddingOuter, VV.copy = function() {
+         return fV(GV())
+       }, VV
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L114-L116` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20134-L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20134-L20141) · [Before (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L114-L116)

```diff
-       for (var eI = 0; eI < LI.length; eI++) {
-         var AI = LI[eI];
-         AI.enumerable = AI.enumerable || !1, AI.configurable = !0, "value" in AI && (AI.writable = !0), Object.defineProperty(II, AI.key, AI)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(VV);
+           break;
+         default:
+           this.range(GV).domain(VV)
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L121-L123` → after: `L20147-L20156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20147-L20156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20147-L20156) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L121-L123)

```diff
-       return cI = Object.setPrototypeOf || function(II, LI) {
-         return II.__proto__ = LI, II
-       }, cI(II, LI)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof VV ? this.interpolator(VV) : this.range(VV);
+           break;
+         default:
+           this.domain(VV), "function" === typeof GV ? this.interpolator(GV) : this.range(GV)
+       }
+       return this
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L125-L147` → after: `L20158-L20191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20158-L20191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20158-L20191) · [Before (L125-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L125-L147)

```diff
- 
-     function JI(II) {
-       var LI = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (II) {
-           return !1
-         }
-       }();
-       return function() {
-         var eI, XI = hI(II);
-         if (LI) {
-           var aI = hI(this).constructor;
- ... (7 more removed lines; see GitHub link above)
+     FV.d(GV, {
+       e: () => iV,
+       f: () => kV
+     })
+   },
+   9279: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => dV,
+       f: () => IV
+     });
+     class kV extends Map {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L151-L153` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20196-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20196-L20202) · [Before (L151-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L151-L153)

```diff
-     function BI(II) {
-       if (void 0 === II) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return II
+     function iV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) ? FV.get(iV) : GV
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L156-L159` → after: `L20205-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20205-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20205-L20211) · [Before (L156-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L156-L159)

```diff
-     function hI(II) {
-       return hI = Object.setPrototypeOf ? Object.getPrototypeOf : function(II) {
-         return II.__proto__ || Object.getPrototypeOf(II)
-       }, hI(II)
+     function lV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) ? FV.get(iV) : (FV.set(iV, GV), GV)
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L162-L168` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20214-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20214-L20220) · [Before (L162-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L162-L168)

```diff
-     function pI(II, LI, eI) {
-       return LI in II ? Object.defineProperty(II, LI, {
-         value: eI,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : II[LI] = eI, II
+     function fV(VV, GV) {
+       let {
+         _intern: FV,
+         _key: kV
+       } = VV;
+       const iV = kV(GV);
+       return FV.has(iV) && (GV = FV.get(iV), FV.delete(iV)), GV
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L202-L465` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20223-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20223-L20224) · [Before (L202-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L202-L465)

```diff
-         function KI(II, LI) {
-           var eI;
-           return function(II, LI) {
-             if (!(II instanceof LI)) throw new TypeError("Cannot call a class as a function")
-           }(this, KI), pI(BI(eI = aI.call(this, II, LI)), "handleFormat", (function(II) {
-             var LI = eI.props.format;
-             return LI ? LI(II) : II
-           })), pI(BI(eI), "handleUpdate", (function() {
-             if (eI.slider) {
-               var II = eI.props.orientation,
-                 LI = (0, fI.capitalize)(zI.orientation[II].dimension),
-                 AI = eI.slider["offset".concat(LI)],
-                 XI = eI.handle["offset".concat(LI)];
-               eI.setState({
-                 limit: AI - XI,
-                 grab: XI / 2
- ... (248 more removed lines; see GitHub link above)
+     function KV(VV) {
+       return null !== VV && "object" === typeof VV ? VV.valueOf() : VV
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L467-L469` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20226-L20227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20226-L20227) · [Before (L467-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L467-L469)

```diff
-   },
-   7876: (II, LI, eI) => {
-     var AI = eI(7884);
+     var yV = FV(9272);
+     const IV = Symbol("implicit");
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L471` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20229-L20233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20229-L20233) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L471)

```diff
-     function XI() {}
+     function dV() {
+       var VV = new kV,
+         GV = [],
+         FV = [],
+         iV = IV;
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L473-L478` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20235-L20239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20235-L20239) · [Before (L473-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L473-L478)

```diff
-     function aI() {}
-     aI.resetWarningCache = XI, II.exports = function() {
-       function II(II, LI, eI, XI, aI, KI) {
-         if (KI !== AI) {
-           var SI = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw SI.name = "Invariant Violation", SI
+       function lV(kV) {
+         let lV = VV.get(kV);
+         if (void 0 === lV) {
+           if (iV !== IV) return iV;
+           VV.set(kV, lV = GV.push(kV) - 1)
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L481-L482` → after: `L20243-L20246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20243-L20246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20243-L20246) · [Before (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L481-L482)

```diff
- 
-       function LI() {
+       return lV.domain = function(FV) {
+         if (!arguments.length) return GV.slice();
+         GV = [], VV = new kV;
+         for (const kV of FV) VV.has(kV) || VV.set(kV, GV.push(kV) - 1);
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L484-L509` → after: `L20248-L20254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20248-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20248-L20254) · [Before (L484-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L484-L509)

```diff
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
-         elementType: II,
-         instanceOf: LI,
- ... (10 more removed lines; see GitHub link above)
+       }, lV.range = function(VV) {
+         return arguments.length ? (FV = Array.from(VV), lV) : FV.slice()
+       }, lV.unknown = function(VV) {
+         return arguments.length ? (iV = VV, lV) : iV
+       }, lV.copy = function() {
+         return dV(GV, FV).unknown(iV)
+       }, yV.f.apply(lV, arguments), lV
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L512-L520` → after: `L20257-L20259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20257-L20259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20257-L20259) · [Before (L512-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L512-L520)

```diff
-   7870: (II, LI, eI) => {
-     II.exports = eI(7876)()
-   },
-   7884: II => {
-     II.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   10196: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => mI
+   9347: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L522-L649` → after: `L20261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20261) · [Before (L522-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L522-L649)

```diff
-     var AI = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function II(II, LI) {
-           var eI = -1;
-           return II.some((function(II, AI) {
-             return II[0] === LI && (eI = AI, !0)
-           })), eI
-         }
-         return function() {
-           function LI() {
-             this.__entries__ = []
-           }
-           return Object.defineProperty(LI.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
- ... (112 more removed lines; see GitHub link above)
+     Array.prototype.slice;
```

#### 27. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L652` → after: `L20264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20264) · [Before (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L652)

```diff
-       return parseFloat(II) || 0
+       return "object" === typeof VV && "length" in VV ? VV : Array.from(VV)
```

#### 28. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L654` → after: `L20266-L20267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20266-L20267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20266-L20267) · [Before (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L654)

```diff
- 
+   },
+   9227: (VV, GV, FV) => {
```

#### 29. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L656-L659` → after: `L20269-L20271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20269-L20271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20269-L20271) · [Before (L656-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L656-L659)

```diff
-       for (var LI = [], eI = 1; eI < arguments.length; eI++) LI[eI - 1] = arguments[eI];
-       return LI.reduce((function(LI, eI) {
-         return LI + HI(II["border-" + eI + "-width"])
-       }), 0)
+       return function() {
+         return VV
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L663-L671` → after: `L20287-L20299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20287-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20287-L20299) · [Before (L663-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L663-L671)

```diff
-       var LI = II.clientWidth,
-         eI = II.clientHeight;
-       if (!LI && !eI) return TI;
-       var AI = yI(II).getComputedStyle(II),
-         XI = function(II) {
-           for (var LI = {}, eI = 0, AI = ["top", "right", "bottom", "left"]; eI < AI.length; eI++) {
-             var XI = AI[eI],
-               aI = II["padding-" + XI];
-             LI[XI] = HI(aI)
+       this._ += VV[0];
+       for (let GV = 1, FV = VV.length; GV < FV; ++GV) this._ += arguments[GV] + VV[GV]
+     }
+     class yV {
+       constructor(VV) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == VV ? KV : function(VV) {
+           let GV = Math.floor(VV);
+           if (!(GV >= 0)) throw new Error(`invalid digits: ${VV}`);
+           if (GV > 15) return KV;
+           const FV = 10 ** GV;
+           return function(VV) {
+             this._ += VV[0];
+             for (let GV = 1, kV = VV.length; GV < kV; ++GV) this._ += Math.round(arguments[GV] * FV) / FV + VV[GV]
```

#### 31. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L673-L692` → after: `L20301-L20359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20301-L20359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20301-L20359) · [Before (L673-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L673-L692)

```diff
-           return LI
-         }(AI),
-         aI = XI.left + XI.right,
-         KI = XI.top + XI.bottom,
-         SI = HI(AI.width),
-         fI = HI(AI.height);
-       if ("border-box" === AI.boxSizing && (Math.round(SI + aI) !== LI && (SI -= vI(AI, "left", "right") + aI), Math.round(fI + KI) !== eI && (fI -= vI(AI, "top", "bottom") + KI)), ! function(II) {
-           return II === yI(II).document.documentElement
-         }(II)) {
-         var GI = Math.round(SI + aI) - LI,
-           uI = Math.round(fI + KI) - eI;
-         1 !== Math.abs(GI) && (SI -= GI), 1 !== Math.abs(uI) && (fI -= uI)
-       }
-       return hI(XI.left, XI.top, SI, fI)
-     }
-     var JI = "undefined" !== typeof SVGGraphicsElement ? function(II) {
- ... (4 more removed lines; see GitHub link above)
+         }(VV)
+       }
+       moveTo(VV, GV) {
+         this._append`M${this._x0=this._x1=+VV},${this._y0=this._y1=+GV}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(VV, GV) {
+         this._append`L${this._x1=+VV},${this._y1=+GV}`
+       }
+       quadraticCurveTo(VV, GV, FV, kV) {
+         this._append`Q${+VV},${+GV},${this._x1=+FV},${this._y1=+kV}`
+       }
+       bezierCurveTo(VV, GV, FV, kV, iV, lV) {
+         this._append`C${+VV},${+GV},${+FV},${+kV},${this._x1=+iV},${this._y1=+lV}`
+ ... (43 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L695-L698` → after: `L20362-L20372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20362-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20362-L20372) · [Before (L695-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L695-L698)

```diff
-       return XI ? JI(II) ? function(II) {
-         var LI = II.getBBox();
-         return hI(0, 0, LI.width, LI.height)
-       }(II) : cI(II) : TI
+       let GV = 3;
+       return VV.digits = function(FV) {
+         if (!arguments.length) return GV;
+         if (null == FV) GV = null;
+         else {
+           const VV = Math.floor(FV);
+           if (!(VV >= 0)) throw new RangeError(`invalid digits: ${FV}`);
+           GV = VV
+         }
+         return VV
+       }, () => new yV(GV)
```

#### 33. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L701-L706` → after: `L20383-L20388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR20383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L20383-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/154.js#L20383-L20388) · [Before (L701-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/154.js#L701-L706)

```diff
-     function hI(II, LI, eI, AI) {
-       return {
-         x: II,
-         y: LI,
-         width: eI,
-         height: AI
+     function lV(VV, GV) {
+       if (!VV) {
+         if (kV) throw new Error(iV);
+         var FV = "function" === typeof GV ? GV() : GV,
+           lV = FV ? "".concat(iV, ": ").concat(FV) : iV;
+         throw new Error(lV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/155.js#L3)

```diff
- export const ids = [155];
+ export const ids = [155, 708];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L5-L14` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L4-L42) · [Before (L5-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/155.js#L5-L14)

```diff
-   41545: (II, LI) => {
-     var eI = "anchor",
-       AI = [9875],
-       XI = "f13d",
-       aI = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     LI.b = {
-       prefix: "fas",
-       iconName: eI,
-       icon: [576, 512, AI, XI, aI]
-     }, LI.e = LI.b
+   10349: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => dV
+     });
+     var kV = FV(2043),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(10354),
+       KV = FV(10331),
+       yV = FV(7957),
+       IV = FV(1444);
+ 
+     function dV() {
+       const {
+         t: VV
+       } = (0, lV.D)(), GV = (0, kV.useNavigatePreserveSearch)();
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L16-L18` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L44-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L44-L47) · [Before (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/155.js#L16-L18)

```diff
-   10503: (II, LI) => {
-     Object.defineProperty(LI, "__esModule", {
-       value: !0
+   10419: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV,
+       i: () => lV
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20-L28` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L49-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L49-L55) · [Before (L20-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/155.js#L20-L28)

```diff
-     var eI = "bolt",
-       AI = [9889, "zap"],
-       XI = "f0e7",
-       aI = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     LI.definition = {
-       prefix: "fas",
-       iconName: eI,
-       icon: [448, 512, AI, XI, aI]
-     }, LI.faBolt = LI.definition, LI.prefix = "fas", LI.iconName = eI, LI.width = 448, LI.height = 512, LI.ligatures = AI, LI.unicode = XI, LI.svgPathData = aI, LI.aliases = AI
+     var kV = FV(36);
+     const iV = "shaderPack";
+     async function lV() {
+       var VV;
+       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L30-L294` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L57-L58) · [Before (L30-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/155.js#L30-L294)

```diff
-   10599: (II, LI) => {
-     var eI = "circle",
-       AI = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       XI = "f111",
-       aI = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     LI.d = {
-       prefix: "fas",
-       iconName: eI,
-       icon: [512, 512, AI, XI, aI]
-     }, LI.f = LI.d
-   },
-   41549: (II, LI) => {
-     var eI = "cloud",
-       AI = [9729],
-       XI = "f0c2",
-       aI = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
- ... (249 more removed lines; see GitHub link above)
+   8082: (VV, GV, FV) => {
+     var kV = FV(8090);
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L337-L338` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L101-L102) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/155.js#L337-L338)

```diff
-   7870: (II, LI, eI) => {
-     II.exports = eI(7876)()
+   8078: (VV, GV, FV) => {
+     VV.exports = FV(8082)()
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L340` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/155.js#L104) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/155.js#L340)

```diff
-   7884: II => {
+   8090: VV => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 157];
+ export const ids = [156];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L4-L446) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/156.js#L4-L7)

```diff
-   7897: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI,
-       h: () => aI
+   10448: (VV, GV, FV) => {
+     function kV(VV) {
+       return kV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
+         return typeof VV
+       } : function(VV) {
+         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
+       }, kV(VV)
+     }
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     }), GV.default = void 0;
+     var iV = XV(FV(1414)),
+       lV = function(VV, GV) {
+         if (!GV && VV && VV.__esModule) return VV;
+         if (null === VV || "object" !== kV(VV) && "function" !== typeof VV) return {
+           default: VV
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L448-L449) · [Before (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/156.js#L9-L28)

```diff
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
-       const LI = await fetch(`${AI.clientSideServerUrls.s3Url}/${II}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var tV = OV;
+     GV.default = tV
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L30-L36` → after: `L451-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L451-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L451-L520) · [Before (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/156.js#L30-L36)

```diff
-   12943: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => TI,
-       d: () => fI,
-       g: () => GI,
-       j: () => yI,
-       m: () => HI
+   10446: (VV, GV, FV) => {
+     var kV;
+     GV.c = void 0;
+     var iV = ((kV = FV(10448)) && kV.__esModule ? kV : {
+       default: kV
+     }).default;
+     GV.c = iV
+   },
+   10456: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     }), GV.capitalize = function(VV) {
+       return VV.charAt(0).toUpperCase() + VV.substr(1)
+     }, GV.clamp = function(VV, GV, FV) {
+       return Math.min(Math.max(VV, GV), FV)
+     }
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L38-L104` → after: `L522-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L522-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L522-L794) · [Before (L38-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/156.js#L38-L104)

```diff
-     var AI = eI(707),
-       XI = eI(1490),
-       aI = eI(2331);
-     const KI = 5e3;
- 
-     function SI(II) {
-       return II.code !== AI.o.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.VL ? null : void 0 !== II.debugResult.error ? (0, aI.b)(II.debugResult.error) ? "unreachable" : null : II.message === AI.r || II.message === AI.k ? "noServer" : null
-     }
- 
-     function fI(II, LI) {
-       return XI.c.errorWithCode(II, AI.o.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== LI && Number.isFinite(LI) ? {
-           retryAfterMs: LI
-         } : {}
-       })
- ... (51 more removed lines; see GitHub link above)
+     var kV = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function VV(VV, GV) {
+           var FV = -1;
+           return VV.some((function(VV, kV) {
+             return VV[0] === GV && (FV = kV, !0)
+           })), FV
+         }
+         return function() {
+           function GV() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(GV.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (257 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L106-L248` → after: `L796-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L796-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/156.js#L796-L799) · [Before (L106-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/156.js#L106-L248)

```diff
-         if (!AI.result.isError()) return eI.placed(), AI;
-         const II = AI.result.asError(),
-           {
-             retryAfterMs: GI,
-             ...uI
-           } = II.debugResult,
-           yI = void 0 === GI ? SI(II) : null;
-         if (void 0 === GI && null === yI) return AI;
-         const TI = await eI.waitToAskAgain(null !== GI && void 0 !== GI ? GI : KI, null === yI ? null : null !== (fI = AI.askedAt) && void 0 !== fI ? fI : AI.at);
-         if ("left" === TI) return null;
-         if ("over" === TI) {
-           if (null !== yI && !aI) return AI;
-           return {
-             result: XI.c.errorWithCode(II.message, II.code, {
-               ...uI,
-               serverWaitEnded: !0
- ... (127 more removed lines; see GitHub link above)
+         return (GV = tV.get(this))[VV].apply(GV, arguments)
+       }
+     }));
+     const AV = "undefined" !== typeof lV.ResizeObserver ? lV.ResizeObserver : qV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/157.js#L5-L343) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/157.js#L4)

```diff
-   7897: (II, LI, eI) => {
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
+   },
+   10735: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
+     });
+     var FV = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/157.js#L345) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/157.js#L6-L7)

```diff
-       e: () => KI,
-       h: () => aI
+       e: () => fV
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L347-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/157.js#L347-L366) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/157.js#L9-L17)

```diff
-     var AI = eI(1451),
-       XI = eI(1905);
-     async function aI(II, LI) {
-       try {
-         return await XI.b.getGame(II, LI, !0)
-       } catch (eI) {
-         if ((0, XI.c)(eI)) throw eI;
-         return console.error("Failed to get game, asking again", eI), await XI.b.getGame(II, LI, !0)
-       }
+     var kV = FV(76);
+     const iV = kV.useLayoutEffect;
+     const lV = function(VV) {
+       var GV = (0, kV.useRef)(VV);
+       return iV((function() {
+         GV.current = VV
+       })), GV
+     };
+     var fV = function(VV) {
+       var GV = lV(VV);
+       (0, kV.useEffect)((function() {
+         var VV = function(VV) {
+           var FV;
+           if (null != GV.current && (FV = GV.current(VV)), VV.defaultPrevented && (VV.returnValue = ""), "string" === typeof FV) return VV.returnValue = FV, FV
+         };
+         return window.addEventListener("beforeunload", VV),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19-L41` → after: `L368-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L368-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/157.js#L368-L482) · [Before (L19-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/157.js#L19-L41)

```diff
-     async function KI(II) {
-       const LI = await fetch(`${AI.clientSideServerUrls.s3Url}/${II}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === LI.status || 403 === LI.status) return null;
-       if (!LI.ok) throw new Error(`Failed to download the texture pack (${LI.status})`);
-       return await LI.json()
-     }
-   },
-   44331: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       gamePackSource: () => XI
-     });
-     var AI = eI(7897);
- ... (7 more removed lines; see GitHub link above)
+   },
+   42340: VV => {
+     var GV, FV = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       kV = /OS X/.test(FV),
+       iV = /Opera/.test(FV),
+       lV = !/like Gecko/.test(FV) && !iV,
+       fV = VV.exports = {
+         0: kV ? "<menu>" : "<UNK>",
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 163, 201];
+ export const ids = [158, 159];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L4-L30) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L4)

```diff
-   7936: (II, LI, eI) => {
+   8101: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => fV,
+       c: () => lV
+     });
+     var kV = FV(1572),
+       iV = FV(2019);
+     async function lV(VV, GV) {
+       try {
+         return await iV.e.getGame(VV, GV, !0)
+       } catch (FV) {
+         if ((0, iV.f)(FV)) throw FV;
+         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
+       }
+     }
+     async function fV(VV) {
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L7-L51` → after: `L33-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L33-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L33-L52) · [Before (L7-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L7-L51)

```diff
-       h: () => GI
-     });
-     var AI = eI(73),
-       XI = eI(1853),
-       aI = eI(1438),
-       KI = eI(121),
-       SI = eI(5923),
-       fI = eI(1336);
- 
-     function GI() {
-       return !(0, KI.isMobile)()
-     }
- 
-     function uI(II) {
-       let {
-         disabled: LI,
- ... (29 more removed lines; see GitHub link above)
+       h: () => yV,
+       l: () => IV,
+       n: () => XV,
+       q: () => LV
+     });
+     var kV = FV(453),
+       iV = FV(1614),
+       lV = FV(2459);
+     const fV = 5e3;
+ 
+     function KV(VV) {
+       return VV.code !== kV.o.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.uG ? null : void 0 !== VV.debugResult.error ? (0, lV.c)(VV.debugResult.error) ? "unreachable" : null : VV.message === kV.p || VV.message === kV.m ? "noServer" : null
+     }
+ 
+     function yV(VV, GV) {
+       return iV.c.errorWithCode(VV, kV.o.REQUEST_TO_MATCHMAKING, {
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L54-L94` → after: `L55-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L55-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L55-L92) · [Before (L54-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L54-L94)

```diff
-   },
-   10086: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI,
-       e: () => fI
-     });
-     var AI = eI(1771),
-       XI = eI(7917),
-       aI = eI(1336);
-     const KI = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
- ... (25 more removed lines; see GitHub link above)
+ 
+     function IV(VV) {
+       return iV.c.errorWithCode(String(VV), kV.o.REQUEST_TO_MATCHMAKING, {
+         error: VV,
+         severity: "medium"
+       })
+     }
+     const dV = new WeakSet;
+ 
+     function XV(VV) {
+       dV.add(VV)
+     }
+     class MV {
+       constructor(VV, GV) {
+         this.joinSignal = VV, this.onWaiting = GV, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, dV.has(VV) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L96-L220` → after: `L94-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L94-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L94-L124) · [Before (L96-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L96-L220)

```diff
-             })]
-           }, LI)
-         })), eI > 0 && (0, aI.jsx)("li", {
-           children: AI("shaderPack:moreErrors", {
-             count: String(eI)
-           })
-         })]
-       })
-     }
- 
-     function fI(II) {
-       let {
-         className: LI,
-         label: eI,
-         diagnostics: XI,
-         t: KI
- ... (109 more removed lines; see GitHub link above)
+             }))
+           }(FV, this.joinSignal) ? "again" : "left")
+       }
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
+       }
+     }
+     async function LV(VV, GV, FV) {
+       let kV = VV,
+         lV = !1;
+       for (;;) {
+         var yV;
+         if (!kV.result.isError()) return FV.placed(), kV;
+         const VV = kV.result.asError(),
+           {
+             retryAfterMs: IV,
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L226-L279` → after: `L131-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L131-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L131-L141) · [Before (L226-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L226-L279)

```diff
-   7917: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI,
-       e: () => KI,
-       h: () => aI
-     });
-     var AI = eI(7926);
-     const XI = [II => II.strict ? "strict" : "nonStrict", II => II.program];
- 
-     function aI(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const AI = {};
-       for (const XI in eI) AI[XI] = `\0${XI}\0`;
-       return II(LI, AI).replace(/\0(\w+)\0/g, ((II, LI) => eI[LI]))
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+   44358: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       gamePackSource: () => iV
+     });
+     var kV = FV(8101);
+ 
+     function iV(VV) {
+       return {
+         packKey: async GV => (await (0, kV.c)(VV, GV)).customTexturePackKey,
+         fetchPack: kV.b
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L282-L333` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L144) · [Before (L282-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L282-L333)

```diff
-   10158: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => TI
-     });
-     var AI = eI(73),
-       XI = eI(7750),
-       aI = eI(1438),
-       KI = eI(7748),
-       SI = eI(1336);
-     const fI = "\ue000",
-       GI = "\ue001",
-       uI = new RegExp(`([${fI}${GI}])`);
- 
-     function yI(II) {
-       let {
-         href: LI,
- ... (36 more removed lines; see GitHub link above)
+   55208: (VV, GV, FV) => {
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L335-L572` → after: `L146-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L146-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L146-L185) · [Before (L335-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L335-L572)

```diff
-       ShaderPackPublishForm: () => zI
-     });
-     var AI = eI(73),
-       XI = eI(7750),
-       aI = eI(410),
-       KI = eI(7931),
-       SI = eI(1771),
-       fI = eI(1853),
-       GI = eI(2203),
-       uI = eI(1367),
-       yI = eI(10086),
-       TI = eI(10090),
-       HI = eI(1905),
-       vI = eI(1438),
-       cI = eI(10102),
-       JI = eI(10136),
- ... (222 more removed lines; see GitHub link above)
+       fetchGuestContext: () => jV,
+       guestJoinTarget: () => OV,
+       guestJoinWithPack: () => eV,
+       guestPackForGame: () => RV,
+       invalidateGuestTrafficCode: () => oV
+     });
+     var kV = FV(1614),
+       iV = FV(1572),
+       lV = FV(2019),
+       fV = FV(116),
+       KV = FV(42102),
+       yV = FV(13157),
+       IV = FV(1475),
+       dV = FV(41744),
+       XV = FV(44358),
+       MV = FV(44127);
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L575-L606` → after: `L188-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L188-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L188-L198) · [Before (L575-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L575-L606)

```diff
- 
-     function KI() {
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: LI,
-           textureNameToIndex: eI,
-           textureAnimationData: aI
-         } = II;
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
-       })), aI
-     }
- 
-     function SI() {
-       if (null === XI) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return XI
-     }
- ... (16 more removed lines; see GitHub link above)
+     async function wV() {
+       if ((null === gV || gV.hasExpired()) && (YV ??= (0, IV.fetchAnonymousUserContext)(!0, {
+           canPrompt: !1
+         }).then((VV => {
+           gV = VV
+         })).finally((() => {
+           YV = null
+         })), await YV), null === gV) throw new Error("no guest context to post as");
+       return gV.getMetricsCookies()
+     }
+     async function oV() {
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L608-L683` → after: `L200-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L200-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L200-L217) · [Before (L608-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L608-L683)

```diff
-       const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
-         AI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && GI.some((LI => II.message.includes(LI))) && eI.some((LI => LI.file === II.file && LI.line === II.line))));
-       return AI ? {
-         forWarnings: AI,
-         errors: eI,
-         warnings: []
-       } : {
-         forWarnings: AI,
-         errors: II.errors,
-         warnings: eI
-       }
-     }
- 
-     function yI(II, LI, eI) {
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
-       return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
- ... (60 more removed lines; see GitHub link above)
+       await (null === (VV = gV) || void 0 === VV ? void 0 : VV.invalidateTrafficCode())
+     }
+     async function OV(VV, GV, FV) {
+       let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       LV();
+       const dV = null !== fV && void 0 !== fV ? fV : await (0, IV.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       });
+       if (gV = dV, dV.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const XV = await async function(VV, GV, FV) {
+         const iV = async iV => {
+           const fV = performance.now();
+           let IV;
+           try {
+             const fV = await lV.e.matchmakePlayer(VV, GV, FV, (0, KV.d)(), iV);
+             IV = "gameServerHost" in fV ? kV.c.value(fV) : (0, yV.h)(fV.failReason)
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L685-L689` → after: `L219-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L219-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L219-L239) · [Before (L685-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L685-L689)

```diff
-         };
-       return await (0, aI.replaceShaderPack)(II, yI, LI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), yI
-     }
- 
-     function vI(II, LI, eI) {
+           return {
+             result: IV,
+             at: performance.now(),
+             askedAt: fV
+           }
+         }, fV = new yV.e((new AbortController).signal, (() => {})), IV = await (0, yV.q)(await iV(!1), iV, fV);
+         if (!IV.result.isError()) return IV.result.getValue();
+         const dV = IV.result.asError(),
+           {
+             error: XV
+           } = dV.debugResult;
+         if (XV instanceof Error) throw XV;
+         if (void 0 !== XV) throw new Error(dV.message);
+         throw new Error(`matchmaking refused: ${dV.message}`)
+       }(dV, GV, VV), jV = performance.now(), RV = iV.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(XV.gameServerHost);
+       if (RV.isError()) throw new Error(`no socket URL for ${XV.gameServerHost}: ${RV.asError().message}`);
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L691-L803` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L241-L243) · [Before (L691-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L691-L803)

```diff
-         headerVersion: (0, aI.pageShaderPackValidationVersion)(II),
-         ok: 0 === LI.length,
-         errors: LI.slice(0, fI),
-         moreErrors: Math.max(0, LI.length - fI),
-         offInStrict: eI.offInStrict,
-         warnings: eI.warnings
-       }
-     }
-   },
-   7931: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI,
-       f: () => KI,
-       g: () => AI,
-       h: () => cI,
-       i: () => yI,
- ... (97 more removed lines; see GitHub link above)
+         target: {
+           ...await (0, MV.h)(dV, eV, FV, !1),
+           postCookies: wV
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L805-L878` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/158.js#L245-L246) · [Before (L805-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/158.js#L805-L878)

```diff
-         SI = new Set(XI.map((II => {
-           let [LI] = II;
-           return KI(LI)?.root ?? LI
-         }))),
-         fI = (II, eI) => {
-           const AI = II.replace(/_?0$/, "");
-           return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
-         },
-         GI = new Map;
-       for (const [vI, cI] of XI) GI.set(cI, fI(KI(vI)?.root ?? vI, cI));
-       const uI = XI.reduce(((II, LI) => {
-           let [, eI] = LI;
-           return Math.max(II, eI + 1)
-         }), 0),
-         yI = Array.from({
-           length: uI
- ... (58 more removed lines; see GitHub link above)
+         matchedAt: jV,
+         freshMs: MV.d
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159, 293];
+ export const ids = [159];
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   39278: (II, LI, eI) => {
+   8101: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16111-L16254` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L7) · [Before (L16111-L16254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L16111-L16254)

```diff
-       c: () => XI,
-       f: () => SI,
-       h: () => yI,
-       l: () => GI,
-       o: () => KI,
-       p: () => cI,
-       s: () => JI,
-       w: () => pI,
-       z: () => HI
-     });
-     var AI = eI(441);
-     const XI = "bedwarsHud:",
-       aI = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function KI(II) {
-       if ("" !== II) return {
- ... (128 more removed lines; see GitHub link above)
+       c: () => lV
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16256-L16320` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L9-L10) · [Before (L16256-L16320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L16256-L16320)

```diff
-     var AI = eI(707),
-       XI = eI(1518),
-       aI = eI(1451),
-       KI = eI(1374),
-       SI = eI(2290);
-     const fI = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function GI(II) {
-       return fI[II]
-     }
- 
- ... (49 more removed lines; see GitHub link above)
+     var kV = FV(1572),
+       iV = FV(2019);
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16428-L16435` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L13) · [Before (L16428-L16435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L16428-L16435)

```diff
-         const II = GI(),
-           LI = navigator.gpu;
-         if (void 0 === II || void 0 === LI) return !1;
-         const eI = await (0, KI.n)(LI, {
-           seed: !1,
-           compatibility: II
-         });
-         return "string" !== typeof eI && eI.compatibility && !(0, KI.i)(eI.adapter)
+         return await iV.e.getGame(VV, GV, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16437-L16869` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L15-L16) · [Before (L16437-L16869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L16437-L16869)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
-       }
-     }
-   },
-   9533: (II, LI, eI) => {
-     function AI(II) {
-       let LI = aI[II];
-       const eI = II.split(" ");
-       if (eI.splice(eI.length - 2, 2), eI.length > 0) {
-         const II = eI.join(" "),
-           AI = XI[II];
-         AI && (LI = AI)
-       }
-       return LI
-     }
-     eI.d(LI, {
- ... (417 more removed lines; see GitHub link above)
+         if ((0, iV.f)(FV)) throw FV;
+         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16928-L17028` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L19-L22) · [Before (L16928-L17028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L16928-L17028)

```diff
- 
-     function TI(II) {
-       return uI(II) || yI(II)
-     }
-     const HI = ["SuperGem", "MemberCore"];
- 
-     function vI(II) {
-       return HI.includes(II)
-     }
-     let cI = null;
- 
-     function JI() {
-       return cI ??= Object.keys(XI.h).filter(uI).sort(((II, LI) => Number(void 0 === XI.h[II].type) - Number(void 0 === XI.h[LI].type))), cI
-     }
- 
-     function BI(II) {
- ... (85 more removed lines; see GitHub link above)
+     async function fV(VV) {
+       const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
+         headers: {
+           Accept: "application/json"
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17030-L17199` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L24-L27) · [Before (L17030-L17199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L17030-L17199)

```diff
-       };
- 
-     function KI(II) {
-       var LI;
-       return null !== (LI = aI[II]) && void 0 !== LI ? LI : {
-         translationKey: ""
-       }
-     }
-     const SI = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
- ... (154 more removed lines; see GitHub link above)
+       });
+       if (404 === GV.status || 403 === GV.status) return null;
+       if (!GV.ok) throw new Error(`Failed to download the texture pack (${GV.status})`);
+       return await GV.json()
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17202-L17214` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L30-L32) · [Before (L17202-L17214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L17202-L17214)

```diff
-   39333: () => {},
-   7931: (II, LI, eI) => {
-     eI.d(LI, {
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
+   44358: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       gamePackSource: () => iV
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17216-L17275` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L34) · [Before (L17216-L17275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L17216-L17275)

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
- ... (44 more removed lines; see GitHub link above)
+     var kV = FV(8101);
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L17370-L17381` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/159.js#L38-L39) · [Before (L17370-L17381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/159.js#L17370-L17381)

```diff
-         named: [...TI].sort(((II, LI) => {
-           let [eI] = II, [AI] = LI;
-           return eI < AI ? -1 : eI > AI ? 1 : 0
-         })).map((II => {
-           let [LI, eI] = II;
-           return {
-             name: LI,
-             id: eI
-           }
-         })),
-         aliases: [...HI.values()],
-         layers: yI
+         packKey: async GV => (await (0, kV.c)(VV, GV)).customTexturePackKey,
+         fetchPack: kV.b
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 163, 201];
+ export const ids = [160, 165, 202];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   7926: (II, LI, eI) => {
+   8133: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L6-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L6-L557) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L6)

```diff
-       b: () => AI.g,
+       b: () => dV,
+       c: () => IV
+     });
+     var kV = FV(76),
+       iV = FV(1979),
+       lV = FV(1565),
+       fV = FV(116),
+       KV = FV(6088),
+       yV = FV(1444);
+ 
+     function IV() {
+       return !(0, fV.isMobile)()
+     }
+ 
+     function dV(VV) {
+       let {
+ ... (536 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L8-L10` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L559-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L559-L561) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L8-L10)

```diff
-       i: () => AI.k
-     });
-     var AI = eI(7931);
+       h: () => kV.q
+     });
+     var kV = FV(8124);
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L16` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L567) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L16)

```diff
-   43836: (II, LI, eI) => {
+   10393: (VV, GV, FV) => {
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L18-L101` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L569) · [Before (L18-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L18-L101)

```diff
-       d: () => HI,
-       installListedShaderPack: () => TI
-     });
-     var AI = eI(7750),
-       XI = eI(7931),
-       aI = eI(1451),
-       KI = eI(10102),
-       SI = eI(7926),
-       fI = eI(5704),
-       GI = eI(5715),
-       uI = eI(10144),
-       yI = eI(10136);
-     async function TI(II) {
-       const LI = await (0, KI.loadPageShaderPackCompiler)();
-       if (null === LI) return {
-         kind: "failed",
- ... (68 more removed lines; see GitHub link above)
+       e: () => fV,
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L104` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L572) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L104)

```diff
-     var AI = eI(7931);
+     var kV = FV(8124);
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L109` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L577) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L109)

```diff
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L115` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L583) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L115)

```diff
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L124` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L592) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L124)

```diff
-   10136: (II, LI, eI) => {
+   10405: (VV, GV, FV) => {
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L126` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L594) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L126)

```diff
-       d: () => uI,
+       b: () => dV,
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L128-L134` → after: `L596-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L596-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L596-L602) · [Before (L128-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L128-L134)

```diff
-       i: () => yI
-     });
-     var AI = eI(5717),
-       XI = eI(10140),
-       aI = eI(10144),
-       KI = eI(10120),
-       SI = eI(769);
+       h: () => XV
+     });
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
```

#### 13. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L140` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L608) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L140)

```diff
-       const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
```

#### 14. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L154-L155` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L622-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L622-L623) · [Before (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L154-L155)

```diff
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
-       return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
+       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
```

#### 15. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L164` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L632) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L164)

```diff
-       if (void 0 !== eI && (0, AI.z)(eI)) return vI(II, [], LI);
+       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
```

#### 16. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L197` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L665) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L197)

```diff
-         return fI ? null : vI(II, II.Cx(eI.flat()), LI)
+         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
```

#### 17. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L206` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L674) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L206)

```diff
-       let fI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LI.Bx((0, aI.storedShaderPackFiles)(II), (0, KI.shaderPackTextures)());
+       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
```

#### 18. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L208` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L676) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L208)

```diff
-       const GI = await TI(LI, fI(), (0, XI.shippedPresetOf)(II), (0, SI.u)());
+       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
```

#### 19. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L213` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L681) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L213)

```diff
-           validation: uI ? GI : {
+           validation: dV ? IV : {
```

#### 20. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L232` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L700) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L232)

```diff
-   7931: (II, LI, eI) => {
+   8124: (VV, GV, FV) => {
```

#### 21. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L234-L236` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L702) · [Before (L234-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L234-L236)

```diff
-       d: () => SI,
-       f: () => KI,
-       g: () => AI,
+       e: () => KV,
```

#### 22. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L241` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L705) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L241)

```diff
-       m: () => GI,
+       o: () => RV,
```

#### 23. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L243` → after: `L707-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L707-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L707-L711) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L243)

```diff
-       r: () => TI
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
+       v: () => dV,
+       y: () => MV
```

#### 24. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L262` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L730) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L262)

```diff
-         if ("string" !== typeof AI) return `${eI} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 25. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L271` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L739) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L271)

```diff
-           if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 26. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L279` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L747) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L279)

```diff
-             if (LI.has(eI)) return `The pack has two files at ${eI}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 27. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L282` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L750) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L282)

```diff
-           return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 28. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L307-L310` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L775-L778) · [Before (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L307-L310)

```diff
-       if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
-       if (II.length > fI) return `A file path is over ${fI} characters.`;
-       if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
-       return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 29. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L343` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/160.js#L811) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/160.js#L343)

```diff
-           return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 163, 201, 202, 206];
+ export const ids = [161, 292];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   7926: (II, LI, eI) => {
+   39356: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L6` → after: `L6-L14998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L6-L14998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L6-L14998) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L6)

```diff
-       b: () => AI.g,
+       d: () => fV
+     });
+     var kV = FV(76);
+     const iV = 2e3,
+       lV = 10;
+ 
+     function fV(VV) {
+       let {
+         waiting: GV,
+         store: FV,
+         data: fV,
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       } = VV;
+       const dV = (0, kV.useRef)({
+ ... (14977 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L8` → after: `L15000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R15000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L15000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L15000) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L8)

```diff
-       i: () => AI.k
+       g: () => cV
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L10-L14` → after: `L15002-L16083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R15002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L15002-L16083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L15002-L16083) · [Before (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L10-L14)

```diff
-     var AI = eI(7931);
-     const XI = [!1, !0].flatMap((II => ["terrain", "liquid", "model", "sky"].map((LI => ({
-       strict: II,
-       program: LI
-     })))))
+     FV(39415);
+     var kV = FV(4776),
+       iV = FV(1996),
+       lV = FV(4764),
+       fV = FV(4841),
+       KV = FV(4907),
+       yV = FV(4896),
+       IV = FV(4808),
+       dV = FV(1565),
+       XV = FV(1863),
+       MV = FV(1472),
+       LV = FV(1979),
+       jV = FV(1897),
+       RV = FV(4260),
+       eV = FV(4713),
+       gV = FV(4847),
+ ... (1066 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16-L45` → after: `L16085-L16104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16085-L16104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16085-L16104) · [Before (L16-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L16-L45)

```diff
-   10144: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       forgetOwnShaderPack: () => dI,
-       forgetShaderPackActiveHint: () => MI,
-       isOtherApiVersion: () => lI,
-       isShaderPackActive: () => WI,
-       loadOwnShaderPack: () => zI,
-       pageShaderPackValidationVersion: () => nI,
-       reconcileStoredShaderPackHint: () => OI,
-       removeShaderPack: () => UI,
-       removeShaderPackIf: () => sI,
-       replaceShaderPack: () => CI,
-       restoreOwnShaderPack: () => pI,
-       saveShaderPack: () => BI,
-       shaderPackNeedsCheck: () => DI,
-       storedPackOutcome: () => FI,
- ... (14 more removed lines; see GitHub link above)
+   39306: (VV, GV, FV) => {
+     FV.d(GV, {
+       B: () => LV,
+       C: () => MV,
+       E: () => yV,
+       F: () => dV,
+       H: () => YV,
+       d: () => lV,
+       e: () => iV,
+       f: () => KV,
+       i: () => XV,
+       m: () => IV,
+       q: () => fV,
+       r: () => RV,
+       u: () => eV,
+       y: () => wV
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L54` → after: `L16106-L16109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16106-L16109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16106-L16109) · [Before (L47-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L47-L54)

```diff
-     function HI(II, LI, eI) {
-       return {
-         manifest: II.manifest,
-         files: (0, AI.p)(II.files),
-         validation: LI,
-         ...eI && {
-           listing: eI
-         }
+     function fV(VV) {
+       if ("" !== VV) return {
+         "--team": (0, kV.I)(VV),
+         "--teamText": (0, kV.M)(VV)
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L59-L62` → after: `L16114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16114) · [Before (L59-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L59-L62)

```diff
-       return Object.keys(II.files).map((LI => ({
-         path: LI,
-         source: II.files[LI]
-       })))
+       return `${(0,kV.E)(VV)} Bed`
```

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L67-L68` → after: `L16118-L16119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16118-L16119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16118-L16119) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L67-L68)

```diff
-       const LI = cI.then(II);
-       return cI = LI.catch((() => {})), LI
+       const GV = /^_?(\w+) Bed$/.exec(VV);
+       return GV ? (0, kV.w)(GV[1]) : null
```

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L72-L75` → after: `L16123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16123) · [Before (L72-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L72-L75)

```diff
-       return JI((async () => {
-         const eI = await wI(II, LI);
-         return eI && void 0 === II.preset && await aI.d.removeItem(yI), eI
-       }))
+       return VV(`${iV}team_${GV}`)
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L79-L82` → after: `L16127-L16179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16127-L16179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16127-L16179) · [Before (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L79-L82)

```diff
-       return JI((async () => {
-         const eI = await (0, GI.g)(!0);
-         return !(null !== eI && void 0 === eI.preset && !await aI.d.setItem(yI, eI)) && (null === II ? (await mI(), !0) : wI(II, LI))
-       }))
+       return [...VV.filter((VV => {
+         let [FV] = VV;
+         return FV === GV
+       })), ...VV.filter((VV => {
+         let [FV] = VV;
+         return FV !== GV
+       }))]
+     }
+ 
+     function XV(VV, GV) {
+       return VV(`${iV}phase_${GV}`)
+     }
+ 
+     function MV(VV) {
+       switch (VV) {
+         case "moonstone2":
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L86` → after: `L16183-L16199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16183-L16199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16183-L16199) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L86)

```diff
-       return JI((async () => {
+       return VV.split(",").map(Number)
+     }
+ 
+     function YV(VV, GV) {
+       const FV = null === GV ? void 0 : gV(GV);
+       return Object.fromEntries(lV.map(((GV, kV) => {
+         var iV;
+         const lV = VV[GV],
+           fV = null !== (iV = null === lV || void 0 === lV ? void 0 : lV.amount) && void 0 !== iV ? iV : 0,
+           KV = null === lV || void 0 === lV ? void 0 : lV.inventoryAmount;
+         return [GV, FV && void 0 !== KV ? Math.max(0, fV + FV[kV] - KV) : fV]
+       })))
+     }
+ 
+     function wV(VV, GV) {
+       const FV = gV(GV);
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L88-L89` → after: `L16201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16201) · [Before (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L88-L89)

```diff
-         const eI = null !== (LI = await aI.d.getItem(yI)) && void 0 !== LI ? LI : null;
-         return null !== eI && await wI(eI, II) ? (await aI.d.removeItem(yI), eI) : null
+         return (null === (iV = VV[GV]) || void 0 === iV ? void 0 : iV.inventoryAmount) === FV[kV]
```

#### 14. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L94` → after: `L16226-L16227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16226-L16227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16226-L16227) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L94)

```diff
-       return null !== (II = await aI.d.getItem(yI)) && void 0 !== II ? II : null
+       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
```

#### 15. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L97-L100` → after: `L16249-L16250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16249-L16250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16249-L16250) · [Before (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L97-L100)

```diff
-     function dI() {
-       return JI((async () => {
-         await aI.d.removeItem(yI)
-       }))
+     function IV(VV) {
+       return yV[VV]
```

#### 16. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L103-L108` → after: `L16253-L16254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16253-L16254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16253-L16254) · [Before (L103-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L103-L108)

```diff
-     function CI(II, LI, eI) {
-       return JI((async () => JSON.stringify(await (0, GI.g)()) === JSON.stringify(II) && (null === LI ? (await mI(), !0) : wI(LI, eI))))
-     }
-     async function wI(II, LI) {
-       const eI = await aI.d.setItem(GI.d, II);
-       return eI && NI(II, LI), eI
+     function dV(VV) {
+       return (0, KV.e)(VV) ? "outdated" : VV instanceof kV.e ? 429 === VV.httpCode ? "busy" : "server" : "offline"
```

#### 17. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L110-L111` → after: `L16256-L16263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16256-L16263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16256-L16263) · [Before (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L110-L111)

```diff
-     async function mI() {
-       await aI.d.removeItem(GI.d), (0, SI.h)(null)
+ 
+     function XV(VV, GV, FV) {
+       return (0, fV.postJsonWithMetricsCookiesAndJsonResponse)(`${lV.clientSideServerUrls.indexUrl}${GV}`, FV, {
+         retries: 3
+       }, VV.getMetricsCookies()).catch((VV => (console.error("Bad response from the server when trying to change name:", GV, VV), {
+         outcome: "failed",
+         failure: dV(VV)
+       })))
```

#### 18. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L114-L115` → after: `L16266-L16267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16266-L16267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16266-L16267) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L114-L115)

```diff
-     function UI() {
-       return JI(mI)
+     function MV(VV) {
+       return "outcome" in VV && "failed" === VV.outcome
```

#### 19. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L119-L122` → after: `L16271-L16292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16271-L16292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16271-L16292) · [Before (L119-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L119-L122)

```diff
-       return JI((async () => {
-         const LI = await (0, GI.g)(!0);
-         return !(null === LI || !II(LI)) && (await mI(), !0)
-       }))
+       return console.error("Error when trying to get with new name from DB", VV), {
+         outcome: "refused",
+         message: VV
+       }
+     }
+     async function jV(VV) {
+       const GV = await XV(VV, "/index/name/random", {});
+       return MV(GV) ? GV : "err" in GV ? LV(GV.err) : (VV.setPlayerName(GV.name), {
+         outcome: "changed",
+         name: GV.name
+       })
+     }
+     async function RV(VV, GV) {
+       const FV = await XV(VV, "/index/name/update", {
+         name: GV
+       });
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L126` → after: `L16296-L16312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16296-L16312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16296-L16312) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L126)

```diff
-       return "active" === FI(II, LI).kind
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const kV = 1 === GV ? 1 : 10 ** (GV - 1),
+         lV = String(kV + Math.floor(FV() * (10 ** GV - kV)));
+       return `${VV.slice(0,iV.k-GV)}${lV}`
+     }
+     const gV = [1, 2, 3, 4];
+     async function YV(VV, GV) {
+       const FV = await RV(VV, GV);
+       if ("taken" !== FV.outcome) return FV;
+       for (const kV of gV) {
+         const FV = eV(GV, kV),
+           iV = await RV(VV, FV);
+         if ("taken" !== iV.outcome) return iV
+       }
+       return {
+         outcome: "taken"
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L129-L158` → after: `L16324-L16326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16324-L16326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16324-L16326) · [Before (L129-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L129-L158)

```diff
-     function FI(II, LI) {
-       var eI;
-       if (null === II) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if ((0, KI.m)(II)) return {
-         kind: "active"
-       };
-       if (lI(II)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
- ... (14 more removed lines; see GitHub link above)
+     function lV(VV) {
+       iV = null === VV ? null : {
+         ...VV
```

#### 22. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L163` → after: `L16331-L16334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16331-L16334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16331-L16334) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L163)

```diff
-       return !(0, XI.i)(II.manifest.apiVersion)
+       return null === iV ? VV : {
+         horizontal: Math.min(VV.horizontal, iV.horizontal),
+         vertical: Math.min(VV.vertical, iV.vertical)
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L167` → after: `L16338-L16339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16338-L16339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16338-L16339) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L167)

```diff
-       return TI ??= II.kN((0, uI.shaderPackTextures)()), TI
+       const [GV, FV] = (0, kV.c)(VV);
+       return null === iV ? [GV, FV] : [Math.max(VV[0], Math.min(GV, iV.horizontal)), Math.max(VV[1], Math.min(FV, iV.vertical))]
```

#### 24. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L170` → after: `L16352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16352) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L170)

```diff
-     function DI(II, LI) {
+     function KV() {
```

#### 25. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L172` → after: `L16354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16354) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L172)

```diff
-       return (null === (eI = II.validation) || void 0 === eI ? void 0 : eI.headerVersion) !== nI(LI)
+       return null === (VV = kV.e.get("showDistantNametags")) || void 0 === VV || VV
```

#### 26. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L175-L179` → after: `L16357-L16363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16357-L16363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16357-L16363) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L175-L179)

```diff
-     function OI(II) {
-       return JI((async () => {
-         const LI = await (0, GI.g)(!0);
-         (null !== II || null !== LI && null !== (0, KI.q)(LI)) && NI(LI, II)
-       }))
+     function yV() {
+       var VV;
+       return null !== (VV = function() {
+         const VV = new URLSearchParams(window.location.search).get(lV),
+           GV = null === VV || "" === VV ? NaN : Number(VV);
+         return Number.isFinite(GV) && GV >= 0 ? Math.min(GV, fV) : null
+       }()) && void 0 !== VV ? VV : KV() ? 0 : iV
```

#### 27. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L183-L185` → after: `L16380-L16400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16380-L16400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16380-L16400) · [Before (L183-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L183-L185)

```diff
-       return JI((async () => {
-         (0, SI.h)(null)
-       }))
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yV;
+       if (KV.h) return;
+       const GV = (0, lV.pageOperatingSystem)();
+       if ("android" !== GV && "windows" !== GV) return;
+       if ("windows" === GV) {
+         if ((0, KV.e)("webgl_default")) return;
+         return VV => "qualcomm" === (0, lV.normaliseGpuVendor)((0, fV.b)(VV).vendor)
+       }
+       const FV = (0, kV.s)();
+       return null !== FV && VV.has(FV) ? VV => (0, kV.r)((0, fV.b)(VV).vendor, FV) : "compat" === (0, iV.e)() ? function(VV) {
+         if (null !== VV && iV.b.has(VV)) return;
+         return GV => {
+           const {
+             vendor: FV,
+             architecture: KV
+           } = (0, fV.b)(GV);
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L189` → after: `L16405-L16419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16405-L16419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16405-L16419) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L189)

```diff
-       null !== II && WI(II, LI) && !(0, fI.shaderPackPresetTestStopsForcing)(II) ? (0, SI.h)(null !== (0, KI.q)(II) ? "builtIn" : "active") : (0, SI.h)(null)
+       return "override" === VV ? () => !0 : GV()
+     }
+     async function MV() {
+       try {
+         const VV = IV(),
+           GV = navigator.gpu;
+         if (void 0 === VV || void 0 === GV) return !1;
+         const FV = await (0, fV.o)(GV, {
+           seed: !1,
+           compatibility: VV
+         });
+         return "string" !== typeof FV && FV.compatibility && !(0, fV.i)(FV.adapter)
+       } catch (VV) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", VV), !1
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L192` → after: `L16422-L16432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16422-L16432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16422-L16432) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L192)

```diff
-   10150: (II, LI, eI) => {
+   9784: (VV, GV, FV) => {
+     function kV(VV) {
+       let GV = lV[VV];
+       const FV = VV.split(" ");
+       if (FV.splice(FV.length - 2, 2), FV.length > 0) {
+         const VV = FV.join(" "),
+           kV = iV[VV];
+         kV && (GV = kV)
+       }
+       return GV
+     }
```

#### 30. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L194-L195` → after: `L16434-L16435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16434-L16435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16434-L16435) · [Before (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L194-L195)

```diff
-       d: () => XI,
-       g: () => aI
+       b: () => lV,
+       d: () => kV
```

#### 31. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L197-L202` → after: `L16437-L16882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16437-L16882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16437-L16882) · [Before (L197-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L197-L202)

```diff
-     var AI = eI(42);
-     const XI = "shaderPack";
-     async function aI() {
-       var II;
-       let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (II = await AI.d.getItem(XI, LI)) && void 0 !== II ? II : null
+     const iV = {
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
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (430 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L205` → after: `L16885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16885) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L205)

```diff
-   10120: (II, LI, eI) => {
+   9775: (VV, GV, FV) => {
```

#### 33. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L208` → after: `L16888-L16891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16888-L16891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16888-L16891) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L208)

```diff
-       shaderPackTextures: () => SI
+       g: () => gV,
+       i: () => jV,
+       m: () => XV,
+       p: () => MV
```

#### 34. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L210-L212` → after: `L16893-L16899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16893-L16899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16893-L16899) · [Before (L210-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L210-L212)

```diff
-     var AI = eI(7931);
-     let XI = null,
-       aI = null;
+     var kV = FV(9778),
+       iV = FV(9791),
+       lV = FV(9784),
+       fV = FV(162);
+     const KV = new Set(["Air", "Unloaded", "temp"]),
+       yV = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       IV = new Set(kV.f);
```

#### 35. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L214-L222` → after: `L16901-L16916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16901-L16916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16901-L16916) · [Before (L214-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L214-L222)

```diff
-     function KI() {
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: LI,
-           textureNameToIndex: eI,
-           textureAnimationData: aI
-         } = II;
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
-       })), aI
+     function dV(VV) {
+       var GV;
+       return !KV.has(VV) && !yV.test(VV) && (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.name) === VV
+     }
+ 
+     function XV(VV) {
+       return IV.has(VV)
+     }
+ 
+     function MV(VV) {
+       return dV(VV) || XV(VV)
+     }
+     const LV = ["SuperGem", "MemberCore"];
+ 
+     function jV(VV) {
+       return LV.includes(VV)
```

#### 36. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L226-L227` → after: `L16921-L16926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16921-L16926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16921-L16926) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L226-L227)

```diff
-       if (null === XI) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return XI
+       return null === RV && (iV.i.finish(), RV = Object.keys(iV.m).filter(dV).sort(((VV, GV) => Number(void 0 === iV.m[VV].type) - Number(void 0 === iV.m[GV].type)))), RV
+     }
+ 
+     function gV(VV) {
+       var GV, FV;
+       return ("GrayscaleArmour" === (null === (GV = (0, fV.d)(iV.m, VV)) || void 0 === GV ? void 0 : GV.type) || Object.hasOwn(lV.b, VV)) && null !== (FV = (0, lV.d)(VV)) && void 0 !== FV ? FV : null
```

#### 37. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L230` → after: `L16929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16929) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L230)

```diff
-   7931: (II, LI, eI) => {
+   39253: (VV, GV, FV) => {
```

#### 38. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L233` → after: `L16932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L16932) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L233)

```diff
-       f: () => KI,
+       e: () => fV,
```

#### 39. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L241` → after: `L17191-L17195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R17191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L17191-L17195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L17191-L17195) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L241)

```diff
-       r: () => TI
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
+       v: () => dV,
+       y: () => MV
```

#### 40. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L260` → after: `L17214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R17214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L17214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L17214) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L260)

```diff
-         if ("string" !== typeof AI) return `${eI} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 41. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L269` → after: `L17223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R17223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L17223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L17223) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L269)

```diff
-           if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 42. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L277` → after: `L17231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R17231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L17231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L17231) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L277)

```diff
-             if (LI.has(eI)) return `The pack has two files at ${eI}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 43. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L280` → after: `L17234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R17234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L17234) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L280)

```diff
-           return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 44. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L305-L308` → after: `L17259-L17262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R17259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L17259-L17262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L17259-L17262) · [Before (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L305-L308)

```diff
-       if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
-       if (II.length > fI) return `A file path is over ${fI} characters.`;
-       if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
-       return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 45. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L341` → after: `L17295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R17295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L17295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/161.js#L17295) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/161.js#L341)

```diff
-           return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 163, 201];
+ export const ids = [162, 165, 202];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   7926: (II, LI, eI) => {
+   8120: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L6)

```diff
-       b: () => AI.g,
+       b: () => kV.l,
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L8)

```diff
-       i: () => AI.k
+       h: () => kV.q
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L10)

```diff
-     var AI = eI(7931);
+     var kV = FV(8124);
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16-L152` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L16) · [Before (L16-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L16-L152)

```diff
-   42080: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       ShaderPackPage: () => HI,
-       harnessShaderPackMode: () => BI,
-       setHarnessUrlShaderPack: () => JI,
-       shaderPackPage: () => cI
-     });
-     var AI = eI(121),
-       XI = (eI(5700), eI(5717)),
-       aI = eI(5704),
-       KI = (eI(7926), eI(5691)),
-       SI = eI(1059),
-       fI = eI(10150),
-       GI = eI(5681),
-       uI = eI(5715);
-     eI(10120);
- ... (121 more removed lines; see GitHub link above)
+   43874: (VV, GV, FV) => {
```

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L155` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L19) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L155)

```diff
-       g: () => aI
+       installListedShaderPack: () => MV
```

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L157-L162` → after: `L21-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L21-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L21-L96) · [Before (L157-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L157-L162)

```diff
-     var AI = eI(42);
-     const XI = "shaderPack";
-     async function aI() {
-       var II;
-       let LI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (II = await AI.d.getItem(XI, LI)) && void 0 !== II ? II : null
+     var kV = FV(7961),
+       iV = FV(8124),
+       lV = FV(1572),
+       fV = FV(10375),
+       KV = FV(8120),
+       yV = FV(5846),
+       IV = FV(5860),
+       dV = FV(10411),
+       XV = FV(10405);
+     async function MV(VV) {
+       const GV = await (0, fV.loadPageShaderPackCompiler)();
+       if (null === GV) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FV = await LV(VV, GV);
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L165` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L99) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L165)

```diff
-   10120: (II, LI, eI) => {
+   10393: (VV, GV, FV) => {
```

#### 10. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L167` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L101) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L167)

```diff
-       d: () => KI,
+       e: () => fV,
```

#### 11. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L170` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L104) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L170)

```diff
-     var AI = eI(7931);
+     var kV = FV(8124);
```

#### 12. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L175` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L109) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L175)

```diff
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 13. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L181` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L115) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L181)

```diff
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

#### 14. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L190` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L124) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L190)

```diff
-   7931: (II, LI, eI) => {
+   10405: (VV, GV, FV) => {
```

#### 15. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L192-L194` → after: `L126-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L126-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L126-L234) · [Before (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L192-L194)

```diff
-       d: () => SI,
-       f: () => KI,
-       g: () => AI,
+       b: () => dV,
+       e: () => LV,
+       h: () => XV
+     });
+     var kV = FV(5868),
+       iV = FV(10409),
+       lV = FV(10411),
+       fV = FV(10393),
+       KV = FV(817);
+     const yV = 100,
+       IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function dV(VV) {
+       var GV;
+       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
+         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
+ ... (93 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L199` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L237) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L199)

```diff
-       m: () => GI,
+       o: () => RV,
```

#### 17. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L201` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L239-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L239-L243) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L201)

```diff
-       r: () => TI
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
+       v: () => dV,
+       y: () => MV
```

#### 18. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L220` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L262) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L220)

```diff
-         if ("string" !== typeof AI) return `${eI} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 19. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L229` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L271) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L229)

```diff
-           if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 20. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L237` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L279) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L237)

```diff
-             if (LI.has(eI)) return `The pack has two files at ${eI}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 21. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L240` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L282) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L240)

```diff
-           return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 22. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L265-L268` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L307-L310) · [Before (L265-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L265-L268)

```diff
-       if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
-       if (II.length > fI) return `A file path is over ${fI} characters.`;
-       if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
-       return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 23. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L301` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/162.js#L343) · [Before (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/162.js#L301)

```diff
-           return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 201];
+ export const ids = [163, 165, 202, 203, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   10120: (II, LI, eI) => {
+   8120: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L6-L207) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L6)

```diff
-       d: () => KI,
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
+   10411: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       forgetOwnShaderPack: () => OV,
+       forgetShaderPackActiveHint: () => UV,
+       isOtherApiVersion: () => BV,
+       isShaderPackActive: () => pV,
+ ... (186 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L9` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L210) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L9)

```diff
-     var AI = eI(7931);
+     var kV = FV(8124);
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L14` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L215) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L14)

```diff
-       return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L20` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L221) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L20)

```diff
-         return XI ??= (0, AI.h)(eI, aI, LI), XI
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L29` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L230) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L29)

```diff
-   7931: (II, LI, eI) => {
+   8124: (VV, GV, FV) => {
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L31-L33` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L232) · [Before (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L31-L33)

```diff
-       d: () => SI,
-       f: () => KI,
-       g: () => AI,
+       e: () => KV,
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L38` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L235) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L38)

```diff
-       m: () => GI,
+       o: () => RV,
```

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L40` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L237-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L237-L241) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L40)

```diff
-       r: () => TI
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
+       v: () => dV,
+       y: () => MV
```

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L59` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L260) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L59)

```diff
-         if ("string" !== typeof AI) return `${eI} isn't text.`;
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
```

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L68` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L269) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L68)

```diff
-           if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
```

#### 13. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L76` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L277) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L76)

```diff
-             if (LI.has(eI)) return `The pack has two files at ${eI}.`;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
```

#### 14. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L79` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L280) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L79)

```diff
-           return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
```

#### 15. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L104-L107` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L305-L308) · [Before (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L104-L107)

```diff
-       if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
-       if (II.length > fI) return `A file path is over ${fI} characters.`;
-       if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
-       return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 16. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L140` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/163.js#L341) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/163.js#L140)

```diff
-           return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L3)

```diff
- export const ids = [164];
+ export const ids = [164, 165, 202];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L5-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L4-L8) · [Before (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L5-L13)

```diff
-   9315: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       Graph: () => VI,
-       debug: () => le,
-       default: () => De,
-       graphlib: () => aI,
-       layout: () => He,
-       util: () => ne,
-       version: () => aL
+   8120: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV.l,
+       f: () => iV,
+       h: () => kV.q
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L15-L30` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L10-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L10-L21) · [Before (L15-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L15-L30)

```diff
-     var AI = Object.defineProperty,
-       XI = (II, LI, eI) => ((II, LI, eI) => LI in II ? AI(II, LI, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: eI
-       }) : II[LI] = eI)(II, "symbol" != typeof LI ? LI + "" : LI, eI),
-       aI = {};
-     ((II, LI) => {
-       for (var eI in LI) AI(II, eI, {
-         get: LI[eI],
-         enumerable: !0
-       })
-     })(aI, {
-       Graph: () => VI,
-       alg: () => BI
+     var kV = FV(8124);
+     const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
+       strict: VV,
+       program: GV
+     })))))
+   },
+   42096: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       ShaderPackPage: () => LV,
+       harnessShaderPackMode: () => gV,
+       setHarnessUrlShaderPack: () => eV,
+       shaderPackPage: () => RV
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L32-L240` → after: `L23-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L23-L38) · [Before (L32-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L32-L240)

```diff
-     var KI = Object.defineProperty,
-       SI = (II, LI) => {
-         for (var eI in LI) KI(II, eI, {
-           get: LI[eI],
-           enumerable: !0
-         })
-       },
-       fI = class {
-         constructor(II) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (193 more removed lines; see GitHub link above)
+     var kV = FV(116),
+       iV = (FV(5841), FV(5868)),
+       lV = FV(5846),
+       fV = (FV(8120), FV(5834)),
+       KV = FV(1114),
+       yV = FV(10419),
+       IV = FV(5822),
+       dV = FV(5860);
+     FV(10393);
+     const XV = {
+         status: "active",
+         pack: {
+           name: "Low Preset",
+           builtIn: "low",
+           preset: "low",
+           fromTestArm: !0
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L243-L257` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L44-L46) · [Before (L243-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L243-L257)

```diff
- 
-     function GI(II, LI) {
-       II[LI] ? II[LI]++ : II[LI] = 1
-     }
- 
-     function uI(II, LI) {
-       void 0 !== II[LI] && !--II[LI] && delete II[LI]
-     }
- 
-     function yI(II, LI, eI, AI) {
-       let XI = "" + LI,
-         aI = "" + eI;
-       if (!II && XI > aI) {
-         let II = XI;
-         XI = aI, aI = II
+     class LV {
+       constructor() {
+         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L259-L387` → after: `L48-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L48-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L48-L55) · [Before (L259-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L259-L387)

```diff
-       return XI + "\x01" + aI + "\x01" + (void 0 === AI ? "\0" : AI)
-     }
- 
-     function TI(II, LI) {
-       return yI(II, LI.v, LI.w, LI.name)
-     }
- 
-     function HI(II) {
-       let LI = {
-           options: {
-             directed: II.isDirected(),
-             multigraph: II.isMultigraph(),
-             compound: II.isCompound()
-           },
-           nodes: vI(II),
-           edges: cI(II)
- ... (113 more removed lines; see GitHub link above)
+       preload() {
+         if (null === this.stored) {
+           if ((0, fV.g)(kV.featureFlags.settings.canUseShaderPacks) && !(0, dV.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), jV().then((VV => {
+             VV && (0, KV.i)(null)
+           })), this.stored;
+           this.prefetchHint() && !(0, KV.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
+         }
+         return this.stored
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L389-L530` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L57-L58) · [Before (L389-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L389-L530)

```diff
-       return II.nodes().forEach((function(II) {
-         LI = [], XI(II), LI.length && AI.push(LI)
-       })), AI
-     }
-     var dI = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
-           return this._arr.length
-         }
-         keys() {
-           return this._arr.map((II => II.key))
-         }
-         has(II) {
-           return II in this._keyIndices
- ... (126 more removed lines; see GitHub link above)
+       prefetchHint() {
+         return (0, fV.f)(kV.featureFlags.settings.canUseShaderPacks)
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L532-L583` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L60-L70) · [Before (L532-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L532-L583)

```diff
-       return II.nodes().forEach((function(II) {
-         II in AI || aI(II)
-       })), XI
-     }
- 
-     function sI(II) {
-       return UI(II).filter((function(LI) {
-         var eI;
-         let AI = LI[0];
-         return !!AI && (LI.length > 1 || 1 === LI.length && (null != (eI = II.outEdges(AI, AI)) ? eI : []).length > 0)
-       }))
-     }
-     var WI = () => 1;
- 
-     function FI(II, LI, eI) {
-       return function(II, LI, eI) {
- ... (36 more removed lines; see GitHub link above)
+       async loadActivePreset() {
+         const VV = await this.load();
+         return "active" === VV.status ? VV.pack : null
+       }
+       loadAhead() {
+         return this.loadOnce()
+       }
+       load() {
+         return !this.taken && (0, lV.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((VV => "active" === VV.status && (0, IV.shaderPackPresetTestDroppedHere)(VV.pack) ? MV : VV))
+       }
+       hasNone() {
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L585-L590` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L72) · [Before (L585-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L585-L590)

```diff
-         return null != (eI = II.outEdges(LI)) ? eI : []
-       })
-     }
-     var lI = class extends Error {
-       constructor(II) {
-         super(II), this.name = "CycleException"
+         return "none" === (null === (VV = this.resolved) || void 0 === VV ? void 0 : VV.status)
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L592-L611` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L74-L76) · [Before (L592-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L592-L611)

```diff
-     };
- 
-     function nI(II) {
-       let LI = {},
-         eI = {},
-         AI = [];
-       if (II.sinks().forEach((function XI(aI) {
-           var KI;
-           if (aI in eI) throw new lI;
-           aI in LI || (eI[aI] = !0, LI[aI] = !0, null == (KI = II.predecessors(aI)) || KI.forEach(XI), delete eI[aI], AI.push(aI))
-         })), Object.keys(LI).length !== II.nodeCount()) throw new lI;
-       return AI
-     }
- 
-     function DI(II) {
-       try {
- ... (4 more removed lines; see GitHub link above)
+       presetLabel(VV) {
+         var GV, FV;
+         return VV && "active" === (null === (GV = this.resolved) || void 0 === GV ? void 0 : GV.status) ? null !== (FV = this.resolved.pack.preset) && void 0 !== FV ? FV : "custom" : "none"
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L613-L661` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L78-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L78-L83) · [Before (L613-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L613-L661)

```diff
-       return !0
-     }
- 
-     function OI(II, LI, eI, AI, XI) {
-       Array.isArray(LI) || (LI = [LI]);
-       let aI = LI => {
-           var eI;
-           return null != (eI = II.isDirected() ? II.successors(LI) : II.neighbors(LI)) ? eI : []
-         },
-         KI = {};
-       return LI.forEach((function(LI) {
-         if (!II.hasNode(LI)) throw new Error("Graph does not have node: " + LI);
-         XI = MI(II, LI, "post" === eI, KI, aI, AI, XI)
-       })), XI
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+       block(VV) {
+         this.resolved = {
+           status: "blocked",
+           messageKey: VV,
+           variants: null
+         }, this.pagePack = Promise.resolve(this.resolved)
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L663-L674` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L85-L88) · [Before (L663-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L663-L674)

```diff
-       if (0 === II.nodeCount()) return XI;
-       II.nodes().forEach((function(II) {
-         KI.add(II, Number.POSITIVE_INFINITY), XI.setNode(II)
-       }));
-       let GI = II.nodes()[0];
-       void 0 !== GI && KI.decrease(GI, 0);
-       let uI = !1;
-       for (; KI.size() > 0;) {
-         if (AI = KI.removeMin(), AI in aI) XI.setEdge(AI, aI[AI]);
-         else {
-           if (uI) throw new Error("Input graph is not connected: " + II);
-           uI = !0
+       loadOnce() {
+         if (null === this.pagePack) {
+           const VV = this.read().catch((VV => (console.error("Failed to load the shader pack", VV), MV))).then((GV => (this.pagePack === VV && (this.resolved = GV), GV)));
+           this.pagePack = VV
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L676` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L90) · [Before (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L676)

```diff
-         null == (eI = II.nodeEdges(AI)) || eI.forEach(SI)
+         return this.pagePack
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L678-L736` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L92-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L92-L93) · [Before (L678-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L678-L736)

```diff
-       return XI
-     }
- 
-     function iI(II, LI, eI, AI) {
-       return function(II, LI, eI, AI) {
-         if (void 0 === eI) return wI(II, LI, eI, AI);
-         let XI = !1,
-           aI = II.nodes();
-         for (let KI = 0; KI < aI.length; KI++) {
-           let SI = aI[KI];
-           if (void 0 === SI) continue;
-           let fI = AI(SI);
-           for (let II = 0; II < fI.length; II++) {
-             let LI = fI[II];
-             if (!LI) continue;
-             let AI = LI.v === SI ? LI.v : LI.w;
- ... (43 more removed lines; see GitHub link above)
+       compiler() {
+         return this.compiling ??= Promise.all([FV.e(104), FV.e(198), FV.e(199), FV.e(206)]).then((() => FV(54396))).then((VV => (VV.prefetchCompiler(), VV))), this.compiling
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L738-L765` → after: `L95-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L95-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L95-L126) · [Before (L738-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L738-L765)

```diff
-     }
- 
-     function rI(II) {
-       let LI = IL(gI(II) + 1).map((() => []));
-       return II.nodes().forEach((eI => {
-         let AI = II.node(eI),
-           XI = AI.rank;
-         void 0 !== XI && (LI[XI] || (LI[XI] = []), LI[XI][AI.order] = eI)
-       })), LI
-     }
- 
-     function RI(II, LI, eI, AI) {
-       let XI = {
-         width: 0,
-         height: 0
-       };
- ... (12 more removed lines; see GitHub link above)
+       async readStored() {
+         const VV = await jV();
+         if (!VV) return VV;
+         const GV = null !== (0, iV.s)(VV);
+         void 0 === VV.preset || GV || FV.e(336).then((() => FV(43870))).catch((() => {}));
+         return (GV ? FV.e(207).then((() => FV(10411))).then((VV => {
+           let {
+             reconcileStoredShaderPackHint: GV
+           } = VV;
+           return () => GV(null)
+         })) : this.compiler().then((VV => VV.reconcileHint))).then((async VV => (await this.pagePack, VV()))).catch((VV => {
+           console.error("Failed to correct the shader pack hint", VV)
+         })), VV
+       }
+       async read() {
+         const VV = await this.preload();
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L767-L769` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L128) · [Before (L767-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L767-L769)

```diff
-           return eI
-         }(LI);
-         return II(...eI.map((LI => II(...LI))))
+         }
```
