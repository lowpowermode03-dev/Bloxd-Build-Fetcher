# Changed — Bundle Modifications Report (Part 124 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `124 / 199` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 123](part-123.md) · [Part 125 →](part-125.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 21. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L170-L173` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L439-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L439-L442) · [Before (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L170-L173)

```diff
-         name: mk,
-         state: Gk,
-         own: Qk = null,
-         openOnKey: hk = null
+         id: GV,
+         hidden: FV,
+         parked: kV,
+         unslotted: iV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L175-L194` → after: `L444-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L444-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L444-L460) · [Before (L175-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L175-L194)

```diff
-       const {
-         t: Hk
-       } = (0, ck.F)(), dk = (0, Zk.c)(), nk = "loaded" === Gk.status ? Gk.response : null, Xk = (0, Jk.j)(nk, Qk), {
-         snapshot: Uk
-       } = Xk, gk = {
-         claims: Xk.claims,
-         saveShowcase: Xk.saveShowcase,
-         rarities: dk,
-         friends: null
-       };
-       return (0, ek.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, ek.jsx)(Mk.d, {
-           children: Hk("achievements:playerAchievements", {
-             name: mk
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L196-L206` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L462) · [Before (L196-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L196-L206)

```diff
-         }), "loading" === Gk.status && (0, ek.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === Gk.status || nk && !Uk) && (0, ek.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: Hk("achievements:loadFailed")
-         }), Uk && (0, ek.jsx)(jk.e, {
-           snapshot: Uk,
-           context: gk,
-           openOnKey: hk,
-           tabsInMenuBar: !1
-         })]
+         })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L219-L220` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L468-L470) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L219-L220)

```diff
-         claim: mk,
-         onClaim: Gk
+         portraitPhone: GV,
+         hidden: FV,
+         moved: kV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L222-L253` → after: `L472-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L472-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L472-L498) · [Before (L222-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L222-L253)

```diff
-       const {
-         t: Qk,
-         selectedLanguage: hk
-       } = (0, ck.F)(), xk = hk.code, Hk = (0, Pk.f)(mk.keys.join()), Jk = mk.keys.length, dk = Jk > 0, Zk = (0, pk.J)(Qk, xk, mk.xp);
-       let jk = null;
-       if (mk.inGames > 0) {
-         const kk = {
-           count: mk.inGames.toLocaleString(xk)
-         };
-         jk = null === mk.inGameScope ? Qk(dk ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", kk) : Qk(dk ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...kk,
-           game: (0, pk.s)(Qk, mk.inGameScope)
-         })
-       }
-       return (0, ek.jsxs)("div", {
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L259-L260` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L504-L506) · [Before (L259-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L259-L260)

```diff
-         player: mk,
-         isOwnProfile: Gk
+         social: GV,
+         hidden: FV,
+         moved: kV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L262-L276` → after: `L508-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L508-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L508-L578) · [Before (L262-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L262-L276)

```diff
-       const Qk = (0, nk.usePlayerAchievements)((0, nk.getPlayerAchievementsRequest)(mk));
-       return (0, ek.jsx)(Ik, {
-         state: Qk,
-         isOwnProfile: Gk,
-         onClaim: Hk.b,
-         onSeeAll: kk => {
-           ! function(kk, mk) {
-             let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             dk.NotificationProvider.showCustomPopup({
-               body: (0, ek.jsx)(Xk, {
-                 player: kk,
-                 own: mk,
-                 openOnKey: Gk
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

#### 28. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L278-L279` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L580-L581) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L278-L279)

```diff
-           }(mk, Gk ? Jk.d : null, kk)
-         }
+           })
+         })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L286-L289` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L603) · [Before (L286-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L286-L289)

```diff
-         state: Gk,
-         isOwnProfile: Qk,
-         onClaim: hk,
-         onSeeAll: xk
+         ghost: GV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L293-L315` → after: `L607-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L607-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L607-L646) · [Before (L293-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L293-L315)

```diff
-       } = (0, ck.F)(), Jk = (0, qk.c)(), dk = "loaded" === Gk.status ? Gk.response.achView : void 0;
-       if (null === dk || dk && !(0, Ck.n)(dk, Qk)) return null;
-       const Zk = "loaded" === Gk.status && Qk ? Gk.response.achOwnClaimable : null;
-       return (0, ek.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, ek.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: Hk("achievements:tab")
-         }), "loading" === Gk.status && (0, ek.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === Gk.status && (0, ek.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: Hk("achievements:loadFailed")
-         }), dk && ((null !== (mk = dk.achXp) && void 0 !== mk ? mk : 0) > 0 || (0, Ck.k)(dk) ? (0, ek.jsx)(Tk, {
-           view: dk,
-           isOwnProfile: Qk,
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

#### 31. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L322-L326` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L676-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L676-L684) · [Before (L322-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L322-L326)

```diff
-         view: Gk,
-         isOwnProfile: Hk,
-         claim: Jk,
-         onClaim: dk,
-         onSeeAll: Zk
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L329-L331` → after: `L687-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L687-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L687-L704) · [Before (L329-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L329-L331)

```diff
-         t: jk,
-         selectedLanguage: Mk
-       } = (0, ck.F)(), [nk, Xk] = (0, Qk.useState)(!1), Uk = (0, lk.f)(Gk.achShowcase), qk = (0, Ck.i)(Gk), Rk = (0, Ck.f)(qk.length), Pk = (0, Ck.d)(Gk);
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

#### 33. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L333-L348` → after: `L706-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L706-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L706-L714) · [Before (L333-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L333-L348)

```diff
-         className: "PlayerProfileAchievementsBody",
-         children: [hk.c && (0, ek.jsx)(xk.d, {
-           level: (0, hk.g)(null !== (mk = Gk.achXp) && void 0 !== mk ? mk : 0),
-           totalXp: Hk ? Gk.achXp : void 0
-         }), Jk && (0, ek.jsx)(Lk, {
-           claim: Jk,
-           onClaim: dk
-         }), (Uk.length > 0 || Hk) && (0, ek.jsxs)("div", {
-           className: "PlayerProfileAchievementsPennant",
-           children: [(0, ek.jsx)(lk.b, {
-             showcase: Uk,
-             showsEmptySlots: Hk,
-             onPick: Zk
-           }), Hk && 0 === Uk.length && (0, ek.jsx)("div", {
-             className: "PlayerProfileAchievementsNote",
-             children: jk("achievements:showcaseHint")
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

#### 34. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L350-L360` → after: `L716-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L716-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L716-L787) · [Before (L350-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L350-L360)

```diff
-         }), qk.length > 0 && (0, ek.jsx)("div", {
-           className: "PlayerProfileAchievementsSets",
-           children: (nk ? qk : qk.slice(0, Rk)).map((kk => (0, ek.jsxs)("div", {
-             className: "PlayerProfileAchievementsSet",
-             children: [(0, ek.jsx)("span", {
-               className: "PlayerProfileAchievementsSetName",
-               children: (0, pk.s)(jk, kk.achScope)
-             }), (0, ek.jsx)(gk.d, {
-               value: kk.achUnlocked,
-               target: kk.achTotal,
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L373-L393` → after: `L790-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L790-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L790-L1029) · [Before (L373-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L373-L393)

```diff
-         }), Pk.length > 0 && (0, ek.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, ek.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: jk("achievements:latest")
-           }), Pk.map(((kk, mk) => {
-             var Gk;
-             return (0, ek.jsx)(lk.d, {
-               unlock: kk,
-               onPick: () => {
-                 Zk(kk.achKey)
-               }
-             }, null !== (Gk = kk.achKey) && void 0 !== Gk ? Gk : `secret${mk}`)
-           }))]
-         }), (0, ek.jsx)("button", {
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

#### 36. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L397-L409` → after: `L1033-L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1033-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1033-L1047) · [Before (L397-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L397-L409)

```diff
-   },
-   41958: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       e: () => Jk,
-       f: () => jk,
-       i: () => dk,
-       k: () => xk,
-       n: () => Hk
-     });
-     var Qk = Gk(41925),
-       hk = Gk(4458),
-       ck = Gk(4454);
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

#### 37. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L411-L412` → after: `L1049-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1049-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1049-L1104) · [Before (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L411-L412)

```diff
-     function xk(kk) {
-       return kk.achRecent.length > 0 || kk.achSets.some((kk => kk.achUnlocked > 0))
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

#### 38. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L415-L417` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1107-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1107-L1111) · [Before (L415-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L415-L417)

```diff
-     function Hk(kk, mk) {
-       var Gk;
-       return mk || (null !== (Gk = kk.achXp) && void 0 !== Gk ? Gk : 0) > 0 || xk(kk)
+     function WG(VV, GV, FV) {
+       const kV = [...VV.documentElement.classList].filter((VV => !JG.has(VV) && !uG.has(VV))),
+         iV = [...GV.documentElement.classList].filter((VV => uG.has(VV))),
+         lV = [CG, UG.hotbar, UG.hasShop, UG.hasBag, ...Object.values(DG.d)];
+       "above" === FV ? lV.push(UG.keysAbove) : "bagOnly" === FV && lV.push(UG.bagOnly), GV.documentElement.className = [...kV, ...lV, ...iV].join(" ")
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L420-L436` → after: `L1116-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1116-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1116-L1133) · [Before (L420-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L420-L436)

```diff
-     function Jk(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qk.d;
-       const xk = [],
-         Hk = [];
-       let Jk = 0;
-       for (const Qk of kk) {
-         const kk = Gk.getDefinition(Qk);
-         kk && Gk.givesClaimAt(Qk, mk) && (Gk.isClaimableIn(Qk, []) ? (xk.push(Qk), Jk += (0, hk.Y)(kk)) : Hk.push((0, ck.j)(Qk).scope))
-       }
-       if (0 === xk.length && 0 === Hk.length) return null;
-       const dk = new Set(Hk);
-       return {
-         keys: xk,
-         xp: Jk,
-         inGames: Hk.length,
-         inGameScope: 1 === dk.size ? [...dk][0] : null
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

#### 40. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L439-L440` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1136-L1137) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L439-L440)

```diff
-     function dk(kk) {
-       return kk.achSets.filter((kk => kk.achScope !== hk.cb && kk.achUnlocked > 0)).sort(((kk, mk) => mk.achUnlocked - kk.achUnlocked || mk.achUnlocked / mk.achTotal - kk.achUnlocked / kk.achTotal))
+     function HG() {
+       return (0, fG.P)(XV.e.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L445` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1141) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L445)

```diff
-       return kk > Zk + 1 ? Zk : kk
+       return (0, fG.A)(HG(), (0, fG.R)(VV))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L448-L449` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1144-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1144-L1154) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L448-L449)

```diff
-     function Mk(kk) {
-       return kk.achRecent.filter((mk => null === mk.achKey || !kk.achShowcase.includes(mk.achKey)))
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

#### 43. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L471` → after: `L1157-L2987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L1157-L2987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L1157-L2987) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L471)

```diff
-     function gk(kk) {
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

#### 44. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L473-L480` → after: `L2989-L2992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R2989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L2989-L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L2989-L2992) · [Before (L473-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L473-L480)

```diff
-         tabs: mk,
-         value: Gk,
-         onChange: Qk,
-         ariaLabel: gk,
-         reselectable: lk,
-         rowRef: pk,
-         swipeable: qk = !1,
-         dropdown: Ck = !1
+         noaAction: GV,
+         forceUpdate: FV,
+         clashesWith: KV,
+         showPadGlyph: XV
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L482-L508` → after: `L2994-L3140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R2994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L2994-L3140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L2994-L3140) · [Before (L482-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L482-L508)

```diff
-       const Rk = (0, ck.useRef)(null),
-         Pk = null !== pk && void 0 !== pk ? pk : Rk,
-         {
-           tabs: Lk,
-           body: ik,
-           pageTabs: Ik
-         } = (0, ck.useContext)(Jk.h);
-       (0, dk.d)(ik, qk && null !== Lk, (kk => {
-         const hk = mk.findIndex((kk => kk.value === Gk)),
-           ck = mk[hk + kk];
-         void 0 !== ck && Qk(ck.value)
-       }));
-       const Tk = (0, ek.i)(Mk.s),
-         vk = mk.length > 1 && (Tk || Ck || Ik),
-         Sk = Ik && mk.length < 2;
-       if ((0, nk.d)(Pk, {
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

#### 46. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L510-L513` → after: `L3142-L3143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3142-L3143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3142-L3143) · [Before (L510-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L510-L513)

```diff
-             className: "MenuBarTabIcon",
-             children: (0, Uk.jsx)(Hk.d, {
-               icon: kk.icon
-             })
+             className: "FeaturedSettingsEntryTitle",
+             children: kV
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L515-L516` → after: `L3145-L3146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3145-L3146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3145-L3146) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L515-L516)

```diff
-             className: "MenuBarTabLabel",
-             children: kk.label
+             className: "FeaturedSettingsEntrySub",
+             children: fV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L518-L541` → after: `L3148-L3150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3148-L3150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3148-L3150) · [Before (L518-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L518-L541)

```diff
-         }),
-         ariaLabel: kk.label
-       })));
-       return (0, xk.createPortal)((0, Uk.jsxs)("div", {
-         ref: Pk,
-         className: hk()({
-           MenuBarTabsDropdown: vk,
-           MenuBarTabs: !vk
-         }),
-         children: [vk && (0, Uk.jsx)(Zk.b, {
-           options: uk,
-           value: Gk,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: kk => {
-             Qk(kk.value)
- ... (8 more removed lines; see GitHub link above)
+         }), (0, lV.jsx)("span", {
+           className: "FeaturedSettingsEntryChevron",
+           children: "\u25be"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L543-L544` → after: `L3152-L3153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3152-L3153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3152-L3153) · [Before (L543-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L543-L544)

```diff
-       }), Lk)
-     }
+       })
+     }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L546` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3155) · [Before (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L546)

```diff
-   38955: (kk, mk, Gk) => {
+   13107: (VV, GV, FV) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L550` → after: `L3159-L3161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3159-L3161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3159-L3161) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L550)

```diff
-     var Qk = Gk(68);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(1444);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L554-L571` → after: `L3165-L3215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3165-L3215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3165-L3215) · [Before (L554-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L554-L571)

```diff
-         attached: mk = !0,
-         onWheel: Gk
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const hk = (0, Qk.useRef)(Gk);
-       hk.current = Gk, (0, Qk.useEffect)((() => {
-         if (!mk) return;
-         const Gk = kk.current;
- 
-         function Qk(kk) {
-           var mk;
-           null === (mk = hk.current) || void 0 === mk || mk.call(hk), Math.abs(kk.deltaY) <= Math.abs(kk.deltaX) || Gk.scrollWidth <= Gk.clientWidth || (kk.preventDefault(), Gk.scrollLeft += kk.deltaY)
-         }
-         return Gk.addEventListener("wheel", Qk, {
-           passive: !1
-         }), () => {
-           Gk.removeEventListener("wheel", Qk)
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

#### 53. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L574` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3218) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L574)

```diff
-   38935: (kk, mk, Gk) => {
+   10440: (VV, GV, FV) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L576` → after: `L3220-L3221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3220-L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3220-L3221) · [Before (L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L576)

```diff
-       c: () => xk,
+       d: () => gV,
+       e: () => qV,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L578-L579` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3223) · [Before (L578-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L578-L579)

```diff
-       h: () => ck,
-       l: () => Jk
+       h: () => tV
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L581-L587` → after: `L3225-L3258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3225-L3258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3225-L3258) · [Before (L581-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L581-L587)

```diff
-     var Qk = Gk(68),
-       hk = Gk(87);
-     const ck = (0, Qk.createContext)({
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

#### 57. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L589-L593` → after: `L3260-L3285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3260-L3285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3260-L3285) · [Before (L589-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L589-L593)

```diff
-         pageTabs: !1
-       }),
-       xk = (0, Qk.createContext)((() => {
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

#### 58. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L597` → after: `L3289-L3306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3289-L3306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3289-L3306) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L597)

```diff
-         children: mk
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

#### 59. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L599-L600` → after: `L3308-L3359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3308-L3359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3308-L3359) · [Before (L599-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L599-L600)

```diff
-       const Gk = (0, Qk.useContext)(ck).page;
-       return null === Gk ? null : (0, hk.createPortal)(mk, Gk)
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

#### 60. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L604-L609` → after: `L3364-L3365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3364-L3365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3364-L3365) · [Before (L604-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L604-L609)

```diff
-       const mk = (0, Qk.useContext)(xk);
-       (0, Qk.useLayoutEffect)((() => {
-         if (kk) return mk((kk => kk + 1)), () => {
-           mk((kk => kk - 1))
-         }
-       }), [kk, mk])
+       var GV;
+       return (null !== (GV = String(VV).split(".")[1]) && void 0 !== GV ? GV : "").length
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L621` → after: `L3370-L3385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3370-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3370-L3385) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L621)

```diff
-         icon: mk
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

#### 62. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L623-L645` → after: `L3387-L3404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3387-L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3387-L3404) · [Before (L623-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L623-L645)

```diff
-       return "string" === typeof mk ? (0, hk.jsx)(Qk.c, {
-         name: mk
-       }) : (0, hk.jsx)(mk, {})
-     }
-   },
-   10438: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => ck,
-       d: () => jk
-     });
-     var Qk = Gk(68);
-     const hk = "data-tab-swipe-ignore",
-       ck = {
-         [hk]: ""
-       },
-       xk = 60,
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

#### 63. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L648-L649` → after: `L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3407) · [Before (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L648-L649)

```diff
-         if (!mk || null === Gk) return;
-         let Qk = null;
+         if (!VV) return;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L651-L658` → after: `L3409-L3425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3409-L3425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3409-L3425) · [Before (L651-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L651-L658)

```diff
-             Qk = null;
-             const mk = kk.touches[0];
-             1 !== kk.touches.length || !(kk.target instanceof Element) || mk.clientX < dk || mk.clientX > window.innerWidth - dk || null !== kk.target.closest(Zk) || (Qk = {
-               x: mk.clientX,
-               y: mk.clientY,
-               time: kk.timeStamp,
-               target: kk.target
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

#### 65. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L661-L672` → after: `L3428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3428) · [Before (L661-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L661-L672)

```diff
-             const mk = Qk;
-             if (Qk = null, null === mk || kk.touches.length > 0 || kk.timeStamp - mk.time > Jk) return;
-             const ck = kk.changedTouches[0],
-               dk = ck.clientX - mk.x,
-               Zk = ck.clientY - mk.y;
-             Math.abs(dk) >= xk && Math.abs(dk) >= Hk * Math.abs(Zk) && ! function(kk, mk) {
-               for (let Gk = kk; null !== Gk && Gk !== mk; Gk = Gk.parentElement)
-                 if (Gk.scrollWidth > Gk.clientWidth + 1) {
-                   const kk = getComputedStyle(Gk).overflowX;
-                   if ("auto" === kk || "scroll" === kk) return !0
-                 } return !1
-             }(mk.target, Gk) && hk.current(dk < 0 ? 1 : -1)
+             FV = Array.from(VV.touches).some((VV => VV.target instanceof Node && GV.contains(VV.target))), "touchcancel" !== VV.type || FV || kV()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L675` → after: `L3431-L3434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3431-L3434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3431-L3434) · [Before (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L675)

```diff
-             Qk = null
+             FV || document.hasFocus() || kV()
+           },
+           fV = VV => {
+             FV || VV.buttons !== 1 << [0, 2, 1][VV.button] || kV()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L677-L684` → after: `L3436-L3437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3436-L3437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3436-L3437) · [Before (L677-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L677-L684)

```diff
-         return Gk.addEventListener("touchstart", ck, {
-           passive: !0
-         }), Gk.addEventListener("touchend", jk, {
-           passive: !0
-         }), Gk.addEventListener("touchcancel", Mk, {
-           passive: !0
-         }), () => {
-           Gk.removeEventListener("touchstart", ck), Gk.removeEventListener("touchend", jk), Gk.removeEventListener("touchcancel", Mk)
+         return GV.addEventListener("touchstart", iV, !0), GV.addEventListener("touchend", iV, !0), GV.addEventListener("touchcancel", iV, !0), window.addEventListener("blur", lV), document.addEventListener("mousedown", fV, !0), () => {
+           GV.removeEventListener("touchstart", iV, !0), GV.removeEventListener("touchend", iV, !0), GV.removeEventListener("touchcancel", iV, !0), window.removeEventListener("blur", lV), document.removeEventListener("mousedown", fV, !0), document.removeEventListener("mousemove",  … [truncated]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L686` → after: `L3439-L3530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3439-L3530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3439-L3530) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L686)

```diff
-       }), [kk, mk])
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
+         },
+         endDrag: () => {
+           DV.current && (DV.current = !1, null === OV || void 0 === OV || OV())
+ ... (76 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L689` → after: `L3533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3533) · [Before (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L689)

```diff
-   12999: (kk, mk, Gk) => {
+   12776: (VV, GV, FV) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L691-L692` → after: `L3535-L3540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3535-L3540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3535-L3540) · [Before (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L691-L692)

```diff
-       b: () => Hk,
-       d: () => Jk
+       c: () => gV,
+       e: () => eV,
+       h: () => dV,
+       i: () => YV,
+       j: () => wV,
+       l: () => MV
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L694-L706` → after: `L3542-L3554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3542-L3554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3542-L3554) · [Before (L694-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L694-L706)

```diff
-     var Qk = Gk(19),
-       hk = Gk(1724),
-       ck = Gk(110);
-     const xk = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+     var kV = FV(2325),
+       iV = FV(2429);
+     const lV = VV => VV >= 56320 && VV <= 57343,
+       fV = VV => VV >= 55296 && VV <= 56319,
+       KV = (VV, GV) => GV >= 2 && lV(VV.charCodeAt(GV - 1)) && fV(VV.charCodeAt(GV - 2)) ? GV - 2 : Math.max(0, GV - 1),
+       yV = (VV, GV) => {
+         let FV;
+         var kV, iV;
+         return FV = VV.start !== VV.end ? GV < 0 ? VV.start : VV.end : GV < 0 ? KV(VV.value, VV.start) : (kV = VV.value, (iV = VV.start) + 1 < kV.length && fV(kV.charCodeAt(iV)) && lV(kV.charCodeAt(iV + 1)) ? iV + 2 : Math.min(kV.length, iV + 1)), {
+           value: VV.value,
+           start: FV,
+           end: FV
+         }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L708-L711` → after: `L3556-L3568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3556-L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3556-L3568) · [Before (L708-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L708-L711)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       IV = ["text", "search", "url", "email", "tel", "password", "number"],
+       dV = VV => !(!(0, iV.e)(VV) || VV.isContentEditable || VV.hasAttribute("data-pad-no-osk")) && (VV instanceof HTMLTextAreaElement || VV instanceof HTMLInputElement && IV.includes(VV.type)),
+       XV = VV => null !== VV.selectionStart,
+       MV = VV => {
+         var GV, FV;
+         const {
+           value: kV
+         } = VV;
+         return {
+           value: kV,
+           start: null !== (GV = VV.selectionStart) && void 0 !== GV ? GV : kV.length,
+           end: null !== (FV = VV.selectionEnd) && void 0 !== FV ? FV : kV.length
+         }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L713-L716` → after: `L3570-L3594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3570-L3594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3570-L3594) · [Before (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L713-L716)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       LV = (VV, GV, FV) => {
+         if (VV.readOnly) return;
+         const iV = VV instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
+         Object.getOwnPropertyDescriptor(iV, "value").set.call(VV, GV.value), XV(VV) && VV.setSelectionRange(GV.start, GV.end), (0, kV.g)(VV, new InputEvent("input", {
+           bubbles: !0,
+           inputType: FV
+         }))
+       };
+     let jV = !1;
+     const RV = (VV, GV) => !!document.execCommand(VV, !1, GV) || (jV || (jV = !0, console.warn(`execCommand("${VV}") failed; the on-screen keyboard is setting the value directly`)), !1),
+       eV = (VV, GV) => {
+         RV("insertText", GV) || LV(VV, function(VV, GV) {
+           let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+           const kV = VV.value.slice(0, VV.start),
+             iV = VV.value.slice(VV.end);
+           let lV = FV < 0 ? GV.length : Math.max(0, FV - kV.length - iV.length);
+ ... (9 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L718-L721` → after: `L3596-L3604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3596-L3604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3596-L3604) · [Before (L718-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L718-L721)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       gV = VV => {
+         RV("delete") || LV(VV, (VV => {
+           const GV = VV.start === VV.end ? KV(VV.value, VV.start) : VV.start;
+           return {
+             value: VV.value.slice(0, GV) + VV.value.slice(VV.end),
+             start: GV,
+             end: GV
+           }
+         })(MV(VV)), "deleteContentBackward")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L723-L726` → after: `L3606-L3609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3606-L3609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3606-L3609) · [Before (L723-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L723-L726)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       YV = (VV, GV) => {
+         if (!XV(VV)) return;
+         const FV = yV(MV(VV), GV);
+         VV.setSelectionRange(FV.start, FV.end)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L728-L731` → after: `L3611-L3631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3611-L3631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3611-L3631) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L728-L731)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       wV = VV => {
+         XV(VV) && 0 === VV.selectionStart && 0 === VV.selectionEnd && VV.setSelectionRange(VV.value.length, VV.value.length)
+       }
+   },
+   12993: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => lV,
+       i: () => fV,
+       k: () => iV,
+       n: () => KV
+     });
+     var kV = FV(2678);
+     const iV = "controllerPadShopOpen",
+       lV = VV => kV.s.includes(VV),
+       fV = VV => Object.values(VV).some((VV => !1 !== VV.canBuy && !VV.isRewardedAd)),
+ ... (5 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L733-L736` → after: `L3633-L3656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3633-L3656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3633-L3656) · [Before (L733-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L733-L736)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       yV = VV => VV.userInput || VV.isRewardedAd || "boolean" === typeof VV.isSelected ? null : JSON.stringify([VV.image, VV.cost, VV.currency, VV.amount, VV.customTitle, VV.buyButtonText, VV.description, VV.canBuy])
+   },
+   13009: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => IV,
+       h: () => dV
+     });
+     var kV = FV(76),
+       iV = FV(1966),
+       lV = FV(2642),
+       fV = FV(1920),
+       KV = FV(1943),
+       yV = FV(1444);
+     const IV = () => {
+         const VV = (0, fV.q)();
+         if ((0, kV.useEffect)((() => {
+ ... (8 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L738-L752` → after: `L3658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3658) · [Before (L738-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L738-L752)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
-       }
-     };
- 
-     function Hk() {
-       return (0, ck.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const Jk = new class {
-       constructor(kk) {
-         this.deps = kk, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(kk, mk) {
+       dV = () => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L754-L759` → after: `L3660-L3662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3660-L3662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3660-L3662) · [Before (L754-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L754-L759)

```diff
-         if (!this.deps.enabled()) return;
-         const Qk = xk[kk],
-           hk = null !== mk && void 0 !== mk ? mk : Qk.pattern;
-         if (null === hk) return void console.warn("No vibration pattern for", kk);
-         const ck = this.deps.now();
-         ck - this.lastAnyAt < 40 && Qk.priority < this.playingPriority || ck - (null !== (Gk = this.lastAt.get(kk)) && void 0 !== Gk ? Gk : -1 / 0) < Qk.minGapMs || ck < this.playingUntil && Qk.priority < this.playingPriority || (this.lastAt.set(kk, ck), this.lastAnyAt = ck, this … [truncated]
+         const GV = (0, fV.q)(),
+           [, FV] = (0, kV.useReducer)((VV => VV + 1), 0);
+         return (0, iV.d)(lV.d, FV), null !== (VV = null === GV || void 0 === GV ? void 0 : GV.hasActivePad()) && void 0 !== VV && VV
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L761-L763` → after: `L3664-L3781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3664-L3781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3664-L3781) · [Before (L761-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L761-L763)

```diff
-     }({
-       vibrate: kk => {
-         navigator.vibrate([...kk])
+   },
+   12767: (VV, GV, FV) => {
+     FV.d(GV, {
+       A: () => cV,
+       B: () => tV,
+       E: () => qV,
+       H: () => eV,
+       K: () => yV,
+       O: () => dV,
+       c: () => gV,
+       f: () => TV,
+       h: () => OV,
+       i: () => oV,
+       m: () => jV,
+       o: () => RV,
+       r: () => MV,
+ ... (102 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L765-L767` → after: `L3783-L3807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3783-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3783-L3807) · [Before (L765-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L765-L767)

```diff
-       now: () => performance.now(),
-       enabled: () => Hk() && Qk.b.get("isTouchScreen") && Qk.b.get("clientEscMenuOptions").vibration && !(0, hk.g)()
-     })
+       oV = VV => {
+         var GV;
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
+       },
+       AV = VV => {
+         var GV;
+         return null !== (GV = [...VV.querySelectorAll("[data-pad-back]")].find(KV.p)) && void 0 !== GV ? GV : null
+ ... (9 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L769` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3809) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L769)

```diff
-   39283: (kk, mk, Gk) => {
+   10435: (VV, GV, FV) => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L771` → after: `L3811-L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3811-L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3811-L3812) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L771)

```diff
-       b: () => Qk
+       e: () => lV,
+       f: () => fV
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L773` → after: `L3814-L3838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R3814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L3814-L3838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/208.js#L3814-L3838) · [Before (L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/208.js#L773)

```diff
-     const Qk = 10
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209];
+ export const ids = [209, 292];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4-L12` → after: `L4-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/209.js#L4-L773) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/209.js#L4-L12)

```diff
-   10441: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       encodeBinaryMessageWithMetricsCookies: () => hk
-     });
-     var Qk = Gk(3433);
- 
-     function hk(kk) {
-       return Qk.i.toBuffer(kk)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L8)

```diff
-   10477: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       BloxdDiscordSDK: () => Uk,
-       DiscordLoginCancelledError: () => Xk,
-       discordPopupTimeoutMs: () => ek
+   10470: (VV, GV, FV) => {
+     FV.d(GV, {
+       encodeBinaryMessageWithMetricsCookies: () => iV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/210.js#L8) · [Before (L10-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/210.js#L10-L141)

```diff
-     var Qk = Gk(730),
-       hk = Gk(436),
-       ck = Gk(1362),
-       xk = Gk(1374),
-       Hk = Gk.n(xk),
-       Jk = Gk(1439),
-       dk = Gk(39),
-       Zk = Gk(745),
-       jk = Gk(2464),
-       Mk = Gk(1757),
-       nk = Gk(1442);
-     const ek = 6e5;
-     class Xk extends Error {
-       constructor() {
-         super(...arguments), this.name = ck.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var kV = FV(3447);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/210.js#L11) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/210.js#L144)

```diff
-       return kk instanceof Qk.b && 435 === kk.httpCode && !(0, jk.c)(kk)
+       return kV.j.toBuffer(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L7)

```diff
-   10487: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => xk,
-       f: () => Hk
+   10496: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       BloxdDiscordSDK: () => eV,
+       DiscordLoginCancelledError: () => RV,
+       discordPopupTimeoutMs: () => jV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L9-L14` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L10-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/211.js#L10-L140) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/211.js#L9-L14)

```diff
-     var Qk = Gk(110);
-     const hk = "AW-16469618203",
-       ck = !(0, Qk.isMobileApp)();
- 
-     function xk() {
-       ck && window.gtag("config", hk)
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L17-L180` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/211.js#L143-L144) · [Before (L17-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/211.js#L17-L180)

```diff
-     function Hk() {
-       ck && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${hk}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10484: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       BloxdFirebaseSdk: () => nk
-     });
-     var Qk = Gk(1143),
-       hk = Gk(5800),
-       ck = Gk(10487),
-       xk = Gk(119),
-       Hk = Gk(110),
-       Jk = Gk(2231),
- ... (148 more removed lines; see GitHub link above)
+     function gV(VV) {
+       return VV instanceof kV.e && 435 === VV.httpCode && !(0, XV.c)(VV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/212.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/212.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L4-L23) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L4)

```diff
-   10495: (kk, mk, Gk) => {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L25) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => Pk
+       BloxdFirebaseSdk: () => LV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L8-L18` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L27-L33) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L8-L18)

```diff
-     var Qk = Gk(10498),
-       hk = Gk(436),
-       ck = Gk(745),
-       xk = Gk(2300),
-       Hk = Gk(1724),
-       Jk = Gk(19),
-       dk = Gk(1442),
-       Zk = Gk(131),
-       jk = Gk(1424),
-       Mk = Gk(1480),
-       nk = Gk(3087);
+     var kV = FV(1227),
+       iV = FV(5778),
+       lV = FV(10505),
+       fV = FV(130),
+       KV = FV(116),
+       yV = FV(2366),
+       IV = FV(2877);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L20-L92` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L35-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L35-L43) · [Before (L20-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L20-L92)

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

#### 5. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L94-L102` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L45-L46) · [Before (L94-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L94-L102)

```diff
-       constructor(kk, mk, Gk) {
-         this.fetchCount = kk, this.subscribeToCount = mk, this.onChange = Gk, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((kk => {
-           this.set(kk)
-         })).catch((kk => {
-           console.error("Failed to follow the Discord Activity's participants:", kk)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L104-L105` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L48) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L104-L105)

```diff
-           const kk = await this.fetchCount();
-           null === this.count && (this.count = kk)
+           return await LV.setupInternal()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L107` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L50) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", kk)
+           return console.error("Failed to setup Firebase SDK:", VV), null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L110-L133` → after: `L53-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L53-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L53-L107) · [Before (L110-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(kk) {
-         kk !== this.count && (this.count = kk, this.onChange())
-       }
-     }
-     var pk = Gk(2467);
-     class qk {
-       constructor(kk) {
-         this.discordSdk = kk
-       }
-       async getSkus() {
-         const {
-           skus: kk
-         } = await (0, pk.f)("getSkus", this.discordSdk.commands.getSkus()), mk = Mk.e.get().getCurrentLanguageCode();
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L135-L155` → after: `L109-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L109-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L109-L128) · [Before (L135-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L135-L155)

```diff
-         }))
-       }
-       async getEntitlements() {
-         return (await (0, pk.f)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
-       }
-       startPurchase(kk) {
-         return (0, pk.f)("startPurchase", this.discordSdk.commands.startPurchase({
-           sku_id: kk
-         }))
-       }
-       async onEntitlementCreated(kk) {
-         const mk = mk => {
-           let {
-             entitlement: Gk
-           } = mk;
-           kk(Gk)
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L157-L202` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L130-L136) · [Before (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L157-L202)

```diff
-       }
-     }
-     var Ck = function(kk) {
-         return kk.APPLICATION_COMMANDS = "applications.commands", kk.IDENTIFY = "identify", kk.GUILDS = "guilds", kk.READ_DM_CHANNELS = "dm_channels.read", kk.WRITE_ACTIVITIES = "rpc.activities.write", kk
-       }(Ck || {}),
-       Rk = function(kk) {
-         return kk[kk.PLAYING = 0] = "PLAYING", kk
-       }(Rk || {});
-     class Pk {
-       constructor(kk) {
-         this.discordSdk = kk, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new lk((async () => {
-           const {
-             participants: kk
-           } = await (0, pk.f)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return kk.length
-         }), (kk => (0, pk.f)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (mk => {
- ... (30 more removed lines; see GitHub link above)
+         async function cV(VV, GV) {
+           const FV = await yV.appBridge.request(`${VV}.${GV}`, {});
+           if (null === FV) return null;
+           const kV = "google" === VV ? jV.GoogleAuthProvider.credential(FV.idToken) : oV.credential({
+             idToken: FV.idToken
+           });
+           return (await jV.signInWithCredential(YV, kV)).user
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L204-L242` → after: `L138-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L138-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L138-L155) · [Before (L204-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(kk) {
-         const mk = ++this.activityUpdateId,
-           {
-             primary: Gk,
-             secondary: Qk
-           } = "homePage" === kk ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await Uk();
-         var hk, ck;
-         mk === this.activityUpdateId && (this.presence = {
-           details: Gk,
-           state: Qk,
-           partyCap: (hk = "homePage" === kk, ck = (0, Hk.i)((0, Hk.c)()), hk || ck ? gk.b : null)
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L245-L253` → after: `L158-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L158-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L158-L177) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L245-L253)

```diff
-         })).catch((mk => {
-           console.error(`Failed to update Discord activity rich presence with description="${kk}":`, mk)
-         }))
-       }
-       async invite(kk, mk) {
-         try {
-           return await (0, pk.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (Qk) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Qk)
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L255-L388` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/212.js#L179) · [Before (L255-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/212.js#L255-L388)

```diff
-         const {
-           success: Gk
-         } = await (0, pk.f)("shareLink", this.discordSdk.commands.shareLink({
-           message: mk,
-           custom_id: null !== kk && void 0 !== kk ? kk : void 0
-         }));
-         return Gk ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: kk,
-           guildId: mk
-         } = this.getCurrentChannelAndGuild();
- ... (118 more removed lines; see GitHub link above)
+         return (0, KV.isMobileApp)() ? (await yV.appBridge.ready, new pV) : new TV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L4-L11)

```diff
-   10498: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Ec,
-       h: () => kQ,
-       i: () => gx,
-       k: () => fG
-     });
-     var Qk = {};
+   10512: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L6-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L6-L49) · [Before (L13-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L13-L200)

```diff
-       c: () => KQ,
-       i: () => BQ,
-       g: () => tQ,
-       j: () => TQ,
-       k: () => IQ,
-       m: () => jh,
-       p: () => DQ,
-       n: () => aQ,
-       t: () => eh,
-       v: () => ch,
-       z: () => nh,
-       D: () => vQ,
-       H: () => SQ,
-       L: () => Hh,
-       P: () => Zh,
-       T: () => Mh,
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L51-L55) · [Before (L202-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L202-L344)

```diff
-       ek = Jk.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class Xk extends Error {
-       constructor(kk) {
-         var mk;
-         super(), mk = this, this.issues = [], this.addIssue = kk => {
-           this.issues = [...this.issues, kk]
-         }, this.addIssues = function() {
-           let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           mk.issues = [...mk.issues, ...kk]
-         };
-         const Gk = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, Gk) : this.__proto__ = Gk, this.name = "ZodError", this.issues = kk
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L57-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L57-L82) · [Before (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L346-L349)

```diff
-       if (void 0 !== hk.message) return {
-         ...hk,
-         path: ck,
-         message: hk.message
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L84-L89) · [Before (L351-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L351-L360)

```diff
-       let Hk = "";
-       const Jk = Qk.filter((kk => !!kk)).slice().reverse();
-       for (const dk of Jk) Hk = dk(xk, {
-         data: mk,
-         defaultError: Hk
-       }).message;
-       return {
-         ...hk,
-         path: ck,
-         message: Hk
+       const kV = `${GV} in ${FV}`;
+       return (0, lV.E)(VV.lobbyName) ? {
+         primary: kV
+       } : {
+         primary: kV,
+         secondary: `Lobby ${VV.lobbyName}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L94-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L94-L107) · [Before (L375-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       kE() {
-         "valid" === this.value && (this.value = "kE")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(kk, mk) {
-         const Gk = [];
-         for (const Qk of mk) {
-           if ("aborted" === Qk.status) return Rk;
-           "kE" === Qk.status && kk.kE(), Gk.push(Qk.value)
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L110-L111) · [Before (L395-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L395-L405)

```diff
-       static async mergeObjectAsync(kk, mk) {
-         const Gk = [];
-         for (const Qk of mk) {
-           const kk = await Qk.key,
-             mk = await Qk.value;
-           Gk.push({
-             key: kk,
-             value: mk
-           })
-         }
-         return Ck.mergeObjectSync(kk, Gk)
+       getCount() {
+         return this.count
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L113-L114) · [Before (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L407-L421)

```diff
-       static mergeObjectSync(kk, mk) {
-         const Gk = {};
-         for (const Qk of mk) {
-           const {
-             key: mk,
-             value: hk
-           } = Qk;
-           if ("aborted" === mk.status) return Rk;
-           if ("aborted" === hk.status) return Rk;
-           "kE" === mk.status && kk.kE(), "kE" === hk.status && kk.kE(), "__proto__" === mk.value || "undefined" === typeof hk.value && !Qk.alwaysSet || (Gk[mk.value] = hk.value)
-         }
-         return {
-           status: kk.value,
-           value: Gk
-         }
+       set(VV) {
+         VV !== this.count && (this.count = VV, this.onChange())
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L117) · [Before (L424-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L424-L455)

```diff
-     const Rk = Object.freeze({
-         status: "aborted"
-       }),
-       Pk = kk => ({
-         status: "kE",
-         value: kk
-       }),
-       Lk = kk => ({
-         status: "valid",
-         value: kk
-       }),
-       ik = kk => "aborted" === kk.status,
-       Ik = kk => "kE" === kk.status,
-       Tk = kk => "valid" === kk.status,
-       vk = kk => "undefined" !== typeof Promise && kk instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var wV = FV(2551);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L119-L120) · [Before (L457-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L457-L476)

```diff
-       constructor(kk, mk, Gk, Qk) {
-         this._cachedPath = [], this.parent = kk, this.data = mk, this._path = Gk, this._key = Qk
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const Yk = (kk, mk) => {
-       if (Tk(mk)) return {
-         success: !0,
-         data: mk.value
-       };
-       if (!kk.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(VV) {
+         this.discordSdk = VV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L122-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L122-L129) · [Before (L478-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L478-L497)

```diff
-     };
- 
-     function Ok(kk) {
-       if (!kk) return {};
-       const {
-         errorMap: mk,
-         invalid_type_error: Gk,
-         required_error: Qk,
-         description: hk
-       } = kk;
-       if (mk && (Gk || Qk)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (mk) return {
-         errorMap: mk,
-         description: hk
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L131-L133) · [Before (L499-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L499-L506)

```diff
-           return "invalid_enum_value" === mk.code ? {
-             message: null !== Hk && void 0 !== Hk ? Hk : hk.defaultError
-           } : "undefined" === typeof hk.data ? {
-             message: null !== (ck = null !== Hk && void 0 !== Hk ? Hk : Qk) && void 0 !== ck ? ck : hk.defaultError
-           } : "invalid_type" !== mk.code ? {
-             message: hk.defaultError
-           } : {
-             message: null !== (xk = null !== Hk && void 0 !== Hk ? Hk : Gk) && void 0 !== xk ? xk : hk.defaultError
+           return {
+             id: FV,
+             displayPrice: kV.g.formatPrice(iV, GV)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L135) · [Before (L508-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L508-L514)

```diff
-         },
-         description: hk
-       }
-     }
-     class Kk {
-       constructor(kk) {
-         this.spa = this.safeParseAsync, this._def = kk, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L137-L138) · [Before (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, wV.h)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L140-L143) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L519-L520)

```diff
-       _getType(kk) {
-         return nk(kk.data)
+       startPurchase(VV) {
+         return (0, wV.h)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: VV
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L145-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L145-L155) · [Before (L522-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L522-L529)

```diff
-       _getOrReturnCtx(kk, mk) {
-         return mk || {
-           common: kk.parent.common,
-           data: kk.data,
-           parsedType: nk(kk.data),
-           schemaErrorMap: this._def.errorMap,
-           path: kk.path,
-           parent: kk.parent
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L158-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L158-L202) · [Before (L532-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L532-L542)

```diff
-       _processInputParams(kk) {
-         return {
-           status: new Ck,
-           ctx: {
-             common: kk.parent.common,
-             data: kk.data,
-             parsedType: nk(kk.data),
-             schemaErrorMap: this._def.errorMap,
-             path: kk.path,
-             parent: kk.parent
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

#### 18. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L205-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L205-L236) · [Before (L545-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L545-L565)

```diff
-       _parseSync(kk) {
-         const mk = this._parse(kk);
-         if (vk(mk)) throw new Error("Synchronous parse encountered promise.");
-         return mk
-       }
-       _parseAsync(kk) {
-         const mk = this._parse(kk);
-         return Promise.resolve(mk)
-       }
-       parse(kk, mk) {
-         const Gk = this.safeParse(kk, mk);
-         if (Gk.success) return Gk.data;
-         throw Gk.error
-       }
-       safeParse(kk, mk) {
-         var Gk;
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L238-L239) · [Before (L567-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L567-L590)

```diff
-             path: (null === mk || void 0 === mk ? void 0 : mk.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: kk,
-             parsedType: nk(kk)
-           },
-           hk = this._parseSync({
-             data: kk,
-             path: Qk.path,
-             parent: Qk
-           });
-         return Yk(Qk, hk)
-       }
-       async parseAsync(kk, mk) {
-         const Gk = await this.safeParseAsync(kk, mk);
-         if (Gk.success) return Gk.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L241-L243) · [Before (L592-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L592-L663)

```diff
-             path: (null === mk || void 0 === mk ? void 0 : mk.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: kk,
-             parsedType: nk(kk)
-           },
-           Qk = this._parse({
-             data: kk,
-             path: Gk.path,
-             parent: Gk
-           }),
-           hk = await (vk(Qk) ? Qk : Promise.resolve(Qk));
-         return Yk(Gk, hk)
-       }
-       refine(kk, mk) {
-         const Gk = kk => "string" === typeof mk || "undefined" === typeof mk ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === kV ? void 0 : {
+               size: kV
+             }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L245-L247) · [Before (L665-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L665-L707)

```diff
-         })
-       }
-       default (kk) {
-         const mk = "function" === typeof kk ? kk : () => kk;
-         return new bm({
-           ...Ok(this._def),
-           innerType: this,
-           defaultValue: mk,
-           typeName: Fm.ZodDefault
-         })
-       }
-       brand() {
-         return new Wm({
-           typeName: Fm.ZodBranded,
-           type: this,
-           ...Ok(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((GV => {
+           console.error(`Failed to update Discord activity rich presence with description="${VV}":`, GV)
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L249-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L249-L251) · [Before (L709-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L709-L822)

```diff
-     }
-     const bk = /^c[^\s-]{8,}$/i,
-       tk = /^[0-9a-z]+$/,
-       Bk = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       Nk = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       Wk = /^[a-z0-9_-]{21}$/i,
-       Vk = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       zk = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let Ak;
-     const yk = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       Fk = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       fk = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       rk = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       sk = new RegExp(`^${rk}$`);
- 
-     function km(kk) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(VV, GV) {
+         try {
+           return await (0, wV.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L253) · [Before (L824-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L824-L894)

```diff
-           Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
-             validation: "url",
-             code: ek.invalid_string,
-             message: hk.message
-           }), mk.kE()
-         } else if ("regex" === hk.kind) {
-           hk.regex.lastIndex = 0;
-           hk.regex.test(kk.data) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
-             validation: "regex",
-             code: ek.invalid_string,
-             message: hk.message
-           }), mk.kE())
-         } else if ("trim" === hk.kind) kk.data = kk.data.trim();
-         else if ("includes" === hk.kind) kk.data.includes(hk.value, hk.position) || (Gk = this._getOrReturnCtx(kk, Gk), qk(Gk, {
-           code: ek.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", kV)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L263-L264) · [Before (L897-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L897-L1157)

```diff
-       _regex(kk, mk, Gk) {
-         return this.refinement((mk => kk.test(mk)), {
-           validation: mk,
-           code: ek.invalid_string,
-           ...Dk.errToObj(Gk)
-         })
-       }
-       _addCheck(kk) {
-         return new Qm({
-           ...this._def,
-           checks: [...this._def.checks, kk]
-         })
-       }
-       email(kk) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L266-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L266-L281) · [Before (L1159-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1159-L1167)

```diff
-       _parse(kk) {
-         this._def.coerce && (kk.data = Number(kk.data));
-         if (this._getType(kk) !== Mk.number) {
-           const mk = this._getOrReturnCtx(kk);
-           return qk(mk, {
-             code: ek.invalid_type,
-             expected: Mk.number,
-             received: mk.parsedType
-           }), Rk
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L283-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L283-L288) · [Before (L1169-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1169-L1203)

```diff
-         let mk;
-         const Gk = new Ck;
-         for (const Qk of this._def.checks)
-           if ("int" === Qk.kind) Jk.isInteger(kk.data) || (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
-             code: ek.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: Qk.message
-           }), Gk.kE());
-           else if ("min" === Qk.kind) {
-           (Qk.inclusive ? kk.data < Qk.value : kk.data <= Qk.value) && (mk = this._getOrReturnCtx(kk, mk), qk(mk, {
-             code: ek.too_small,
-             minimum: Qk.value,
-             type: "number",
-             inclusive: Qk.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: VV,
+           guildId: GV
+         } = this.discordSdk;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L290-L291) · [Before (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1205-L1206)

```diff
-           status: Gk.value,
-           value: kk.data
+           channelId: null !== VV && void 0 !== VV ? VV : null,
+           guildId: null !== GV && void 0 !== GV ? GV : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L294-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L294-L305) · [Before (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1209-L1210)

```diff
-       gte(kk, mk) {
-         return this.setLimit("min", kk, !0, Dk.toString(mk))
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

#### 29. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L307-L308) · [Before (L1212-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1212-L1213)

```diff
-       gt(kk, mk) {
-         return this.setLimit("min", kk, !1, Dk.toString(mk))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L310-L311) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1215-L1216)

```diff
-       lte(kk, mk) {
-         return this.setLimit("max", kk, !0, Dk.toString(mk))
+       setCachedAccessToken(VV) {
+         this.cachedAccessToken = VV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L313-L314) · [Before (L1218-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1218-L1219)

```diff
-       lt(kk, mk) {
-         return this.setLimit("max", kk, !1, Dk.toString(mk))
+       isAuthenticatedWith(VV) {
+         return this.authenticatedAccessToken === VV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1221-L1230` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L316-L317) · [Before (L1221-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1221-L1230)

```diff
-       setLimit(kk, mk, Gk, Qk) {
-         return new cm({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: kk,
-             value: mk,
-             inclusive: Gk,
-             message: Dk.toString(Qk)
-           }]
-         })
+       registerGuild(VV, GV) {
+         this.guildNameCache[VV] = GV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1232-L1236` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L319-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L319-L324) · [Before (L1232-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1232-L1236)

```diff
-       _addCheck(kk) {
-         return new cm({
-           ...this._def,
-           checks: [...this._def.checks, kk]
-         })
+       async authenticate(VV) {
+         await (0, wV.h)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: VV
+         }));
+         const GV = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = VV, GV && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1238-L1242` → after: `L326-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L326-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L326-L334) · [Before (L1238-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1238-L1242)

```diff
-       int(kk) {
-         return this._addCheck({
-           kind: "int",
-           message: Dk.toString(kk)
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1244-L1250` → after: `L336-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L336-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L336-L339) · [Before (L1244-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1244-L1250)

```diff
-       positive(kk) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: Dk.toString(kk)
-         })
+       async getChannelName(VV) {
+         return (0, wV.h)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: VV
+         })).then((VV => VV.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1252-L1257` → after: `L341-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L341-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L341-L346) · [Before (L1252-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1252-L1257)

```diff
-       negative(kk) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: Dk.toString(kk)
+       async getDiscordContextFromChannelId(VV) {
+         const GV = await this.getChannelName(VV);
+         return iV.i.from({
+           type: iV.e.DM,
+           channelId: VV,
+           channelName: GV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1260-L1265` → after: `L349-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L349-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L349-L354) · [Before (L1260-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1260-L1265)

```diff
-       nonpositive(kk) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: Dk.toString(kk)
+       getDiscordContextFromGuildId(VV) {
+         const GV = this.guildNameCache[VV];
+         return (0, lV.E)(GV) ? null : iV.g.from({
+           type: iV.e.GUILD,
+           guildId: VV,
+           guildName: GV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1268-L1274` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L357-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L357-L367) · [Before (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1268-L1274)

```diff
-       nonnegative(kk) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: Dk.toString(kk)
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

#### 39. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1276-L1281` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L369-L370) · [Before (L1276-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1276-L1281)

```diff
-       multipleOf(kk, mk) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: kk,
-           message: Dk.toString(mk)
-         })
+       exit(VV) {
+         console.log("Exiting Discord Activity:", VV), this.discordSdk.close(kV.k.CLOSE_NORMAL, VV)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1283-L1287` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L372-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L372-L373) · [Before (L1283-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1283-L1287)

```diff
-       finite(kk) {
-         return this._addCheck({
-           kind: "finite",
-           message: Dk.toString(kk)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === kV.c.MOBILE
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L1289-L1299` → after: `L375-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L375-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/213.js#L375-L387) · [Before (L1289-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/213.js#L1289-L1299)

```diff
-       safe(kk) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: Dk.toString(kk)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: Dk.toString(kk)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L4)

```diff
-   10505: (kk, mk, Gk) => {
+   10517: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => ul,
+       c: () => hF,
+       g: () => wf,
+       k: () => NF
+     });
+     var kV = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L6-L7` → after: `L13-L5253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L13-L5253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L13-L5253) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => jk,
-       MsnSdkAdaptor: () => Xk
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L9-L15` → after: `L5255-L5264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5255-L5264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5255-L5264) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L9-L15)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403),
-       ck = Gk(6464),
-       xk = Gk(745),
-       Hk = Gk(2277);
-     const Jk = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let dk = null;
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L17-L21` → after: `L5266-L5425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5266-L5425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5266-L5425) · [Before (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L17-L21)

```diff
-     function Zk() {
-       return dk ??= async function() {
-         await (0, hk.d)(Jk, {}, !1);
-         for (let kk = 0; kk < 50 && !window.$msstart; kk++) await (0, xk.L)(100)
-       }(), dk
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L24-L30` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5433-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5433-L5558) · [Before (L24-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L24-L30)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Hk.d)()) return new jk;
-         try {
-           await Promise.race([Zk(), (0, xk.L)(1e4).then((() => {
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L32` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5560) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", kk), null
+           return -1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L34` → after: `L5562-L5578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5562-L5578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5562-L5578) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L34)

```diff
-         return window.$msstart ? new jk : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L36-L38` → after: `L5580-L5606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5580-L5606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5580-L5606) · [Before (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L36-L38)

```diff
-       async getSignedInUser() {
-         const kk = (0, Hk.d)();
-         if (null !== kk) return kk;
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L40-L42` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5608) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L40-L42)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, xk.L)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           kV = si(VV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L44` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5610-L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5610-L5619) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L44)

```diff
-           return "USER_NOT_CONSENTED" !== (null === mk || void 0 === mk ? void 0 : mk.code) && console.error("Failed to get the signed-in MSN Play player:", mk), null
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L47-L49` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5622-L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5622-L5623) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L47-L49)

```diff
-       async signIn() {
-         var kk;
-         return null !== (kk = (0, Hk.d)()) && void 0 !== kk ? kk : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L51-L55` → after: `L5625-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5625-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5625-L5799) · [Before (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L51-L55)

```diff
-       async iap() {
-         var kk;
-         await Zk();
-         const mk = null === (kk = window.$msstart) || void 0 === kk ? void 0 : kk.iap;
-         if (void 0 === mk) throw new Error("MSN Play's SDK has no in-app purchases");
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L59-L107` → after: `L5886-L6242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R5886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L5886-L6242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L5886-L6242) · [Before (L59-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L59-L107)

```diff
-     const Mk = 20,
-       nk = {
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L110-L112` → after: `L6248-L6292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6248-L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6248-L6292) · [Before (L110-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L110-L112)

```diff
-     class Xk extends Qk.d {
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

#### 15. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L114-L115` → after: `L6294-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6294-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6294-L6298) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L114-L115)

```diff
-       static async setup() {
-         return await Zk(), new Xk
+ 
+       function WV(VV, GV) {
+         for (var FV = -1, kV = VV ? VV.length : 0; ++FV < kV;)
+           if (GV(VV[FV], FV, VV)) return !0;
+         return !1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L117-L118` → after: `L6300-L6306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6300-L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6300-L6306) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L117-L118)

```diff
-       playVideoAd(kk, mk) {
-         this.playVideoOrRewarded("video", kk, kk)
+ 
+       function vV(VV) {
+         var GV = !1;
+         if (null != VV && "function" != typeof VV.toString) try {
+           GV = !!(VV + "")
+         } catch (FV) {}
+         return GV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L120-L121` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6308-L6314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6308-L6314) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L120-L121)

```diff
-       playRewarded(kk, mk) {
-         this.playVideoOrRewarded("rewarded", kk, mk)
+ 
+       function SV(VV) {
+         var GV = -1,
+           FV = Array(VV.size);
+         return VV.forEach((function(VV, kV) {
+           FV[++GV] = [kV, VV]
+         })), FV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L123-L126` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6316-L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6316-L6320) · [Before (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L123-L126)

```diff
-       canShowBloxdAd(kk) {
-         for (const mk in ek)
-           if (kk.adId in ek[mk]) return !1;
-         return !0
+ 
+       function PV(VV, GV) {
+         return function(FV) {
+           return VV(GV(FV))
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L128-L142` → after: `L6322-L6575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6322-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6322-L6575) · [Before (L128-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L128-L142)

```diff
-       async renderBanner(kk) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,ck.c)(kk)}: msn placement is already showing so not requesting`);
-         const mk = ek[kk.adType][kk.adId];
-         if ((0, xk.F)(mk)) return void console.warn(`AD ${(0,ck.c)(kk)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const Gk = [];
-         for (const Qk of mk)
-           for (const kk of nk[Qk])
-             if (kk.width <= window.innerWidth - 40 && kk.height <= window.innerHeight - 40) {
-               const mk = {
-                 placement: Qk,
-                 width: kk.width,
-                 height: kk.height
-               };
-               if (!Gk.some((kk => gk(mk, kk)))) {
-                 Gk.push(mk);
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L145-L154` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6578-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6578-L6639) · [Before (L145-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L145-L154)

```diff
-             } if (Gk.length > 0) {
-           console.log(`AD ${(0,ck.c)(kk)}: Attempting to show msn units: `, Gk);
-           const mk = Gk.map((kk => `${kk.placement}:${kk.width}x${kk.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, ck.c)(kk),
-             renderPromise: window.$msstart.showDisplayAdsAsync(mk).then((() => {
-               console.log(`AD ${(0,ck.c)(kk)}: Successfully request msn banner ad`)
-             })).catch((mk => {
-               console.log(`AD ${(0,ck.c)(kk)}: Error while requesting msn banner ad`, mk)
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L156` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6641-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6641-L6651) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L156)

```diff
-         } else console.warn(`AD ${(0,ck.c)(kk)}: couldn't find an msn unit that fit screen size`)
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

#### 22. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L158-L159` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6653-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6653-L6662) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L158-L159)

```diff
-       async clearBanner(kk) {
-         null !== this.currentlyShowingBannerPlacement && (0, ck.c)(kk) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,ck.c)(kk)}: Attempting to clear msn banner ads for banner`, kk), await this.clearAllBannerAds())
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L161-L168` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6664-L6784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6664-L6784) · [Before (L161-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L161-L168)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (kk) {
-           console.log("AD: Error while clearing all msn banner ads", kk)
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

#### 24. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L171-L173` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6788-L6797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6788-L6797) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L171-L173)

```diff
-       playVideoOrRewarded(kk, mk, Gk) {
-         const Qk = mk => {
-           console.error(`AD: Error while playing MSN ${kk} ad: `, mk), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Gk()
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

#### 25. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L175-L189` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6799) · [Before (L175-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L175-L189)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const Gk = async () => {
-             try {
-               const Gk = await window.$msstart.loadAdsAsync("rewarded" === kk),
-                 Qk = await window.$msstart.showAdsAsync(Gk.instanceId);
-               this.clearAllBannerAds(), await Qk.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${kk} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), mk()
-             } catch (Gk) {
-               Qk(Gk)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), Gk()
-         } else Qk(`AD: Can't play MSN ${kk} ad because sdk is not loaded`)
+         return FV.cache = new(bG.Cache || AG), FV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L193-L203` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6802-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6802-L6803) · [Before (L193-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L193-L203)

```diff
-     function Uk(kk) {
-       let mk, Gk;
-       switch (kk.placement) {
-         case "top":
-           mk = (window.innerWidth - kk.width) / 2, Gk = Mk;
-           break;
-         case "right":
-           mk = window.innerWidth - kk.width - Mk, Gk = window.innerHeight / 2 - kk.height / 2 - 10;
-           break;
-         case "left":
-           mk = Mk, Gk = window.innerHeight / 2 - kk.height / 2 - 10
+       function hG(VV, GV) {
+         return VV === GV || VV !== VV && GV !== GV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L205-L209` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6805-L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6805-L6809) · [Before (L205-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L205-L209)

```diff
-       return {
-         x1: mk,
-         y1: Gk,
-         x2: mk + kk.width,
-         y2: Gk + kk.height
+ 
+       function QG(VV) {
+         return function(VV) {
+           return lF(VV) && GF(VV)
+         }(VV) && hV.call(VV, "callee") && (!lG.call(VV, "callee") || QV.call(VV) == lV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L211` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6811-L6812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6811-L6812) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L211)

```diff
-     }
+       bG.Cache = AG;
+       var VF = Array.isArray;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L213-L217` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R6814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L6814-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/214.js#L6814-L6867) · [Before (L213-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/214.js#L213-L217)

```diff
-     function gk(kk, mk) {
-       const Gk = Uk(kk),
-         Qk = Uk(mk);
-       return !(Gk.x2 <= Qk.x1 || Qk.x2 <= Gk.x1 || Gk.y2 <= Qk.y1 || Qk.y2 <= Gk.y1)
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/215.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/215.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166)

#### 1. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/215.js#L4)

```diff
-   10512: (kk, mk, Gk) => {
+   10519: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/215.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => ck
+       BloxdMsnAccountSdk: () => XV,
+       MsnSdkAdaptor: () => RV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L8-L13` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L9-L24) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/215.js#L8-L13)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403);
-     class ck extends Qk.d {
-       constructor(kk) {
-         super(), this.setOnEndCb = kk, this.name = "gamedistribution"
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L15-L46` → after: `L26-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L26-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L26-L183) · [Before (L15-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/215.js#L15-L46)

```diff
-         let kk;
-         let mk;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Gk => {
-             const Qk = () => {
-               mk && (window.adCompleteSoResume(), mk = !1), kk && (kk(), kk = null)
-             };
-             switch (Gk.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), mk = !1, kk ? (kk(), kk = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), mk = !0;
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L48-L65` → after: `L185-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L185-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/215.js#L185-L216) · [Before (L48-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/215.js#L48-L65)

```diff
-           }
-         }, await (0, hk.d)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new ck((mk => {
-           kk = mk
-         }))
-       }
-       playVideoAd(kk, mk) {
-         this.setOnEndCb(kk), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(kk) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(kk.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, kk.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: kk.divId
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/216.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/216.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800)

#### 1. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/216.js#L4)

```diff
-   10516: (kk, mk, Gk) => {
+   10521: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/216.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => ck
+       GameDistributionSdkAdaptor: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L24` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L8-L12) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/216.js#L8-L24)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403);
-     class ck extends Qk.d {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const kk = document.getElementsByClassName("ads-popup");
-         for (const mk of kk) mk instanceof HTMLElement && (mk.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var kV = FV(1835),
+       iV = FV(1526);
+     class lV extends kV.c {
+       constructor(VV) {
+         super(), this.setOnEndCb = VV, this.name = "gamedistribution"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L27` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L15-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L15-L53) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/216.js#L27)

```diff
-         return await (0, hk.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, hk.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new ck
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L30-L36` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L56) · [Before (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/216.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), kk()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.setOnEndCb(VV), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L38-L43` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L58-L59) · [Before (L38-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/216.js#L38-L43)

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

#### 7. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L45-L51` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/216.js#L61-L64) · [Before (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/216.js#L45-L51)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/217.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/217.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L4)

```diff
-   10523: (kk, mk, Gk) => {
+   10528: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L6)

```diff
-       AdMobSdkAdaptor: () => wk
+       CoolMathGamesSdkAdaptor: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L31` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L8-L16) · [Before (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L8-L31)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(19),
-       ck = Gk(7193),
-       xk = Gk(2231),
-       Hk = Gk(2266),
-       Jk = Gk(902),
-       dk = Gk(10528),
-       Zk = Gk(1943),
-       jk = Gk(1953),
-       Mk = Gk(1946);
- 
-     function nk(kk, mk, Gk) {
-       try {
-         (0, jk.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: kk,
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L33-L88` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L18-L21) · [Before (L33-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L33-L88)

```diff
-     }
-     const ek = new Set(["busy", "unsupported", "notInApp"]);
-     const Xk = [];
-     let Uk = !1;
- 
-     function gk(kk) {
-       const mk = Xk.find((mk => mk.requestName === kk));
-       void 0 === mk || mk.opened || (mk.opened = !0, nk("app_ad_opened", performance.now() - mk.requestedAtMs))
-     }
- 
-     function lk(kk, mk, Gk, Qk, hk) {
-       const ck = performance.now();
-       queueMicrotask((() => {
-         ! function(kk, mk, Gk, Qk, hk, ck) {
-           nk("app_ad_requested", Gk, kk), Uk || (Uk = !0, (0, xk.observeAppRequestProgress)(gk));
-           const Jk = {
- ... (40 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const VV = document.getElementsByClassName("ads-popup");
+         for (const GV of VV) GV instanceof HTMLElement && (GV.style.position = "fixed")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L90-L91` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L23-L24) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L90-L91)

```diff
-       requested(kk, mk) {
-         mk ? this.Ej(kk, "load", "superseded", null) : this.lastEventAtMs.set(kk, performance.now())
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L93-L94` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L26-L27) · [Before (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L93-L94)

```diff
-       closed(kk, mk) {
-         mk && this.Ej(kk, "load", "closed", null)
+       static async setup() {
+         return await (0, iV.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, iV.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new lV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L96-L113` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L29-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L29-L36) · [Before (L96-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L96-L113)

```diff
-       answered(kk, mk, Gk, Qk) {
-         let {
-           answersLoad: hk,
-           up: ck,
-           Sj: xk
-         } = mk;
-         if (!ck && !hk) return;
-         let Hk = "refresh";
-         ck ? hk ? Hk = "load" : xk && (Hk = "hidden") : Hk = "late";
-         const Jk = function(kk, mk) {
-           var Gk, Qk;
-           if (kk) return "filled";
-           if (null === mk) return "other";
-           if (Lk.has(mk)) return "kept_dropped";
-           const hk = null === (Gk = ik.exec(mk)) || void 0 === Gk || null === (Qk = Gk[1]) || void 0 === Qk ? void 0 : Qk.replaceAll("-", "_");
-           return void 0 !== hk && Ik.has(hk) ? hk : "other"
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L115-L136` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L38-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L38-L42) · [Before (L115-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L115-L136)

```diff
-       Ej(kk, mk, Qk, hk) {
-         const ck = this.slotByPlacement.get(kk);
-         var xk, Hk;
-         if (Pk && void 0 !== ck) try {
-           var dk;
-           const nk = performance.now();
-           (0, jk.reportClientAnalyticsEvent)({
-             type: "milestone",
-             milestone: "app_banner_answer",
-             durationMs: (0, Mk.c)(nk - (null !== (dk = this.lastEventAtMs.get(kk)) && void 0 !== dk ? dk : nk), Jk._),
-             elementValue: `${ck}:${mk}:${Qk}`,
-             ...(0, Zk.b)()
-           }), null !== hk && "kept_dropped" !== Qk && (xk = `${ck}_${Qk}`, Hk = hk, Promise.resolve().then((() => Gk(2349))).then((kk => {
-             let {
-               reportClientError: mk
-             } = kk;
- ... (6 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L139-L172` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L45-L51) · [Before (L139-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L139-L172)

```diff
-     }
-     var vk = Gk(5774),
-       Sk = Gk(450),
-       uk = Gk(6068);
- 
-     function Dk(kk, mk, Gk, Qk) {
-       const hk = (kk + mk - Gk) / 2,
-         ck = Gk >= Qk ? (Qk - Gk) / 2 : Sk.d.clamp(hk, 0, Qk - Gk);
-       return Sk.d.clamp(ck, Math.min(kk, mk - Gk), Math.max(kk, mk - Gk))
-     }
-     const ak = {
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L174-L386` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/217.js#L53) · [Before (L174-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/217.js#L174-L386)

```diff
-     };
-     class wk extends Qk.d {
-       constructor(kk) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const mk = this.unsettledInterstitials[0];
-           var Gk;
-           "ads.showInterstitial" !== kk || void 0 === mk || mk.opened || (mk.opened = !0, null === (Gk = mk.onCovers) || void 0 === Gk || Gk.call(mk))
-         })), xk.appBridge.on("ads.bannerStatus", (kk => {
-           let {
-             placementId: mk,
-             shown: Gk,
-             error: Qk
-           } = kk;
-           const hk = this.loadsAwaitingAnswer.delete(mk),
-             ck = this.isPlacementUp(mk);
-           if (this.answers.answered(mk, {
- ... (197 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/218.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/218.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/218.js#L4)

```diff
-   10542: (kk, mk, Gk) => {
+   10536: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/218.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/218.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => ck
+       AdMobSdkAdaptor: () => UV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L12` → after: `L8-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L8-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/218.js#L8-L196) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/218.js#L8-L12)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403);
-     class ck extends Qk.d {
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L15-L48` → after: `L199-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L199-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/218.js#L199-L325) · [Before (L15-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/218.js#L15-L48)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(kk) {
-           window.adsbygoogle.push(kk)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, hk.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new ck
-       }
-       playVideoAd(kk, mk) {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/219.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/219.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L4)

```diff
-   10548: (kk, mk, Gk) => {
+   10553: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L6)

```diff
-       AditudeSdkAdaptor: () => xk
+       AdsenseForGamesSdkAdaptor: () => lV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L14` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L8-L10) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L8-L14)

```diff
-     var Qk = Gk(1715),
-       hk = Gk(1403);
-     const ck = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class xk extends Qk.d {
+     var kV = FV(1835),
+       iV = FV(1526);
+     class lV extends kV.c {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L16` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L12) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "adsense"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L19-L21` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L15-L27) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, hk.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new xk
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L24-L42` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L30) · [Before (L24-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L24-L42)

```diff
-         this.playVideoOrRewarded("video", kk, kk)
-       }
-       playRewarded(kk, mk) {
-         this.playVideoOrRewarded("rewarded", kk, mk)
-       }
-       renderBanner(kk) {
-         const mk = this.getBaseDivId(kk.adId, kk.width, kk.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: kk.divId,
-             baseDivId: mk
-           }])
-         }))
-       }
-       getBaseDivId(kk, mk, Gk) {
-         return `pb-slot-bloxdio-${mk}-${Gk}${kk>1?`-${kk}`:""}`
- ... (3 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L44-L45` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L32-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L32-L41) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L44-L45)

```diff
-         const xk = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", hk = !0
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L47-L76` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L43-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L43-L47) · [Before (L47-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L47-L76)

```diff
-           Hk = (kk, mk) => {
-             console.error(`AD: Error while playing Aditude video ad: ${kk}:`, mk), xk(), Gk()
-           };
-         if (console.log(`AD: Requesting Aditude ${kk} ad`), void 0 === (null === (Qk = window.tude) || void 0 === Qk ? void 0 : Qk.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${kk} ad playing`), void Hk("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: ck[kk],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((Gk => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Gk.on("playerClose", ((Gk, Qk) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${kk} ad`), xk(), mk()
-               })).on("adPrefetchError", ((kk, mk) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), Hk("Prefetch error", mk)
- ... (14 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+           adBreakDone: GV => {
+             console.log("adBreakDone called", GV), clearTimeout(kV), FV || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), VV())
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L78` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/219.js#L49) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/219.js#L78)

```diff
-         }))
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/220.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/220.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557)

#### 1. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5-L3041` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L4-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/220.js#L4-L80) · [Before (L5-L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/220.js#L5-L3041)

```diff
-   10580: (kk, mk, Gk) => {
-     var Qk = Gk(10584);
-     mk.d = {
-       prefix: Qk.prefix,
-       iconName: Qk.iconName,
-       icon: [Qk.width, Qk.height, Qk.aliases, Qk.unicode, Qk.svgPathData]
-     }, mk.e = mk.d, Qk.prefix, Qk.iconName, Qk.width, Qk.height, Qk.aliases, Qk.unicode, Qk.svgPathData, Qk.aliases
-   },
-   10588: (kk, mk) => {
-     var Gk = "alarm-clock",
-       Qk = [9200],
-       hk = "f34e",
-       ck = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     mk.e = {
-       prefix: "fas",
-       iconName: Gk,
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/221.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/221.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L4-L8` → after: `L5-L2591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L5-L2591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L5-L2591) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L4-L8)

```diff
-   12177: (kk, mk) => {
-     var Gk = "youtube",
-       Qk = [61802],
-       hk = "f167",
-       ck = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+   10582: (VV, GV, FV) => {
+     var kV = FV(10590);
+     GV.d = {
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
+ ... (2571 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L10` → after: `L2593-L2604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2593-L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2593-L2604) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L10)

```diff
-       prefix: "fab",
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.b
+   },
+   11867: (VV, GV) => {
+     var FV = "terminal",
+       kV = [],
+       iV = "f120",
+       lV = "M9.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L146.7 256 9.4 118.6zM224 384l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z";
+     GV.c = {
+       prefix: "fas",
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L12-L13` → after: `L2606-L2607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2606-L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2606-L2607) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L12-L13)

```diff
-       icon: [576, 512, Qk, hk, ck]
-     }, mk.f = mk.b
+       icon: [512, 512, kV, iV, lV]
+     }, GV.e = GV.c
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L15-L20` → after: `L2609-L2625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2609-L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2609-L2625) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L15-L20)

```diff
-   41517: (kk, mk) => {
-     var Gk = "anchor",
-       Qk = [9875],
-       hk = "f13d",
-       ck = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     mk.e = {
+   11871: (VV, GV) => {
+     var FV = "thumbs-up",
+       kV = [128077, 61575],
+       iV = "f164",
+       lV = "M80 160c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32L0 192c0-17.7 14.3-32 32-32l48 0zM270.6 16C297.9 16 320 38.1 320 65.4l0 4.2c0 6.8-1.3 13.6-3.8 19.9L288 160 448 160c26.5 0 48 21.5 48 48 0 19.7-11.9 36.6-28.9 44 17 7.4 28.9 24.3 28.9 4 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.d
+   },
+   11877: (VV, GV) => {
+     var FV = "ticket-perforated",
+       kV = [],
+       iV = "e63e",
+       lV = "M0 128C0 92.7 28.7 64 64 64l448 0c35.3 0 64 28.7 64 64l0 64c0 8.8-7.4 15.7-15.7 18.6-18.8 6.5-32.3 24.4-32.3 45.4s13.5 38.9 32.3 45.4c8.3 2.9 15.7 9.8 15.7 18.6l0 64c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zm416 56a24 24 0 1 0 0-48 24 24 0 1 0 0 48zm0 9 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L24` → after: `L2629-L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2629-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2629-L2637) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L24)

```diff
-     }, mk.f = mk.e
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L26` → after: `L2639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2639) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L26)

```diff
-   10744: (kk, mk) => {
+   11890: (VV, GV) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L30-L33` → after: `L2643-L2646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2643-L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2643-L2646) · [Before (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L30-L33)

```diff
-     var Gk = "bolt",
-       Qk = [9889, "zap"],
-       hk = "f0e7",
-       ck = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     var FV = "trash-can",
+       kV = [61460, "trash-alt"],
+       iV = "f2ed",
+       lV = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L38` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2651) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L38)

```diff
-     }, mk.faBolt = mk.definition, mk.prefix = "fas", mk.iconName = Gk, mk.width = 448, mk.height = 512, mk.ligatures = Qk, mk.unicode = hk, mk.svgPathData = ck, mk.aliases = Qk
+     }, GV.faTrashCan = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L40-L45` → after: `L2653-L2658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2653-L2658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2653-L2658) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L40-L45)

```diff
-   10837: (kk, mk) => {
-     var Gk = "circle",
-       Qk = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       hk = "f111",
-       ck = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     mk.e = {
+   11894: (VV, GV) => {
+     var FV = "tree-christmas",
+       kV = [127876],
+       iV = "f7db",
+       lV = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
+     GV.b = {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L49` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2662) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L49)

```diff
-     }, mk.i = mk.e
+     }, GV.e = GV.b
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L51-L56` → after: `L2664-L2672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2664-L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2664-L2672) · [Before (L51-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L51-L56)

```diff
-   41519: (kk, mk) => {
-     var Gk = "cloud",
-       Qk = [9729],
-       hk = "f0c2",
-       ck = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     mk.e = {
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L59-L60` → after: `L2675-L2676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2675-L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2675-L2676) · [Before (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L59-L60)

```diff
-       icon: [576, 512, Qk, hk, ck]
-     }, mk.i = mk.e
+       icon: [512, 512, kV, iV, lV]
+     }, GV.faTriangleExclamation = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 512, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L62-L67` → after: `L2678-L2683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2678-L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2678-L2683) · [Before (L62-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L62-L67)

```diff
-   41525: (kk, mk) => {
-     var Gk = "club",
-       Qk = [9827],
-       hk = "f327",
-       ck = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     mk.c = {
+   11903: (VV, GV) => {
+     var FV = "trophy",
+       kV = [127942],
+       iV = "f091",
+       lV = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     GV.d = {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L71` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2687) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L71)

```diff
-     }, mk.g = mk.c
+     }, GV.f = GV.d
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L73-L78` → after: `L2689-L2694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2689-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2689-L2694) · [Before (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L73-L78)

```diff
-   41534: (kk, mk) => {
-     var Gk = "diamond",
-       Qk = [9830],
-       hk = "f219",
-       ck = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
-     mk.c = {
+   11909: (VV, GV) => {
+     var FV = "truck",
+       kV = [128666, 9951],
+       iV = "f0d1",
+       lV = "M0 96C0 60.7 28.7 32 64 32l288 0c35.3 0 64 28.7 64 64l0 32 50.7 0c17 0 33.3 6.7 45.3 18.7L557.3 192c12 12 18.7 28.3 18.7 45.3L576 384c0 35.3-28.7 64-64 64l-3.3 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64l-102.6 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64L64 44 … [truncated]
+     GV.e = {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L81-L82` → after: `L2697-L2698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2697-L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2697-L2698) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L81-L82)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.d = mk.c
+       icon: [576, 512, kV, iV, lV]
+     }, GV.g = GV.e
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L84-L89` → after: `L2700-L2705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2700-L2705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2700-L2705) · [Before (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L84-L89)

```diff
-   11161: (kk, mk) => {
-     var Gk = "flag",
-       Qk = [127988, 61725],
-       hk = "f024",
-       ck = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
-     mk.e = {
+   11915: (VV, GV) => {
+     var FV = "up-from-bracket",
+       kV = [],
+       iV = "e590",
+       lV = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
+     GV.b = {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L93` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2709) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L93)

```diff
-     }, mk.i = mk.e
+     }, GV.e = GV.b
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L95-L99` → after: `L2711-L2715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2711-L2715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2711-L2715) · [Before (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L95-L99)

```diff
-   11304: (kk, mk) => {
-     var Gk = "heart",
-       Qk = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       hk = "f004",
-       ck = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+   11920: (VV, GV) => {
+     var FV = "upload",
+       kV = [],
+       iV = "f093",
+       lV = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L103-L104` → after: `L2719-L2720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2719-L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2719-L2720) · [Before (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L103-L104)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.f = mk.b
+       icon: [448, 512, kV, iV, lV]
+     }, GV.c = GV.b
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L106-L111` → after: `L2722-L2727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2722-L2727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2722-L2727) · [Before (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L106-L111)

```diff
-   41543: (kk, mk) => {
-     var Gk = "hexagon",
-       Qk = [11043],
-       hk = "f312",
-       ck = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     mk.c = {
+   11929: (VV, GV) => {
+     var FV = "user",
+       kV = [128100, 62144, 62470, "user-alt", "user-large"],
+       iV = "f007",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     GV.d = {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L114-L115` → after: `L2730-L2731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2730-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2730-L2731) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L114-L115)

```diff
-       icon: [576, 512, Qk, hk, ck]
-     }, mk.f = mk.c
+       icon: [448, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L117-L122` → after: `L2733-L2738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2733-L2738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2733-L2738) · [Before (L117-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L117-L122)

```diff
-   11535: (kk, mk) => {
-     var Gk = "moon",
-       Qk = [127769, 9214],
-       hk = "f186",
-       ck = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     mk.c = {
+   11933: (VV, GV) => {
+     var FV = "user-astronaut",
+       kV = [],
+       iV = "f4fb",
+       lV = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
+     GV.b = {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L125-L126` → after: `L2741-L2742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2741-L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2741-L2742) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L125-L126)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.e = mk.c
+       icon: [448, 512, kV, iV, lV]
+     }, GV.c = GV.b
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L128-L129` → after: `L2744-L2745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2744-L2745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2744-L2745) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L128-L129)

```diff
-   11613: (kk, mk) => {
-     var Gk = "person-military-pointing",
+   11941: (VV, GV) => {
+     var FV = "user-check",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L131-L133` → after: `L2747-L2749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2747-L2749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2747-L2749) · [Before (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L131-L133)

```diff
-       hk = "e54a",
-       ck = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
-     mk.c = {
+       iV = "f4fc",
+       lV = "M286 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L78 512c-16.4 0-29.7-13.3-29.7-29.7 0-98.5 79.8-178.3 178.3-178.3l59.4 0zM585.7 105.9c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5L522.1 274.9c-4.2 5.7-10.7 9.4-17.7 9.8s-14-2.2-18.9-7.3l-46.4-48c-9.2- … [truncated]
+     GV.e = {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L136-L137` → after: `L2752-L2772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2752-L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2752-L2772) · [Before (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L136-L137)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.d = mk.c
+       icon: [640, 512, kV, iV, lV]
+     }, GV.h = GV.e
+   },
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
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L139` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2774) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L139)

```diff
-   10584: (kk, mk) => {
+   11953: (VV, GV) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L143-L145` → after: `L2778-L2781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2778-L2781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2778-L2781) · [Before (L143-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L143-L145)

```diff
-     var Gk = "plus",
-       Qk = [10133, 61543, "add"],
-       hk = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     var FV = "user-group",
+       kV = [128101, "user-friends"],
+       iV = "f500",
+       lV = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L149-L150` → after: `L2785-L2786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2785-L2786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2785-L2786) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L149-L150)

```diff
-       icon: [448, 512, Qk, "2b", hk]
-     }, mk.faPlus = mk.definition, mk.prefix = "fas", mk.iconName = Gk, mk.width = 448, mk.height = 512, mk.ligatures = Qk, mk.unicode = "2b", mk.svgPathData = hk, mk.aliases = Qk
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faUserGroup = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L152-L157` → after: `L2788-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2788-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2788-L2796) · [Before (L152-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L152-L157)

```diff
-   11770: (kk, mk) => {
-     var Gk = "snowflake",
-       Qk = [10052, 10054],
-       hk = "f2dc",
-       ck = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     mk.d = {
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L160-L161` → after: `L2799-L2800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2799-L2800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2799-L2800) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L160-L161)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.h = mk.d
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faUserGroupCrown = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L163-L168` → after: `L2802-L2807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2802-L2807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2802-L2807) · [Before (L163-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L163-L168)

```diff
-   41546: (kk, mk) => {
-     var Gk = "spade",
-       Qk = [9824],
-       hk = "f2f4",
-       ck = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
-     mk.b = {
+   11959: (VV, GV) => {
+     var FV = "user-magnifying-glass",
+       kV = [],
+       iV = "e5c5",
+       lV = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
+     GV.c = {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L171-L172` → after: `L2810-L2811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2810-L2811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2810-L2811) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L171-L172)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.e = mk.b
+       icon: [576, 512, kV, iV, lV]
+     }, GV.d = GV.c
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L174-L175` → after: `L2813-L2814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2813-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2813-L2814) · [Before (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L174-L175)

```diff
-   11776: (kk, mk) => {
-     var Gk = "sparkle",
+   11961: (VV, GV) => {
+     var FV = "user-minus",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L177-L179` → after: `L2816-L2818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2816-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2816-L2818) · [Before (L177-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L177-L179)

```diff
-       hk = "e5d6",
-       ck = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
-     mk.d = {
+       iV = "f503",
+       lV = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM256 248a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm344-96c13.3 0 24 10.7 24 24s-10.7 24-24 24l-144 0c-13.3 0-24-10.7-24-24s10.7-2 … [truncated]
+     GV.e = {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L182-L183` → after: `L2821-L2822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2821-L2822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2821-L2822) · [Before (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L182-L183)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.f = mk.d
+       icon: [640, 512, kV, iV, lV]
+     }, GV.g = GV.e
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L185-L190` → after: `L2824-L2840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2824-L2840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2824-L2840) · [Before (L185-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L185-L190)

```diff
-   41554: (kk, mk) => {
-     var Gk = "square",
-       Qk = [9632, 9723, 9724, 61590],
-       hk = "f0c8",
-       ck = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
-     mk.c = {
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

#### 39. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L194` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2844) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L194)

```diff
-     }, mk.f = mk.c
+     }, GV.e = GV.b
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L196-L200` → after: `L2846-L2850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2846-L2850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2846-L2850) · [Before (L196-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L196-L200)

```diff
-   11791: (kk, mk) => {
-     var Gk = "star",
-       Qk = [11088, 61446],
-       hk = "f005",
-       ck = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+   11981: (VV, GV) => {
+     var FV = "user-slash",
+       kV = [62714, "user-alt-slash", "user-large-slash"],
+       iV = "f506",
+       lV = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L311.5 245.7c55-10.9 96.5-59.5 96.5-117.7 0-66.3-53.7-120-120-120-58.2 0-106.8 41.5-117.7 96.5L41-24.9zM235.6 305.4C147.9 316.6 80 391.5 80 482.3 80 498.7 93.3 512 109.7 512 … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L207-L210` → after: `L2857-L2861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2857-L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2857-L2861) · [Before (L207-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L207-L210)

```diff
-   41557: (kk, mk) => {
-     var Gk = [9728],
-       Qk = "f185",
-       hk = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+   11983: (VV, GV) => {
+     var FV = "user-unlock",
+       kV = [],
+       iV = "e058",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l259.6 0c-.9-5.2-1.3-10.6-1.3-16.1l0-96c0-28.5 12.4-54 32-71.5l0-4.3c-24.6-12.8-52.6-20.1-82.3-20.1l-59.4 0zM496 304l48 0c0-44.2-35.8-80-80-80s-80 35.8-80 8 … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L213` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2864) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L213)

```diff
-       iconName: "sun",
+       iconName: FV,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L215` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2866) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L215)

```diff
-     }, mk.e = mk.d
+     }, GV.h = GV.d
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L217-L222` → after: `L2868-L2881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2868-L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2868-L2881) · [Before (L217-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L217-L222)

```diff
-   41566: (kk, mk) => {
-     var Gk = "triangle",
-       Qk = [9650],
-       hk = "f2ec",
-       ck = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     mk.b = {
+   11987: (VV, GV, FV) => {
+     var kV = FV(11955);
+     GV.e = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.f = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   11990: (VV, GV) => {
+     var FV = "users-gear",
+       kV = ["users-cog"],
+       iV = "f509",
+       lV = "M320 224a104 104 0 1 0 0-208 104 104 0 1 0 0 208zM96 232a72 72 0 1 0 0-144 72 72 0 1 0 0 144zM0 416l0 32c0 17.7 14.3 32 32 32l86.7 0c-4.3-9.8-6.7-20.6-6.7-32l0-16c0-53.2 20-101.8 52.9-138.6-11.7-3.5-24.1-5.4-36.9-5.4-70.7 0-128 57.3-128 128zM616 160a72 72 0 1 0 -144 0 … [truncated]
+     GV.e = {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L225-L226` → after: `L2884-L2885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2884-L2885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2884-L2885) · [Before (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L225-L226)

```diff
-       icon: [512, 512, Qk, hk, ck]
-     }, mk.c = mk.b
+       icon: [640, 512, kV, iV, lV]
+     }, GV.h = GV.e
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L228-L233` → after: `L2887-L2917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2887-L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2887-L2917) · [Before (L228-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L228-L233)

```diff
-   11888: (kk, mk) => {
-     var Gk = "trophy",
-       Qk = [127942],
-       hk = "f091",
-       ck = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     mk.b = {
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

#### 47. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L237` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2921) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L237)

```diff
-     }, mk.f = mk.b
+     }, GV.faVolume = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 512, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L239-L243` → after: `L2923-L2924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2923-L2924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2923-L2924) · [Before (L239-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L239-L243)

```diff
-   11905: (kk, mk) => {
-     var Gk = "user",
-       Qk = [128100, 62144, 62470, "user-alt", "user-large"],
-       hk = "f007",
-       ck = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+   12014: (VV, GV, FV) => {
+     var kV = FV(12020);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L248` → after: `L2943-L2981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2943-L2981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2943-L2981) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L248)

```diff
-     }, mk.g = mk.d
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

#### 50. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L250` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2983) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L250)

```diff
-   12023: (kk, mk) => {
+   12049: (VV, GV) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L264` → after: `L2997-L3013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2997-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L2997-L3013) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L264)

```diff
-   12041: (kk, mk) => {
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

#### 52. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L269` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R3018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L3018) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L269)

```diff
-     mk.b = {
+     GV.d = {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L273` → after: `L3022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R3022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L3022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L3022) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L273)

```diff
-     }, mk.e = mk.b
+     }, GV.f = GV.d
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L275-L277` → after: `L3024-L3046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R3024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L3024-L3046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L3024-L3046) · [Before (L275-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L275-L277)

```diff
-   12055: (kk, mk, Gk) => {
-     var Qk = Gk(10744);
-     mk.d = {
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
+     GV.c = {
+       prefix: "fas",
+ ... (7 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L281` → after: `L3050-L3063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R3050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L3050-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/221.js#L3050-L3063) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/221.js#L281)

```diff
-     }, mk.f = mk.d, Qk.prefix, Qk.iconName, Qk.width, Qk.height, Qk.aliases, Qk.unicode, Qk.svgPathData, Qk.aliases
+     }, GV.h = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   },
+   12090: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV,
+       e: () => lV
+     });
+     var kV = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       iV = kV,
+       lV = kV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/222.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/222.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L4-L131` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L4-L13) · [Before (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L4-L131)

```diff
-   12859: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => gk,
-       f: () => Xk,
-       i: () => Uk,
-       l: () => ek,
-       m: () => nk,
-       p: () => Mk
-     });
-     Gk(68);
-     var Qk = Gk(1291),
-       hk = Gk.n(Qk),
-       ck = Gk(767),
-       xk = Gk(3307),
-       Hk = Gk(1424),
-       Jk = Gk(4999),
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L133-L324` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L15-L24) · [Before (L133-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L133-L324)

```diff
-   12857: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Sk,
-       f: () => Ik,
-       h: () => Tk
-     });
-     var Qk = Gk(68),
-       hk = Gk(6946),
-       ck = Gk(1355),
-       xk = Gk(1905),
-       Hk = Gk(27),
-       Jk = Gk(6413),
-       dk = Gk(3307),
-       Zk = Gk(767),
-       jk = Gk(2579),
-       Mk = Gk(2629),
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L326-L329` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L26-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L26-L28) · [Before (L326-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L326-L329)

```diff
-   12807: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk,
-       h: () => ck
+   10735: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L331-L334` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L30-L38) · [Before (L331-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L331-L334)

```diff
-     var Qk = Gk(2563);
-     const hk = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       ck = kk => "string" === typeof kk.icon && "" !== kk.icon && "string" === typeof kk.keycode && hk.test(kk.keycode),
-       xk = kk => "Space" === kk ? "_" : Qk.i[kk]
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L336-L344` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L40-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L40-L49) · [Before (L336-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L336-L344)

```diff
-   12876: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk
-     });
-     var Qk = Gk(19);
- 
-     function hk() {
-       return !Qk.b.get("isTouchScreen") && null !== document.pointerLockElement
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L346-L512` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L51-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L51-L60) · [Before (L346-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L346-L512)

```diff
-   12902: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => jk,
-       e: () => Xk,
-       f: () => ek,
-       i: () => pk,
-       k: () => Uk,
-       n: () => lk,
-       p: () => gk
-     });
-     var Qk = Gk(68),
-       hk = Gk(4252),
-       ck = Gk(27),
-       xk = Gk(19),
-       Hk = Gk(12910),
-       Jk = Gk(12899),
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L514-L550` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L62-L71) · [Before (L514-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L514-L550)

```diff
-   12867: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       A: () => Mk,
-       C: () => nk,
-       c: () => ck,
-       f: () => Hk,
-       h: () => dk,
-       l: () => Jk,
-       p: () => xk,
-       q: () => hk,
-       s: () => Qk,
-       t: () => ek,
-       v: () => jk,
-       z: () => Zk
-     });
-     const Qk = 14,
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L552-L650` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L73-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L73-L82) · [Before (L552-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L552-L650)

```diff
-   12893: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => jk,
-       e: () => nk,
-       f: () => ek
-     });
-     var Qk = Gk(68),
-       hk = Gk(19),
-       ck = Gk(12899),
-       xk = Gk(12902),
-       Hk = Gk(4965),
-       Jk = Gk(12859),
-       dk = Gk(12910),
-       Zk = Gk(1612);
-     const jk = 150,
-       Mk = 1e3;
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L652-L666` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L84-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L84-L93) · [Before (L652-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L652-L666)

```diff
-   12952: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => xk
-     });
-     var Qk = Gk(68),
-       hk = Gk(12837),
-       ck = Gk(4249);
- 
-     function xk() {
-       const kk = (0, ck.n)("shopInfo"),
-         [, mk] = (0, Qk.useState)((() => (0, hk.b)(kk)));
-       return (0, ck.k)("shopInfo", (kk => {
-         mk((0, hk.b)(kk))
-       })), !(0, hk.b)(kk)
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L668-L710` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L95-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L95-L104) · [Before (L668-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L668-L710)

```diff
-   12805: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => ck,
-       d: () => xk,
-       h: () => Hk,
-       i: () => hk
-     });
-     var Qk = Gk(12807);
-     const hk = kk => {
-         const mk = [];
-         kk.holdingGun && mk.push({
-           kind: "reload"
-         }), kk.touchscreenActionButton && mk.push({
-           kind: "touchButton",
-           label: kk.touchscreenActionButton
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L712-L758` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L106-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L106-L115) · [Before (L712-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L712-L758)

```diff
-   12798: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => Zk,
-       f: () => nk,
-       g: () => jk,
-       i: () => ek
-     });
-     var Qk = Gk(68),
-       hk = Gk(27),
-       ck = Gk(1905),
-       xk = Gk(12805),
-       Hk = Gk(12812);
-     let Jk = null;
-     const dk = () => Jk,
-       Zk = kk => {
-         (0, xk.h)(Jk, kk) || (Jk = kk, hk.l.Ij(Hk.g, Jk))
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L760-L791` → after: `L117-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L117-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L117-L126) · [Before (L760-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L760-L791)

```diff
-   12747: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => xk,
-       g: () => ck,
-       k: () => Jk,
-       n: () => Hk
-     });
-     var Qk = Gk(1905),
-       hk = Gk(1849);
-     const ck = "controllerInventoryCursorChanged",
-       xk = {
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

#### 13. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L793-L827` → after: `L128-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L128-L137) · [Before (L793-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L793-L827)

```diff
-   12740: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => Mk,
-       g: () => Hk,
-       k: () => Jk,
-       m: () => xk,
-       p: () => ck,
-       r: () => Zk,
-       t: () => jk
-     });
-     let Qk = null;
-     const hk = new Set,
-       ck = kk => (Qk = kk, () => {
-         if (Qk === kk) {
-           Qk = null;
-           for (const kk of hk) kk()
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L829-L832` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L139-L141) · [Before (L829-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L829-L832)

```diff
-   12749: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck,
-       f: () => xk
+   10590: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L834-L852` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L143-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L143-L150) · [Before (L834-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L834-L852)

```diff
-     var Qk = Gk(68);
-     const hk = new WeakMap,
-       ck = kk => {
-         var mk, Gk;
-         return null !== (mk = null === (Gk = hk.get(kk)) || void 0 === Gk ? void 0 : Gk.current) && void 0 !== mk ? mk : null
-       },
-       xk = (kk, mk) => {
-         const Gk = (0, Qk.useRef)(mk);
-         Gk.current = mk;
-         const ck = (0, Qk.useRef)(null);
-         (0, Qk.useEffect)((() => {
-           const mk = kk.current,
-             Qk = ck.current;
-           mk !== Qk && (Qk && hk.get(Qk) === Gk && hk.delete(Qk), ck.current = mk, mk && hk.set(mk, Gk))
-         })), (0, Qk.useEffect)((() => () => {
-           const kk = ck.current;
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L854-L870` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L152-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L152-L161) · [Before (L854-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L854-L870)

```diff
-   12936: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk,
-       h: () => Jk,
-       k: () => Hk
-     });
-     Gk(27);
-     var Qk = Gk(2573),
-       hk = Gk(1849),
-       ck = Gk(1830);
-     const xk = kk => {
-         var mk, Gk;
-         return (0, ck.j)() && null !== (mk = null === (Gk = (0, hk.f)()) || void 0 === Gk ? void 0 : Gk.getGlyphForNoaAction(kk)) && void 0 !== mk ? mk : null
-       },
-       Hk = "controllerGlyph:",
-       Jk = kk => kk.startsWith(Hk);
- ... (1 more removed lines; see GitHub link above)
+   11773: (VV, GV) => {
+     var FV = "snowflake",
+       kV = [10052, 10054],
+       iV = "f2dc",
+       lV = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.e
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L872-L931` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L163-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L163-L172) · [Before (L872-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L872-L931)

```diff
-   12206: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       c: () => xk,
-       d: () => Jk,
-       e: () => ck
-     });
-     const Qk = (kk, mk) => {
-         var Gk, Qk;
-         return null !== (Gk = kk && (null === (Qk = Object.getOwnPropertyDescriptor(kk, mk)) || void 0 === Qk ? void 0 : Qk.get)) && void 0 !== Gk ? Gk : null
-       },
-       hk = kk => {
-         const mk = kk.vendorName;
-         return "string" === typeof mk ? mk : void 0
-       },
-       ck = kk => {
-         const mk = kk;
- ... (44 more removed lines; see GitHub link above)
+   41575: (VV, GV) => {
+     var FV = "spade",
+       kV = [9824],
+       iV = "f2f4",
+       lV = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     GV.b = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.b
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L933-L974` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L174-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L174-L183) · [Before (L933-L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L933-L974)

```diff
-   12203: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => xk,
-       e: () => Qk,
-       h: () => ck,
-       j: () => hk
-     });
-     const Qk = {
-         min: .1,
-         max: .3
-       },
-       hk = 1e3,
-       ck = 100;
-     class xk {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
- ... (26 more removed lines; see GitHub link above)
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
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L976-L1014` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L185-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L185-L194) · [Before (L976-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L976-L1014)

```diff
-   12208: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => hk
-     });
-     const Qk = kk => ({
-         pressed: kk,
-         value: kk ? 1 : 0
-       }),
-       hk = kk => {
-         const mk = mk => {
-             var Gk;
-             return null !== (Gk = kk.buttons[mk]) && void 0 !== Gk ? Gk : Qk(!1)
-           },
-           Gk = mk => {
-             var Gk;
-             return null !== (Gk = kk.axes[mk]) && void 0 !== Gk ? Gk : 0
- ... (23 more removed lines; see GitHub link above)
+   41579: (VV, GV) => {
+     var FV = "square",
+       kV = [9632, 9723, 9724, 61590],
+       iV = "f0c8",
+       lV = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.i = GV.e
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1016-L1035` → after: `L196-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L196-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L196-L205) · [Before (L1016-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1016-L1035)

```diff
-   12884: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk,
-       h: () => xk,
-       k: () => ck,
-       n: () => Qk,
-       p: () => Hk,
-       q: () => dk,
-       u: () => Zk
-     });
-     const Qk = "controllerActionWheelOpen",
-       hk = "controllerActionWheelAim",
-       ck = "controllerActionWheelCommit",
-       xk = "controllerActionWheelClose",
-       Hk = "controllerActionWheelPick";
-     let Jk = !1;
- ... (4 more removed lines; see GitHub link above)
+   11797: (VV, GV) => {
+     var FV = "star",
+       kV = [11088, 61446],
+       iV = "f005",
+       lV = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.e = GV.d
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1037-L1046` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L207-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L207-L215) · [Before (L1037-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1037-L1046)

```diff
-   12880: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => ck,
-       g: () => hk
-     });
-     let Qk = 0;
-     const hk = () => {
-         Qk++
-       },
-       ck = () => Qk
+   41584: (VV, GV) => {
+     var FV = [9728],
+       kV = "f185",
+       iV = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     GV.c = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, FV, kV, iV]
+     }, GV.g = GV.c
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1048-L1065` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L217-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L217-L226) · [Before (L1048-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1048-L1065)

```diff
-   12764: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Jk,
-       h: () => hk,
-       i: () => xk,
-       m: () => ck,
-       n: () => Qk,
-       r: () => dk
-     });
-     const Qk = "controllerQuickChatWheelOpen",
-       hk = "controllerQuickChatWheelAim",
-       ck = "controllerQuickChatWheelCommit",
-       xk = "controllerQuickChatWheelClose";
-     let Hk = !1;
-     const Jk = () => Hk,
-       dk = kk => {
- ... (2 more removed lines; see GitHub link above)
+   41590: (VV, GV) => {
+     var FV = "triangle",
+       kV = [9650],
+       iV = "f2ec",
+       lV = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     GV.e = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.i = GV.e
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1067-L1078` → after: `L228-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L228-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L228-L237) · [Before (L1067-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1067-L1078)

```diff
-   12923: (kk, mk, Gk) => {
-     function Qk(kk, mk) {
-       return 0 === kk.length ? 0 : kk[Math.min(kk.length - 1, Math.floor(mk * kk.length))]
-     }
- 
-     function hk(kk) {
-       return kk.toFixed(1)
-     }
-     Gk.d(mk, {
-       c: () => hk,
-       d: () => Qk
-     })
+   11903: (VV, GV) => {
+     var FV = "trophy",
+       kV = [127942],
+       iV = "f091",
+       lV = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [512, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1080-L1237` → after: `L239-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L239-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L239-L248) · [Before (L1080-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1080-L1237)

```diff
-   12910: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       C: () => lk,
-       F: () => pk,
-       I: () => ek,
-       M: () => Sk,
-       O: () => nk,
-       b: () => Uk,
-       d: () => Xk,
-       h: () => qk,
-       l: () => Ek,
-       o: () => gk,
-       r: () => Dk,
-       v: () => wk,
-       y: () => Lk
-     });
- ... (142 more removed lines; see GitHub link above)
+   11929: (VV, GV) => {
+     var FV = "user",
+       kV = [128100, 62144, 62470, "user-alt", "user-large"],
+       iV = "f007",
+       lV = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [448, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1239-L1241` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L250-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L250-L252) · [Before (L1239-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1239-L1241)

```diff
-   12899: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => Uk
+   12049: (VV, GV) => {
+     Object.defineProperty(GV, "__esModule", {
+       value: !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1243-L1323` → after: `L254-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L254-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L254-L262) · [Before (L1243-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1243-L1323)

```diff
-     var Qk = Gk(1542),
-       hk = Gk(2308),
-       ck = Gk(12206),
-       xk = Gk(1852),
-       Hk = Gk(12203),
-       Jk = Gk(1865),
-       dk = Gk(12208),
-       Zk = Gk(1181);
-     const jk = 2e3,
-       Mk = 300,
-       nk = .25,
-       ek = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       Xk = ["pointermove", "touchmove"];
- 
-     function Uk() {
-       let kk = performance.now();
- ... (65 more removed lines; see GitHub link above)
+     var FV = "wifi",
+       kV = ["wifi-3", "wifi-strong"],
+       iV = "f1eb",
+       lV = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     GV.definition = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.faWifi = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 576, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1325-L1344` → after: `L264-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L264-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L264-L273) · [Before (L1325-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1325-L1344)

```diff
-   12837: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => xk
-     });
-     var Qk = Gk(12840),
-       hk = Gk(745),
-       ck = Gk(822);
- 
-     function xk(kk) {
-       var mk, Gk;
-       if ((0, hk.F)(kk)) return !0;
-       const xk = null !== (mk = null === (Gk = ck.siteUsedData[ck.siteUsed]) || void 0 === Gk ? void 0 : Gk.adConfig.showRewardedAds) && void 0 !== mk && mk;
-       for (const hk in kk) {
-         const mk = kk[hk];
-         if (null !== mk && void 0 !== mk && mk.items)
-           for (const kk in mk.items)
- ... (4 more removed lines; see GitHub link above)
+   12068: (VV, GV) => {
+     var FV = "wrench",
+       kV = [128295],
+       iV = "f0ad",
+       lV = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     GV.d = {
+       prefix: "fas",
+       iconName: FV,
+       icon: [576, 512, kV, iV, lV]
+     }, GV.f = GV.d
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1346` → after: `L275-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L275-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/222.js#L275-L282) · [Before (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/222.js#L1346)

```diff
-   12928: () => {}
+   12082: (VV, GV, FV) => {
+     var kV = FV(10735);
+     GV.e = {
+       prefix: kV.prefix,
+       iconName: kV.iconName,
+       icon: [kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData]
+     }, GV.h = GV.e, kV.prefix, kV.iconName, kV.width, kV.height, kV.aliases, kV.unicode, kV.svgPathData, kV.aliases
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/223.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/223.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L4)

```diff
-   42350: (kk, mk, Gk) => {
+   12899: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L6-L8)

```diff
-       e: () => Uk,
-       g: () => lk,
-       i: () => nk,
+       c: () => gV,
+       d: () => RV,
+       f: () => eV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L10-L12` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L10-L11) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L10-L12)

```diff
-       l: () => Mk,
-       o: () => pk,
-       q: () => gk
+       m: () => LV,
+       p: () => MV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L13-L21) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L14-L22)

```diff
-     var Qk = Gk(39111),
-       hk = Gk(4287),
-       ck = Gk(4290),
-       xk = Gk(12767),
-       Hk = Gk(1905),
-       Jk = Gk(6615),
-       dk = Gk(68),
-       Zk = Gk(87),
-       jk = Gk(1322);
+     FV(76);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(799),
+       fV = FV(3319),
+       KV = FV(1565),
+       yV = FV(5029),
+       IV = FV(12907),
+       dV = FV(1444);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L23-L24) · [Before (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L24-L28)

```diff
-     function Mk() {
-       var kk;
-       return (0, Hk.k)(hk.f, (0, hk.D)()), (0, jk.jsx)(jk.Fragment, {
-         children: null === (kk = (0, hk.D)()) || void 0 === kk ? void 0 : kk.content
-       })
+     function XV(VV) {
+       return (0, IV.q)(VV, lV.j, IV.g, IV.i, IV.j)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L28-L29) · [Before (L32-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L32-L38)

```diff
-       var mk;
-       let {
-         show: Gk
-       } = kk;
-       (0, Hk.k)(hk.f, (0, hk.D)());
-       const Jk = null === (mk = (0, hk.D)()) || void 0 === mk ? void 0 : mk.menu;
-       return (0, dk.useEffect)((() => {
+       const GV = [];
+       for (let kV = 0; kV < lV.j; kV++) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L31-L33) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L40-L45)

```diff
-         Gk || (null === Jk || void 0 === Jk || null === (kk = Jk.onClose) || void 0 === kk || kk.call(Jk), (0, ck.p)())
-       }), [Gk, Jk]), (0, dk.useEffect)((() => Gk ? (0, xk.g)(ck.y, ck.e) : void 0), [Gk]), (0, jk.jsx)(Qk.d, {
-         showing: Gk,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Jk || void 0 === Jk ? void 0 : Jk.content
-       })
+         GV.push(null !== (FV = VV[kV]) && void 0 !== FV ? FV : null)
+       }
+       return GV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L37) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L50-L51)

```diff
-       let mk = ek.get(kk);
-       return mk || (mk = new Jk.e, ek.set(kk, mk)), mk
+       return VV.findIndex((VV => null !== VV))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L42-L45) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L56)

```diff
-         placement: mk = "bottom"
+         closed: GV,
+         closedDrawing: FV,
+         closedHighlight: kV,
+         pad: lV = !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L58-L64` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L47-L51) · [Before (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L58-L64)

```diff
-       const Gk = (0, dk.useRef)(null);
-       return (0, dk.useLayoutEffect)((() => Xk(mk).claim(Gk.current)), [mk]), (0, jk.jsx)("div", {
-         ref: Gk,
-         id: `clientGameHud-${mk}`,
-         style: {
-           display: "contents"
-         }
+       return iV()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: lV,
+         EmoteWheelOverlayClosed: GV,
+         EmoteWheelOverlayClosedDrawing: GV && FV,
+         EmoteWheelOverlayClosedHighlight: GV && kV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L69` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L56-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L56-L64) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L69)

```diff
-       return (0, Jk.i)(Xk(kk))
+       return VV.flatMap((VV => {
+         const GV = null !== VV ? (0, yV.g)("emote", VV) : null;
+         return null !== GV ? [GV] : []
+       }))
+     }
+ 
+     function eV(VV, GV, FV) {
+       const kV = null !== GV ? VV[GV] : null;
+       return null !== kV ? (0, fV.i)(kV).displayName : FV("emotes:pickEmote")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L74-L75` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L69-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L69-L72) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L74-L75)

```diff
-         children: mk,
-         placement: Gk = "bottom"
+         slots: GV,
+         highlightedSlotIdx: FV,
+         centreLabel: kV,
+         onSelect: MV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L77-L78` → after: `L74-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L74-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L74-L130) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L77-L78)

```diff
-       const Qk = gk(Gk);
-       return Qk ? (0, Zk.createPortal)(mk, Qk) : null
+       const {
+         t: LV
+       } = (0, KV.D)();
+       return (0, dV.jsxs)("div", {
+         className: "EmoteWheel",
+         style: {
+           width: 2 * IV.p + "rem",
+           height: 2 * IV.p + "rem"
+         },
+         children: [(0, dV.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${IV.l} ${IV.l}`,
+           children: [GV.map(((VV, GV) => (0, dV.jsx)("path", {
+             d: XV(GV),
+             className: iV()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: GV === FV,
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L80` → after: `L132-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L132-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L132-L161) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L80)

```diff
-     const pk = new Jk.e;
+   },
+   12894: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => BV,
+       c: () => cV,
+       d: () => pV
+     });
+     var kV = FV(76),
+       iV = FV(7008),
+       lV = FV(1472),
+       fV = FV(1966),
+       KV = FV(27),
+       yV = FV(6432),
+       IV = FV(3319),
+       dV = FV(799),
+       XV = FV(2645),
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L83` → after: `L164-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L164-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L164-L302) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L83)

```diff
-       const kk = (0, Jk.i)(pk);
+       return null !== TV
+     }
+ 
+     function pV() {
+       return "pad" === TV
+     }
+ 
+     function aV() {
+       return "inGame" === jV.e.get("gameState") && !(0, RV.n)()
+     }
+     const BV = (0, kV.memo)((function() {
+       const {
+         t: VV
+       } = (0, LV.D)(), {
+         userContext: GV
+       } = (0, lV.e)(), [FV, jV] = (0, kV.useState)(null), [pV, BV] = (0, kV.useState)(null), mV = (0, kV.useRef)(null), DV = (0, kV.useCallback)((VV => {
+ ... (123 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L85-L87` → after: `L304-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L304-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L304-L313) · [Before (L85-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L85-L87)

```diff
-         className: "ClientGameTopCentre",
-         style: null === kk ? void 0 : {
-           "--top-hud-floor": `${kk}px`
+         ref: EV,
+         className: (0, eV.j)({
+           closed: hV,
+           closedDrawing: vV,
+           closedHighlight: null !== SV,
+           pad: "pad" === FV
+         }),
+         "aria-hidden": !!hV || void 0,
+         onMouseDown: hV ? void 0 : VV => {
+           VV.target === VV.currentTarget && NV()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L89-L91` → after: `L315-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L315-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/223.js#L315-L322) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/223.js#L89-L91)

```diff
-         children: (0, jk.jsx)(Uk, {
-           placement: "topCentre"
-         })
+         children: (0, AV.jsx)(eV.c, {
+           slots: ZV,
+           highlightedSlotIdx: VG,
+           centreLabel: GG,
+           onSelect: hV ? void 0 : VV => {
+             NV(), zV(VV)
+           }
+         }, PV)
```
