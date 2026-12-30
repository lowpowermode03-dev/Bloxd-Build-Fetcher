# Changed — Bundle Modifications Report (Part 104 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `104 / 182` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 103](part-103.md) · [Part 105 →](part-105.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 14. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L89-L92` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L379-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L379-L385) · [Before (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L89-L92)

```diff
-         showcase: bh,
-         compact: Bh = !1,
-         showsEmptySlots: xh = !1,
-         onPick: kh
+         id: xm,
+         slot: Qm,
+         icon: am,
+         label: Om,
+         hidden: nm,
+         className: gm,
+         face: cm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L94-L97` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L387-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L387-L392) · [Before (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L94-L97)

```diff
-       const Zh = th(bh);
-       return (0, oh.jsx)("div", {
-         className: Vh()("AchievementShowcaseBanner", {
-           Compact: Bh
+       const Km = (0, Xm.useRef)(null);
+       return (0, Xm.useLayoutEffect)((() => {
+         cm && Km.current && (0, Kx.j)(Km.current, cm)
+       }), [cm]), (0, Am.jsxs)("div", {
+         className: Ym()("TouchKeyHit", `TouchSlot${Qm}`, gm, {
+           HudPreviewGhost: nm.has(xm)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L99-L124` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L394-L407) · [Before (L99-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L99-L124)

```diff
-         children: Array.from({
-           length: xh ? vh.d : Zh.length
-         }, ((hh, bh) => {
-           const xh = bh < Zh.length ? Zh[bh] : null,
-             vh = null === xh ? null : Oh.e.getDefinition(xh),
-             Rh = (0, oh.jsxs)(oh.Fragment, {
-               children: [null !== xh && (0, oh.jsx)(Wh, {
-                 achievementKey: xh,
-                 unlockedAt: null
-               }), !Bh && vh && (0, oh.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: vh.title
-               })]
-             });
-           return kh && null !== xh && vh ? (0, oh.jsx)("button", {
-             type: "button",
- ... (10 more removed lines; see GitHub link above)
+         ...ex(xm),
+         children: [cm && (0, Am.jsx)("div", {
+           ref: Km,
+           className: Ym()("TouchKey", {
+             Labelled: cm.classList.contains("Labelled")
+           })
+         }), !cm && (0, Am.jsxs)("div", {
+           className: Ym()("TouchKey", {
+             Labelled: void 0 !== Om
+           }),
+           children: [am && (0, Am.jsx)(Um.d, {
+             name: am
+           }), void 0 !== Om && (0, Am.jsx)("span", {
+             className: "TouchKeyLabel",
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L126-L127` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L409-L410) · [Before (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L126-L127)

```diff
-           }, null !== xh && void 0 !== xh ? xh : `empty${bh}`)
-         }))
+           })]
+         })]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L152-L154` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L416-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L416-L417) · [Before (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L152-L154)

```diff
-         player: bh,
-         own: Bh,
-         openOnKey: xh
+         item: xm,
+         selected: Qm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L156-L164` → after: `L419-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L419-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L419-L426) · [Before (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L156-L164)

```diff
-       const Vh = (0, Th.usePlayerAchievements)({
-         ...(0, Th.getPlayerAchievementsRequest)(bh),
-         achAll: !0
-       });
-       return (0, Hh.jsx)(fh, {
-         name: bh.name,
-         state: Vh,
-         own: Bh,
-         openOnKey: xh
+       const am = (0, Xm.useRef)(null);
+       return (0, Xm.useLayoutEffect)((() => {
+         am.current && (0, Kx.j)(am.current, xm)
+       }), [xm]), (0, Am.jsx)("div", {
+         ref: am,
+         className: Ym()("InvenItem", {
+           Selected: Qm
+         })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L170-L173` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L439-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L439-L442) · [Before (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L170-L173)

```diff
-         name: bh,
-         state: Bh,
-         own: xh = null,
-         openOnKey: Vh = null
+         id: xm,
+         hidden: Qm,
+         parked: am,
+         unslotted: Xm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L175-L194` → after: `L444-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L444-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L444-L460) · [Before (L175-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L175-L194)

```diff
-       const {
-         t: vh
-       } = (0, kh.D)(), Rh = (0, nh.c)(), Th = "loaded" === Bh.status ? Bh.response : null, th = (0, Zh.g)(Th, xh), {
-         snapshot: fh
-       } = th, Xh = {
-         claims: th.claims,
-         saveShowcase: th.saveShowcase,
-         rarities: Rh,
-         friends: null
-       };
-       return (0, Hh.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, Hh.jsx)(Wh.e, {
-           children: vh("achievements:playerAchievements", {
-             name: bh
-           })
- ... (4 more removed lines; see GitHub link above)
+       return (0, Am.jsx)("div", {
+         className: Ym()("TopRightIcon", gx.t[xm], {
+           HudPreviewGhost: Qm.has(xm),
+           [nx.e]: void 0 !== am,
+           [nx.f]: Xm
+         }),
+         style: void 0 === am ? void 0 : {
+           "--parked": am
+         },
+         children: (0, Am.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...ex(xm),
+           children: (0, Am.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, Am.jsx)(Um.d, {
+               name: Vx[xm]
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L196-L206` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L462) · [Before (L196-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L196-L206)

```diff
-         }), "loading" === Bh.status && (0, Hh.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === Bh.status || Th && !fh) && (0, Hh.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: vh("achievements:loadFailed")
-         }), fh && (0, Hh.jsx)(oh.e, {
-           snapshot: fh,
-           context: Xh,
-           openOnKey: Vh,
-           tabsInMenuBar: !1
-         })]
+         })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L219-L220` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L468-L470) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L219-L220)

```diff
-         claim: bh,
-         onClaim: Bh
+         portraitPhone: xm,
+         hidden: Qm,
+         moved: am
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L222-L253` → after: `L472-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L472-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L472-L498) · [Before (L222-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L222-L253)

```diff
-       const {
-         t: xh,
-         selectedLanguage: Vh
-       } = (0, kh.D)(), Oh = Vh.code, vh = (0, ih.h)(bh.keys.join()), Zh = bh.keys.length, Rh = Zh > 0, nh = (0, mh.J)(xh, Oh, bh.xp);
-       let oh = null;
-       if (bh.inGames > 0) {
-         const hh = {
-           count: bh.inGames.toLocaleString(Oh)
-         };
-         oh = null === bh.inGameScope ? xh(Rh ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", hh) : xh(Rh ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...hh,
-           game: (0, mh.t)(xh, bh.inGameScope)
-         })
-       }
-       return (0, Hh.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
- ... (16 more removed lines; see GitHub link above)
+       const Xm = [...Tm.R].reverse(),
+         Om = Xm.filter((mm => Qm.has(mm) && !am.has(mm))),
+         nm = (0, yx.c)();
+       return (0, Am.jsx)("div", {
+         className: Ym()("TopRightIcons TouchInGame", {
+           Column: xm
+         }),
+         children: Xm.map((mm => {
+           const xm = Om.indexOf(mm);
+           return [(0, Am.jsx)(Dx, {
+             id: mm,
+             hidden: Qm,
+             parked: xm < 0 ? void 0 : xm,
+             unslotted: Qm.has(mm) && am.has(mm)
+           }, mm), "settings" === mm && nm && (0, Am.jsx)("div", {
+             className: "TopRightIcon TopRightPlayerList",
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L259-L261` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L504-L506) · [Before (L259-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L259-L261)

```diff
-         player: bh,
-         isOwnProfile: Bh,
-         onSettled: Vh
+         social: xm,
+         hidden: Qm,
+         moved: am
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L263-L291` → after: `L508-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L508-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L508-L578) · [Before (L263-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L263-L291)

```diff
-       const kh = (0, Th.usePlayerAchievements)((0, Th.getPlayerAchievementsRequest)(bh)),
-         Oh = (0, xh.useRef)({
-           name: bh.name,
-           state: kh
-         }),
-         nh = Oh.current,
-         oh = "loaded" === nh.state.status && nh.name !== bh.name;
-       ("loaded" === kh.status || "failed" === kh.status && !oh) && (Oh.current = {
-         name: bh.name,
-         state: kh
-       });
-       const Wh = Oh.current.state,
-         fh = "loading" !== Wh.status;
-       return (0, xh.useEffect)((() => {
-         fh && Vh()
-       }), [fh, Vh]), (0, Hh.jsx)(Lh, {
- ... (13 more removed lines; see GitHub link above)
+       const Xm = Tm.db.filter((mm => xm || "social" !== mm)),
+         Om = Xm.filter((mm => Qm.has(mm) && !am.has(mm)));
+       return (0, Am.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...ex("menuRow"),
+         children: Xm.map((mm => {
+           const xm = Om.indexOf(mm);
+           return (0, Am.jsxs)("div", {
+             className: Ym()("SecondaryButton LeftMenuButton", gx.t[mm], {
+               HudPreviewGhost: Qm.has(mm),
+               [nx.e]: xm >= 0
+             }),
+             style: xm < 0 ? void 0 : {
+               "--parked": xm
+             },
+             ...ex(mm),
+ ... (55 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L293-L294` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L580-L581) · [Before (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L293-L294)

```diff
-           }(bh, Bh ? Zh.b : null, hh)
-         }
+           })
+         })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L301-L304` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L603) · [Before (L301-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L301-L304)

```diff
-         state: Bh,
-         isOwnProfile: xh,
-         onClaim: Vh,
-         onSeeAll: Oh
+         ghost: xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L308-L330` → after: `L607-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L607-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L607-L646) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L308-L330)

```diff
-       } = (0, kh.D)(), Zh = (0, wh.d)(), Rh = "loaded" === Bh.status ? Bh.response.achView : void 0;
-       if (null === Rh || Rh && !(0, lh.l)(Rh, xh)) return null;
-       const nh = "loaded" === Bh.status && xh ? Bh.response.achOwnClaimable : null;
-       return (0, Hh.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, Hh.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: vh("achievementsTab:name")
-         }), "loading" === Bh.status && (0, Hh.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === Bh.status && (0, Hh.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: vh("achievements:loadFailed")
-         }), Rh && ((null !== (bh = Rh.achXp) && void 0 !== bh ? bh : 0) > 0 || (0, lh.h)(Rh) ? (0, Hh.jsx)(ph, {
-           view: Rh,
-           isOwnProfile: xh,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, am.A)();
+       return (0, Am.jsx)("div", {
+         className: Ym()("EffectInfosWrapper", {
+           HudPreviewGhost: xm
+         }),
+         ...ex("effects"),
+         children: Jx.map((mm => {
+           let {
+             icon: xm,
+             labelKey: am,
+             level: Xm,
+             leftMs: Om
+           } = mm;
+           return (0, Am.jsxs)("div", {
+             className: "EffectInfo",
+             children: [(0, Am.jsx)("span", {
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L337-L341` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L676-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L676-L684) · [Before (L337-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L337-L341)

```diff
-         view: Bh,
-         isOwnProfile: vh,
-         claim: Zh,
-         onClaim: Rh,
-         onSeeAll: nh
+         presence: xm,
+         portraitPhone: Qm,
+         hidden: Xm,
+         actionButtons: Om,
+         joystickFixed: nm,
+         keysAbove: gm,
+         auraBar: Km,
+         moved: ym,
+         newHud: Fm = !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L344-L346` → after: `L687-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L687-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L687-L704) · [Before (L344-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L344-L346)

```diff
-         t: oh,
-         selectedLanguage: Wh
-       } = (0, kh.D)(), [Th, th] = (0, xh.useState)(!1), fh = (0, Kh.g)(Bh.achShowcase), wh = (0, lh.f)(Bh), Ch = (0, lh.e)(wh.length), ih = (0, lh.b)(Bh);
+         t: bm
+       } = (0, am.A)(), {
+         faces: Vm,
+         items: Dm
+       } = xm, um = mm => ({
+         HudPreviewGhost: (0, Im.A)(mm, Fm).some((mm => Xm.has(mm)))
+       }), Pm = (0, Am.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, Am.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, Am.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, Am.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: bm("hudLayout:previewGameName")
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L348-L363` → after: `L706-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L706-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L706-L714) · [Before (L348-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L348-L363)

```diff
-         className: "PlayerProfileAchievementsBody",
-         children: [Vh.c && (0, Hh.jsx)(Oh.e, {
-           level: (0, Vh.j)(null !== (bh = Bh.achXp) && void 0 !== bh ? bh : 0),
-           totalXp: vh ? Bh.achXp : void 0
-         }), Zh && (0, Hh.jsx)(Yh, {
-           claim: Zh,
-           onClaim: Rh
-         }), (fh.length > 0 || vh) && (0, Hh.jsxs)("div", {
-           className: "PlayerProfileAchievementsPennant",
-           children: [(0, Hh.jsx)(Kh.b, {
-             showcase: fh,
-             showsEmptySlots: vh,
-             onPick: nh
-           }), vh && 0 === fh.length && (0, Hh.jsx)("div", {
-             className: "PlayerProfileAchievementsNote",
-             children: oh("achievements:showcaseHint")
+         className: Ym()("InGameUi HudPreviewInGameUi", {
+           [Zx.b]: Fm
+         }),
+         children: [Fm && (0, Am.jsxs)("div", {
+           className: kx.n,
+           children: [Pm, (0, Am.jsx)(Px, {
+             social: em.featureFlags.useSocialFeatures,
+             hidden: Xm,
+             moved: ym
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L365-L375` → after: `L716-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L716-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L716-L787) · [Before (L365-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L365-L375)

```diff
-         }), wh.length > 0 && (0, Hh.jsx)("div", {
-           className: "PlayerProfileAchievementsSets",
-           children: (Th ? wh : wh.slice(0, Ch)).map((hh => (0, Hh.jsxs)("div", {
-             className: "PlayerProfileAchievementsSet",
-             children: [(0, Hh.jsx)("span", {
-               className: "PlayerProfileAchievementsSetName",
-               children: (0, mh.t)(oh, hh.achScope)
-             }), (0, Hh.jsx)(Xh.e, {
-               value: hh.achUnlocked,
-               target: hh.achTotal,
-               compact: !0
+         }), !Fm && (0, Am.jsx)("div", {
+           className: "InGameHeaderContainer Touchscreen",
+           children: Pm
+         }), (0, Am.jsx)("div", {
+           className: "TopLeftElements",
+           children: (0, Am.jsx)("div", {
+             className: "InGameHeaderAndChat",
+             children: (0, Am.jsxs)("div", {
+               className: Ym()("Chat", {
+                 MinTouchText: Fm
+               }),
+               children: [(0, Am.jsx)("div", {
+                 className: "ChatMessages HideScrollbar",
+                 children: [bm("hudLayout:previewChatLine"), bm("hudLayout:previewChatJoined", {
+                   name: "Arthur"
+                 }), bm("hudLayout:previewChatJoined", {
+ ... (56 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L388-L408` → after: `L790-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L790-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L790-L1029) · [Before (L388-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L388-L408)

```diff
-         }), ih.length > 0 && (0, Hh.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, Hh.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: oh("achievements:latest")
-           }), ih.map(((hh, bh) => {
-             var Bh;
-             return (0, Hh.jsx)(Kh.c, {
-               unlock: hh,
-               onPick: () => {
-                 nh(hh.achKey)
-               }
-             }, null !== (Bh = hh.achKey) && void 0 !== Bh ? Bh : `secret${bh}`)
-           }))]
-         }), (0, Hh.jsx)("button", {
-           type: "button",
- ... (5 more removed lines; see GitHub link above)
+         }), (0, Am.jsx)("div", {
+           className: "HudPreviewCrosshair"
+         }), (0, Am.jsx)("div", {
+           className: "TouchInteractHit HudPreviewInteract",
+           children: (0, Am.jsxs)("div", {
+             className: "TouchInteractKey",
+             ...ex("interact"),
+             children: [(0, Am.jsx)("div", {
+               className: "TouchInteractIcon",
+               children: (0, Am.jsx)(Um.d, {
+                 name: "hand-back-point-up"
+               })
+             }), (0, Am.jsx)("div", {
+               children: bm("hudLayout:previewInteract")
+             })]
+           })
+ ... (224 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L412-L424` → after: `L1033-L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1033-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L1033-L1047) · [Before (L412-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L412-L424)

```diff
-   },
-   42577: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Wh,
-       d: () => Zh,
-       e: () => oh,
-       f: () => Rh,
-       h: () => Oh,
-       l: () => vh
-     });
-     var xh = Bh(42542),
-       Vh = Bh(5052),
-       kh = Bh(5049);
+     var sx = Qm(1391),
+       Gx = Qm(7553),
+       fx = Qm(7569);
+     const hx = "HudPreviewDoc",
+       Ux = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         bagOnly: "TouchHotbarBagOnly",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       Nx = new Set([hx, ...Object.values(Ux), ...Object.values(fx.e)]),
+       wx = new Set(Tm.J.map(gx.H)),
+       Ix = new Set(gx.k),
+       Ex = 'style, link[rel="stylesheet"]';
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L426-L427` → after: `L1049-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1049-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L1049-L1104) · [Before (L426-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L426-L427)

```diff
-     function Oh(hh) {
-       return hh.achRecent.length > 0 || hh.achSets.some((hh => hh.achUnlocked > 0))
+     function Bx(mm, xm, Qm, am) {
+       const Xm = new Map,
+         Om = new Set,
+         nm = new URL(mm.baseURI).origin,
+         gm = xm => {
+           var Qm;
+           if ("LINK" !== xm.nodeName) return !0;
+           const am = null === (Qm = xm.getAttribute("href")) || void 0 === Qm ? void 0 : Qm.trim();
+           if (!am) return !1;
+           try {
+             return new URL(am, mm.baseURI).origin === nm
+           } catch {
+             return !1
+           }
+         };
+       let Ym = null;
+ ... (40 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L430-L432` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1107-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L1107-L1111) · [Before (L430-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L430-L432)

```diff
-     function vh(hh, bh) {
-       var Bh;
-       return bh || (null !== (Bh = hh.achXp) && void 0 !== Bh ? Bh : 0) > 0 || Oh(hh)
+     function px(mm, xm, Qm) {
+       const am = [...mm.documentElement.classList].filter((mm => !Nx.has(mm) && !Ix.has(mm))),
+         Xm = [...xm.documentElement.classList].filter((mm => Ix.has(mm))),
+         Om = [hx, Ux.hotbar, Ux.hasShop, Ux.hasBag, ...Object.values(fx.e)];
+       "above" === Qm ? Om.push(Ux.keysAbove) : "bagOnly" === Qm && Om.push(Ux.bagOnly), xm.documentElement.className = [...am, ...Om, ...Xm].join(" ")
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L435-L451` → after: `L1116-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1116-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L1116-L1133) · [Before (L435-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L435-L451)

```diff
-     function Zh(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh.e;
-       const Oh = [],
-         vh = [];
-       let Zh = 0;
-       for (const xh of hh) {
-         const hh = Bh.getDefinition(xh);
-         hh && Bh.givesClaimAt(xh, bh) && (Bh.isClaimableIn(xh, []) ? (Oh.push(xh), Zh += (0, Vh.mb)(hh)) : vh.push((0, kh.q)(xh).scope))
-       }
-       if (0 === Oh.length && 0 === vh.length) return null;
-       const Rh = new Set(vh);
-       return {
-         keys: Oh,
-         xp: Zh,
-         inGames: vh.length,
-         inGameScope: 1 === Rh.size ? [...Rh][0] : null
- ... (1 more removed lines; see GitHub link above)
+     function ix(mm, xm, Qm, am, Xm) {
+       let Om = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const nm = (0, Tm.M)(Qm, am, "joystick"),
+         gm = (0, gx.J)((0, gx.$)(Qm, am, Xm), am),
+         Ym = gm.classes.filter((mm => !wx.has(mm))),
+         cm = xm.documentElement,
+         Km = Qm.hudLayouts[am].hudSafe,
+         ym = (0, gx.Q)(Km, window.innerWidth, window.innerHeight, Wx(), Km ? (0, gx.bb)(xm) : 0);
+       (0, gx.cb)({
+         ...gm,
+         classes: Ym
+       }, {
+         vars: cm,
+         safe: cm,
+         classes: cm
+       }), cm.style.setProperty("--preview-joystick-shift-left", `${ym[3]}px`), cm.style.setProperty("--preview-joystick-shift-bottom", `${ym[2]}px`), cm.style.setProperty("--preview-joystick-scale", String(nm[2])), (0, Gx.e)(cm, xm, Qm, am, Om);
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L454-L455` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L1136-L1137) · [Before (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L454-L455)

```diff
-     function Rh(hh) {
-       return hh.achSets.filter((hh => hh.achScope !== Vh.qb && hh.achUnlocked > 0)).sort(((hh, bh) => bh.achUnlocked - hh.achUnlocked || bh.achUnlocked / bh.achTotal - hh.achUnlocked / hh.achTotal))
+     function Wx() {
+       return (0, gx.X)(ym.e.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L460` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L1141) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L460)

```diff
-       return hh > nh + 1 ? nh : hh
+       return (0, gx.A)(Wx(), (0, gx.bb)(mm))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L463-L464` → after: `L1144-L2985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L1144-L2985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L1144-L2985) · [Before (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L463-L464)

```diff
-     function Wh(hh) {
-       return hh.achRecent.filter((bh => null === bh.achKey || !hh.achShowcase.includes(bh.achKey)))
+     function qx(mm, xm, Qm) {
+       const am = mm.documentElement.style,
+         Xm = (0, gx.U)(xm),
+         Om = am.getPropertyValue(Xm);
+       try {
+         return Qm((mm => {
+           am.setProperty(Xm, String(mm))
+         }))
+       } finally {
+         "" === Om ? am.removeProperty(Xm) : am.setProperty(Xm, Om)
+       }
+     }
+ 
+     function zx(mm, xm) {
+       const [Qm, am] = qx(mm, "hotbar", (xm => {
+         const Qm = Qm => {
+ ... (1826 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L488-L495` → after: `L2990-L2993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR2990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L2990-L2993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L2990-L2993) · [Before (L488-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L488-L495)

```diff
-         tabs: bh,
-         value: Bh,
-         onChange: xh,
-         ariaLabel: Xh,
-         reselectable: Kh,
-         rowRef: mh,
-         swipeable: wh = !1,
-         dropdown: lh = !1
+         noaAction: xm,
+         forceUpdate: Qm,
+         clashesWith: gm,
+         showPadGlyph: ym
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L497-L523` → after: `L2995-L3143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR2995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L2995-L3143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L2995-L3143) · [Before (L497-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L497-L523)

```diff
-       const Ch = (0, kh.useRef)(null),
-         ih = null !== mh && void 0 !== mh ? mh : Ch,
-         {
-           tabs: Yh,
-           body: Qh,
-           pageTabs: Lh
-         } = (0, kh.useContext)(Zh.f);
-       (0, Rh.f)(Qh, wh && null !== Yh, (hh => {
-         const Vh = bh.findIndex((hh => hh.value === Bh)),
-           kh = bh[Vh + hh];
-         void 0 !== kh && xh(kh.value)
-       }));
-       const ph = (0, Hh.k)(Wh.s),
-         dh = bh.length > 1 && (ph || lh || Lh),
-         Ih = Lh && bh.length < 2;
-       if ((0, Th.e)(ih, {
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: em
+       } = (0, am.A)(), Fm = (0, um.d)(xm), [bm, Vm] = (0, Xm.useState)(!1), [Pm, tm] = (0, Xm.useState)("controls:clickToEnterNewBinding"), [Jm, Zm] = (0, Xm.useState)(null), [km, om] = (0, Xm.useState)(null), Sm = (0, Xm.useRef)(null);
+       (0, Xm.useEffect)((() => {
+         bm && Sm.current && Sm.current.focus()
+       }), [bm]);
+       const Tm = Om.t[xm].filter((mm => nm.l[mm]));
+       let rm = null;
+       const dm = [],
+         sm = gm.flatMap((mm => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = Om.f.find((xm => xm.id === mm))) || void 0 === Qm ? void 0 : Qm.actions) && void 0 !== xm ? xm : []
+         }));
+       for (const am of sm) {
+         if (am === xm) continue;
+         const mm = Om.t[am];
+ ... (133 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L525-L528` → after: `L3145-L3146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3145-L3146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3145-L3146) · [Before (L525-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L525-L528)

```diff
-             className: "MenuBarTabIcon",
-             children: (0, fh.jsx)(vh.c, {
-               icon: hh.icon
-             })
+             className: "FeaturedSettingsEntryTitle",
+             children: am
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L530-L531` → after: `L3148-L3149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3148-L3149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3148-L3149) · [Before (L530-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L530-L531)

```diff
-             className: "MenuBarTabLabel",
-             children: hh.label
+             className: "FeaturedSettingsEntrySub",
+             children: nm
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L533-L556` → after: `L3151-L3153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3151-L3153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3151-L3153) · [Before (L533-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L533-L556)

```diff
-         }),
-         ariaLabel: hh.label
-       })));
-       return (0, Oh.createPortal)((0, fh.jsxs)("div", {
-         ref: ih,
-         className: Vh()({
-           MenuBarTabsDropdown: dh,
-           MenuBarTabs: !dh
-         }),
-         children: [dh && (0, fh.jsx)(nh.e, {
-           options: Jh,
-           value: Bh,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: hh => {
-             xh(hh.value)
- ... (8 more removed lines; see GitHub link above)
+         }), (0, Om.jsx)("span", {
+           className: "FeaturedSettingsEntryChevron",
+           children: "\u25be"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L558-L559` → after: `L3155-L3156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3155-L3156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3155-L3156) · [Before (L558-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L558-L559)

```diff
-       }), Yh)
-     }
+       })
+     }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L561` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3158) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L561)

```diff
-   39563: (hh, bh, Bh) => {
+   13706: (mm, xm, Qm) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L563` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3160) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L563)

```diff
-       e: () => Vh
+       b: () => nm
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L565` → after: `L3162-L3164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3162-L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3162-L3164) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L565)

```diff
-     var xh = Bh(52);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(1375);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L569-L586` → after: `L3168-L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3168-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3168-L3218) · [Before (L569-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L569-L586)

```diff
-         attached: bh = !0,
-         onWheel: Bh
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Vh = (0, xh.useRef)(Bh);
-       Vh.current = Bh, (0, xh.useEffect)((() => {
-         if (!bh) return;
-         const Bh = hh.current;
- 
-         function xh(hh) {
-           var bh;
-           null === (bh = Vh.current) || void 0 === bh || bh.call(Vh), Math.abs(hh.deltaY) <= Math.abs(hh.deltaX) || Bh.scrollWidth <= Bh.clientWidth || (hh.preventDefault(), Bh.scrollLeft += hh.deltaY)
-         }
-         return Bh.addEventListener("wheel", xh, {
-           passive: !1
-         }), () => {
-           Bh.removeEventListener("wheel", xh)
- ... (2 more removed lines; see GitHub link above)
+         label: xm,
+         value: Qm,
+         swatches: am,
+         customLabel: nm,
+         onChange: gm
+       } = mm;
+       const Ym = !am.some((mm => mm.colour === Qm));
+       return (0, Om.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, Om.jsx)("div", {
+           className: "SliderText",
+           children: xm
+         }), (0, Om.jsxs)("div", {
+           className: "SettingsSwatches",
+           role: "radiogroup",
+           "aria-label": xm,
+ ... (35 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L589` → after: `L3221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3221) · [Before (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L589)

```diff
-   39551: (hh, bh, Bh) => {
+   11133: (mm, xm, Qm) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L593-L594` → after: `L3224-L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3224-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3224-L3226) · [Before (L593-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L593-L594)

```diff
-       f: () => kh,
-       j: () => Zh
+       g: () => km,
+       h: () => Pm,
+       l: () => Zm
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L596-L602` → after: `L3228-L3261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3228-L3261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3228-L3261) · [Before (L596-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L596-L602)

```diff
-     var xh = Bh(52),
-       Vh = Bh(66);
-     const kh = (0, xh.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
+     var am = Qm(54),
+       Xm = Qm(11136),
+       Om = Qm(7469),
+       nm = Qm(1809),
+       gm = Qm(5911),
+       Ym = Qm(1349),
+       cm = Qm.n(Ym),
+       Km = Qm(16),
+       ym = Qm(2162),
+       em = Qm(1805),
+       Fm = Qm(2403),
+       bm = Qm(11124),
+       Vm = Qm(11161),
+       Dm = Qm(1375);
+ 
+     function um(mm) {
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L604-L608` → after: `L3263-L3288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3263-L3288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3263-L3288) · [Before (L604-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L604-L608)

```diff
-         pageTabs: !1
-       }),
-       Oh = (0, xh.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
+         children: [(0, Dm.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, Dm.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, Dm.jsx)(Om.c, {
+               className: "SettingsCheckbox",
+               checked: am,
+               disabled: Ym,
+               onChange: () => {}
+             })
+           }), (0, Dm.jsxs)("div", {
+             className: "CheckboxText",
+             children: [xm, Xm && (0, Dm.jsx)("span", {
+               onClick: mm => mm.stopPropagation(),
+               children: (0, Dm.jsx)(nm.c, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (10 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L612` → after: `L3292-L3309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3292-L3309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3292-L3309) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L612)

```diff
-         children: bh
+         name: xm,
+         onChange: Qm,
+         min: Xm,
+         max: Om,
+         step: gm,
+         initValue: Ym,
+         circleInfoText: Km,
+         format: ym,
+         formatLabel: em = ym,
+         className: Fm,
+         padStep: bm,
+         disabled: Vm = !1,
+         selectableMax: um,
+         cappedNote: Pm,
+         cappedNoteOnPush: tm = !1,
+         note: Jm,
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L614-L615` → after: `L3311-L3362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3311-L3362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3311-L3362) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L614-L615)

```diff
-       const Bh = (0, xh.useContext)(kh).page;
-       return null === Bh ? null : (0, Vh.createPortal)(bh, Bh)
+       const [om, Sm] = (0, am.useState)(Ym), Tm = (0, am.useRef)(Ym), [rm, dm] = (0, am.useState)(!1);
+       (0, am.useEffect)((() => {
+         Ym !== Tm.current && dm(!1), Tm.current = Ym, Sm(Ym)
+       }), [Ym]), (0, am.useEffect)((() => {
+         dm(!1)
+       }), [um]);
+       const sm = void 0 !== um && um < Om,
+         Gm = sm ? {
+           "--slider-selectable": (um - Xm) / (Om - Xm)
+         } : void 0,
+         fm = sm && Pm && (!tm || rm) ? Pm : Jm,
+         hm = (0, Dm.jsxs)("div", {
+           className: "SliderText",
+           children: [`${xm}: ${em?em(om):om}`, Km && (0, Dm.jsx)(nm.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Km
+ ... (36 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L619-L624` → after: `L3367-L3368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3367-L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3367-L3368) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L619-L624)

```diff
-       const bh = (0, xh.useContext)(Oh);
-       (0, xh.useLayoutEffect)((() => {
-         if (hh) return bh((hh => hh + 1)), () => {
-           bh((hh => hh - 1))
-         }
-       }), [hh, bh])
+       var xm;
+       return (null !== (xm = String(mm).split(".")[1]) && void 0 !== xm ? xm : "").length
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L636` → after: `L3373-L3388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3373-L3388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3373-L3388) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L636)

```diff
-         icon: bh
+         value: xm,
+         min: Qm,
+         max: Om,
+         step: nm,
+         onChange: gm,
+         orientation: Ym,
+         reverse: cm,
+         setIsChanging: Km,
+         tooltip: ym,
+         labels: em,
+         handleLabel: Fm,
+         format: um,
+         onChangeStart: Pm,
+         onChangeComplete: Am,
+         padStep: Zm,
+         disabled: km = !1
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L638-L660` → after: `L3390-L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3390-L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3390-L3407) · [Before (L638-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L638-L660)

```diff
-       return "string" === typeof bh ? (0, Vh.jsx)(xh.b, {
-         name: bh
-       }) : (0, Vh.jsx)(bh, {})
-     }
-   },
-   10981: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => kh,
-       f: () => oh
-     });
-     var xh = Bh(52);
-     const Vh = "data-tab-swipe-ignore",
-       kh = {
-         [Vh]: ""
-       },
-       Oh = 60,
- ... (7 more removed lines; see GitHub link above)
+       const om = (0, am.useRef)(null),
+         Sm = (0, am.useRef)(null);
+       (0, am.useLayoutEffect)((() => {
+         var mm, xm, Qm;
+         const am = null !== (mm = null === (xm = om.current) || void 0 === xm ? void 0 : xm.querySelector(".rangeslider")) && void 0 !== mm ? mm : null;
+         null === am || void 0 === am || am.setAttribute("data-pad-slider", ""), null === am || void 0 === am || am.setAttribute("data-pad-focusable", ""), null === am || void 0 === am || null === (Qm = am.querySelector(".rangeslider__handle")) || void 0 === Qm || Qm.setAttribute( … [truncated]
+       }), []), (0, am.useLayoutEffect)((() => {
+         var mm, xm;
+         km ? null === (mm = Sm.current) || void 0 === mm || mm.setAttribute("aria-disabled", "true") : null === (xm = Sm.current) || void 0 === xm || xm.removeAttribute("aria-disabled")
+       }), [km]);
+       const Tm = Math.max(Jm(nm), Jm(Qm)),
+         rm = mm => {
+           if (mm >= Om) return Om;
+           if (mm <= Qm) return Qm;
+           const xm = Number((Math.round((mm - Qm) / nm) * nm + Qm).toFixed(Tm));
+           return Math.min(Om, Math.max(Qm, xm))
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L663-L664` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3410) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L663-L664)

```diff
-         if (!bh || null === Bh) return;
-         let xh = null;
+         if (!mm) return;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L666-L673` → after: `L3412-L3428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3412-L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3412-L3428) · [Before (L666-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L666-L673)

```diff
-             xh = null;
-             const bh = hh.touches[0];
-             1 !== hh.touches.length || !(hh.target instanceof Element) || bh.clientX < Rh || bh.clientX > window.innerWidth - Rh || null !== hh.target.closest(nh) || (xh = {
-               x: bh.clientX,
-               y: bh.clientY,
-               time: hh.timeStamp,
-               target: hh.target
-             })
+           var xm;
+           tm.has(mm.key) && (null === (xm = dm.current) || void 0 === xm || xm.call(dm))
+         };
+         return mm.addEventListener("keyup", xm), () => {
+           mm.removeEventListener("keyup", xm)
+         }
+       }), []);
+       const sm = (0, am.useRef)(null),
+         Gm = (0, am.useRef)((() => {}));
+       Gm.current = () => {
+         null === Km || void 0 === Km || Km(!1), null === Am || void 0 === Am || Am()
+       }, (0, am.useLayoutEffect)((() => {
+         const mm = sm.current,
+           xm = om.current;
+         let Qm = !1;
+         const am = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L676-L687` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3431) · [Before (L676-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L676-L687)

```diff
-             const bh = xh;
-             if (xh = null, null === bh || hh.touches.length > 0 || hh.timeStamp - bh.time > Zh) return;
-             const kh = hh.changedTouches[0],
-               Rh = kh.clientX - bh.x,
-               nh = kh.clientY - bh.y;
-             Math.abs(Rh) >= Oh && Math.abs(Rh) >= vh * Math.abs(nh) && ! function(hh, bh) {
-               for (let Bh = hh; null !== Bh && Bh !== bh; Bh = Bh.parentElement)
-                 if (Bh.scrollWidth > Bh.clientWidth + 1) {
-                   const hh = getComputedStyle(Bh).overflowX;
-                   if ("auto" === hh || "scroll" === hh) return !0
-                 } return !1
-             }(bh.target, Bh) && Vh.current(Rh < 0 ? 1 : -1)
+             Qm = Array.from(mm.touches).some((mm => mm.target instanceof Node && xm.contains(mm.target))), "touchcancel" !== mm.type || Qm || am()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L690` → after: `L3434-L3437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3434-L3437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3434-L3437) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L690)

```diff
-             xh = null
+             Qm || document.hasFocus() || am()
+           },
+           nm = mm => {
+             Qm || mm.buttons !== 1 << [0, 2, 1][mm.button] || am()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L692-L699` → after: `L3439-L3457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3439-L3457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3439-L3457) · [Before (L692-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L692-L699)

```diff
-         return Bh.addEventListener("touchstart", kh, {
-           passive: !0
-         }), Bh.addEventListener("touchend", oh, {
-           passive: !0
-         }), Bh.addEventListener("touchcancel", Wh, {
-           passive: !0
-         }), () => {
-           Bh.removeEventListener("touchstart", kh), Bh.removeEventListener("touchend", oh), Bh.removeEventListener("touchcancel", Wh)
+         return xm.addEventListener("touchstart", Xm, !0), xm.addEventListener("touchend", Xm, !0), xm.addEventListener("touchcancel", Xm, !0), window.addEventListener("blur", Om), document.addEventListener("mousedown", nm, !0), () => {
+           xm.removeEventListener("touchstart", Xm, !0), xm.removeEventListener("touchend", Xm, !0), xm.removeEventListener("touchcancel", Xm, !0), window.removeEventListener("blur", Om), document.removeEventListener("mousedown", nm, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const fm = (0, am.useRef)(!1);
+       return (0, bm.f)(Sm, {
+         adjust: mm => {
+           if (km) return;
+           const am = null !== Zm && void 0 !== Zm ? Zm : Math.max(nm, Math.round((Om - Qm) / 20 / nm) * nm),
+             Xm = rm(xm + mm * am * (cm ? -1 : 1));
+           Xm !== xm && (null === Pm || void 0 === Pm || Pm(), gm(Xm), null === Am || void 0 === Am || Am())
+         },
+         setFraction: mm => {
+           if (km) return;
+           const am = rm(Qm + (cm ? 1 - mm : mm) * (Om - Qm));
+           am !== xm && (fm.current || (fm.current = !0, null === Pm || void 0 === Pm || Pm()), gm(am))
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L701` → after: `L3459-L3533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3459-L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3459-L3533) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L701)

```diff
-       }), [hh, bh])
+       }), (0, Dm.jsx)("div", {
+         ref: om,
+         style: {
+           display: "contents"
+         },
+         ...Vm.c,
+         children: (0, Dm.jsx)(Xm.b, {
+           ref: sm,
+           value: xm,
+           min: Qm,
+           max: Om,
+           step: nm,
+           onChange: (mm, xm) => {
+             if ("keydown" !== xm.type) {
+               if ("mousemove" === xm.type && 0 === xm.buttons) return void sm.current.handleEnd();
+               if (sm.current.state.limit <= 0) return
+ ... (59 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L704` → after: `L3536-L3618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3536-L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3536-L3618) · [Before (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L704)

```diff
-   13667: (hh, bh, Bh) => {
+   13436: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => um,
+       e: () => Dm,
+       i: () => Km,
+       j: () => Pm,
+       m: () => tm,
+       o: () => em
+     });
+     var am = Qm(2282),
+       Xm = Qm(1557);
+     const Om = mm => mm >= 56320 && mm <= 57343,
+       nm = mm => mm >= 55296 && mm <= 56319,
+       gm = (mm, xm) => xm >= 2 && Om(mm.charCodeAt(xm - 1)) && nm(mm.charCodeAt(xm - 2)) ? xm - 2 : Math.max(0, xm - 1),
+       Ym = (mm, xm) => {
+         let Qm;
+ ... (67 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L707` → after: `L3621-L3624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3621-L3624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3621-L3624) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L707)

```diff
-       d: () => Zh
+       c: () => Om,
+       d: () => nm,
+       g: () => Xm,
+       h: () => gm
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L709-L716` → after: `L3626-L3730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3626-L3730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3626-L3730) · [Before (L709-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L709-L716)

```diff
-     var xh = Bh(19),
-       Vh = Bh(1748),
-       kh = Bh(87);
-     const Oh = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+     var am = Qm(2733);
+     const Xm = "controllerPadShopOpen",
+       Om = mm => am.q.includes(mm),
+       nm = mm => Object.values(mm).some((mm => !1 !== mm.canBuy && !mm.isRewardedAd)),
+       gm = (mm, xm, Qm) => {
+         var am, Xm, nm, gm;
+         const Ym = mm.filter((mm => !Om(mm))),
+           cm = null !== xm && mm.includes(xm) ? xm : null;
+         return null !== cm && !Om(cm) && Qm(cm) ? cm : null !== (am = null !== (Xm = null !== (nm = null !== (gm = Ym.find(Qm)) && void 0 !== gm ? gm : Ym[0]) && void 0 !== nm ? nm : cm) && void 0 !== Xm ? Xm : mm[0]) && void 0 !== am ? am : null
+       },
+       Ym = mm => mm.userInput || mm.isRewardedAd || "boolean" === typeof mm.isSelected ? null : JSON.stringify([mm.image, mm.cost, mm.currency, mm.amount, mm.customTitle, mm.buyButtonText, mm.description, mm.canBuy])
+   },
+   13678: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => cm,
+       e: () => Km
+ ... (89 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L718-L721` → after: `L3732-L3780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3732-L3780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3732-L3780) · [Before (L718-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L718-L721)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       Dm = function(mm, xm, Qm) {
+         let {
+           leaveBelow: am = null,
+           enterBelow: Xm = null
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         if (mm !== xm) {
+           if (null !== mm && void 0 !== mm && mm.isConnected) {
+             const Xm = {
+               ...ym(Qm, 0, 0),
+               relatedTarget: xm
+             };
+             em(mm, new PointerEvent("pointerout", Xm)), em(mm, new MouseEvent("mouseout", Xm));
+             const Om = mm => !!xm && mm.contains(xm) || !!am && mm.contains(am);
+             for (let xm = mm; xm && !Om(xm); xm = xm.parentElement) em(xm, new PointerEvent("pointerleave", {
+               ...Xm,
+               bubbles: !1
+ ... (33 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L723-L726` → after: `L3782-L3787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3782-L3787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3782-L3787) · [Before (L723-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L723-L726)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       tm = ".Dropdown-root.is-open",
+       Jm = mm => {
+         const xm = mm.querySelector(".Dropdown-control");
+         return (0, Ym.g)((() => {
+           Pm(xm)
+         })), xm
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L728-L731` → after: `L3789-L3792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3789-L3792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3789-L3792) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L728-L731)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       Am = mm => {
+         var xm;
+         const Qm = null !== (xm = mm.closest(tm)) && void 0 !== xm ? xm : mm.querySelector(tm);
+         return Qm ? Jm(Qm) : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L733-L736` → after: `L3794-L3795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3794-L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3794-L3795) · [Before (L733-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L733-L736)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       Zm = mm => {
+         for (const xm of document.querySelectorAll(tm)) xm.contains(mm) || Jm(xm)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L738-L741` → after: `L3797-L3800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3797-L3800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3797-L3800) · [Before (L738-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L738-L741)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       km = mm => null !== mm.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       om = mm => {
+         const xm = mm ? document.elementFromPoint(mm.x, mm.y) : null;
+         return !(null === xm || void 0 === xm || !xm.closest("[data-pad-repeat]"))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L743-L746` → after: `L3802-L3804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3802-L3804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3802-L3804) · [Before (L743-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L743-L746)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       Sm = mm => {
+         var xm;
+         return null !== (xm = [...mm.querySelectorAll("[data-pad-back]")].find(gm.q)) && void 0 !== xm ? xm : null
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L748-L751` → after: `L3806-L3808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3806-L3808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3806-L3808) · [Before (L748-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L748-L751)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       Tm = mm => {
+         const xm = Sm(mm);
+         return !!xm && (Pm(xm), !0)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L753-L756` → after: `L3810-L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3810-L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3810-L3812) · [Before (L753-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L753-L756)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       rm = mm => {
+         var xm, Qm, am, Xm;
+         return null !== (xm = null !== (Qm = null !== (am = mm.getAttribute("data-pad-key")) && void 0 !== am ? am : mm.getAttribute("href")) && void 0 !== Qm ? Qm : null === (Xm = mm.querySelector("a[href]")) || void 0 === Xm ? void 0 : Xm.getAttribute("href")) && void 0 !== xm  … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L758` → after: `L3814-L3851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3814-L3851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3814-L3851) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L758)

```diff
-     };
+   },
+   11124: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om,
+       f: () => nm
+     });
+     var am = Qm(54);
+     const Xm = new WeakMap,
+       Om = mm => {
+         var xm;
+         const Qm = mm.closest("[data-pad-slider]");
+         return Qm && null !== (xm = Xm.get(Qm)) && void 0 !== xm ? xm : null
+       },
+       nm = (mm, xm) => {
+         const Qm = (0, am.useRef)(xm);
+         Qm.current = xm, (0, am.useEffect)((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L761` → after: `L3854-L3858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3854-L3858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3854-L3858) · [Before (L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L761)

```diff
-       return (0, kh.isMobile)() && "function" === typeof navigator.vibrate
+       am = performance.now()
+     }
+ 
+     function Om() {
+       return am
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L784` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3861) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L784)

```diff
-   39936: (hh, bh, Bh) => {
+   13691: (mm, xm, Qm) => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L786` → after: `L3863-L3866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3863-L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3863-L3866) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L786)

```diff
-       c: () => xh
+       d: () => Xm,
+       g: () => nm,
+       i: () => gm,
+       k: () => Ym
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L788` → after: `L3868-L3882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR3868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L3868-L3882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L3868-L3882) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L788)

```diff
-     const xh = 10
+     var am = Qm(23);
+     const Xm = "touchSprintChanged";
+     let Om = !0;
+ 
+     function nm() {
+       return Om
+     }
+ 
+     function gm(mm) {
+       mm !== Om && (Om = mm, am.k.LK(Xm, mm))
+     }
+ 
+     function Ym(mm, xm) {
+       return null !== mm && null !== xm && mm > xm
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/214.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/214.js#L2)

```diff
- export const ids = [214];
+ export const ids = [214, 298];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L4-L12` → after: `L4-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L4-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/214.js#L4-L788) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/214.js#L4-L12)

```diff
-   10988: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       encodeBinaryMessageWithMetricsCookies: () => Vh
-     });
-     var xh = Bh(4104);
- 
-     function Vh(hh) {
-       return xh.j.toBuffer(hh)
-     }
+   42408: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Dm,
+       h: () => Fm,
+       l: () => Vm
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(5261),
+       nm = Qm(42432),
+       gm = Qm(42465),
+       Ym = Qm(1469),
+       cm = Qm(42416),
+       Km = Qm(42456),
+       ym = Qm(1375);
+ 
+ ... (769 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/215.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/215.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166)

#### 1. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/215.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/215.js#L4-L8)

```diff
-   11010: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       BloxdDiscordSDK: () => fh,
-       DiscordLoginCancelledError: () => th,
-       discordPopupTimeoutMs: () => Hh
+   11170: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       encodeBinaryMessageWithMetricsCookies: () => Xm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/215.js#L8) · [Before (L10-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/215.js#L10-L141)

```diff
-     var xh = Bh(395),
-       Vh = Bh(741),
-       kh = Bh(1391),
-       Oh = Bh(1403),
-       vh = Bh.n(Oh),
-       Zh = Bh(1473),
-       Rh = Bh(34),
-       nh = Bh(419),
-       oh = Bh(2536),
-       Wh = Bh(1804),
-       Th = Bh(1480);
-     const Hh = 6e5;
-     class th extends Error {
-       constructor() {
-         super(...arguments), this.name = kh.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var am = Qm(4226);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/215.js#L11) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/215.js#L144)

```diff
-       return hh instanceof xh.d && 435 === hh.httpCode && !(0, oh.e)(hh)
+       return am.k.toBuffer(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/216.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/216.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800)

#### 1. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/216.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/216.js#L4-L7)

```diff
-   11026: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => vh,
-       i: () => Zh
+   11192: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       BloxdDiscordSDK: () => Dm,
+       DiscordLoginCancelledError: () => Vm,
+       discordPopupTimeoutMs: () => bm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L9-L15` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L10-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/216.js#L10-L140) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/216.js#L9-L15)

```diff
-     var xh = Bh(1772),
-       Vh = Bh(87);
-     const kh = "AW-16469618203",
-       Oh = !(0, Vh.isMobileApp)() && !xh.c;
- 
-     function vh() {
-       Oh && window.gtag("config", kh)
+     var am = Qm(433),
+       Xm = Qm(720),
+       Om = Qm(1397),
+       nm = Qm(1416),
+       gm = Qm.n(nm),
+       Ym = Qm(1485),
+       cm = Qm(32),
+       Km = Qm(447),
+       ym = Qm(2581),
+       em = Qm(1805),
+       Fm = Qm(1490);
+     const bm = 6e5;
+     class Vm extends Error {
+       constructor() {
+         super(...arguments), this.name = Om.discordLoginCancelledErrorName
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L18-L193` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/216.js#L143-L144) · [Before (L18-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/216.js#L18-L193)

```diff
-     function Zh() {
-       Oh && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${kh}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   11019: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       BloxdFirebaseSdk: () => Th
-     });
-     var xh = Bh(1167),
-       Vh = Bh(6229),
-       kh = Bh(11026),
-       Oh = Bh(93),
-       vh = Bh(87),
-       Zh = Bh(2280),
- ... (160 more removed lines; see GitHub link above)
+     function um(mm) {
+       return mm instanceof am.d && 435 === mm.httpCode && !(0, ym.c)(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/217.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/217.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L4-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L4-L24) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L4)

```diff
-   11030: (hh, bh, Bh) => {
+   11204: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       h: () => Ym
+     });
+     var am = Qm(1770),
+       Xm = Qm(89);
+     const Om = "AW-16469618203",
+       nm = !(0, Xm.isMobileApp)() && !am.b;
+ 
+     function gm() {
+       nm && window.gtag("config", Om)
+     }
+ 
+     function Ym() {
+       nm && (window.gtag ? window.gtag("event", "conversion", {
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L6` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L26) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => ih
+       BloxdFirebaseSdk: () => Fm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L18` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L28-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L28-L34) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L8-L18)

```diff
-     var xh = Bh(11038),
-       Vh = Bh(741),
-       kh = Bh(419),
-       Oh = Bh(2374),
-       vh = Bh(1748),
-       Zh = Bh(19),
-       Rh = Bh(1480),
-       nh = Bh(104),
-       oh = Bh(1467),
-       Wh = Bh(1514),
-       Th = Bh(3138);
+     var am = Qm(1165),
+       Xm = Qm(6423),
+       Om = Qm(11204),
+       nm = Qm(102),
+       gm = Qm(89),
+       Ym = Qm(2345),
+       cm = Qm(2929);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L20-L92` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L36-L44) · [Before (L20-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L20-L92)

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
+     var ym = Qm(2469),
+       em = Qm(2358);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L94-L102` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L46-L47) · [Before (L94-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L94-L102)

```diff
-       constructor(hh, bh, Bh) {
-         this.fetchCount = hh, this.subscribeToCount = bh, this.onChange = Bh, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((hh => {
-           this.set(hh)
-         })).catch((hh => {
-           console.error("Failed to follow the Discord Activity's participants:", hh)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L104-L105` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L49) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L104-L105)

```diff
-           const hh = await this.fetchCount();
-           null === this.count && (this.count = hh)
+           return await Fm.setupInternal()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L107` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L51) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", hh)
+           return console.error("Failed to setup Firebase SDK:", mm), null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L110-L133` → after: `L54-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L54-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L54-L109) · [Before (L110-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(hh) {
-         hh !== this.count && (this.count = hh, this.onChange())
-       }
-     }
-     var mh = Bh(2543);
-     class wh {
-       constructor(hh) {
-         this.discordSdk = hh
-       }
-       async getSkus() {
-         const {
-           skus: hh
-         } = await (0, mh.e)("getSkus", this.discordSdk.commands.getSkus()), bh = Wh.f.get().getCurrentLanguageCode();
- ... (8 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const mm = await Promise.all([Qm.e(345), Qm.e(344)]).then((() => Qm(44322))),
+           xm = await Promise.all([Qm.e(345), Qm.e(346)]).then((() => Qm(44352))),
+           bm = await Promise.all([Qm.e(345), Qm.e(347)]).then((() => Qm(44361))),
+           Vm = mm.initializeApp({
+             ...Km,
+             measurementId: Xm.bloxdGa4MeasurementId
+           });
+         (0, Xm.setUpGtag)(), window.gtag("config", Xm.bloxdGa4MeasurementId), (0, Xm.markBloxdGa4Configured)(), (0, Om.d)();
+         const Dm = xm.getAnalytics(Vm),
+           um = {
+             portal: nm.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         xm.setUserProperties(Dm, um);
+         const Pm = bm.initializeAuth(Vm, {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L152-L155` → after: `L112-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L112-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L112-L138) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L152-L155)

```diff
-         return await (0, mh.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", bh)), () => {
-           (0, mh.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", bh)).catch((hh => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", hh)
-           }))
+         class Tm extends Fm {
+           setUserProperties(mm) {
+             xm.setUserProperties(Dm, mm)
+           }
+           onIdTokenChanged(mm) {
+             bm.onIdTokenChanged(Pm, mm)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(mm) {
+             var xm;
+             const Qm = await bm.signInWithPopup(Pm, Zm[mm]);
+             return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.user) && void 0 !== xm ? xm : null
+           }
+           async getCurrentUser(mm) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L157-L202` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L140-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L140-L146) · [Before (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L157-L202)

```diff
-       }
-     }
-     var lh = function(hh) {
-         return hh.APPLICATION_COMMANDS = "applications.commands", hh.IDENTIFY = "identify", hh.GUILDS = "guilds", hh.READ_DM_CHANNELS = "dm_channels.read", hh.WRITE_ACTIVITIES = "rpc.activities.write", hh
-       }(lh || {}),
-       Ch = function(hh) {
-         return hh[hh.PLAYING = 0] = "PLAYING", hh
-       }(Ch || {});
-     class ih {
-       constructor(hh) {
-         this.discordSdk = hh, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Kh((async () => {
-           const {
-             participants: hh
-           } = await (0, mh.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return hh.length
-         }), (hh => (0, mh.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (bh => {
- ... (30 more removed lines; see GitHub link above)
+         async function rm(mm, xm) {
+           const Qm = await Ym.appBridge.request(`${mm}.${xm}`, {});
+           if (null === Qm) return null;
+           const am = "google" === mm ? bm.GoogleAuthProvider.credential(Qm.idToken) : Jm.credential({
+             idToken: Qm.idToken
+           });
+           return (await bm.signInWithCredential(Pm, am)).user
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L204-L242` → after: `L148-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L148-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L148-L165) · [Before (L204-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(hh) {
-         const bh = ++this.activityUpdateId,
-           {
-             primary: Bh,
-             secondary: xh
-           } = "homePage" === hh ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await fh();
-         var Vh, kh;
-         bh === this.activityUpdateId && (this.presence = {
-           details: Bh,
-           state: xh,
-           partyCap: (Vh = "homePage" === hh, kh = (0, vh.h)((0, vh.c)()), Vh || kh ? Xh.e : null)
-         }, await this.sendPresence())
- ... (23 more removed lines; see GitHub link above)
+         class dm extends Fm {
+           setUserProperties(mm) {
+             xm.setUserProperties(Dm, mm)
+           }
+           onIdTokenChanged(mm) {
+             bm.onIdTokenChanged(Pm, mm)
+           }
+           canSignIn(mm) {
+             return null !== (0, cm.c)(mm)
+           }
+           async signInWithPopup(mm) {
+             const xm = (0, cm.c)(mm);
+             if (null === xm) return console.warn(`The app can't sign in with ${mm}; check canSignIn first`), null;
+             try {
+               return await rm(xm, "signIn")
+             } catch (Qm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L245-L253` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L168-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L168-L190) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L245-L253)

```diff
-         })).catch((bh => {
-           console.error(`Failed to update Discord activity rich presence with description="${hh}":`, bh)
-         }))
-       }
-       async invite(hh, bh) {
-         try {
-           return await (0, mh.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (xh) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", xh)
+           async getCurrentUser(mm) {
+             const xm = await km(mm);
+             if (null !== xm) return xm;
+             const Qm = (0, cm.c)(mm);
+             if (null === Qm) return null;
+             try {
+               return await rm(Qm, "getCurrentUser")
+             } catch (am) {
+               return console.error(`Failed to get the current ${mm} user from the app:`, am), null
+             }
+           }
+           rememberCurrentUser() {
+             return Sm()
+           }
+           async getCurrentUserEmail(mm) {
+             return await om(mm)
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L255-L394` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/217.js#L192) · [Before (L255-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/217.js#L255-L394)

```diff
-         const {
-           success: Bh
-         } = await (0, mh.e)("shareLink", this.discordSdk.commands.shareLink({
-           message: bh,
-           custom_id: null !== hh && void 0 !== hh ? hh : void 0
-         }));
-         return Bh ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: hh,
-           guildId: bh
-         } = this.getCurrentChannelAndGuild();
- ... (124 more removed lines; see GitHub link above)
+         return (0, gm.isMobileApp)() ? (await Ym.appBridge.ready, new dm) : new Tm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/218.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/218.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L4-L11)

```diff
-   11038: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => gk,
-       f: () => EB,
-       g: () => fO,
-       h: () => UB
-     });
-     var xh = {};
+   11210: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L6-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L6-L49) · [Before (L13-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L13-L200)

```diff
-       d: () => sx,
-       i: () => cx,
-       f: () => zx,
-       l: () => Lx,
-       o: () => Qx,
-       s: () => RV,
-       v: () => Jx,
-       u: () => Sx,
-       x: () => WV,
-       z: () => xV,
-       B: () => oV,
-       F: () => px,
-       J: () => dx,
-       M: () => kV,
-       P: () => ZV,
-       T: () => nV,
- ... (172 more removed lines; see GitHub link above)
+       BloxdDiscordActivitySdk: () => km
+     });
+     var am = Qm(11217),
+       Xm = Qm(720),
+       Om = Qm(447),
+       nm = Qm(2403),
+       gm = Qm(1747),
+       Ym = Qm(16),
+       cm = Qm(1490),
+       Km = Qm(110),
+       ym = Qm(1469),
+       em = Qm(1501),
+       Fm = Qm(3233);
+     const bm = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L51-L55) · [Before (L202-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L202-L344)

```diff
-       Hh = Zh.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class th extends Error {
-       constructor(hh) {
-         var bh;
-         super(), bh = this, this.issues = [], this.addIssue = hh => {
-           this.issues = [...this.issues, hh]
-         }, this.addIssues = function() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           bh.issues = [...bh.issues, ...hh]
-         };
-         const Bh = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, Bh) : this.__proto__ = Bh, this.name = "ZodError", this.issues = hh
-       }
-       get errors() {
-         return this.issues
-       }
- ... (127 more removed lines; see GitHub link above)
+       Vm = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L57-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L57-L82) · [Before (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L346-L349)

```diff
-       if (void 0 !== Vh.message) return {
-         ...Vh,
-         path: kh,
-         message: Vh.message
+     async function Dm() {
+       const mm = (0, gm.e)(),
+         {
+           verb: xm,
+           title: Qm
+         } = await async function(mm) {
+           var xm;
+           const Qm = "Playing";
+           if ((0, Om.F)(mm)) return {
+             verb: Qm,
+             title: "Bloxd"
+           };
+           const am = (0, Km.j)(mm);
+           var Xm;
+           if (null !== am) return {
+             verb: null !== (Xm = Vm[mm]) && void 0 !== Xm ? Xm : bm[am.type],
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L84-L89) · [Before (L351-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L351-L360)

```diff
-       let vh = "";
-       const Zh = xh.filter((hh => !!hh)).slice().reverse();
-       for (const Rh of Zh) vh = Rh(Oh, {
-         data: bh,
-         defaultError: vh
-       }).message;
-       return {
-         ...Vh,
-         path: kh,
-         message: vh
+       const am = `${xm} in ${Qm}`;
+       return (0, Om.F)(mm.lobbyName) ? {
+         primary: am
+       } : {
+         primary: am,
+         secondary: `Lobby ${mm.lobbyName}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L94-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L94-L107) · [Before (L375-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       mN() {
-         "valid" === this.value && (this.value = "mN")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(hh, bh) {
-         const Bh = [];
-         for (const xh of bh) {
-           if ("aborted" === xh.status) return Ch;
-           "mN" === xh.status && hh.mN(), Bh.push(xh.value)
-         }
-         return {
- ... (2 more removed lines; see GitHub link above)
+       constructor(mm, xm, Qm) {
+         this.fetchCount = mm, this.subscribeToCount = xm, this.onChange = Qm, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((mm => {
+           this.set(mm)
+         })).catch((mm => {
+           console.error("Failed to follow the Discord Activity's participants:", mm)
+         }));
+         try {
+           const mm = await this.fetchCount();
+           null === this.count && (this.count = mm)
+         } catch (mm) {
+           console.error("Failed to get the Discord Activity's participants:", mm)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L110-L111) · [Before (L395-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L395-L405)

```diff
-       static async mergeObjectAsync(hh, bh) {
-         const Bh = [];
-         for (const xh of bh) {
-           const hh = await xh.key,
-             bh = await xh.value;
-           Bh.push({
-             key: hh,
-             value: bh
-           })
-         }
-         return lh.mergeObjectSync(hh, Bh)
+       getCount() {
+         return this.count
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L113-L114) · [Before (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L407-L421)

```diff
-       static mergeObjectSync(hh, bh) {
-         const Bh = {};
-         for (const xh of bh) {
-           const {
-             key: bh,
-             value: Vh
-           } = xh;
-           if ("aborted" === bh.status) return Ch;
-           if ("aborted" === Vh.status) return Ch;
-           "mN" === bh.status && hh.mN(), "mN" === Vh.status && hh.mN(), "__proto__" === bh.value || "undefined" === typeof Vh.value && !xh.alwaysSet || (Bh[bh.value] = Vh.value)
-         }
-         return {
-           status: hh.value,
-           value: Bh
-         }
+       set(mm) {
+         mm !== this.count && (this.count = mm, this.onChange())
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L117) · [Before (L424-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L424-L455)

```diff
-     const Ch = Object.freeze({
-         status: "aborted"
-       }),
-       ih = hh => ({
-         status: "mN",
-         value: hh
-       }),
-       Yh = hh => ({
-         status: "valid",
-         value: hh
-       }),
-       Qh = hh => "aborted" === hh.status,
-       Lh = hh => "mN" === hh.status,
-       ph = hh => "valid" === hh.status,
-       dh = hh => "undefined" !== typeof Promise && hh instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var tm = Qm(2594);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L119-L120) · [Before (L457-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L457-L476)

```diff
-       constructor(hh, bh, Bh, xh) {
-         this._cachedPath = [], this.parent = hh, this.data = bh, this._path = Bh, this._key = xh
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const Fh = (hh, bh) => {
-       if (ph(bh)) return {
-         success: !0,
-         data: bh.value
-       };
-       if (!hh.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(mm) {
+         this.discordSdk = mm
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L122-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L122-L129) · [Before (L478-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L478-L497)

```diff
-     };
- 
-     function sh(hh) {
-       if (!hh) return {};
-       const {
-         errorMap: bh,
-         invalid_type_error: Bh,
-         required_error: xh,
-         description: Vh
-       } = hh;
-       if (bh && (Bh || xh)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (bh) return {
-         errorMap: bh,
-         description: Vh
-       };
-       return {
- ... (4 more removed lines; see GitHub link above)
+       async getSkus() {
+         const {
+           skus: mm
+         } = await (0, tm.i)("getSkus", this.discordSdk.commands.getSkus()), xm = em.g.get().getCurrentLanguageCode();
+         return mm.map((mm => {
+           let {
+             id: Qm,
+             price: Xm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L131-L133) · [Before (L499-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L499-L506)

```diff
-           return "invalid_enum_value" === bh.code ? {
-             message: null !== vh && void 0 !== vh ? vh : Vh.defaultError
-           } : "undefined" === typeof Vh.data ? {
-             message: null !== (kh = null !== vh && void 0 !== vh ? vh : xh) && void 0 !== kh ? kh : Vh.defaultError
-           } : "invalid_type" !== bh.code ? {
-             message: Vh.defaultError
-           } : {
-             message: null !== (Oh = null !== vh && void 0 !== vh ? vh : Bh) && void 0 !== Oh ? Oh : Vh.defaultError
+           return {
+             id: Qm,
+             displayPrice: am.h.formatPrice(Xm, xm)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L135) · [Before (L508-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L508-L514)

```diff
-         },
-         description: Vh
-       }
-     }
-     class qh {
-       constructor(hh) {
-         this.spa = this.safeParseAsync, this._def = hh, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L137-L138) · [Before (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, tm.i)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L140-L143) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L519-L520)

```diff
-       _getType(hh) {
-         return Th(hh.data)
+       startPurchase(mm) {
+         return (0, tm.i)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: mm
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L145-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L145-L155) · [Before (L522-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L522-L529)

```diff
-       _getOrReturnCtx(hh, bh) {
-         return bh || {
-           common: hh.parent.common,
-           data: hh.data,
-           parsedType: Th(hh.data),
-           schemaErrorMap: this._def.errorMap,
-           path: hh.path,
-           parent: hh.parent
+       async onEntitlementCreated(mm) {
+         const xm = xm => {
+           let {
+             entitlement: Qm
+           } = xm;
+           mm(Qm)
+         };
+         return await (0, tm.i)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", xm)), () => {
+           (0, tm.i)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", xm)).catch((mm => {
+             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", mm)
+           }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L158-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L158-L202) · [Before (L532-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L532-L542)

```diff
-       _processInputParams(hh) {
-         return {
-           status: new lh,
-           ctx: {
-             common: hh.parent.common,
-             data: hh.data,
-             parsedType: Th(hh.data),
-             schemaErrorMap: this._def.errorMap,
-             path: hh.path,
-             parent: hh.parent
-           }
+     }
+     var Am = function(mm) {
+         return mm.APPLICATION_COMMANDS = "applications.commands", mm.IDENTIFY = "identify", mm.GUILDS = "guilds", mm.READ_DM_CHANNELS = "dm_channels.read", mm.WRITE_ACTIVITIES = "rpc.activities.write", mm
+       }(Am || {}),
+       Zm = function(mm) {
+         return mm[mm.PLAYING = 0] = "PLAYING", mm
+       }(Zm || {});
+     class km {
+       constructor(mm) {
+         this.discordSdk = mm, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Pm((async () => {
+           const {
+             participants: mm
+           } = await (0, tm.i)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return mm.length
+         }), (mm => (0, tm.i)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (xm => {
+           let {
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L205-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L205-L236) · [Before (L545-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L545-L565)

```diff
-       _parseSync(hh) {
-         const bh = this._parse(hh);
-         if (dh(bh)) throw new Error("Synchronous parse encountered promise.");
-         return bh
-       }
-       _parseAsync(hh) {
-         const bh = this._parse(hh);
-         return Promise.resolve(bh)
-       }
-       parse(hh, bh) {
-         const Bh = this.safeParse(hh, bh);
-         if (Bh.success) return Bh.data;
-         throw Bh.error
-       }
-       safeParse(hh, bh) {
-         var Bh;
- ... (5 more removed lines; see GitHub link above)
+       async updateActivityDescription(mm) {
+         const xm = ++this.activityUpdateId,
+           {
+             primary: Qm,
+             secondary: am
+           } = "homePage" === mm ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await Dm();
+         var Xm, Om;
+         xm === this.activityUpdateId && (this.presence = {
+           details: Qm,
+           state: am,
+           partyCap: (Xm = "homePage" === mm, Om = (0, gm.h)((0, gm.e)()), Xm || Om ? um.e : null)
+         }, await this.sendPresence())
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L238-L239) · [Before (L567-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L567-L590)

```diff
-             path: (null === bh || void 0 === bh ? void 0 : bh.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: hh,
-             parsedType: Th(hh)
-           },
-           Vh = this._parseSync({
-             data: hh,
-             path: xh.path,
-             parent: xh
-           });
-         return Fh(xh, Vh)
-       }
-       async parseAsync(hh, bh) {
-         const Bh = await this.safeParseAsync(hh, bh);
-         if (Bh.success) return Bh.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L241-L243) · [Before (L592-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L592-L663)

```diff
-             path: (null === bh || void 0 === bh ? void 0 : bh.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: hh,
-             parsedType: Th(hh)
-           },
-           xh = this._parse({
-             data: hh,
-             path: Bh.path,
-             parent: Bh
-           }),
-           Vh = await (dh(xh) ? xh : Promise.resolve(xh));
-         return Fh(Bh, Vh)
-       }
-       refine(hh, bh) {
-         const Bh = hh => "string" === typeof bh || "undefined" === typeof bh ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === am ? void 0 : {
+               size: am
+             }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L245-L247) · [Before (L665-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L665-L707)

```diff
-         })
-       }
-       default (hh) {
-         const bh = "function" === typeof hh ? hh : () => hh;
-         return new qb({
-           ...sh(this._def),
-           innerType: this,
-           defaultValue: bh,
-           typeName: rb.ZodDefault
-         })
-       }
-       brand() {
-         return new jb({
-           typeName: rb.ZodBranded,
-           type: this,
-           ...sh(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((xm => {
+           console.error(`Failed to update Discord activity rich presence with description="${mm}":`, xm)
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L249-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L249-L251) · [Before (L709-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L709-L822)

```diff
-     }
-     const zh = /^c[^\s-]{8,}$/i,
-       ch = /^[0-9a-z]+$/,
-       Dh = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       jh = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       eh = /^[a-z0-9_-]{21}$/i,
-       Gh = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       yh = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let Ph;
-     const rh = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       Uh = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       Ah = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       Mh = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       Eh = new RegExp(`^${Mh}$`);
- 
-     function uh(hh) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(mm, xm) {
+         try {
+           return await (0, tm.i)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L253) · [Before (L824-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L824-L894)

```diff
-           Bh = this._getOrReturnCtx(hh, Bh), wh(Bh, {
-             validation: "url",
-             code: Hh.invalid_string,
-             message: Vh.message
-           }), bh.mN()
-         } else if ("regex" === Vh.kind) {
-           Vh.regex.lastIndex = 0;
-           Vh.regex.test(hh.data) || (Bh = this._getOrReturnCtx(hh, Bh), wh(Bh, {
-             validation: "regex",
-             code: Hh.invalid_string,
-             message: Vh.message
-           }), bh.mN())
-         } else if ("trim" === Vh.kind) hh.data = hh.data.trim();
-         else if ("includes" === Vh.kind) hh.data.includes(Vh.value, Vh.position) || (Bh = this._getOrReturnCtx(hh, Bh), wh(Bh, {
-           code: Hh.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", am)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L263-L264) · [Before (L897-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L897-L1157)

```diff
-       _regex(hh, bh, Bh) {
-         return this.refinement((bh => hh.test(bh)), {
-           validation: bh,
-           code: Hh.invalid_string,
-           ...Sh.errToObj(Bh)
-         })
-       }
-       _addCheck(hh) {
-         return new Bb({
-           ...this._def,
-           checks: [...this._def.checks, hh]
-         })
-       }
-       email(hh) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L266-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L266-L281) · [Before (L1159-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1159-L1167)

```diff
-       _parse(hh) {
-         this._def.coerce && (hh.data = Number(hh.data));
-         if (this._getType(hh) !== Wh.number) {
-           const bh = this._getOrReturnCtx(hh);
-           return wh(bh, {
-             code: Hh.invalid_type,
-             expected: Wh.number,
-             received: bh.parsedType
-           }), Ch
+       getCurrentChannelType() {
+         const {
+           channelId: mm,
+           guildId: xm
+         } = this.getCurrentChannelAndGuild();
+         return null !== xm ? Xm.d.GUILD : null !== mm ? Xm.d.DM : null
+       }
+       getRequiredScopeForCurrentChannel() {
+         const mm = this.getCurrentChannelType(),
+           xm = [Am.APPLICATION_COMMANDS, Am.IDENTIFY, Am.GUILDS, Am.WRITE_ACTIVITIES];
+         switch (mm) {
+           case Xm.d.DM:
+           case Xm.d.GUILD:
+             return [...xm];
+           default:
+             throw new Error(`Unknown Discord channel type: ${mm}`)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L283-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L283-L288) · [Before (L1169-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1169-L1203)

```diff
-         let bh;
-         const Bh = new lh;
-         for (const xh of this._def.checks)
-           if ("int" === xh.kind) Zh.isInteger(hh.data) || (bh = this._getOrReturnCtx(hh, bh), wh(bh, {
-             code: Hh.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: xh.message
-           }), Bh.mN());
-           else if ("min" === xh.kind) {
-           (xh.inclusive ? hh.data < xh.value : hh.data <= xh.value) && (bh = this._getOrReturnCtx(hh, bh), wh(bh, {
-             code: Hh.too_small,
-             minimum: xh.value,
-             type: "number",
-             inclusive: xh.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: mm,
+           guildId: xm
+         } = this.discordSdk;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L290-L291) · [Before (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1205-L1206)

```diff
-           status: Bh.value,
-           value: hh.data
+           channelId: null !== mm && void 0 !== mm ? mm : null,
+           guildId: null !== xm && void 0 !== xm ? xm : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L294-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L294-L305) · [Before (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1209-L1210)

```diff
-       gte(hh, bh) {
-         return this.setLimit("min", hh, !0, Sh.toString(bh))
+       async askDiscordUserForAuthorization() {
+         const mm = this.getRequiredScopeForCurrentChannel(),
+           {
+             code: xm
+           } = await (0, tm.i)("authorize", this.discordSdk.commands.authorize({
+             client_id: cm.b.discordClientID,
+             response_type: "code",
+             state: "",
+             prompt: "none",
+             scope: mm
+           }));
+         return xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L307-L308) · [Before (L1212-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1212-L1213)

```diff
-       gt(hh, bh) {
-         return this.setLimit("min", hh, !1, Sh.toString(bh))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L310-L311) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1215-L1216)

```diff
-       lte(hh, bh) {
-         return this.setLimit("max", hh, !0, Sh.toString(bh))
+       setCachedAccessToken(mm) {
+         this.cachedAccessToken = mm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L313-L314) · [Before (L1218-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1218-L1219)

```diff
-       lt(hh, bh) {
-         return this.setLimit("max", hh, !1, Sh.toString(bh))
+       isAuthenticatedWith(mm) {
+         return this.authenticatedAccessToken === mm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1221-L1230` → after: `L316-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L316-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L316-L323) · [Before (L1221-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1221-L1230)

```diff
-       setLimit(hh, bh, Bh, xh) {
-         return new Vb({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: hh,
-             value: bh,
-             inclusive: Bh,
-             message: Sh.toString(xh)
-           }]
-         })
+       setGuilds(mm) {
+         this.guildNameCache = Object.fromEntries(mm.map((mm => {
+           let {
+             id: xm,
+             name: Qm
+           } = mm;
+           return [xm, Qm]
+         })))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1232-L1236` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L325-L330) · [Before (L1232-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1232-L1236)

```diff
-       _addCheck(hh) {
-         return new Vb({
-           ...this._def,
-           checks: [...this._def.checks, hh]
-         })
+       async authenticate(mm) {
+         await (0, tm.i)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: mm
+         }));
+         const xm = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = mm, xm && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1238-L1242` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L332-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L332-L340) · [Before (L1238-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1238-L1242)

```diff
-       int(hh) {
-         return this._addCheck({
-           kind: "int",
-           message: Sh.toString(hh)
-         })
+       async getUserLocale() {
+         try {
+           const {
+             locale: mm
+           } = await (0, tm.i)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return mm
+         } catch (mm) {
+           return console.error("Failed to get user locale from Discord:", mm), null
+         }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1244-L1250` → after: `L342-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L342-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L342-L345) · [Before (L1244-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1244-L1250)

```diff
-       positive(hh) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: Sh.toString(hh)
-         })
+       async getChannelName(mm) {
+         return (0, tm.i)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: mm
+         })).then((mm => mm.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1252-L1257` → after: `L347-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L347-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L347-L352) · [Before (L1252-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1252-L1257)

```diff
-       negative(hh) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: Sh.toString(hh)
+       async getDiscordContextFromChannelId(mm) {
+         const xm = await this.getChannelName(mm);
+         return Xm.i.from({
+           type: Xm.d.DM,
+           channelId: mm,
+           channelName: xm
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1260-L1265` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L355-L360) · [Before (L1260-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1260-L1265)

```diff
-       nonpositive(hh) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: Sh.toString(hh)
+       getDiscordContextFromGuildId(mm) {
+         const xm = this.guildNameCache[mm];
+         return (0, Om.F)(xm) ? null : Xm.f.from({
+           type: Xm.d.GUILD,
+           guildId: mm,
+           guildName: xm
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1268-L1274` → after: `L363-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L363-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L363-L373) · [Before (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1268-L1274)

```diff
-       nonnegative(hh) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: Sh.toString(hh)
-         })
+       async getCurrentDiscordContext() {
+         const {
+           channelId: mm,
+           guildId: xm
+         } = this.getCurrentChannelAndGuild();
+         return null !== xm ? this.getDiscordContextFromGuildId(xm) : null !== mm ? this.getDiscordContextFromChannelId(mm) : null
+       }
+       async openExternalLink(mm) {
+         await (0, tm.i)("openExternalLink", this.discordSdk.commands.openExternalLink({
+           url: mm
+         }))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1276-L1281` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L375-L376) · [Before (L1276-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1276-L1281)

```diff
-       multipleOf(hh, bh) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: hh,
-           message: Sh.toString(bh)
-         })
+       exit(mm) {
+         console.log("Exiting Discord Activity:", mm), this.discordSdk.close(am.k.CLOSE_NORMAL, mm)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1283-L1287` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L378-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L378-L379) · [Before (L1283-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1283-L1287)

```diff
-       finite(hh) {
-         return this._addCheck({
-           kind: "finite",
-           message: Sh.toString(hh)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === am.f.MOBILE
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L1289-L1299` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/218.js#L381-L393) · [Before (L1289-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/218.js#L1289-L1299)

```diff
-       safe(hh) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: Sh.toString(hh)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: Sh.toString(hh)
+       applyDiscordSafeAreaNotch() {
+         const mm = getComputedStyle(document.documentElement),
+           xm = (xm, Qm) => {
+             const am = parseFloat(mm.getPropertyValue(`--discord-safe-area-inset-${xm}`));
+             return isNaN(am) || 0 === Qm ? 0 : am / Qm * 100
+           };
+         Ym.e.set({
+           notchSize: {
+             top: xm("top", window.innerHeight),
+             right: Math.max(xm("right", window.innerWidth), 7),
+             bottom: 0,
+             left: xm("left", window.innerWidth)
+           }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/219.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/219.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L4)

```diff
-   11040: (hh, bh, Bh) => {
+   11217: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => UO,
+       f: () => HQ,
+       h: () => Vn,
+       k: () => LQ
+     });
+     var am = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6-L16` → after: `L13-L5166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L13-L5166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L13-L5166) · [Before (L6-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L6-L16)

```diff
-       BloxdMsnAccountSdk: () => Wh,
-       MsnSdkAdaptor: () => fh
-     });
-     var xh = Bh(1746),
-       Vh = Bh(1436),
-       kh = Bh(2347),
-       Oh = Bh(6967),
-       vh = Bh(419),
-       Zh = Bh(2341);
-     const Rh = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let nh = null;
+       c: () => Ia,
+       g: () => pa,
+       f: () => Ba,
+       j: () => Ta,
+       l: () => Sa,
+       p: () => cX,
+       u: () => Ga,
+       s: () => fa,
+       v: () => eX,
+       z: () => XX,
+       D: () => yX,
+       F: () => ra,
+       H: () => da,
+       J: () => nX,
+       L: () => vX,
+       P: () => KX,
+ ... (5138 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L18-L22` → after: `L5168-L5400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5168-L5400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5168-L5400) · [Before (L18-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L18-L22)

```diff
-     function oh() {
-       return nh ??= async function() {
-         await (0, Vh.c)(Rh, {}, !1);
-         for (let hh = 0; hh < 50 && !window.$msstart; hh++) await (0, vh.P)(100)
-       }(), nh
+     function MX(mm) {
+       let {
+         cmd: xm,
+         data: Qm
+       } = mm;
+       switch (xm) {
+         case Ta.AUTHORIZE:
+           return AX.parse(Qm);
+         case Ta.CAPTURE_SHORTCUT:
+           return sX.parse(Qm);
+         case Ta.ENCOURAGE_HW_ACCELERATION:
+           return IX.parse(Qm);
+         case Ta.GET_CHANNEL:
+           return oX.parse(Qm);
+         case Ta.GET_CHANNELS:
+           return SX.parse(Qm);
+ ... (217 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L25-L31` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5433-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5433-L5558) · [Before (L25-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L25-L31)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Zh.b)()) return new Wh;
-         try {
-           await Promise.race([oh(), (0, vh.P)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+       getTransfer(mm) {
+         var xm;
+         switch (mm.cmd) {
+           case Ta.SUBSCRIBE:
+           case Ta.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (xm = mm.transfer) && void 0 !== xm ? xm : void 0
+         }
+       }
+       constructor(mm, xm) {
+         var Qm;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new ym, this.pendingCommands = new Map, this.sendCommand = mm => {
+             var xm;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const Qm = GO();
+ ... (110 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L33` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5560) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L33)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", hh), null
+           return -1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L35` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5562) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L35)

```diff
-         return window.$msstart ? new Wh : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return -1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L37-L39` → after: `L5564-L5606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5564-L5606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5564-L5606) · [Before (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L37-L39)

```diff
-       async getSignedInUser() {
-         const hh = (0, Zh.b)();
-         if (null !== hh) return hh;
+       handshake() {
+         var mm;
+         const xm = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           Qm = this.parseMajorMobileVersion();
+         (this.platform === HQ.DESKTOP || Qm >= 250) && (xm.sdk_version = this.sdkVersion), null === (mm = this.source) || void 0 === mm || mm.postMessage([fO.HANDSHAKE, xm], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(bX.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+         }))
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L41-L43` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5608) · [Before (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L41-L43)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, vh.P)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           am = jX(mm)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L45` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5610-L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5610-L5619) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L45)

```diff
-           return "USER_NOT_CONSENTED" !== (null === bh || void 0 === bh ? void 0 : bh.code) && console.error("Failed to get the signed-in MSN Play player:", bh), null
+           return console.error("Failed to parse", mm), void console.error(Xm)
+         }
+         if ("DISPATCH" === am.cmd) this.eventBus.emit(am.evt, am.data);
+         else {
+           if (am.evt === FX) {
+             if (null != am.nonce) return null === (xm = this.pendingCommands.get(am.nonce)) || void 0 === xm || xm.reject(am.data), void this.pendingCommands.delete(am.nonce);
+             this.eventBus.emit("error", new oO(am.data.code, am.data.message))
+           }
+           if (null == am.nonce) return void console.error("Missing nonce", mm);
+           null === (Qm = this.pendingCommands.get(am.nonce)) || void 0 === Qm || Qm.resolve(am), this.pendingCommands.delete(am.nonce)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L48-L50` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5622-L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5622-L5623) · [Before (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L48-L50)

```diff
-       async signIn() {
-         var hh;
-         return null !== (hh = (0, Zh.b)()) && void 0 !== hh ? hh : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L52-L56` → after: `L5625-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5625-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5625-L5799) · [Before (L52-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L52-L56)

```diff
-       async iap() {
-         var hh;
-         await oh();
-         const bh = null === (hh = window.$msstart) || void 0 === hh ? void 0 : hh.iap;
-         if (void 0 === bh) throw new Error("MSN Play's SDK has no in-app purchases");
+     }
+     var NO, wO = 1e9,
+       IO = !0,
+       EO = "[DecimalError] ",
+       BO = EO + "Invalid argument: ",
+       pO = EO + "Exponent out of range: ",
+       lO = Math.floor,
+       MO = Math.pow,
+       iO = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       WO = 1e7,
+       jO = 9007199254740991,
+       qO = lO(1286742750677284.5),
+       zO = {};
+ 
+     function LO(mm, xm) {
+       var Qm, am, Xm, Om, nm, gm, Ym, cm, Km = mm.constructor,
+ ... (159 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L60-L97` → after: `L5886-L6243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R5886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L5886-L6243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L5886-L6243) · [Before (L60-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L60-L97)

```diff
-     const Th = 20,
-       Hh = {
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
- ... (22 more removed lines; see GitHub link above)
+ 
+     function xn(mm) {
+       for (var xm = 7 * mm.e, Qm = mm.d[0]; Qm >= 10; Qm /= 10) xm++;
+       return xm
+     }
+ 
+     function Qn(mm, xm, Qm) {
+       if (xm > mm.LN10.sd()) throw IO = !0, Qm && (mm.precision = Qm), Error(EO + "LN10 precision limit exceeded");
+       return nn(new mm(mm.LN10), xm)
+     }
+ 
+     function an(mm) {
+       for (var xm = ""; mm--;) xm += "0";
+       return xm
+     }
+ 
+ ... (342 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L100-L109` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6246) · [Before (L100-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L100-L109)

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
+         exports: {}
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L111-L113` → after: `L6248-L6292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6248-L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6248-L6292) · [Before (L111-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L111-L113)

```diff
-     class fh extends xh.d {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     bn || (bn = 1, function(mm, xm) {
+       var Qm = "__lodash_hash_undefined__",
+         am = 9007199254740991,
+         Om = "[object Arguments]",
+         nm = "[object Array]",
+         gm = "[object Boolean]",
+         Ym = "[object Date]",
+         cm = "[object Error]",
+         Km = "[object Function]",
+         ym = "[object Map]",
+         em = "[object Number]",
+         Fm = "[object Object]",
+         bm = "[object Promise]",
+         Vm = "[object RegExp]",
+         Dm = "[object Set]",
+         um = "[object String]",
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L115-L116` → after: `L6294-L6306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6294-L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6294-L6306) · [Before (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L115-L116)

```diff
-       static async setup() {
-         return await oh(), new fh
+ 
+       function pm(mm, xm) {
+         for (var Qm = -1, am = mm ? mm.length : 0; ++Qm < am;)
+           if (xm(mm[Qm], Qm, mm)) return !0;
+         return !1
+       }
+ 
+       function lm(mm) {
+         var xm = !1;
+         if (null != mm && "function" != typeof mm.toString) try {
+           xm = !!(mm + "")
+         } catch (Qm) {}
+         return xm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L118-L119` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6308-L6314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6308-L6314) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L118-L119)

```diff
-       playVideoAd(hh, bh) {
-         this.playVideoOrRewarded("video", hh, hh)
+ 
+       function Mm(mm) {
+         var xm = -1,
+           Qm = Array(mm.size);
+         return mm.forEach((function(mm, am) {
+           Qm[++xm] = [am, mm]
+         })), Qm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L121-L122` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6316-L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6316-L6320) · [Before (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L121-L122)

```diff
-       playRewarded(hh, bh) {
-         this.playVideoOrRewarded("rewarded", hh, bh)
+ 
+       function im(mm, xm) {
+         return function(Qm) {
+           return mm(xm(Qm))
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L124-L127` → after: `L6322-L6328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6322-L6328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6322-L6328) · [Before (L124-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L124-L127)

```diff
-       canShowBloxdAd(hh) {
-         for (const bh in th)
-           if (hh.adId in th[bh]) return !1;
-         return !0
+ 
+       function Wm(mm) {
+         var xm = -1,
+           Qm = Array(mm.size);
+         return mm.forEach((function(mm) {
+           Qm[++xm] = mm
+         })), Qm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L129-L143` → after: `L6330-L6575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6330-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6330-L6575) · [Before (L129-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L129-L143)

```diff
-       async renderBanner(hh) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Oh.d)(hh)}: msn placement is already showing so not requesting`);
-         const bh = th[hh.adType][hh.adId];
-         if ((0, vh.K)(bh)) return void console.warn(`AD ${(0,Oh.d)(hh)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const Bh = [];
-         for (const xh of bh)
-           for (const hh of Hh[xh])
-             if (hh.width <= window.innerWidth - 40 && hh.height <= window.innerHeight - 40) {
-               const bh = {
-                 placement: xh,
-                 width: hh.width,
-                 height: hh.height
-               };
-               if (!Bh.some((hh => Kh(bh, hh)))) {
-                 Bh.push(bh);
+       var jm = Array.prototype,
+         qm = Function.prototype,
+         zm = Object.prototype,
+         Lm = hm["__core-js_shared__"],
+         Cm = function() {
+           var mm = /[^.]+$/.exec(Lm && Lm.keys && Lm.keys.IE_PROTO || "");
+           return mm ? "Symbol(src)_1." + mm : ""
+         }(),
+         Rm = qm.toString,
+         Hm = zm.hasOwnProperty,
+         mx = zm.toString,
+         xx = RegExp("^" + Rm.call(Hm).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
+         Qx = hm.Symbol,
+         ax = hm.Uint8Array,
+         Xx = im(Object.getPrototypeOf, Object),
+         Ox = Object.create,
+ ... (230 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L146-L161` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6578-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6578-L6639) · [Before (L146-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L146-L161)

```diff
-             } if (Bh.length > 0) {
-           console.log(`AD ${(0,Oh.d)(hh)}: Attempting to show msn units: `, Bh);
-           const bh = Bh.map((hh => `${hh.placement}:${hh.width}x${hh.height}`));
-           for (const Vh of Bh)(0, kh.d)(hh, "asked", Vh);
-           const xh = {
-             isBeingCleared: !1
-           };
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, Oh.d)(hh),
-             request: xh,
-             renderPromise: window.$msstart.showDisplayAdsAsync(bh).then((() => {
-               if (console.log(`AD ${(0,Oh.d)(hh)}: Successfully request msn banner ad`), !xh.isBeingCleared)
-                 for (const bh of Bh)(0, kh.d)(hh, "shown", bh)
-             })).catch((bh => {
-               console.log(`AD ${(0,Oh.d)(hh)}: Error while requesting msn banner ad`, bh)
-             }))
+               Vm || (Vm = "constructor" == em)
+             }
+             if (bm && !Vm) {
+               var tm = mm.constructor,
+                 Jm = xm.constructor;
+               tm == Jm || !("constructor" in mm) || !("constructor" in xm) || "function" == typeof tm && tm instanceof tm && "function" == typeof Jm && Jm instanceof Jm || (bm = !1)
+             }
+             return Om.delete(mm), Om.delete(xm), bm
+           }(mm, xm, Qm, am, Xm, Km))
+         }(mm, xm, Ux, Qm, am, Xm))
+       }
+ 
+       function Nx(mm) {
+         return !(!OQ(mm) || (xm = mm, Cm && Cm in xm)) && (aQ(mm) || lm(mm) ? xx : rm).test(Cx(mm));
+         var xm
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L163` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6641-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6641-L6651) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L163)

```diff
-         } else console.warn(`AD ${(0,Oh.d)(hh)}: couldn't find an msn unit that fit screen size`)
+         }(mm) : function(mm) {
+           return Wx(mm) ? (xm = Lx(mm), function(mm) {
+             return null == mm ? void 0 : mm[xm]
+           }) : function(mm) {
+             return function(xm) {
+               return fx(xm, mm)
+             }
+           }(mm);
+           var xm
+         }(mm);
+         var xm, Qm
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L165-L166` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6653-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6653-L6662) · [Before (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L165-L166)

```diff
-       async clearBanner(hh) {
-         null !== this.currentlyShowingBannerPlacement && (0, Oh.d)(hh) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Oh.d)(hh)}: Attempting to clear msn banner ads for banner`, hh), await this.clearAllBannerAds())
+ 
+       function Ix(mm) {
+         if (! function(mm) {
+             var xm = mm && mm.constructor,
+               Qm = "function" == typeof xm && xm.prototype || zm;
+             return mm === Qm
+           }(mm)) return Yx(mm);
+         var xm = [];
+         for (var Qm in Object(mm)) Hm.call(mm, Qm) && "constructor" != Qm && xm.push(Qm);
+         return xm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L168-L175` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6664-L6784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6664-L6784) · [Before (L168-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L168-L175)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.l … [truncated]
-         } catch (hh) {
-           console.log("AD: Error while clearing all msn banner ads", hh)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+ 
+       function Ex(mm) {
+         return xQ(mm) ? mm : zx(mm)
+       }
+ 
+       function Bx(mm, xm, Qm, am, Xm, Om) {
+         var nm = 2 & Xm,
+           gm = mm.length,
+           Ym = xm.length;
+         if (gm != Ym && !(nm && Ym > gm)) return !1;
+         var cm = Om.get(mm);
+         if (cm && Om.get(xm)) return cm == xm;
+         var Km = -1,
+           ym = !0,
+           em = 1 & Xm ? new Sx : void 0;
+         for (Om.set(mm, xm), Om.set(xm, mm); ++Km < gm;) {
+ ... (105 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L178-L180` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6788-L6797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6788-L6797) · [Before (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L178-L180)

```diff
-       playVideoOrRewarded(hh, bh, Bh) {
-         const xh = bh => {
-           console.error(`AD: Error while playing MSN ${hh} ad: `, bh), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), Bh()
+ 
+       function Rx(mm, xm) {
+         if ("function" != typeof mm || xm && "function" != typeof xm) throw new TypeError("Expected a function");
+         var Qm = function() {
+           var am = arguments,
+             Xm = xm ? xm.apply(this, am) : am[0],
+             Om = Qm.cache;
+           if (Om.has(Xm)) return Om.get(Xm);
+           var nm = mm.apply(this, am);
+           return Qm.cache = Om.set(Xm, nm), nm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L182-L196` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6799) · [Before (L182-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L182-L196)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${hh} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const Bh = async () => {
-             try {
-               const Bh = await window.$msstart.loadAdsAsync("rewarded" === hh),
-                 xh = await window.$msstart.showAdsAsync(Bh.instanceId);
-               this.clearAllBannerAds(), await xh.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${hh} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), bh()
-             } catch (Bh) {
-               xh(Bh)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), Bh()
-         } else xh(`AD: Can't play MSN ${hh} ad because sdk is not loaded`)
+         return Qm.cache = new(Rx.Cache || ox), Qm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L200-L210` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6802-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6802-L6803) · [Before (L200-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L200-L210)

```diff
-     function Xh(hh) {
-       let bh, Bh;
-       switch (hh.placement) {
-         case "top":
-           bh = (window.innerWidth - hh.width) / 2, Bh = Th;
-           break;
-         case "right":
-           bh = window.innerWidth - hh.width - Th, Bh = window.innerHeight / 2 - hh.height / 2 - 10;
-           break;
-         case "left":
-           bh = Th, Bh = window.innerHeight / 2 - hh.height / 2 - 10
+       function Hx(mm, xm) {
+         return mm === xm || mm !== mm && xm !== xm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L212-L216` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6805-L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6805-L6809) · [Before (L212-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L212-L216)

```diff
-       return {
-         x1: bh,
-         y1: Bh,
-         x2: bh + hh.width,
-         y2: Bh + hh.height
+ 
+       function mQ(mm) {
+         return function(mm) {
+           return nQ(mm) && QQ(mm)
+         }(mm) && Hm.call(mm, "callee") && (!nx.call(mm, "callee") || mx.call(mm) == Om)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L218` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6811-L6812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6811-L6812) · [Before (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L218)

```diff
-     }
+       Rx.Cache = ox;
+       var xQ = Array.isArray;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L220-L224` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R6814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L6814-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/219.js#L6814-L6867) · [Before (L220-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/219.js#L220-L224)

```diff
-     function Kh(hh, bh) {
-       const Bh = Xh(hh),
-         xh = Xh(bh);
-       return !(Bh.x2 <= xh.x1 || xh.x2 <= Bh.x1 || Bh.y2 <= xh.y1 || xh.y2 <= Bh.y1)
-     }
+       function QQ(mm) {
+         return null != mm && XQ(mm.length) && !aQ(mm)
+       }
+ 
+       function aQ(mm) {
+         var xm = OQ(mm) ? mx.call(mm) : "";
+         return xm == Km || "[object GeneratorFunction]" == xm
+       }
+ 
+       function XQ(mm) {
+         return "number" == typeof mm && mm > -1 && mm % 1 == 0 && mm <= am
+       }
+ 
+       function OQ(mm) {
+         var xm = typeof mm;
+         return !!mm && ("object" == xm || "function" == xm)
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/220.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/220.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557)

#### 1. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/220.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/220.js#L4-L7)

```diff
-   11049: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       EmptyBannerSdkAdaptor: () => kh,
-       UnusedBannerSdkAdaptor: () => Oh
+   11219: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       BloxdMsnAccountSdk: () => Fm,
+       MsnSdkAdaptor: () => um
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L9-L15` → after: `L9-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L9-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/220.js#L9-L49) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/220.js#L9-L15)

```diff
-     var xh = Bh(2351),
-       Vh = Bh(1746);
-     class kh extends Vh.d {
-       constructor(hh) {
-         super(), this.wrapperDepth = hh, this.name = "emptybanners", this.slots = new WeakMap
-       }
-       renderBanner(hh) {
+     var am = Qm(1741),
+       Xm = Qm(1438),
+       Om = Qm(2381),
+       nm = Qm(7129),
+       gm = Qm(447),
+       Ym = Qm(2374),
+       cm = Qm(1796);
+     const Km = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let ym = null;
+ 
+     function em() {
+       return ym ??= async function() {
+         await (0, Xm.d)(Km, {}, !1);
+         for (let mm = 0; mm < 50 && !window.$msstart; mm++) await (0, gm.J)(100)
+       }(), ym
+     }
+ ... (25 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L17-L31` → after: `L51-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L51-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/220.js#L51-L162) · [Before (L17-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/220.js#L17-L31)

```diff
-         const Bh = document.getElementById(hh.divId);
-         if (null === Bh) return void console.warn(`AD ${hh.divId}: no slot for the empty box`);
-         this.slots.set(hh, Bh);
-         ! function(hh, bh, Bh) {
-           let {
-             width: xh,
-             height: Vh
-           } = bh, kh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-           const Oh = document.createElement("iframe");
-           Oh.style.cssText = `display:block;width:${xh}px;height:${Vh}px;border:0`, Bh(Oh);
-           let vh = document.createElement("div");
-           vh.append(Oh);
-           for (let Zh = 0; Zh < kh; Zh++) {
-             const hh = document.createElement("div");
-             hh.append(vh), vh = hh
+         return null !== (mm = (0, Ym.c)()) && void 0 !== mm ? mm : await window.$msstart.signInAsync()
+       }
+       async iap() {
+         var mm;
+         await em();
+         const xm = null === (mm = window.$msstart) || void 0 === mm ? void 0 : mm.iap;
+         if (void 0 === xm) throw new Error("MSN Play's SDK has no in-app purchases");
+         return xm
+       }
+     }
+     const bm = 20,
+       Vm = {
+         top: [{
+           width: 970,
+           height: 250
+         }, {
+ ... (96 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L33-L46` → after: `L164-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L164-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/220.js#L164-L224) · [Before (L33-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/220.js#L33-L46)

```diff
-           hh.replaceChildren(vh)
-         }(Bh, null !== (bh = "responsive" === hh.dims ? (0, xh.o)(hh.width, hh.height) : null) && void 0 !== bh ? bh : hh, (hh => {
-           hh.title = "Empty ad place", hh.tabIndex = -1, hh.style.pointerEvents = "none", hh.style.background = "rgba(128, 128, 128, 0.35)"
-         }), this.wrapperDepth)
-       }
-       clearBanner(hh) {
-         var bh;
-         null === (bh = this.slots.get(hh)) || void 0 === bh || bh.replaceChildren()
-       }
-     }
-     class Oh extends Vh.d {
-       canShowBloxdAd() {
-         return !1
-       }
+         } else console.warn(`AD ${(0,nm.e)(mm)}: couldn't find an msn unit that fit screen size`)
+       }
+       async clearBanner(mm) {
+         null !== this.currentlyShowingBannerPlacement && (0, nm.e)(mm) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,nm.e)(mm)}: Attempting to clear msn banner ads for banner`, mm), await this.clearAllBannerAds())
+       }
+       async clearAllBannerAds() {
+         try {
+           if (this.isCurrentlyClearingAllBanners) return;
+           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.l … [truncated]
+         } catch (mm) {
+           console.log("AD: Error while clearing all msn banner ads", mm)
+         } finally {
+           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+         }
+       }
+       playVideoOrRewarded(mm, xm, Qm) {
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/221.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/221.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/221.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/221.js#L4-L6)

```diff
-   11051: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       GameDistributionSdkAdaptor: () => kh
+   11226: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       EmptyBannerSdkAdaptor: () => Om,
+       UnusedBannerSdkAdaptor: () => nm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L8-L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/221.js#L9-L11) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/221.js#L8-L10)

```diff
-     var xh = Bh(1746),
-       Vh = Bh(1436);
-     class kh extends xh.d {
+     var am = Qm(2389),
+       Xm = Qm(1741);
+     class Om extends Xm.e {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L12-L59` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/221.js#L13) · [Before (L12-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/221.js#L12-L59)

```diff
-         super(), this.setOnEndCb = hh, this.name = "gamedistribution"
-       }
-       static async setup() {
-         let hh;
-         let bh;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Bh => {
-             const xh = () => {
-               bh && (window.adCompleteSoResume(), bh = !1), hh && (hh(), hh = null)
-             };
-             switch (Bh.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), bh = !1, hh ? (hh(), hh = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
- ... (32 more removed lines; see GitHub link above)
+         super(), this.wrapperDepth = mm, this.name = "emptybanners", this.slots = new WeakMap
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L62-L64` → after: `L16-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L16-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/221.js#L16-L45) · [Before (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/221.js#L62-L64)

```diff
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(hh.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, hh.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: hh.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((hh => console.info(hh)))) : console.error("window.gdsdk.AdType.Display is undefined")
+         var xm;
+         const Qm = document.getElementById(mm.divId);
+         if (null === Qm) return void console.warn(`AD ${mm.divId}: no slot for the empty box`);
+         this.slots.set(mm, Qm);
+         ! function(mm, xm, Qm) {
+           let {
+             width: am,
+             height: Xm
+           } = xm, Om = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+           const nm = document.createElement("iframe");
+           nm.style.cssText = `display:block;width:${am}px;height:${Xm}px;border:0`, Qm(nm);
+           let gm = document.createElement("div");
+           gm.append(nm);
+           for (let Ym = 0; Ym < Om; Ym++) {
+             const mm = document.createElement("div");
+             mm.append(gm), gm = mm
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/222.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/222.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/222.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/222.js#L4)

```diff
-   11054: (hh, bh, Bh) => {
+   11233: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/222.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/222.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => kh
+       GameDistributionSdkAdaptor: () => Om
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L8-L24` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/222.js#L8-L12) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/222.js#L8-L24)

```diff
-     var xh = Bh(1746),
-       Vh = Bh(1436);
-     class kh extends xh.d {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const hh = document.getElementsByClassName("ads-popup");
-         for (const bh of hh) bh instanceof HTMLElement && (bh.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(1741),
+       Xm = Qm(1438);
+     class Om extends am.e {
+       constructor(mm) {
+         super(), this.setOnEndCb = mm, this.name = "gamedistribution"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L27` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L15-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/222.js#L15-L53) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/222.js#L27)

```diff
-         return await (0, Vh.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Vh.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new kh
+         let mm;
+         let xm;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Qm => {
+             const am = () => {
+               xm && (window.adCompleteSoResume(), xm = !1), mm && (mm(), mm = null)
+             };
+             switch (Qm.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), xm = !1, mm ? (mm(), mm = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), xm = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L30-L36` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/222.js#L56) · [Before (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/222.js#L30-L36)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), hh()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+         this.setOnEndCb(mm), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L38-L43` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/222.js#L58-L59) · [Before (L38-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/222.js#L38-L43)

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

#### 7. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L45-L51` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/222.js#L61-L64) · [Before (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/222.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       renderBanner(mm) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(mm.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, mm.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: mm.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((mm => console.info(mm)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/223.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/223.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L4)

```diff
-   11059: (hh, bh, Bh) => {
+   11240: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L6)

```diff
-       AdMobSdkAdaptor: () => Nh
+       CoolMathGamesSdkAdaptor: () => Om
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L8-L31` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L8-L16) · [Before (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L8-L31)

```diff
-     var xh = Bh(1746),
-       Vh = Bh(19),
-       kh = Bh(7672),
-       Oh = Bh(2280),
-       vh = Bh(2319),
-       Zh = Bh(886),
-       Rh = Bh(11067),
-       nh = Bh(1952),
-       oh = Bh(1960),
-       Wh = Bh(1958);
- 
-     function Th(hh, bh, Bh) {
-       try {
-         (0, oh.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: hh,
- ... (8 more removed lines; see GitHub link above)
+     var am = Qm(1741),
+       Xm = Qm(1438);
+     class Om extends am.e {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L33-L88` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L18-L21) · [Before (L33-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L33-L88)

```diff
-     }
-     const Hh = new Set(["busy", "unsupported", "notInApp"]);
-     const th = [];
-     let fh = !1;
- 
-     function Xh(hh) {
-       const bh = th.find((bh => bh.requestName === hh));
-       void 0 === bh || bh.opened || (bh.opened = !0, Th("app_ad_opened", performance.now() - bh.requestedAtMs))
-     }
- 
-     function Kh(hh, bh, Bh, xh, Vh) {
-       const kh = performance.now();
-       queueMicrotask((() => {
-         ! function(hh, bh, Bh, xh, Vh, kh) {
-           Th("app_ad_requested", Bh, hh), fh || (fh = !0, (0, Oh.observeAppRequestProgress)(Xh));
-           const Zh = {
- ... (40 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const mm = document.getElementsByClassName("ads-popup");
+         for (const xm of mm) xm instanceof HTMLElement && (xm.style.position = "fixed")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L90-L91` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L23-L24) · [Before (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L90-L91)

```diff
-       requested(hh, bh) {
-         bh ? this.report(hh, "load", "superseded", null) : this.lastEventAtMs.set(hh, performance.now())
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L93-L94` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L26-L27) · [Before (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L93-L94)

```diff
-       closed(hh, bh) {
-         bh && this.report(hh, "load", "closed", null)
+       static async setup() {
+         return await (0, Xm.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Xm.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Om
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L96-L113` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L29-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L29-L36) · [Before (L96-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L96-L113)

```diff
-       answered(hh, bh, Bh, xh) {
-         let {
-           answersLoad: Vh,
-           up: kh,
-           ZW: Oh
-         } = bh;
-         if (!kh && !Vh) return;
-         let vh = "refresh";
-         kh ? Vh ? vh = "load" : Oh && (vh = "hidden") : vh = "late";
-         const Zh = function(hh, bh) {
-           var Bh, xh;
-           if (hh) return "filled";
-           if (null === bh) return "other";
-           if (Yh.has(bh)) return "kept_dropped";
-           const Vh = null === (Bh = Qh.exec(bh)) || void 0 === Bh || null === (xh = Bh[1]) || void 0 === xh ? void 0 : xh.replaceAll("-", "_");
-           return void 0 !== Vh && Lh.has(Vh) ? Vh : "other"
- ... (2 more removed lines; see GitHub link above)
+       playVideoAd(mm, xm) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), mm()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L115-L136` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L38-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L38-L42) · [Before (L115-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L115-L136)

```diff
-       report(hh, bh, xh, Vh) {
-         const kh = this.slotByPlacement.get(hh);
-         var Oh, vh;
-         if (ih && void 0 !== kh) try {
-           var Rh;
-           const Th = performance.now();
-           (0, oh.reportClientAnalyticsEvent)({
-             type: "milestone",
-             milestone: "app_banner_answer",
-             durationMs: (0, Wh.c)(Th - (null !== (Rh = this.lastEventAtMs.get(hh)) && void 0 !== Rh ? Rh : Th), Zh.Gb),
-             elementValue: `${kh}:${bh}:${xh}`,
-             ...(0, nh.c)()
-           }), null !== Vh && "kept_dropped" !== xh && (Oh = `${kh}_${xh}`, vh = Vh, Promise.resolve().then((() => Bh(2419))).then((hh => {
-             let {
-               reportClientError: bh
-             } = hh;
- ... (6 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L139-L172` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L45-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L45-L51) · [Before (L139-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L139-L172)

```diff
-     }
-     var dh = Bh(6211),
-       Ih = Bh(133),
-       Jh = Bh(6562);
- 
-     function Sh(hh, bh, Bh, xh) {
-       const Vh = (hh + bh - Bh) / 2,
-         kh = Bh >= xh ? (xh - Bh) / 2 : Ih.e.clamp(Vh, 0, xh - Bh);
-       return Ih.e.clamp(kh, Math.min(hh, bh - Bh), Math.max(hh, bh - Bh))
-     }
-     const ah = {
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

#### 10. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L174-L386` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/223.js#L53) · [Before (L174-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/223.js#L174-L386)

```diff
-     };
-     class Nh extends xh.d {
-       constructor(hh) {
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const bh = this.unsettledInterstitials[0];
-           var Bh;
-           "ads.showInterstitial" !== hh || void 0 === bh || bh.opened || (bh.opened = !0, null === (Bh = bh.onCovers) || void 0 === Bh || Bh.call(bh))
-         })), Oh.appBridge.on("ads.bannerStatus", (hh => {
-           let {
-             placementId: bh,
-             shown: Bh,
-             error: xh
-           } = hh;
-           const Vh = this.loadsAwaitingAnswer.delete(bh),
-             kh = this.isPlacementUp(bh);
-           if (this.answers.answered(bh, {
- ... (197 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/224.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/224.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/224.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/224.js#L4)

```diff
-   11083: (hh, bh, Bh) => {
+   11247: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/224.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/224.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => kh
+       AdMobSdkAdaptor: () => Um
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L8-L12` → after: `L8-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L8-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/224.js#L8-L196) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/224.js#L8-L12)

```diff
-     var xh = Bh(1746),
-       Vh = Bh(1436);
-     class kh extends xh.d {
-       constructor() {
-         super(), this.name = "adsense"
+     var am = Qm(1741),
+       Xm = Qm(16),
+       Om = Qm(7852),
+       nm = Qm(2345),
+       gm = Qm(2358),
+       Ym = Qm(896),
+       cm = Qm(11249),
+       Km = Qm(1977),
+       ym = Qm(1989),
+       em = Qm(1985);
+ 
+     function Fm(mm, xm, Qm) {
+       try {
+         (0, ym.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: mm,
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L15-L48` → after: `L199-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L199-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/224.js#L199-L325) · [Before (L15-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/224.js#L15-L48)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(hh) {
-           window.adsbygoogle.push(hh)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, Vh.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new kh
-       }
-       playVideoAd(hh, bh) {
-         console.log("playPreroll requested");
- ... (18 more removed lines; see GitHub link above)
+         const mm = "mobileIos" === Jm.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${mm}`), new Um(mm)
+       }
+       muteGameDuring(mm) {
+         return this.fullScreenAdsInFlight++, Xm.e.set({
+           soundOnFromAd: !1
+         }), mm.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Xm.e.set({
+             soundOnFromAd: !0
+           }), Om.e.recoverAudio())
+         }))
+       }
+       playRewarded(mm, xm) {
+         const Qm = this.adUnitIds.rewarded,
+           am = nm.appBridge.request("ads.showRewarded", {
+             placementId: Qm
+ ... (111 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/225.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/225.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L4)

```diff
-   11091: (hh, bh, Bh) => {
+   11257: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L6)

```diff
-       AditudeSdkAdaptor: () => Oh
+       AdsenseForGamesSdkAdaptor: () => Om
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L8-L14` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L8-L10) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L8-L14)

```diff
-     var xh = Bh(1746),
-       Vh = Bh(1436);
-     const kh = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class Oh extends xh.d {
+     var am = Qm(1741),
+       Xm = Qm(1438);
+     class Om extends am.e {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L16` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L12) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L16)

```diff
-         super(), this.name = "aditude"
+         super(), this.name = "adsense"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L19-L21` → after: `L15-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L15-L27) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, Vh.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Oh
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(mm) {
+           window.adsbygoogle.push(mm)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, Xm.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new Om
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L24-L42` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L30) · [Before (L24-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L24-L42)

```diff
-         this.playVideoOrRewarded("video", hh, hh)
-       }
-       playRewarded(hh, bh) {
-         this.playVideoOrRewarded("rewarded", hh, bh)
-       }
-       renderBanner(hh) {
-         const bh = this.getBaseDivId(hh.adId, hh.width, hh.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: hh.divId,
-             baseDivId: bh
-           }])
-         }))
-       }
-       getBaseDivId(hh, bh, Bh) {
-         return `pb-slot-bloxdio-${bh}-${Bh}${hh>1?`-${hh}`:""}`
- ... (3 more removed lines; see GitHub link above)
+         console.log("playPreroll requested");
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L44-L45` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L32-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L32-L41) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L44-L45)

```diff
-         const Oh = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", Vh = !0
+         const am = setTimeout((() => {
+           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Qm = !0, mm()
+         }), 3e3);
+         window.adBreak({
+           type: "video_start" === xm ? "start" : "next",
+           name: xm,
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(am), window.adStartSoPause(null, {
+               preventMovement: !0
+             })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L47-L76` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L43-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L43-L47) · [Before (L47-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L47-L76)

```diff
-           vh = (hh, bh) => {
-             console.error(`AD: Error while playing Aditude video ad: ${hh}:`, bh), Oh(), Bh()
-           };
-         if (console.log(`AD: Requesting Aditude ${hh} ad`), void 0 === (null === (xh = window.tude) || void 0 === xh ? void 0 : xh.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${hh} ad playing`), void vh("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: kh[hh],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((Bh => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Bh.on("playerClose", ((Bh, xh) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${hh} ad`), Oh(), bh()
-               })).on("adPrefetchError", ((hh, bh) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), vh("Prefetch error", bh)
- ... (14 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
+           },
+           adBreakDone: xm => {
+             console.log("adBreakDone called", xm), clearTimeout(am), Qm || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), mm())
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L78` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/225.js#L49) · [Before (L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/225.js#L78)

```diff
-         }))
+         })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/226.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/226.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843)

#### 1. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L5-L3063` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L4-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/226.js#L4-L80) · [Before (L5-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/226.js#L5-L3063)

```diff
-   11109: (hh, bh, Bh) => {
-     var xh = Bh(11111);
-     bh.d = {
-       prefix: xh.prefix,
-       iconName: xh.iconName,
-       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
-     }, bh.g = bh.d, xh.prefix, xh.iconName, xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData, xh.aliases
-   },
-   11113: (hh, bh) => {
-     var Bh = "alarm-clock",
-       xh = [9200],
-       Vh = "f34e",
-       kh = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     bh.d = {
-       prefix: "fas",
-       iconName: Bh,
- ... (3043 more removed lines; see GitHub link above)
+   11262: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       AditudeSdkAdaptor: () => nm
+     });
+     var am = Qm(1741),
+       Xm = Qm(1438);
+     const Om = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class nm extends am.e {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+ ... (61 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/227.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/227.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L4-L8` → after: `L5-L2602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L5-L2602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L5-L2602) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L4-L8)

```diff
-   12839: (hh, bh) => {
-     var Bh = "youtube",
-       xh = [61802],
-       Vh = "f167",
-       kh = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+   11283: (mm, xm, Qm) => {
+     var am = Qm(11292);
+     xm.c = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.e = xm.c, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   11298: (mm, xm) => {
+     var Qm = "alarm-clock",
+       am = [9200],
+       Xm = "f34e",
+       Om = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     xm.b = {
+       prefix: "fas",
+       iconName: Qm,
+ ... (2582 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L10` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2604) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L10)

```diff
-       prefix: "fab",
+       prefix: "fas",
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L12-L13` → after: `L2606-L2607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2606-L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2606-L2607) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L12-L13)

```diff
-       icon: [576, 512, xh, Vh, kh]
-     }, bh.h = bh.e
+       icon: [512, 512, am, Xm, Om]
+     }, xm.g = xm.e
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L15-L20` → after: `L2609-L2625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2609-L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2609-L2625) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L15-L20)

```diff
-   42101: (hh, bh) => {
-     var Bh = "anchor",
-       xh = [9875],
-       Vh = "f13d",
-       kh = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     bh.c = {
+   12540: (mm, xm) => {
+     var Qm = "thumbs-up",
+       am = [128077, 61575],
+       Xm = "f164",
+       Om = "M80 160c17.7 0 32 14.3 32 32l0 256c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32L0 192c0-17.7 14.3-32 32-32l48 0zM270.6 16C297.9 16 320 38.1 320 65.4l0 4.2c0 6.8-1.3 13.6-3.8 19.9L288 160 448 160c26.5 0 48 21.5 48 48 0 19.7-11.9 36.6-28.9 44 17 7.4 28.9 24.3 28.9 4 … [truncated]
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.g = xm.e
+   },
+   12546: (mm, xm) => {
+     var Qm = "ticket-perforated",
+       am = [],
+       Xm = "e63e",
+       Om = "M0 128C0 92.7 28.7 64 64 64l448 0c35.3 0 64 28.7 64 64l0 64c0 8.8-7.4 15.7-15.7 18.6-18.8 6.5-32.3 24.4-32.3 45.4s13.5 38.9 32.3 45.4c8.3 2.9 15.7 9.8 15.7 18.6l0 64c0 35.3-28.7 64-64 64L64 448c-35.3 0-64-28.7-64-64L0 128zm416 56a24 24 0 1 0 0-48 24 24 0 1 0 0 48zm0 9 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L24` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2629) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L24)

```diff
-     }, bh.e = bh.c
+     }, xm.i = xm.e
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L26` → after: `L2631-L2639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2631-L2639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2631-L2639) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L26)

```diff
-   11265: (hh, bh) => {
+   12551: (mm, xm, Qm) => {
+     var am = Qm(12560);
+     xm.d = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.g = xm.d, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12560: (mm, xm) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L30-L33` → after: `L2643-L2646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2643-L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2643-L2646) · [Before (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L30-L33)

```diff
-     var Bh = "bolt",
-       xh = [9889, "zap"],
-       Vh = "f0e7",
-       kh = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     var Qm = "trash-can",
+       am = [61460, "trash-alt"],
+       Xm = "f2ed",
+       Om = "M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L38` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2651) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L38)

```diff
-     }, bh.faBolt = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+     }, xm.faTrashCan = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L40-L45` → after: `L2653-L2658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2653-L2658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2653-L2658) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L40-L45)

```diff
-   11342: (hh, bh) => {
-     var Bh = "circle",
-       xh = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Vh = "f111",
-       kh = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     bh.b = {
+   12565: (mm, xm) => {
+     var Qm = "tree-christmas",
+       am = [127876],
+       Xm = "f7db",
+       Om = "M403.8 170.2l1.8 2.6c3.7 6.2 4.2 13.9 1 20.6-3.6 7.6-11.3 12.5-19.7 12.5l-27.8 0 91.2 106.6c6.1 7.1 7.5 17.1 3.6 25.6-3.9 8.5-12.5 14-21.8 14l-53 0 103.2 120.4 2.1 2.8c4.3 6.8 5 15.4 1.5 22.8-3.9 8.5-12.5 14-21.8 14L48 512c-9.4 0-17.9-5.5-21.8-14-3.9-8.5-2.5-18.5 3.6- … [truncated]
+     xm.d = {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L49` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2662) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L49)

```diff
-     }, bh.f = bh.b
+     }, xm.h = xm.d
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L51-L56` → after: `L2664-L2672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2664-L2672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2664-L2672) · [Before (L51-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L51-L56)

```diff
-   42104: (hh, bh) => {
-     var Bh = "cloud",
-       xh = [9729],
-       Vh = "f0c2",
-       kh = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     bh.d = {
+   11728: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "triangle-exclamation",
+       am = [9888, "exclamation-triangle", "warning"],
+       Xm = "f071",
+       Om = "M256 0c14.7 0 28.2 8.1 35.2 21l216 400c6.7 12.4 6.4 27.4-.8 39.5S486.1 480 472 480L40 480c-14.1 0-27.2-7.4-34.4-19.5s-7.5-27.1-.8-39.5l216-400c7-12.9 20.5-21 35.2-21zm0 352a32 32 0 1 0 0 64 32 32 0 1 0 0-64zm0-192c-18.2 0-32.7 15.5-31.4 33.7l7.4 104c.9 12.5 11.4 22.3  … [truncated]
+     xm.definition = {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L59-L60` → after: `L2675-L2676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2675-L2676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2675-L2676) · [Before (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L59-L60)

```diff
-       icon: [576, 512, xh, Vh, kh]
-     }, bh.f = bh.d
+       icon: [512, 512, am, Xm, Om]
+     }, xm.faTriangleExclamation = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 512, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L62-L67` → after: `L2678-L2683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2678-L2683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2678-L2683) · [Before (L62-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L62-L67)

```diff
-   42113: (hh, bh) => {
-     var Bh = "club",
-       xh = [9827],
-       Vh = "f327",
-       kh = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
-     bh.e = {
+   12570: (mm, xm) => {
+     var Qm = "trophy",
+       am = [127942],
+       Xm = "f091",
+       Om = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     xm.b = {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L71` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2687) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L71)

```diff
-     }, bh.h = bh.e
+     }, xm.d = xm.b
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L73-L77` → after: `L2689-L2693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2689-L2693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2689-L2693) · [Before (L73-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L73-L77)

```diff
-   42117: (hh, bh) => {
-     var Bh = "diamond",
-       xh = [9830],
-       Vh = "f219",
-       kh = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+   12574: (mm, xm) => {
+     var Qm = "truck",
+       am = [128666, 9951],
+       Xm = "f0d1",
+       Om = "M0 96C0 60.7 28.7 32 64 32l288 0c35.3 0 64 28.7 64 64l0 32 50.7 0c17 0 33.3 6.7 45.3 18.7L557.3 192c12 12 18.7 28.3 18.7 45.3L576 384c0 35.3-28.7 64-64 64l-3.3 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64l-102.6 0c-10.4 36.9-44.4 64-84.7 64s-74.2-27.1-84.7-64L64 44 … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L81-L82` → after: `L2697-L2698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2697-L2698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2697-L2698) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L81-L82)

```diff
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.e = bh.b
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.b
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L84-L88` → after: `L2700-L2704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2700-L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2700-L2704) · [Before (L84-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L84-L88)

```diff
-   11720: (hh, bh) => {
-     var Bh = "flag",
-       xh = [127988, 61725],
-       Vh = "f024",
-       kh = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+   12577: (mm, xm) => {
+     var Qm = "up-from-bracket",
+       am = [],
+       Xm = "e590",
+       Om = "M241 7c-9.4-9.4-24.6-9.4-33.9 0L63 151c-6.9 6.9-8.9 17.2-5.2 26.2S70.3 192 80 192l80 0 0 112c0 26.5 21.5 48 48 48l32 0c26.5 0 48-21.5 48-48l0-112 80 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2L241 7zM64 352c0-17.7-14.3-32-32-32S0 334.3 0 352l0 64c0 53 43 96 96 96l256 … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L93` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2709) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L93)

```diff
-     }, bh.f = bh.c
+     }, xm.e = xm.c
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L95-L99` → after: `L2711-L2715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2711-L2715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2711-L2715) · [Before (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L95-L99)

```diff
-   11869: (hh, bh) => {
-     var Bh = "heart",
-       xh = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
-       Vh = "f004",
-       kh = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+   12584: (mm, xm) => {
+     var Qm = "upload",
+       am = [],
+       Xm = "f093",
+       Om = "M256 109.3L256 320c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-210.7-41.4 41.4c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l96-96c12.5-12.5 32.8-12.5 45.3 0l96 96c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 109.3zM224 400c44.2 0 80-35.8 80-80l80 0c35.3 0 64 28.7 64 64 … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L103-L104` → after: `L2719-L2720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2719-L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2719-L2720) · [Before (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L103-L104)

```diff
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.d = bh.c
+       icon: [448, 512, am, Xm, Om]
+     }, xm.e = xm.c
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L106-L111` → after: `L2722-L2727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2722-L2727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2722-L2727) · [Before (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L106-L111)

```diff
-   42125: (hh, bh) => {
-     var Bh = "hexagon",
-       xh = [11043],
-       Vh = "f312",
-       kh = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
-     bh.b = {
+   12592: (mm, xm) => {
+     var Qm = "user",
+       am = [128100, 62144, 62470, "user-alt", "user-large"],
+       Xm = "f007",
+       Om = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     xm.e = {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L114-L115` → after: `L2730-L2731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2730-L2731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2730-L2731) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L114-L115)

```diff
-       icon: [576, 512, xh, Vh, kh]
-     }, bh.d = bh.b
+       icon: [448, 512, am, Xm, Om]
+     }, xm.i = xm.e
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L117-L122` → after: `L2733-L2738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2733-L2738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2733-L2738) · [Before (L117-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L117-L122)

```diff
-   12096: (hh, bh) => {
-     var Bh = "moon",
-       xh = [127769, 9214],
-       Vh = "f186",
-       kh = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
-     bh.d = {
+   12595: (mm, xm) => {
+     var Qm = "user-astronaut",
+       am = [],
+       Xm = "f4fb",
+       Om = "M224 336c74.6 0 138.4-46.4 164-112l4 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24l-4 0C362.4 30.4 298.6-16 224-16S85.6 30.4 60 96l-4 0c-13.3 0-24 10.7-24 24l0 80c0 13.3 10.7 24 24 24l4 0c25.6 65.6 89.4 112 164 112zM208 80l32 0c53 0 96 43 96 96s-43 96-96 96l-32 0c- … [truncated]
+     xm.c = {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L125-L126` → after: `L2741-L2742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2741-L2742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2741-L2742) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L125-L126)

```diff
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.f = bh.d
+       icon: [448, 512, am, Xm, Om]
+     }, xm.f = xm.c
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L128-L129` → after: `L2744-L2745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2744-L2745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2744-L2745) · [Before (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L128-L129)

```diff
-   12198: (hh, bh) => {
-     var Bh = "person-military-pointing",
+   12604: (mm, xm) => {
+     var Qm = "user-check",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L131-L133` → after: `L2747-L2749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2747-L2749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2747-L2749) · [Before (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L131-L133)

```diff
-       Vh = "e54a",
-       kh = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
-     bh.d = {
+       Xm = "f4fc",
+       Om = "M286 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L78 512c-16.4 0-29.7-13.3-29.7-29.7 0-98.5 79.8-178.3 178.3-178.3l59.4 0zM585.7 105.9c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5L522.1 274.9c-4.2 5.7-10.7 9.4-17.7 9.8s-14-2.2-18.9-7.3l-46.4-48c-9.2- … [truncated]
+     xm.e = {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L136-L137` → after: `L2752-L2772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2752-L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2752-L2772) · [Before (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L136-L137)

```diff
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.h = bh.d
+       icon: [640, 512, am, Xm, Om]
+     }, xm.f = xm.e
+   },
+   12609: (mm, xm) => {
+     var Qm = "user-clock",
+       am = [],
+       Xm = "f4fd",
+       Om = "M224 8a120 120 0 1 1 0 240 120 120 0 1 1 0-240zM194.3 304l59.4 0c3.9 0 7.9 .1 11.8 .4-16.2 28.2-25.5 60.8-25.5 95.6 0 41.8 13.4 80.5 36 112L45.7 512C29.3 512 16 498.7 16 482.3 16 383.8 95.8 304 194.3 304zM288 400a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-80c-8.8 0 … [truncated]
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.e
+   },
+   12615: (mm, xm, Qm) => {
+     var am = Qm(12620);
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L139` → after: `L2774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2774) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L139)

```diff
-   11111: (hh, bh) => {
+   12620: (mm, xm) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L143-L145` → after: `L2778-L2781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2778-L2781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2778-L2781) · [Before (L143-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L143-L145)

```diff
-     var Bh = "plus",
-       xh = [10133, 61543, "add"],
-       Vh = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     var Qm = "user-group",
+       am = [128101, "user-friends"],
+       Xm = "f500",
+       Om = "M64 128a112 112 0 1 1 224 0 112 112 0 1 1 -224 0zM0 464c0-97.2 78.8-176 176-176s176 78.8 176 176l0 6c0 23.2-18.8 42-42 42L42 512c-23.2 0-42-18.8-42-42l0-6zM432 64a96 96 0 1 1 0 192 96 96 0 1 1 0-192zm0 240c79.5 0 144 64.5 144 144l0 22.4c0 23-18.6 41.6-41.6 41.6l-144.8 … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L149-L150` → after: `L2785-L2786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2785-L2786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2785-L2786) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L149-L150)

```diff
-       icon: [448, 512, xh, "2b", Vh]
-     }, bh.faPlus = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = "2b", bh.svgPathData = Vh, bh.aliases = xh
+       icon: [576, 512, am, Xm, Om]
+     }, xm.faUserGroup = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 576, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L152-L157` → after: `L2788-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2788-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2788-L2796) · [Before (L152-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L152-L157)

```diff
-   12391: (hh, bh) => {
-     var Bh = "snowflake",
-       xh = [10052, 10054],
-       Vh = "f2dc",
-       kh = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     bh.e = {
+   12624: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "user-group-crown",
+       am = ["users-crown"],
+       Xm = "f6a5",
+       Om = "M240 128c0 35.3-28.7 64-64 64s-64-28.7-64-64l128 0zM64 25.9L64 128c0 61.9 50.1 112 112 112s112-50.1 112-112l0-102.1c0-11.9-12.5-19.6-23.2-14.3L234.3 26.8c-6.2 3.1-13.6 1.9-18.5-3L187.3-4.7c-6.2-6.2-16.4-6.2-22.6 0L136.2 23.8c-4.9 4.9-12.3 6.1-18.5 3L87.2 11.6C76.5 6.3 … [truncated]
+     xm.definition = {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L160-L161` → after: `L2799-L2800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2799-L2800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2799-L2800) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L160-L161)

```diff
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.g = bh.e
+       icon: [576, 512, am, Xm, Om]
+     }, xm.faUserGroupCrown = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 576, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L163-L167` → after: `L2802-L2806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2802-L2806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2802-L2806) · [Before (L163-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L163-L167)

```diff
-   42134: (hh, bh) => {
-     var Bh = "spade",
-       xh = [9824],
-       Vh = "f2f4",
-       kh = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+   12630: (mm, xm) => {
+     var Qm = "user-magnifying-glass",
+       am = [],
+       Xm = "e5c5",
+       Om = "M224 248c20.9 0 40.5-5.3 57.7-14.7 10.7-12.2 23.2-22.9 37.1-31.6 15.8-20.3 25.2-45.9 25.2-73.6 0-66.3-53.7-120-120-120S104 61.7 104 128 157.7 248 224 248zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c.6 0 1.1 0 1.7 0-90.9-2.1-164-76.5-164-168 … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L171-L172` → after: `L2810-L2811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2810-L2811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2810-L2811) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L171-L172)

```diff
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.g = bh.c
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.c
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L174-L175` → after: `L2813-L2814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2813-L2814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2813-L2814) · [Before (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L174-L175)

```diff
-   12401: (hh, bh) => {
-     var Bh = "sparkle",
+   12633: (mm, xm) => {
+     var Qm = "user-minus",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L177-L179` → after: `L2816-L2818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2816-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2816-L2818) · [Before (L177-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L177-L179)

```diff
-       Vh = "e5d6",
-       kh = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
-     bh.b = {
+       Xm = "f503",
+       Om = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM256 248a120 120 0 1 1 0-240 120 120 0 1 1 0 240zm344-96c13.3 0 24 10.7 24 24s-10.7 24-24 24l-144 0c-13.3 0-24-10.7-24-24s10.7-2 … [truncated]
+     xm.e = {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L182-L183` → after: `L2821-L2822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2821-L2822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2821-L2822) · [Before (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L182-L183)

```diff
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.f = bh.b
+       icon: [640, 512, am, Xm, Om]
+     }, xm.h = xm.e
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L185-L189` → after: `L2824-L2828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2824-L2828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2824-L2828) · [Before (L185-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L185-L189)

```diff
-   42143: (hh, bh) => {
-     var Bh = "square",
-       xh = [9632, 9723, 9724, 61590],
-       Vh = "f0c8",
-       kh = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+   12638: (mm, xm) => {
+     var Qm = "user-plus",
+       am = [],
+       Xm = "f234",
+       Om = "M285.7 304c98.5 0 178.3 79.8 178.3 178.3 0 16.4-13.3 29.7-29.7 29.7L77.7 512C61.3 512 48 498.7 48 482.3 48 383.8 127.8 304 226.3 304l59.4 0zM528 80c13.3 0 24 10.7 24 24l0 48 48 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-48 0 0 48c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-48-4 … [truncated]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L194` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2844) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L194)

```diff
-     }, bh.d = bh.c
+     }, xm.e = xm.d
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L196-L201` → after: `L2846-L2851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2846-L2851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2846-L2851) · [Before (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L196-L201)

```diff
-   12419: (hh, bh) => {
-     var Bh = "star",
-       xh = [11088, 61446],
-       Vh = "f005",
-       kh = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
-     bh.e = {
+   12651: (mm, xm) => {
+     var Qm = "user-slash",
+       am = [62714, "user-alt-slash", "user-large-slash"],
+       Xm = "f506",
+       Om = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L311.5 245.7c55-10.9 96.5-59.5 96.5-117.7 0-66.3-53.7-120-120-120-58.2 0-106.8 41.5-117.7 96.5L41-24.9zM235.6 305.4C147.9 316.6 80 391.5 80 482.3 80 498.7 93.3 512 109.7 512 … [truncated]
+     xm.d = {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L205` → after: `L2855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2855) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L205)

```diff
-     }, bh.i = bh.e
+     }, xm.e = xm.d
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L207-L211` → after: `L2857-L2862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2857-L2862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2857-L2862) · [Before (L207-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L207-L211)

```diff
-   42149: (hh, bh) => {
-     var Bh = [9728],
-       xh = "f185",
-       Vh = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     bh.c = {
+   12660: (mm, xm) => {
+     var Qm = "user-unlock",
+       am = [],
+       Xm = "e058",
+       Om = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l259.6 0c-.9-5.2-1.3-10.6-1.3-16.1l0-96c0-28.5 12.4-54 32-71.5l0-4.3c-24.6-12.8-52.6-20.1-82.3-20.1l-59.4 0zM496 304l48 0c0-44.2-35.8-80-80-80s-80 35.8-80 8 … [truncated]
+     xm.e = {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L213` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2864) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L213)

```diff
-       iconName: "sun",
+       iconName: Qm,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L215` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2866) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L215)

```diff
-     }, bh.d = bh.c
+     }, xm.f = xm.e
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L217-L221` → after: `L2868-L2869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2868-L2869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2868-L2869) · [Before (L217-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L217-L221)

```diff
-   42153: (hh, bh) => {
-     var Bh = "triangle",
-       xh = [9650],
-       Vh = "f2ec",
-       kh = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+   12667: (mm, xm, Qm) => {
+     var am = Qm(12624);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L225-L226` → after: `L2884-L2885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2884-L2885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2884-L2885) · [Before (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L225-L226)

```diff
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.i = bh.e
+       icon: [640, 512, am, Xm, Om]
+     }, xm.g = xm.d
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L228-L233` → after: `L2887-L2917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2887-L2917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2887-L2917) · [Before (L228-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L228-L233)

```diff
-   12515: (hh, bh) => {
-     var Bh = "trophy",
-       xh = [127942],
-       Vh = "f091",
-       kh = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     bh.d = {
+   12683: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "video",
+       am = ["video-camera"],
+       Xm = "f03d",
+       Om = "M96 64c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L96 64zM464 336l73.5 58.8c4.2 3.4 9.4 5.2 14.8 5.2 13.1 0 23.7-10.6 23.7-23.7l0-240.6c0-13.1-10.6-23.7-23.7-23.7-5.4 0-10.6 1.8-14.8 5.2L464 176 464 336z";
+     xm.definition = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.faVideo = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 576, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
+   },
+   12688: (mm, xm, Qm) => {
+     var am = Qm(12683);
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L237` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2921) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L237)

```diff
-     }, bh.g = bh.d
+     }, xm.faVolume = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 512, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L239-L244` → after: `L2923-L2939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2923-L2939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2923-L2939) · [Before (L239-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L239-L244)

```diff
-   12538: (hh, bh) => {
-     var Bh = "user",
-       xh = [128100, 62144, 62470, "user-alt", "user-large"],
-       Vh = "f007",
-       kh = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
-     bh.e = {
+   12700: (mm, xm, Qm) => {
+     var am = Qm(12708);
+     xm.c = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.d = xm.c, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12708: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "volume-low",
+       am = [128264, "volume-down"],
+       Xm = "f027",
+       Om = "M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227 … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L248` → after: `L2943-L2973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2943-L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2943-L2973) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L248)

```diff
-     }, bh.i = bh.e
+     }, xm.faVolumeLow = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
+   },
+   12717: (mm, xm, Qm) => {
+     var am = Qm(12695);
+     xm.b = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.e = xm.b, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12726: (mm, xm) => {
+     var Qm = "volume-slash",
+       am = [128263],
+       Xm = "f2e2",
+       Om = "M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-249-249 0-187.3c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L179.8 114 41-24.9zM90.2 160L80 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48l48 0 134.1 119.2c6.4  … [truncated]
+     xm.b = {
+ ... (15 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L250` → after: `L2975-L2983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2975-L2983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2975-L2983) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L250)

```diff
-   12661: (hh, bh) => {
+   12733: (mm, xm, Qm) => {
+     var am = Qm(11728);
+     xm.c = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.f = xm.c, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12739: (mm, xm) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L264` → after: `L2997-L3013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R2997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L2997-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L2997-L3013) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L264)

```diff
-   12678: (hh, bh) => {
+   12741: (mm, xm, Qm) => {
+     var am = Qm(12739);
+     xm.e = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.h = xm.e, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12745: (mm, xm, Qm) => {
+     var am = Qm(12739);
+     xm.c = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.g = xm.c, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L269` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R3018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L3018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L3018) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L269)

```diff
-     bh.e = {
+     xm.b = {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L273` → after: `L3022-L3031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R3022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L3022-L3031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L3022-L3031) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L273)

```diff
-     }, bh.i = bh.e
+     }, xm.e = xm.b
+   },
+   12758: (mm, xm) => {
+     var Qm = [120],
+       am = "M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-9.5-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 9.5 45.1-4.1L192 306 327.4 468.5c11.3 13.6 31.5 15.4 45.1 4.1s15.4-31.5 4.1-45.1L233.7 2 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: "x",
+       icon: [384, 512, Qm, "58", am]
+     }, xm.h = xm.d
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L275-L276` → after: `L3033-L3037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R3033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L3033-L3037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L3033-L3037) · [Before (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L275-L276)

```diff
-   12697: (hh, bh, Bh) => {
-     var xh = Bh(11265);
+   12767: (mm, xm) => {
+     var Qm = "xmark",
+       am = [128473, 10005, 10006, 10060, 215, "close", "multiply", "remove", "times"],
+       Xm = "f00d",
+       Om = "M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 … [truncated]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L281` → after: `L3050-L3063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R3050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L3050-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/227.js#L3050-L3063) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/227.js#L281)

```diff
-     }, bh.g = bh.c, xh.prefix, xh.iconName, xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData, xh.aliases
+     }, xm.f = xm.e, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   },
+   12778: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Xm,
+       e: () => Om
+     });
+     var am = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       Xm = am,
+       Om = am
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/228.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/228.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L4-L132` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L4-L13) · [Before (L4-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L4-L132)

```diff
-   13528: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Xh,
-       h: () => th,
-       l: () => fh,
-       m: () => Hh,
-       p: () => Th,
-       t: () => Wh
-     });
-     Bh(52);
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(747),
-       Oh = Bh(3645),
-       vh = Bh(1467),
-       Zh = Bh(5596),
- ... (113 more removed lines; see GitHub link above)
+   12903: (mm, xm) => {
+     var Qm = "youtube",
+       am = [61802],
+       Xm = "f167",
+       Om = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     xm.e = {
+       prefix: "fab",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.e
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L134-L325` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L15-L24) · [Before (L134-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L134-L325)

```diff
-   13525: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Ih,
-       g: () => Lh,
-       k: () => ph
-     });
-     var xh = Bh(52),
-       Vh = Bh(7492),
-       kh = Bh(1388),
-       Oh = Bh(1910),
-       vh = Bh(23),
-       Zh = Bh(6928),
-       Rh = Bh(3645),
-       nh = Bh(747),
-       oh = Bh(2639),
-       Wh = Bh(2706),
- ... (176 more removed lines; see GitHub link above)
+   42015: (mm, xm) => {
+     var Qm = "anchor",
+       am = [9875],
+       Xm = "f13d",
+       Om = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.h = xm.e
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L327-L330` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L26-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L26-L28) · [Before (L327-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L327-L330)

```diff
-   13484: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Oh,
-       c: () => kh
+   11424: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L332-L335` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L30-L38) · [Before (L332-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L332-L335)

```diff
-     var xh = Bh(2613);
-     const Vh = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       kh = hh => "string" === typeof hh.icon && "" !== hh.icon && "string" === typeof hh.keycode && Vh.test(hh.keycode),
-       Oh = hh => "Space" === hh ? "_" : xh.h[hh]
+     var Qm = "bolt",
+       am = [9889, "zap"],
+       Xm = "f0e7",
+       Om = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     xm.definition = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.faBolt = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L337-L345` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L40-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L40-L49) · [Before (L337-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L337-L345)

```diff
-   13542: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Vh
-     });
-     var xh = Bh(19);
- 
-     function Vh() {
-       return !xh.d.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+   11504: (mm, xm) => {
+     var Qm = "circle",
+       am = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Xm = "f111",
+       Om = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.e = xm.c
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L347-L513` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L51-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L51-L60) · [Before (L347-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L347-L513)

```diff
-   13572: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => oh,
-       g: () => th,
-       i: () => Hh,
-       l: () => mh,
-       o: () => fh,
-       q: () => Kh,
-       r: () => Xh
-     });
-     var xh = Bh(52),
-       Vh = Bh(4875),
-       kh = Bh(23),
-       Oh = Bh(19),
-       vh = Bh(13577),
-       Zh = Bh(13563),
- ... (151 more removed lines; see GitHub link above)
+   42022: (mm, xm) => {
+     var Qm = "cloud",
+       am = [9729],
+       Xm = "f0c2",
+       Om = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.f = xm.c
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L515-L551` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L62-L71) · [Before (L515-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L515-L551)

```diff
-   13536: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       A: () => Hh,
-       D: () => oh,
-       H: () => nh,
-       J: () => Wh,
-       M: () => Th,
-       e: () => kh,
-       i: () => vh,
-       m: () => Rh,
-       o: () => Zh,
-       q: () => Oh,
-       s: () => Vh,
-       w: () => xh
-     });
-     const xh = 14,
- ... (21 more removed lines; see GitHub link above)
+   42024: (mm, xm) => {
+     var Qm = "club",
+       am = [9827],
+       Xm = "f327",
+       Om = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.g = xm.d
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L553-L651` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L73-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L73-L82) · [Before (L553-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L553-L651)

```diff
-   13561: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => oh,
-       g: () => Th,
-       i: () => Hh
-     });
-     var xh = Bh(52),
-       Vh = Bh(19),
-       kh = Bh(13563),
-       Oh = Bh(13572),
-       vh = Bh(5554),
-       Zh = Bh(13528),
-       Rh = Bh(13577),
-       nh = Bh(2275);
-     const oh = 150,
-       Wh = 1e3;
- ... (83 more removed lines; see GitHub link above)
+   42032: (mm, xm) => {
+     var Qm = "diamond",
+       am = [9830],
+       Xm = "f219",
+       Om = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.i = xm.e
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L653-L667` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L84-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L84-L93) · [Before (L653-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L653-L667)

```diff
-   13611: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Oh
-     });
-     var xh = Bh(52),
-       Vh = Bh(13501),
-       kh = Bh(4869);
- 
-     function Oh() {
-       const hh = (0, kh.h)("shopInfo"),
-         [, bh] = (0, xh.useState)((() => (0, Vh.c)(hh)));
-       return (0, kh.g)("shopInfo", (hh => {
-         bh((0, Vh.c)(hh))
-       })), !(0, Vh.c)(hh)
-     }
+   11834: (mm, xm) => {
+     var Qm = "flag",
+       am = [127988, 61725],
+       Xm = "f024",
+       Om = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L669-L711` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L95-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L95-L104) · [Before (L669-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L669-L711)

```diff
-   13480: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => kh,
-       d: () => Oh,
-       f: () => vh,
-       j: () => Vh
-     });
-     var xh = Bh(13484);
-     const Vh = hh => {
-         const bh = [];
-         hh.holdingGun && bh.push({
-           kind: "reload"
-         }), hh.touchscreenActionButton && bh.push({
-           kind: "touchButton",
-           label: hh.touchscreenActionButton
-         });
- ... (27 more removed lines; see GitHub link above)
+   11960: (mm, xm) => {
+     var Qm = "heart",
+       am = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       Xm = "f004",
+       Om = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.e = xm.d
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L713-L741` → after: `L106-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L106-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L106-L115) · [Before (L713-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L713-L741)

```diff
-   13476: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => nh,
-       g: () => Th,
-       k: () => oh,
-       o: () => Hh
-     });
-     var xh = Bh(52),
-       Vh = Bh(23),
-       kh = Bh(1910),
-       Oh = Bh(13480),
-       vh = Bh(13487);
-     let Zh = null;
-     const Rh = () => Zh,
-       nh = hh => {
-         (0, Oh.f)(Zh, hh) || (Zh = hh, Vh.i.OW(vh.f, Zh))
- ... (13 more removed lines; see GitHub link above)
+   42038: (mm, xm) => {
+     var Qm = "hexagon",
+       am = [11043],
+       Xm = "f312",
+       Om = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.e = xm.c
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L743-L759` → after: `L117-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L117-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L117-L126) · [Before (L743-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L743-L759)

```diff
-   13487: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => kh,
-       f: () => xh,
-       j: () => Vh,
-       k: () => vh,
-       n: () => Zh,
-       p: () => Rh,
-       r: () => Oh
-     });
-     const xh = "controllerActionHintChanged",
-       Vh = "controllerActionWheelHintChanged",
-       kh = "controllerOpenChat",
-       Oh = "controllerSneakToggledChanged",
-       vh = "controllerAttackLatchedChanged",
-       Zh = "controllerDropStackHoldChanged",
- ... (1 more removed lines; see GitHub link above)
+   12186: (mm, xm) => {
+     var Qm = "moon",
+       am = [127769, 9214],
+       Xm = "f186",
+       Om = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.d = xm.c
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L761-L792` → after: `L128-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L128-L137) · [Before (L761-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L761-L792)

```diff
-   13417: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Oh,
-       g: () => kh,
-       k: () => Zh,
-       l: () => vh
-     });
-     var xh = Bh(1910),
-       Vh = Bh(1867);
-     const kh = "controllerInventoryCursorChanged",
-       Oh = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
- ... (16 more removed lines; see GitHub link above)
+   12261: (mm, xm) => {
+     var Qm = "person-military-pointing",
+       am = [],
+       Xm = "e54a",
+       Om = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L794-L802` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L139-L141) · [Before (L794-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L794-L802)

```diff
-   13412: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Wh,
-       f: () => vh,
-       h: () => Zh,
-       l: () => Oh,
-       n: () => kh,
-       o: () => nh,
-       p: () => oh
+   11292: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L804-L828` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L143-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L143-L150) · [Before (L804-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L804-L828)

```diff
-     let xh = null;
-     const Vh = new Set,
-       kh = hh => (xh = hh, () => {
-         if (xh === hh) {
-           xh = null;
-           for (const hh of Vh) hh()
-         }
-       }),
-       Oh = hh => (Vh.add(hh), () => {
-         Vh.delete(hh)
-       }),
-       vh = () => xh,
-       Zh = () => null !== xh;
-     let Rh = null;
-     const nh = hh => {
-         Rh = hh
- ... (9 more removed lines; see GitHub link above)
+     var Qm = "plus",
+       am = [10133, 61543, "add"],
+       Xm = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     xm.definition = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, "2b", Xm]
+     }, xm.faPlus = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = "2b", xm.svgPathData = Xm, xm.aliases = am
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L830-L853` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L152-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L152-L161) · [Before (L830-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L830-L853)

```diff
-   13426: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh,
-       h: () => Oh
-     });
-     var xh = Bh(52);
-     const Vh = new WeakMap,
-       kh = hh => {
-         var bh, Bh;
-         return null !== (bh = null === (Bh = Vh.get(hh)) || void 0 === Bh ? void 0 : Bh.current) && void 0 !== bh ? bh : null
-       },
-       Oh = (hh, bh) => {
-         const Bh = (0, xh.useRef)(bh);
-         Bh.current = bh;
-         const kh = (0, xh.useRef)(null);
-         (0, xh.useEffect)((() => {
- ... (8 more removed lines; see GitHub link above)
+   12442: (mm, xm) => {
+     var Qm = "snowflake",
+       am = [10052, 10054],
+       Xm = "f2dc",
+       Om = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L855-L871` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L163-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L163-L172) · [Before (L855-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L855-L871)

```diff
-   13600: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Oh,
-       h: () => Zh,
-       i: () => vh
-     });
-     Bh(23);
-     var xh = Bh(2634),
-       Vh = Bh(1867),
-       kh = Bh(1851);
-     const Oh = hh => {
-         var bh, Bh;
-         return (0, kh.i)() && null !== (bh = null === (Bh = (0, Vh.g)()) || void 0 === Bh ? void 0 : Bh.getGlyphForNoaAction(hh)) && void 0 !== bh ? bh : null
-       },
-       vh = "controllerGlyph:",
-       Zh = hh => hh.startsWith(vh);
- ... (1 more removed lines; see GitHub link above)
+   42047: (mm, xm) => {
+     var Qm = "spade",
+       am = [9824],
+       Xm = "f2f4",
+       Om = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     xm.c = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.g = xm.c
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L873-L932` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L174-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L174-L183) · [Before (L873-L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L873-L932)

```diff
-   12881: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Oh,
-       i: () => Zh,
-       k: () => kh
-     });
-     const xh = (hh, bh) => {
-         var Bh, xh;
-         return null !== (Bh = hh && (null === (xh = Object.getOwnPropertyDescriptor(hh, bh)) || void 0 === xh ? void 0 : xh.get)) && void 0 !== Bh ? Bh : null
-       },
-       Vh = hh => {
-         const bh = hh.vendorName;
-         return "string" === typeof bh ? bh : void 0
-       },
-       kh = hh => {
-         const bh = hh;
- ... (44 more removed lines; see GitHub link above)
+   12453: (mm, xm) => {
+     var Qm = "sparkle",
+       am = [],
+       Xm = "e5d6",
+       Om = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L934-L975` → after: `L185-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L185-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L185-L194) · [Before (L934-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L934-L975)

```diff
-   12872: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Oh,
-       f: () => xh,
-       h: () => kh,
-       i: () => Vh
-     });
-     const xh = {
-         min: .1,
-         max: .3
-       },
-       Vh = 1e3,
-       kh = 100;
-     class Oh {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
- ... (26 more removed lines; see GitHub link above)
+   42050: (mm, xm) => {
+     var Qm = "square",
+       am = [9632, 9723, 9724, 61590],
+       Xm = "f0c8",
+       Om = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+     xm.b = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.c = xm.b
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L977-L1015` → after: `L196-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L196-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L196-L205) · [Before (L977-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L977-L1015)

```diff
-   12883: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Vh
-     });
-     const xh = hh => ({
-         pressed: hh,
-         value: hh ? 1 : 0
-       }),
-       Vh = hh => {
-         const bh = bh => {
-             var Bh;
-             return null !== (Bh = hh.buttons[bh]) && void 0 !== Bh ? Bh : xh(!1)
-           },
-           Bh = bh => {
-             var Bh;
-             return null !== (Bh = hh.axes[bh]) && void 0 !== Bh ? Bh : 0
- ... (23 more removed lines; see GitHub link above)
+   12472: (mm, xm) => {
+     var Qm = "star",
+       am = [11088, 61446],
+       Xm = "f005",
+       Om = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.g = xm.d
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L1017-L1035` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L207-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L207-L215) · [Before (L1017-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L1017-L1035)

```diff
-   13446: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => kh,
-       h: () => Vh
-     });
-     let xh = null;
-     const Vh = function(hh) {
-         const bh = {
-           cycle: hh,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return xh = bh, () => {
-           xh === bh && (xh = null)
-         }
-       },
-       kh = () => {
- ... (3 more removed lines; see GitHub link above)
+   42056: (mm, xm) => {
+     var Qm = [9728],
+       am = "f185",
+       Xm = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     xm.d = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, Qm, am, Xm]
+     }, xm.g = xm.d
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L1037-L1056` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L217-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L217-L226) · [Before (L1037-L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L1037-L1056)

```diff
-   13553: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Vh,
-       h: () => Oh,
-       i: () => kh,
-       l: () => xh,
-       n: () => vh,
-       p: () => Rh,
-       r: () => nh
-     });
-     const xh = "controllerActionWheelOpen",
-       Vh = "controllerActionWheelAim",
-       kh = "controllerActionWheelCommit",
-       Oh = "controllerActionWheelClose",
-       vh = "controllerActionWheelPick";
-     let Zh = !1;
- ... (4 more removed lines; see GitHub link above)
+   42065: (mm, xm) => {
+     var Qm = "triangle",
+       am = [9650],
+       Xm = "f2ec",
+       Om = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     xm.d = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.h = xm.d
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L1058-L1067` → after: `L228-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L228-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L228-L237) · [Before (L1058-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L1058-L1067)

```diff
-   13544: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh,
-       e: () => Vh
-     });
-     let xh = 0;
-     const Vh = () => {
-         xh++
-       },
-       kh = () => xh
+   12570: (mm, xm) => {
+     var Qm = "trophy",
+       am = [127942],
+       Xm = "f091",
+       Om = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+     xm.b = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [512, 512, am, Xm, Om]
+     }, xm.d = xm.b
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L1069-L1086` → after: `L239-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L239-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L239-L248) · [Before (L1069-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L1069-L1086)

```diff
-   13438: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Zh,
-       c: () => Vh,
-       d: () => Oh,
-       e: () => kh,
-       g: () => xh,
-       j: () => Rh
-     });
-     const xh = "controllerQuickChatWheelOpen",
-       Vh = "controllerQuickChatWheelAim",
-       kh = "controllerQuickChatWheelCommit",
-       Oh = "controllerQuickChatWheelClose";
-     let vh = !1;
-     const Zh = () => vh,
-       Rh = hh => {
- ... (2 more removed lines; see GitHub link above)
+   12592: (mm, xm) => {
+     var Qm = "user",
+       am = [128100, 62144, 62470, "user-alt", "user-large"],
+       Xm = "f007",
+       Om = "M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z";
+     xm.e = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [448, 512, am, Xm, Om]
+     }, xm.i = xm.e
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L1088-L1090` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L250-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L250-L252) · [Before (L1088-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L1088-L1090)

```diff
-   13563: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => fh
+   12739: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L1092-L1172` → after: `L254-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L254-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L254-L262) · [Before (L1092-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L1092-L1172)

```diff
-     var xh = Bh(1578),
-       Vh = Bh(7411),
-       kh = Bh(12881),
-       Oh = Bh(1869),
-       vh = Bh(12872),
-       Zh = Bh(1883),
-       Rh = Bh(12883),
-       nh = Bh(1197);
-     const oh = 2e3,
-       Wh = 300,
-       Th = .25,
-       Hh = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       th = ["pointermove", "touchmove"];
- 
-     function fh() {
-       let hh = performance.now();
- ... (65 more removed lines; see GitHub link above)
+     var Qm = "wifi",
+       am = ["wifi-3", "wifi-strong"],
+       Xm = "f1eb",
+       Om = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     xm.definition = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.faWifi = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 576, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L1174-L1193` → after: `L264-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L264-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L264-L273) · [Before (L1174-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L1174-L1193)

```diff
-   13501: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Oh
-     });
-     var xh = Bh(13504),
-       Vh = Bh(419),
-       kh = Bh(810);
- 
-     function Oh(hh) {
-       var bh, Bh;
-       if ((0, Vh.K)(hh)) return !0;
-       const Oh = null !== (bh = null === (Bh = kh.siteUsedData[kh.siteUsed]) || void 0 === Bh ? void 0 : Bh.adConfig.showRewardedAds) && void 0 !== bh && bh;
-       for (const Vh in hh) {
-         const bh = hh[Vh];
-         if (null !== bh && void 0 !== bh && bh.items)
-           for (const hh in bh.items)
- ... (4 more removed lines; see GitHub link above)
+   12753: (mm, xm) => {
+     var Qm = "wrench",
+       am = [128295],
+       Xm = "f0ad",
+       Om = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     xm.b = {
+       prefix: "fas",
+       iconName: Qm,
+       icon: [576, 512, am, Xm, Om]
+     }, xm.e = xm.b
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L1195` → after: `L275-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L275-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/228.js#L275-L282) · [Before (L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/228.js#L1195)

```diff
-   13595: () => {}
+   12775: (mm, xm, Qm) => {
+     var am = Qm(11424);
+     xm.e = {
+       prefix: am.prefix,
+       iconName: am.iconName,
+       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
+     }, xm.f = xm.e, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/229.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/229.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L4)

```diff
-   42840: (hh, bh, Bh) => {
+   13578: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L8-L10` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L9) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L8-L10)

```diff
-       i: () => Th,
-       l: () => wh,
-       m: () => Wh,
+       k: () => bm,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L12` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L11) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L12)

```diff
-       p: () => Xh
+       s: () => em
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L14-L22` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L13-L21) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L14-L22)

```diff
-     var xh = Bh(39752),
-       Vh = Bh(4905),
-       kh = Bh(4907),
-       Oh = Bh(13446),
-       vh = Bh(1910),
-       Zh = Bh(7166),
-       Rh = Bh(52),
-       nh = Bh(66),
-       oh = Bh(1364);
+     Qm(54);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(729),
+       nm = Qm(3771),
+       gm = Qm(1469),
+       Ym = Qm(5862),
+       cm = Qm(13581),
+       Km = Qm(1375);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L24-L28` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L23-L24) · [Before (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L24-L28)

```diff
-     function Wh() {
-       var hh;
-       return (0, vh.i)(Vh.g, (0, Vh.F)()), (0, oh.jsx)(oh.Fragment, {
-         children: null === (hh = (0, Vh.F)()) || void 0 === hh ? void 0 : hh.content
-       })
+     function ym(mm) {
+       return (0, cm.y)(mm, Om.j, cm.h, cm.k, cm.n)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L32-L38` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L28-L29) · [Before (L32-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L32-L38)

```diff
-       var bh;
-       let {
-         show: Bh
-       } = hh;
-       (0, vh.i)(Vh.g, (0, Vh.F)());
-       const Zh = null === (bh = (0, Vh.F)()) || void 0 === bh ? void 0 : bh.menu;
-       return (0, Rh.useEffect)((() => {
+       const xm = [];
+       for (let am = 0; am < Om.j; am++) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L40-L45` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L31-L33) · [Before (L40-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L40-L45)

```diff
-         Bh || (null === Zh || void 0 === Zh || null === (hh = Zh.onClose) || void 0 === hh || hh.call(Zh), (0, kh.k)())
-       }), [Bh, Zh]), (0, Rh.useEffect)((() => Bh ? (0, Oh.h)(kh.r, kh.c) : void 0), [Bh]), (0, oh.jsx)(xh.b, {
-         showing: Bh,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Zh || void 0 === Zh ? void 0 : Zh.content
-       })
+         xm.push(null !== (Qm = mm[am]) && void 0 !== Qm ? Qm : null)
+       }
+       return xm
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L50-L51` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L37) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L50-L51)

```diff
-       let bh = Hh.get(hh);
-       return bh || (bh = new Zh.c, Hh.set(hh, bh)), bh
+       return mm.findIndex((mm => null !== mm))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L56` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/229.js#L42-L45) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/229.js#L56)

```diff
-         placement: bh = "bottom"
+         closed: xm,
+         closedDrawing: Qm,
+         closedHighlight: am,
+         pad: Om = !1
```
