# Changed — Bundle Modifications Report (Part 139 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `139 / 210` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 138](part-138.md) · [Part 140 →](part-140.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L55-L62` → after: `L28-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L28-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L28-L97) · [Before (L55-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L55-L62)

```diff
-       } = (0, cm.A)(), nm = null === xm.unlockedAt, gm = (0, Am.n)(am, xm), Ym = nm || xm.toClaim ? (0, Am.P)(am, Xm.code, xm.xp) : null, Km = Qm.rarities.get(xm.key), em = (0, tm.i)(am, Xm.code, xm, Date.now()), bm = null === Qm.claims && xm.scope !== Dm._ ? am("achievements:cla … [truncated]
-         game: (0, Am.y)(am, xm.scope)
-       }) : am("achievements:toClaimTag");
-       return (0, Zm.jsxs)(ym.e, {
-         level: 2,
-         surface: nm ? "panel" : "card",
-         className: Om()("AchievementRow", (0, Pm.f)(xm.difficulty), {
-           Locked: nm
+       } = (0, sU.J)(), HU = (0, XU.l)(pU), AU = dU.h.getDefinition(pU);
+       if (!HU || !AU) return null;
+       const nU = null === aU ? AU.title : `${AU.title}\n${EU("achievements:unlockedOn",{date:(0,DU.b)(cU.code,aU)})}`;
+       return (0, vU.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: nU,
+         children: (0, vU.jsx)(hU.d, {
+           scope: HU.scope,
+           id: HU.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function nU(UU) {
+       var pU;
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L64-L79` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L99-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L99-L110) · [Before (L64-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L64-L79)

```diff
-         children: [(0, Zm.jsx)(um.e, {
-           className: "AchievementRowIcon",
-           scope: xm.scope,
-           id: xm.id,
-           locked: nm,
-           hidden: xm.hidden
-         }), (0, Zm.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, Zm.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, Zm.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, Am.G)(am, xm), xm.tier && (0, Zm.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, Am.C)(am, xm.tier),
-                 children: `${(0,om.G)(xm.tier.index)}/${(0,om.G)(xm.tier.count)}`
+         children: Array.from({
+           length: EU ? HU.f : sU.length
+         }, ((UU, pU) => {
+           const EU = pU < sU.length ? sU[pU] : null,
+             HU = null === EU ? null : dU.h.getDefinition(EU),
+             hU = (0, vU.jsxs)(vU.Fragment, {
+               children: [null !== EU && (0, vU.jsx)(AU, {
+                 achievementKey: EU,
+                 unlockedAt: null
+               }), !aU && HU && (0, vU.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+                 children: HU.title
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L81-L88` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L112-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L112-L119) · [Before (L81-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L81-L88)

```diff
-             }), null !== Ym && (0, Zm.jsx)("span", {
-               className: "AchievementRowXp",
-               children: Ym
-             }), (0, Zm.jsx)(Pm.e, {
-               difficulty: xm.difficulty
-             })]
-           }), gm && (0, Zm.jsx)("span", {
-             className: "AchievementRowDescription",
+             });
+           return XU && null !== EU && HU ? (0, vU.jsx)("button", {
+             type: "button",
+             className: "AchievementShowcaseSlot Pickable",
+             "aria-label": HU.title,
+             onClick: () => {
+               XU(EU)
+             },
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L90-L117` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L121-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L121-L127) · [Before (L90-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L90-L117)

```diff
-           }), (0, Zm.jsx)(km, {
-             view: xm
-           }), (0, Zm.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [xm.progress && (0, Zm.jsx)(Vm.d, {
-               value: xm.progress.value,
-               target: xm.progress.target
-             }), !nm && (0, Zm.jsx)("span", {
-               children: am("achievements:unlockedOn", {
-                 date: (0, Am.e)(Xm.code, xm.unlockedAt)
-               })
-             }), xm.toClaim && (0, Zm.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: bm
-             }), null !== em && (0, Zm.jsx)("span", {
-               children: em
- ... (12 more removed lines; see GitHub link above)
+           }, EU) : (0, vU.jsx)("div", {
+             className: cU()("AchievementShowcaseSlot", {
+               Empty: null === HU
+             }),
+             children: hU
+           }, null !== EU && void 0 !== EU ? EU : `empty${pU}`)
+         }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L123` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L148-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L148-L159) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L123)

```diff
-         secrets: xm
+         player: pU
+       } = UU;
+       const aU = (0, sU.usePlayerAchievements)((0, sU.getPlayerAchievementsRequest)(pU));
+       return "loaded" === aU.status && null !== aU.response.achView && (0, hU.o)(aU.response.achView, !1) ? (0, DU.jsx)(AU, {
+         view: aU.response.achView
+       }) : null
+     }
+ 
+     function AU(UU) {
+       var pU;
+       let {
+         view: aU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L128-L157` → after: `L164-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L164-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L164-L182) · [Before (L128-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L128-L157)

```diff
-       } = (0, cm.A)();
-       return (0, Zm.jsxs)(ym.e, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, Zm.jsx)(um.e, {
-           className: "AchievementRowIcon",
-           scope: xm[0].scope,
-           id: xm[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, Zm.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, Zm.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === xm.length ? Qm("achievements:secretCountOne") : Qm("achievements:secretCountMany", {
- ... (14 more removed lines; see GitHub link above)
+       } = (0, cU.J)();
+       if (!EU.e && 0 === aU.achShowcase.length) return null;
+       const vU = (0, EU.m)(null !== (pU = aU.achXp) && void 0 !== pU ? pU : 0);
+       return (0, DU.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [EU.e && (0, DU.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, HU._)(sU, hU.code, vU),
+           style: {
+             color: (0, EU.j)(vU.level)
+           },
+           children: [(0, DU.jsx)(XU.d, {
+             name: "trophy"
+           }), sU("achievements:accountLevel", {
+             level: vU.level.toLocaleString(hU.code)
+           })]
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L161-L164` → after: `L186-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L186-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L186-L349) · [Before (L161-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L161-L164)

```diff
-     var rm = Qm(42472);
-     const dm = 6;
- 
-     function sm(mm) {
+   },
+   43099: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       getPlayerAchievementsRequest: () => lU,
+       invalidatePlayerAchievements: () => VU,
+       prefetchPlayerAchievements: () => RU,
+       usePlayerAchievements: () => FU
+     });
+     var EU = aU(76),
+       cU = aU(2302),
+       XU = aU.n(cU),
+       dU = aU(434),
+       HU = aU(455),
+       sU = aU(2526),
+       hU = aU(2056),
+       DU = aU(2322),
+ ... (148 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L166-L170` → after: `L351-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L351-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L351-L497) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L166-L170)

```diff
-       let {
-         gameNameWithVariation: Qm,
-         inEventPanel: am
-       } = mm;
-       const Xm = function(mm) {
+       return pU || (null !== (aU = UU.achXp) && void 0 !== aU ? aU : 0) > 0 || dU(UU)
+     }
+ 
+     function sU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU.h;
+       const dU = [],
+         HU = [];
+       let sU = 0;
+       for (const EU of UU) {
+         const UU = aU.getDefinition(EU);
+         UU && aU.givesClaimAt(EU, pU) && (aU.isClaimableIn(EU, []) ? (dU.push(EU), sU += (0, cU.bb)(UU)) : HU.push((0, XU.l)(EU).scope))
+       }
+       if (0 === dU.length && 0 === HU.length) return null;
+       const hU = new Set(HU);
+       return {
+         keys: dU,
+ ... (131 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L172-L259` → after: `L499-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L499-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L499-L502) · [Before (L172-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L172-L259)

```diff
-           return null !== (xm = gm.f.getAchievementSetsForGame((0, nm.h)(mm, !0))[0]) && void 0 !== xm ? xm : null
-         }(Qm),
-         Om = (0, rm.usePlayerAchievements)(Xm && {
-           achScope: Xm.scope
-         }),
-         cm = "loaded" === Om.status ? Om.response : null;
-       return Xm && null !== (null === cm || void 0 === cm ? void 0 : cm.achView) && (0, Ym.j)(null !== (xm = null === cm || void 0 === cm ? void 0 : cm.achReleasedScopes) && void 0 !== xm ? xm : Ym.d.releasedSets, Xm.scope) ? (0, Zm.jsx)(Gm, {
-         set: Xm,
-         response: cm,
-         inEventPanel: am
-       }) : null
-     }
- 
-     function Gm(mm) {
-       let {
-         set: xm,
- ... (72 more removed lines; see GitHub link above)
+           return "string" === typeof UU && (null === (pU = (0, cU.l)(UU)) || void 0 === pU ? void 0 : pU.scope) === XU.fb
+         }))),
+         aU = dU.g.filter((UU => pU.has(UU)));
+       return [...new Set([...aU, ...pU])].slice(0, DU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L262` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L505) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L262)

```diff
-   39912: (mm, xm, Qm) => {
+   40494: (UU, pU, aU) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L264` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/300.js#L507) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/300.js#L264)

```diff
-       c: () => am
+       d: () => EU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [298, 301];
+ export const ids = [299, 301];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L7)

```diff
-   44960: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Vm,
-       g: () => Fm
+   45392: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       GameAchievementsPanel: () => BU,
+       default: () => xU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L9-L11)

```diff
-     Qm(44855);
-     var am = Qm(54),
-       Xm = Qm(1349),
+     aU(43047);
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L13-L21` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L13-L35) · [Before (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L13-L21)

```diff
-       nm = Qm(1469),
-       gm = Qm(1523),
-       Ym = Qm(42416),
-       cm = Qm(44851),
-       Km = Qm(42456),
-       ym = Qm(44964),
-       em = Qm(1375);
- 
-     function Fm() {
+       dU = aU(1398),
+       HU = aU(43069),
+       sU = aU(45409),
+       hU = aU(1609),
+       DU = aU(45396),
+       vU = aU(1651),
+       AU = aU(2018),
+       nU = aU(1932),
+       MU = aU(45423),
+       KU = aU(45444),
+       VU = (aU(45450), aU(5324)),
+       bU = aU(43058),
+       CU = aU(45454),
+       rU = aU(45457),
+       TU = aU(45470),
+       fU = aU(43085),
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L24-L34` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L38-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L38-L50) · [Before (L24-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L24-L34)

```diff
-       } = (0, nm.A)();
-       return (0, em.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: mm("achievements:unverifiedHint"),
-         children: mm("achievements:unverified")
-       })
-     }
- 
-     function bm(mm) {
-       let {
-         snapshot: xm
+       } = (0, hU.J)(), cU = (0, fU.w)(EU, pU);
+       return null !== cU && (0, WU.jsx)("span", {
+         className: XU()("AchievementProgressNote", aU),
+         title: EU("achievements:progressLimitDetail"),
+         children: cU
+       })
+     }
+     var lU = aU(45465);
+ 
+     function RU(UU) {
+       let {
+         view: pU,
+         context: aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L39-L94` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L55-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L55-L57) · [Before (L39-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L39-L94)

```diff
-       } = (0, nm.A)(), Xm = am.code, gm = (0, ym.f)(xm);
-       return (0, em.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, em.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === gm.length ? Qm("achievements:creatorGamesEmpty") : Qm((0, Km.Y)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), gm.map((mm => (0, em.jsxs)("section", {
-           className: Om()("AchievementCreatorGame", {
-             Current: mm.current
-           }),
-           children: [(0, em.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, em.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: mm.name
-             }), (0, em.jsx)(Fm, {}), (0, em.jsx)("span", {
- ... (40 more removed lines; see GitHub link above)
+       } = (0, hU.J)(), dU = null === pU.unlockedAt, HU = (0, fU.l)(EU, pU), sU = dU || pU.toClaim ? (0, fU.V)(EU, cU.code, pU.xp) : null, DU = aU.rarities.get(pU.key), AU = (0, rU.l)(EU, cU.code, pU, Date.now()), MU = null === aU.claims && pU.scope !== VU.fb ? EU("achievements:cl … [truncated]
+         game: (0, fU.C)(EU, pU.scope)
+       }) : EU("achievements:toClaimTag");
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L98` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L61) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L98)

```diff
-         className: Om()("AchievementRow", {
+         className: XU()("AchievementRow", (0, CU.f)(pU.difficulty), {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L101` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L64) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L101)

```diff
-         children: [(0, em.jsx)(Ym.e, {
+         children: [(0, WU.jsx)(bU.d, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L105` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L68-L69) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L105)

```diff
-           locked: Xm
+           locked: dU,
+           hidden: pU.hidden
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L108-L111` → after: `L72-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L72-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L72-L87) · [Before (L108-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L108-L111)

```diff
-           children: [(0, em.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: xm.title
-           }), (0, em.jsx)("span", {
+           children: [(0, WU.jsxs)("div", {
+             className: "AchievementRowHeading",
+             children: [(0, WU.jsxs)("span", {
+               className: "AchievementRowTitle",
+               children: [(0, fU.K)(EU, pU), pU.tier && (0, WU.jsx)("span", {
+                 className: "AchievementRowTier",
+                 title: (0, fU.D)(EU, pU.tier),
+                 children: `${(0,lU.F)(pU.tier.index)}/${(0,lU.F)(pU.tier.count)}`
+               })]
+             }), null !== sU && (0, WU.jsx)("span", {
+               className: "AchievementRowXp",
+               children: sU
+             }), (0, WU.jsx)(CU.d, {
+               difficulty: pU.difficulty
+             })]
+           }), HU && (0, WU.jsx)("span", {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L113` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L89-L91) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L113)

```diff
-             children: xm.description
+             children: HU
+           }), (0, WU.jsx)(qU, {
+             view: pU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L119` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L97) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L119)

```diff
-             }), null !== xm.unlockedAt && (0, em.jsx)("span", {
+             }), !dU && (0, WU.jsx)("span", {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L121` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L99) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L121)

```diff
-                 date: (0, Km.e)(am.code, xm.unlockedAt)
+                 date: (0, fU.b)(cU.code, pU.unlockedAt)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L129-L166` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L266) · [Before (L129-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L129-L166)

```diff
-   44864: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Ym,
-       f: () => gm
-     });
-     var am = Qm(5268),
-       Xm = Qm(1469),
-       Om = Qm(42456),
-       nm = Qm(1375);
- 
-     function gm(mm) {
-       return `AchievementDifficulty-${mm}`
-     }
- 
-     function Ym(mm) {
-       let {
- ... (22 more removed lines; see GitHub link above)
+   40494: (UU, pU, aU) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L910-L911` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/301.js#L271) · [Before (L910-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/301.js#L910-L911)

```diff
-   },
-   44855: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L2)

```diff
- export const ids = [302];
+ export const ids = [299, 302];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L4)

```diff
-   39995: (mm, xm, Qm) => {
+   45547: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L6` → after: `L6-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L6-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L6-L734) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L6)

```diff
-       e: () => Xm,
+       c: () => KU,
+       d: () => nU
+     });
+     aU(45450);
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(1609),
+       HU = aU(1651),
+       sU = aU(43058),
+       hU = aU(45444),
+       DU = aU(43085),
+       vU = aU(45555),
+       AU = aU(1455);
+ 
+     function nU() {
+ ... (713 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L9` → after: `L737-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L737-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L737-L757) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L9)

```diff
-     var am = Qm(6928);
+     var EU = aU(76),
+       cU = aU(45428);
+ 
+     function XU(UU) {
+       let {
+         achRarities: pU
+       } = UU;
+       return new Map(Object.entries(pU).map((UU => {
+         let [pU, {
+           achPercent: aU,
+           achTier: EU
+         }] = UU;
+         return [pU, {
+           percent: aU,
+           tier: EU
+         }]
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L12-L27` → after: `L760-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L760-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L760-L813) · [Before (L12-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L12-L27)

```diff
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const xm = new BroadcastChannel(am.i);
-         xm.postMessage({
-           stored: mm
-         }), xm.close()
-       } catch {
-         return null
-       }
-       return mm
-     }
- 
-     function Om(mm) {
-       const xm = "object" === typeof mm && null !== mm ? mm.stored : null;
-       return "string" === typeof xm ? xm : null
+       const [UU, pU] = (0, EU.useState)((() => cU.achievementClientState.getSnapshot()));
+       return (0, EU.useEffect)((() => (pU(cU.achievementClientState.getSnapshot()), cU.achievementClientState.subscribe((() => {
+         pU(cU.achievementClientState.getSnapshot())
+       })))), []), UU
+     }
+     const DU = new class {
+       constructor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = UU, this.now = pU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+         return this.rarities
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+ ... (38 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L30` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L816) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L30)

```diff
-   39993: (mm, xm, Qm) => {
+   45568: (UU, pU, aU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L32` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L818) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L32)

```diff
-       c: () => nm,
+       d: () => HU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L36-L59` → after: `L822-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L822-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L822-L837) · [Before (L36-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L36-L59)

```diff
-     var am = Qm(6928);
-     async function Xm(mm, xm, Qm) {
-       let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const Om = nm(await mm.getItem(am.d, xm));
-       if (null === Om || Xm()) return null;
-       const gm = await mm.getItem(am.f, xm);
-       return Xm() ? null : (await async function(mm) {
-         await Promise.all([mm.removeItem(am.d), mm.removeItem(am.f)])
-       }(mm).catch(Qm), {
-         pack: Om,
-         source: "string" === typeof gm ? gm : null
-       })
-     }
- 
-     function Om(mm) {
-       return (0, am.q)() ? Promise.resolve(null) : Xm(mm, !1, (mm => {
- ... (8 more removed lines; see GitHub link above)
+     const EU = 5e3;
+     let cU = null;
+ 
+     function XU(UU) {
+       cU = {
+         key: UU,
+         atMs: performance.now()
+       }
+     }
+ 
+     function dU() {
+       return cU && performance.now() - cU.atMs < EU ? cU.key : null
+     }
+ 
+     function HU() {
+       cU = null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L62-L65` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L840) · [Before (L62-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L62-L65)

```diff
-   55936: (mm, xm, Qm) => {
-     function am(mm) {
-       return null === mm.gameSource ? "player" : "customGame"
-     }
+   45555: (UU, pU, aU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L67-L70` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L842-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L842-L843) · [Before (L67-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L67-L70)

```diff
-       c: () => Om,
-       e: () => Vm,
-       f: () => bm,
-       g: () => am
+       b: () => dU,
+       c: () => XU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L72-L107` → after: `L845-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L845-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L845-L878) · [Before (L72-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L72-L107)

```diff
-     const Xm = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
- 
-     function Om(mm) {
-       return "" === mm || "string" === typeof mm && Xm.test(mm)
-     }
- 
-     function nm(mm) {
-       return "object" === typeof mm && null !== mm && ("earth" === mm.type || Object.entries(mm).every((mm => {
-         let [xm, Qm] = mm;
-         return "type" === xm || Om(Qm)
-       })))
-     }
-     const gm = /(?:src|image|image-set|cross-fade)\(/i,
-       Ym = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
-       cm = /url\(/gi,
-       Km = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
- ... (20 more removed lines; see GitHub link above)
+     var EU = aU(5320);
+ 
+     function cU(UU, pU) {
+       let aU = 0;
+       for (const XU in UU.unlocks) {
+         var cU;
+         (null === (cU = (0, EU.l)(XU)) || void 0 === cU ? void 0 : cU.scope) === pU && aU++
+       }
+       return aU
+     }
+ 
+     function XU(UU) {
+       const {
+         creatorSet: pU
+       } = UU, aU = [];
+       if (pU) {
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L109-L117` → after: `L880-L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L880-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L880-L898) · [Before (L109-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L109-L117)

```diff
-         }(null !== (xm = null !== (Qm = null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.doubleQuoted) && void 0 !== am ? am : null === Xm || void 0 === Xm ? void 0 : Xm.singleQuoted) && void 0 !== Qm ? Qm : null === Xm || void 0 === Xm ? void 0 : Xm.unquoted) && void 0  … [truncated]
-       }))
-     }
- 
-     function bm(mm) {
-       var xm, Qm, am, Xm, gm, Ym, cm;
-       const Km = [...Object.values(null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {}), ...Object.values(null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {})],
-         ym = [...Object.values(null !== (am = null === (Xm = mm.customCss) || void 0 === Xm ? void 0 : Xm.fontFaces) && void 0 !== am ? am : {}), ...Object.values(null !== (gm = null === (Ym = mm.customCss) || void 0 === Ym ? void 0 : Ym.classStyles) && void 0 !== gm ? gm : {})]. … [truncated]
-       return !Km.every(Om) || !Object.values(null !== (cm = mm.skyBoxes) && void 0 !== cm ? cm : {}).every(nm) || ym.some((mm => "string" === typeof mm && Fm(mm)))
+         }));
+         aU.push({
+           scope: XU,
+           name: dU,
+           current: !0,
+           unlocked: cU(UU, XU),
+           total: HU.length,
+           achievements: [...HU.filter((UU => null !== UU.unlockedAt)), ...HU.filter((UU => null === UU.unlockedAt))]
+         })
+       }
+       for (const EU of UU.creatorGames) EU.scope !== (null === pU || void 0 === pU ? void 0 : pU.game.scope) && aU.push({
+         scope: EU.scope,
+         name: EU.name,
+         current: !1,
+         unlocked: cU(UU, EU.scope),
+         total: null,
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L121-L160` → after: `L902-L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L902-L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L902-L908) · [Before (L121-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L121-L160)

```diff
-       if (null === mm || "player" === xm || !bm(mm)) return mm;
-       const Qm = {
-         ...mm
-       };
-       return mm.textureOverrides && (Qm.textureOverrides = um(mm.textureOverrides, Om, "texture")), mm.modelOverrides && (Qm.modelOverrides = um(mm.modelOverrides, Om, "model")), mm.skyBoxes && (Qm.skyBoxes = um(mm.skyBoxes, nm, "sky")), mm.customCss && (Qm.customCss = function(m … [truncated]
-         const xm = mm => um(mm, (mm => "string" === typeof mm && !Fm(mm)), "CSS"),
-           {
-             fontFaces: Qm,
-             classStyles: am
-           } = Dm(mm) ? mm : {},
-           Xm = {};
-         for (const [Om, nm] of Object.entries(Dm(am) ? am : {})) Xm[Om] = xm(nm);
-         return {
-           fontFaces: (Array.isArray(Qm) ? Qm : []).map(xm),
-           classStyles: Xm
-         }
- ... (24 more removed lines; see GitHub link above)
+       const aU = (0, EU.l)(pU);
+       if (!aU || !(0, EU.k)(aU.scope)) return null;
+       const [cU] = XU(UU), dU = null !== cU && void 0 !== cU && cU.current && cU.scope === aU.scope ? cU.achievements.find((UU => UU.key === pU)) : void 0;
+       return dU ? {
+         ...dU,
+         gameName: cU.name
+       } : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L163` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L911) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L163)

```diff
-   55940: (mm, xm, Qm) => {
+   40494: (UU, pU, aU) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L165-L167` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L913) · [Before (L165-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L165-L167)

```diff
-       d: () => bm,
-       h: () => tm,
-       j: () => Pm
+       d: () => EU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L169-L460` → after: `L915-L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L915-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/302.js#L915-L917) · [Before (L169-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/302.js#L169-L460)

```diff
-     var am = Qm(127),
-       Xm = Qm(3154),
-       Om = Qm(6919),
-       nm = Qm(6928),
-       gm = Qm(39995),
-       Ym = Qm(39993),
-       cm = Qm(55936),
-       Km = Qm(44734),
-       ym = Qm(44709),
-       em = Qm(8780);
-     const Fm = {
-       pack: null,
-       gameSource: null
-     };
-     class bm {
-       constructor(mm) {
- ... (276 more removed lines; see GitHub link above)
+     const EU = 10
+   },
+   45450: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L7) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L9)

```diff
-   39997: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       packDisplayName: () => Vm,
-       packModelMessage: () => Dm,
-       packModelSummary: () => Pm,
-       refusedPackModels: () => um
+   40591: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => cU,
+       i: () => XU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L11-L39` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/303.js#L9-L13) · [Before (L11-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/303.js#L11-L39)

```diff
-     var am = Qm(6857),
-       Xm = Qm(6863);
-     const Om = "DRACO",
-       nm = 0,
-       gm = 1,
-       Ym = 0,
-       cm = 1,
-       Km = 32768;
- 
-     function ym(mm) {
-       const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
-       let Qm = 0;
-       const am = () => {
-           if (Qm >= mm.byteLength) throw new RangeError("past the stream");
-           return mm[Qm++]
-         },
- ... (13 more removed lines; see GitHub link above)
+     var EU = aU(7070);
+ 
+     function cU() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L41-L91` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L15-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/303.js#L15-L18) · [Before (L41-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/303.js#L41-L91)

```diff
-         for (let mm = 0; mm < Om.length; mm++)
-           if (am() !== Om.charCodeAt(mm)) return null;
-         const xm = am(),
-           em = am(),
-           Fm = am(),
-           bm = am(),
-           Vm = am() | am() << 8;
-         if (2 !== xm) return null;
-         0 !== (Vm & Km) && function(mm, xm, Qm) {
-           const am = () => {
-               xm(Qm())
-             },
-             Xm = () => {
-               let Qm = 1,
-                 Xm = !0;
-               for (; Qm > 0;) {
- ... (35 more removed lines; see GitHub link above)
+         const pU = new BroadcastChannel(EU.p);
+         pU.postMessage({
+           stored: UU
+         }), pU.close()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L98-L100` → after: `L150-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L150-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/303.js#L150-L285) · [Before (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/303.js#L98-L100)

```diff
-       var am, Xm;
-       if (null === (am = null === (Xm = mm.extensionsUsed) || void 0 === Xm ? void 0 : Xm.includes("KHR_draco_mesh_compression")) || void 0 === am || !am) return null;
-       for (const Vm of null !== (Om = mm.meshes) && void 0 !== Om ? Om : []) {
+       const EU = Object.entries(CU(UU) ? UU : {}),
+         cU = EU.filter((UU => {
+           let [, aU] = UU;
+           return !pU(aU)
+         }));
+       if (cU.length > 0) {
+         const UU = cU.map((UU => {
+           let [pU] = UU;
+           return pU
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${aU} files that name another site: ${UU.join(", ")}`)
+       }
+       return Object.fromEntries(EU.filter((UU => {
+         let [, aU] = UU;
+         return pU(aU)
+       })))
+ ... (120 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L102-L137` → after: `L287-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L287-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/303.js#L287-L299) · [Before (L102-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/303.js#L102-L137)

```diff
-         for (const am of Vm.primitives) {
-           var nm, gm, Ym, cm, Km, em;
-           const Xm = null === (nm = am.extensions) || void 0 === nm ? void 0 : nm.KHR_draco_mesh_compression;
-           if ("object" !== typeof Xm || null === Xm) continue;
-           const Om = null === (gm = mm.bufferViews) || void 0 === gm ? void 0 : gm[Xm.bufferView];
-           if (null === xm || void 0 === Om) return Fm;
-           const Vm = null !== (Ym = Om.byteOffset) && void 0 !== Ym ? Ym : 0,
-             Dm = ym(xm.subarray(Vm, Vm + Om.byteLength));
-           if (null === Dm && !Qm) continue;
-           const um = null !== (cm = mm.accessors) && void 0 !== cm ? cm : [],
-             Pm = null === (Km = um[am.attributes.POSITION]) || void 0 === Km ? void 0 : Km.count,
-             tm = void 0 === am.indices ? 0 : null === (em = um[am.indices]) || void 0 === em ? void 0 : em.count;
-           if (null === Dm || void 0 === Pm || void 0 === tm || 3 * Dm.faces !== tm || Dm.vertices > Pm) return Fm;
-           if (Qm && Dm.minor < 2) return bm
-         }
-       }
- ... (20 more removed lines; see GitHub link above)
+         const EU = null === (aU = this.confirmGamePack) || void 0 === aU ? void 0 : aU.failed;
+         if (void 0 === EU) return !1;
+         try {
+           return await EU(UU, pU)
+         } catch (pU) {
+           return this.host.warn(`the texture pack failure prompt of ${UU} failed: the pack is skipped`, pU), !1
+         }
+       }
+       async readPlayerPack() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== UU && this.ownAnnouncements.delete(UU)) return;
+         await this.ready;
+         const pU = this.ownChanges;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L139-L146` → after: `L301-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L301-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/303.js#L301-L406) · [Before (L139-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/303.js#L139-L146)

```diff
-         if (Ym.startsWith("data:")) try {
-           const mm = new Uint8Array((0, Xm.r)(Ym));
-           if (xm = (0, am.d)(mm), null === xm) {
-             const {
-               json: Qm,
-               bin: am
-             } = (0, Xm.z)(mm);
-             xm = em(Qm, am, Om)
+         try {
+           aU = await this.host.store.getItem(dU.e, !0)
+         } catch (cU) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", cU)
+         }
+         if (this.gM || this.ownChanges !== pU) return;
+         const EU = CU(aU);
+         (0, AU.g)(EU, this.playerPack) || (this.ownChanges++, this.setOwn(EU), this.onGamePack || this.change({
+           pack: EU,
+           gameSource: null
+         }, !1))
+       }
+       joinedWithout() {
+         this.picks++
+       }
+       dispose() {
+ ... (90 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L148-L161` → after: `L408-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L408-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/303.js#L408-L465) · [Before (L148-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/303.js#L148-L161)

```diff
-         } catch {
-           xm = "is not a binary glTF 2.0 file"
-         } else xm = "loads data from outside the file";
-         xm && (nm[gm] = xm, Qm && console.warn(Dm(mm, gm, xm)))
-       }
-       return nm
-     }
- 
-     function Pm(mm, xm) {
-       const Qm = Object.keys(xm);
-       if (0 === Qm.length) return null;
-       if (1 === Qm.length) return Dm(mm, Qm[0], xm[Qm[0]]);
-       const am = Qm.map((mm => `"${mm}" ${xm[mm]}`)).join("; ");
-       return `Texture pack "${mm}": ${Qm.length} models were not loaded (${am}). The default models are used instead.`
+         }
+       }
+     }
+ 
+     function KU(UU) {
+       let pU;
+       const aU = new Promise(((aU, EU) => {
+         pU = setTimeout((() => {
+           EU(new Error(`no answer in ${UU} ms`))
+         }), UU)
+       }));
+       return aU.catch((() => {})), {
+         passed: aU,
+         clear: () => {
+           clearTimeout(pU)
+         }
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L5-L139` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L18) · [Before (L5-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L5-L139)

```diff
-   43182: (mm, xm, Qm) => {
-     function am() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function Xm(mm) {
-       return mm instanceof Uint8Array && (!am() || !Buffer.isBuffer(mm))
-     }
- 
-     function Om(mm) {
-       return mm instanceof ArrayBuffer
-     }
- 
-     function nm(mm) {
-       return !!am() && Buffer.isBuffer(mm)
-     }
- ... (119 more removed lines; see GitHub link above)
+   40594: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       packDisplayName: () => VU,
+       packModelMessage: () => bU,
+       packModelSummary: () => rU,
+       refusedPackModels: () => CU
+     });
+     var EU = aU(7002),
+       cU = aU(7008);
+     const XU = "DRACO",
+       dU = 0,
+       HU = 1,
+       sU = 0,
+       hU = 1,
+       DU = 32768;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L142-L1067` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L21-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L21-L32) · [Before (L142-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L142-L1067)

```diff
-       this.array = mm, this.pos = 0
-     }
-     Om.prototype.readUncompressedLength = function() {
-       for (var mm, xm, Qm = 0, am = 0; am < 32 && this.pos < this.array.length;) {
-         if (mm = this.array[this.pos], this.pos += 1, (xm = 127 & mm) << am >>> am !== xm) return -1;
-         if (Qm |= xm << am, mm < 128) return Qm;
-         am += 7
-       }
-       return -1
-     }, Om.prototype.uncompressToBuffer = function(mm) {
-       for (var xm, Om, nm, gm, Ym = this.array, cm = Ym.length, Km = this.pos, ym = 0; Km < Ym.length;)
-         if (xm = Ym[Km], Km += 1, 0 === (3 & xm)) {
-           if ((Om = 1 + (xm >>> 2)) > 60) {
-             if (Km + 3 >= cm) return !1;
-             nm = Om - 60, Om = 1 + ((Om = Ym[Km] + (Ym[Km + 1] << 8) + (Ym[Km + 2] << 16) + (Ym[Km + 3] << 24)) & Qm[nm]), Km += nm
-           }
- ... (910 more removed lines; see GitHub link above)
+       const pU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       let aU = 0;
+       const EU = () => {
+           if (aU >= UU.byteLength) throw new RangeError("past the stream");
+           return UU[aU++]
+         },
+         cU = () => {
+           if (aU + 4 > UU.byteLength) throw new RangeError("past the stream");
+           const EU = pU.getUint32(aU, !0);
+           return aU += 4, EU
+         },
+         vU = () => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1069-L1229` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L34) · [Before (L1069-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L1069-L1229)

```diff
-           const am = xm.getUint8(Qm++),
-             Om = xm.getUint8(Qm++),
-             nm = Om >> 6 & 3,
-             gm = Om >> 5 & 1,
-             Ym = 31 & Om,
-             cm = xm.getUint32(Qm, !1);
-           Qm += 4;
-           const Km = mm.subarray(Qm, Qm + 6);
-           Qm += 6;
-           const ym = xm.getUint8(Qm++),
-             em = (15 & xm.getUint8(Qm++)) << 8 | xm.getUint8(Qm++),
-             Fm = 3 & xm.getUint8(Qm++),
-             bm = 3 & xm.getUint8(Qm++),
-             Vm = 7 & xm.getUint8(Qm++),
-             Dm = 7 & xm.getUint8(Qm++),
-             um = xm.getUint16(Qm, !1);
- ... (145 more removed lines; see GitHub link above)
+           for (let pU = 0; pU < 35; pU += 7) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1231-L1574` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L36) · [Before (L1231-L1574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L1231-L1574)

```diff
-             if (null === mm) return;
-             gm = mm
-           } else gm = Math.floor(xm.getBitsLeft() / 8);
-           (0, Xm.L)(xm.pos % 8 === 0), yield {
-             type: am,
-             data: mm.subarray(xm.pos / 8, xm.pos / 8 + gm)
-           }, xm.skipBits(8 * gm)
-         }
-       },
-       Mm = mm => {
-         for (const {
-             type: xm,
-             data: Qm
-           }
-           of lm(mm)) {
-           if (1 !== xm) continue;
- ... (328 more removed lines; see GitHub link above)
+             if (UU += (127 & aU) * 2 ** pU, 0 === (128 & aU)) return UU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1576-L1668` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L38) · [Before (L1576-L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L1576-L1668)

```diff
-         const Km = new Uint8Array(4);
-         (0, Xm.vd)(Km).setUint32(0, Ym.length, !0), am.splice(2, 0, Km);
-         const em = am.reduce(((mm, xm) => mm + xm.length), 0),
-           Fm = new Uint8Array(em);
-         let bm = 0;
-         for (const Xm of am) Fm.set(Xm, bm), bm += Xm.length;
-         return Fm
-       },
-       Hm = mm => {
-         if (mm.length < 7) return null;
-         if (11 !== mm[0] || 119 !== mm[1]) return null;
-         const xm = new Km.b(mm);
-         xm.skipBits(16), xm.skipBits(16);
-         const Qm = xm.readBits(2);
-         if (3 === Qm) return null;
-         const am = xm.readBits(6),
- ... (77 more removed lines; see GitHub link above)
+           throw new RangeError("varint too long")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L1670-L2336` → after: `L40-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L40-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L40-L64) · [Before (L1670-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L1670-L2336)

```diff
-         if (!Om?.asset) return null;
-         const {
-           asset: nm
-         } = Om;
-         return {
-           frameSize: am,
-           sampleRate: nm.sampleRate,
-           numberOfChannels: nm.numberOfChannels,
-           sampleCount: nm.sampleCount,
-           channelLayout: nm.channelLayout,
-           pcmResolution: nm.pcmResolution,
-           bitRate: 0,
-           core: null,
-           hasExtensions: !0
-         }
-       },
- ... (651 more removed lines; see GitHub link above)
+       try {
+         for (let UU = 0; UU < XU.length; UU++)
+           if (EU() !== XU.charCodeAt(UU)) return null;
+         const pU = EU(),
+           nU = EU(),
+           MU = EU(),
+           KU = EU(),
+           VU = EU() | EU() << 8;
+         if (2 !== pU) return null;
+         0 !== (VU & DU) && AU(vU, (pU => {
+           if (aU + pU > UU.byteLength) throw new RangeError("past the stream");
+           aU += pU
+         }), EU);
+         const bU = nU < 2 ? cU : vU;
+         if (MU === dU) return {
+           faces: 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2651-L2679` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L71-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L71-L73) · [Before (L2651-L2679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2651-L2679)

```diff
-           quantizer: gm,
-           bitrate: nm,
-           bitrateMode: Ym
-         }
-       }
-       _toVideoBitrate(mm, xm, Qm) {
-         return void 0 !== this._bitrate ? this._bitrate : ((0, Xm.L)(void 0 !== this._quality), Dm(mm, xm, Qm, Vm(this._quality)))
-       }
-       _toAudioBitrate(mm) {
-         if (am.l.includes(mm) || "flac" === mm) return;
-         if (void 0 !== this._bitrate) return this._bitrate;
-         if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
-         const xm = Vm(this._quality),
-           Qm = {
-             aac: 128e3,
-             opus: 64e3,
- ... (13 more removed lines; see GitHub link above)
+           faces: vU(),
+           vertices: CU,
+           minor: nU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2681` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L75-L76) · [Before (L2681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2681)

```diff
-         return 1e3 * Math.round(Xm / 1e3)
+       } catch {
+         return null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2684-L2702` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L79-L82) · [Before (L2684-L2702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2684-L2702)

```diff
-     const Fm = {
-         "very-low": 0,
-         low: .25,
-         medium: .5,
-         high: .75,
-         "very-high": 1
-       },
-       bm = {
-         avc: {
-           min: 0,
-           max: 51,
-           worst: 41,
-           best: 16
-         },
-         hevc: {
-           min: 0,
- ... (3 more removed lines; see GitHub link above)
+ 
+     function AU(UU, pU, aU) {
+       const EU = () => {
+           pU(aU())
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2704-L2708` → after: `L84-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L84-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L84-L92) · [Before (L2704-L2708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2704-L2708)

```diff
-         vp9: {
-           min: 0,
-           max: 63,
-           worst: 52,
-           best: 20
+         cU = () => {
+           let aU = 1,
+             cU = !0;
+           for (; aU > 0;) {
+             aU--, cU || EU(), cU = !1;
+             const XU = UU();
+             for (let aU = 0; aU < XU; aU++) EU(), pU(UU());
+             aU += UU()
+           }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2710-L2786` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L94-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L94-L96) · [Before (L2710-L2786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2710-L2786)

```diff
-         av1: {
-           min: 0,
-           max: 255,
-           worst: 208,
-           best: 80
-         }
-       },
-       Vm = mm => .3 * Math.exp(2.5538 * mm),
-       Dm = (mm, xm, Qm, am) => {
-         const Xm = xm * Qm,
-           Om = 3e6,
-           nm = Om * Math.pow(Xm / 2073600, .95) * {
-             avc: 1,
-             hevc: .6,
-             vp9: .6,
-             av1: .4,
- ... (61 more removed lines; see GitHub link above)
+         XU = UU();
+       for (let dU = 0; dU < XU; dU++) UU(), cU();
+       cU()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2788-L2830` → after: `L98-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L98-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L98-L127) · [Before (L2788-L2830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2788-L2830)

```diff
-     Om._level = am.Info, Om._emitterInstance = null
-   },
-   43417: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => cm,
-       g: () => Km,
-       k: () => Ym,
-       m: () => ym,
-       o: () => nm
-     });
-     Qm(43347);
-     var am = Qm(43360);
-     Qm(43329), Qm(43387);
-     var Xm = Qm(43401);
-     Qm(43408), Qm(43403);
-     Qm(43364), Qm(43372), "function" === typeof SuppressedError && SuppressedError;
- ... (27 more removed lines; see GitHub link above)
+ 
+     function nU(UU, pU, aU) {
+       var EU, cU;
+       if (null === (EU = null === (cU = UU.extensionsUsed) || void 0 === cU ? void 0 : cU.includes("KHR_draco_mesh_compression")) || void 0 === EU || !EU) return null;
+       for (const nU of null !== (XU = UU.meshes) && void 0 !== XU ? XU : []) {
+         var XU;
+         for (const EU of nU.primitives) {
+           var dU, HU, sU, hU, DU, AU;
+           const cU = null === (dU = EU.extensions) || void 0 === dU ? void 0 : dU.KHR_draco_mesh_compression;
+           if ("object" !== typeof cU || null === cU) continue;
+           const XU = null === (HU = UU.bufferViews) || void 0 === HU ? void 0 : HU[cU.bufferView];
+           if (null === pU || void 0 === XU) return MU;
+           const nU = null !== (sU = XU.byteOffset) && void 0 !== sU ? sU : 0,
+             VU = vU(pU.subarray(nU, nU + XU.byteLength));
+           if (null === VU && !aU) continue;
+           const bU = null !== (hU = UU.accessors) && void 0 !== hU ? hU : [],
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2832-L2836` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L129-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L129-L131) · [Before (L2832-L2836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2832-L2836)

```diff
-     class nm extends Om {
-       constructor(mm) {
-         if (super(), !am.o.includes(mm)) throw new TypeError(`Invalid video codec '${mm}'. Must be one of: ${am.o.join(", ")}.`);
-         this._codec = mm
-       }
+ 
+     function bU(UU, pU, aU) {
+       return `Texture pack "${UU}": model "${pU}" was not loaded because it ${aU}. The default model is used instead.`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2838-L2849` → after: `L133-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L133-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L133-L153) · [Before (L2838-L2849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2838-L2849)

```diff
-     const gm = (mm, xm) => {
-       if (mm.metadata.hasOnlyKeyPackets && "key" !== xm.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
-     };
-     class Ym extends nm {
-       constructor(mm) {
-         super(mm)
-       }
-       add(mm, xm) {
-         if (!(mm instanceof Xm.e)) throw new TypeError("packet must be an EncodedPacket.");
-         if (mm.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
-         if (void 0 !== xm && (!xm || "object" !== typeof xm)) throw new TypeError("meta, when provided, must be an object.");
-         return this._ensureValidAdd(), gm(this._connectedTrack, mm), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, mm, xm)
+ 
+     function CU(UU, pU, aU) {
+       let {
+         strictDraco: XU = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const dU = {};
+       for (const [HU, sU] of Object.entries(pU)) {
+         let pU;
+         if (sU.startsWith("data:")) try {
+           const UU = new Uint8Array((0, cU.u)(sU));
+           if (pU = (0, EU.c)(UU), null === pU) {
+             const {
+               json: aU,
+               bin: EU
+             } = (0, cU.B)(UU);
+             pU = nU(aU, EU, XU)
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2852-L8303` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/304.js#L157-L163) · [Before (L2852-L8303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/304.js#L2852-L8303)

```diff
-     class cm extends Om {
-       constructor(mm) {
-         if (super(), !am.c.includes(mm)) throw new TypeError(`Invalid audio codec '${mm}'. Must be one of: ${am.c.join(", ")}.`);
-         this._codec = mm
-       }
-     }
-     class Km extends cm {
-       constructor(mm) {
-         super(mm)
-       }
-       add(mm, xm) {
-         if (!(mm instanceof Xm.e)) throw new TypeError("packet must be an EncodedPacket.");
-         if (mm.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
-         if (void 0 !== xm && (!xm || "object" !== typeof xm)) throw new TypeError("meta, when provided, must be an object.");
-         return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, mm, xm)
-       }
- ... (5436 more removed lines; see GitHub link above)
+ 
+     function rU(UU, pU) {
+       const aU = Object.keys(pU);
+       if (0 === aU.length) return null;
+       if (1 === aU.length) return bU(UU, aU[0], pU[aU[0]]);
+       const EU = aU.map((UU => `"${UU}" ${pU[UU]}`)).join("; ");
+       return `Texture pack "${UU}": ${aU.length} models were not loaded (${EU}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L10` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/305.js#L5) · [Before (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L10)

```diff
-   44297: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       default: () => Om
-     });
-     var am = Qm(41921),
-       Xm = Qm.n(am);
- 
+   43738: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L12` → after: `L7-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L7-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/305.js#L7-L117) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/305.js#L12)

```diff
-       return Xm()('/*! For license information please see replayMoments.worker.b242b5b4.worker.js.LICENSE.txt */\n(()=>{var mm={12:(mm,xm,Qm)=>{var am=Qm(19),Xm=Qm(43);mm.exports={Protocol:am.Service,assemble:am.assembleProtocol},Xm.copyOwnProperties(am,mm.exports)},19:(mm,xm,Qm) … [truncated]
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function cU(UU) {
+       return UU instanceof Uint8Array && (!EU() || !Buffer.isBuffer(UU))
+     }
+ 
+     function XU(UU) {
+       return UU instanceof ArrayBuffer
+     }
+ 
+     function dU(UU) {
+       return !!EU() && Buffer.isBuffer(UU)
+     }
+     var HU = aU(43743).e,
+       sU = aU(43745).b,
+ ... (95 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L15` → after: `L131-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L131-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/305.js#L131-L181) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/305.js#L15)

```diff
-   41921: mm => {
+   43743: (UU, pU) => {
+     var aU = [0, 255, 65535, 16777215, 4294967295];
+ 
+     function EU(UU, pU, aU, EU, cU) {
+       var XU;
+       for (XU = 0; XU < cU; XU++) aU[EU + XU] = UU[pU + XU]
+     }
+ 
+     function cU(UU, pU, aU, EU) {
+       var cU;
+       for (cU = 0; cU < EU; cU++) UU[pU + cU] = UU[pU - aU + cU]
+     }
+ 
+     function XU(UU) {
+       this.array = UU, this.pos = 0
+     }
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/306.js#L4)

```diff
-   41923: (mm, xm, Qm) => {
+   44842: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/306.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/306.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => Om,
-       reportCappedWasmFailure: () => Ym,
-       reportUncappedWasmFailure: () => gm,
-       reportWasmCrash: () => Xm,
-       reportWasmFailure: () => nm
+       default: () => XU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L9) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/306.js#L12)

```diff
-     var am = Qm(2469);
+     var EU = aU(42508),
+       cU = aU.n(EU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L14-L15` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/306.js#L11-L12) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/306.js#L14-L15)

```diff
-     function Xm(mm) {
-       (0, am.reportClientError)("wasm_load", mm.message, mm.code)
+     function XU() {
+       return cU()('/*! For license information please see replayMoments.worker.893d2d48.worker.js.LICENSE.txt */\n(()=>{var UU={5:(UU,pU,aU)=>{var EU=aU(14),cU=aU(30);UU.exports={Protocol:EU.Service,assemble:EU.assembleProtocol},cU.copyOwnProperties(EU,UU.exports)},14:(UU,pU,aU)= … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L17-L34` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L14-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/306.js#L14-L36) · [Before (L17-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/306.js#L17-L34)

```diff
-     const Om = am.MAX_ERRORS_PER_VISIT - 4;
- 
-     function nm(mm, xm, Qm, Xm) {
-       (0, am.reportClientError)(mm, xm, Qm, !1, am.MAX_ERRORS_PER_VISIT, {
-         context: Xm
-       })
-     }
- 
-     function gm(mm, xm, Qm, Xm) {
-       (0, am.reportClientError)(mm, xm, Qm, !1, 1 / 0, {
-         context: Xm
-       })
-     }
- 
-     function Ym(mm, xm, Qm, Xm) {
-       (0, am.reportClientError)(mm, xm, Qm, !1, Om, {
- ... (2 more removed lines; see GitHub link above)
+   },
+   42508: UU => {
+     UU.exports = function(UU, pU, aU, EU) {
+       var cU = self || window;
+       try {
+         try {
+           var XU;
+           try {
+             XU = new cU.Blob([UU])
+           } catch (hU) {
+             (XU = new(cU.BlobBuilder || cU.WebKitBlobBuilder || cU.MozBlobBuilder || cU.MSBlobBuilder)).append(UU), XU = XU.getBlob()
+           }
+           var dU = cU.URL || cU.webkitURL,
+             HU = dU.createObjectURL(XU),
+             sU = new cU[pU](HU, aU);
+           return dU.revokeObjectURL(HU), sU
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L10) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L8)

```diff
-   41929: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => am,
-       h: () => Xm,
-       l: () => Om
+   42512: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       CAPPED_COUNTS_VISIT_CAP: () => XU,
+       reportCappedWasmFailure: () => sU,
+       reportUncappedWasmFailure: () => HU,
+       reportWasmCrash: () => cU,
+       reportWasmFailure: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L10-L11` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/307.js#L12) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/307.js#L10-L11)

```diff
-     const am = 1024,
-       Xm = 1024 * am;
+     var EU = aU(2526);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L14` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/307.js#L15) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/307.js#L14)

```diff
-       return (mm / Xm).toFixed(1)
+       (0, EU.reportClientError)("wasm_load", UU.message, UU.code)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L16-L48` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/307.js#L17) · [Before (L16-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/307.js#L16-L48)

```diff
-   },
-   42204: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => dm,
-       g: () => qm,
-       j: () => jm,
-       m: () => Wm,
-       o: () => Im,
-       p: () => im,
-       s: () => lm
-     });
-     var am = Qm(898),
-       Xm = Qm(89),
-       Om = Qm(822),
-       nm = Qm(950),
-       gm = Qm(6602),
- ... (17 more removed lines; see GitHub link above)
+     const XU = EU.MAX_ERRORS_PER_VISIT - 4;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L50-L90` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/307.js#L19-L22) · [Before (L50-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/307.js#L50-L90)

```diff
-     function Sm(mm, xm) {
-       const {
-         os: Qm,
-         deviceMemory: am
-       } = mm;
-       if (mm.oldIosLowMem) return {
-         footprintBytes: om,
-         basis: "ios-old",
-         namesLimit: !0
-       };
-       if ("ios" === Qm) switch ((0, nm.e)(mm)) {
-         case "ipad_m":
-           return {
-             footprintBytes: rm(bm.e, xm), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
- ... (25 more removed lines; see GitHub link above)
+     function dU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, EU.MAX_ERRORS_PER_VISIT, {
+         context: cU
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L93-L95` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/307.js#L25-L28) · [Before (L93-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/307.js#L93-L95)

```diff
-     function Tm(mm) {
-       var xm;
-       return tm + (0, Vm.g)(null !== (xm = mm.jsFloor) && void 0 !== xm ? xm : null) - Vm.f
+     function HU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, 1 / 0, {
+         context: cU
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L98-L308` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/307.js#L31-L34) · [Before (L98-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/307.js#L98-L308)

```diff
-     function rm(mm) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tm) + mm * Jm
-     }
- 
-     function dm() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nm(),
-         xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.siteUsed;
-       if ("android" !== mm.os || "mobileAndroid" === xm) return !0;
-       const {
-         footprintBytes: Qm,
-         basis: am
-       } = Sm(mm, Tm(mm));
-       return "android" === am || Qm > 2 * Pm
-     }
- 
-     function sm(mm, xm) {
- ... (195 more removed lines; see GitHub link above)
+     function sU(UU, pU, aU, cU) {
+       (0, EU.reportClientError)(UU, pU, aU, !1, XU, {
+         context: cU
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L238) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   41929: (mm, xm, Qm) => {
+   42514: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU,
+       e: () => cU,
+       i: () => XU
+     });
+     const EU = 1024,
+       cU = 1024 * EU;
+ 
+     function XU(UU) {
+       return (UU / cU).toFixed(1)
+     }
+   },
+   42784: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => ZU,
+ ... (219 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L8` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/308.js#L242-L243) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/308.js#L8)

```diff
-       l: () => Om
+       i: () => DU,
+       k: () => hU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L10-L141` → after: `L245-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L245-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/308.js#L245-L310) · [Before (L10-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/308.js#L10-L141)

```diff
-     const am = 1024,
-       Xm = 1024 * am;
- 
-     function Om(mm) {
-       return (mm / Xm).toFixed(1)
-     }
-   },
-   42277: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => am,
-       h: () => Km,
-       k: () => nm,
-       l: () => Xm,
-       o: () => gm,
-       p: () => cm
-     });
- ... (116 more removed lines; see GitHub link above)
+     var EU = aU(42514);
+     const cU = 216 * EU.e,
+       XU = 92 * EU.b,
+       dU = 64 * EU.e,
+       HU = 136 * EU.e,
+       sU = 16 * EU.e;
+ 
+     function hU() {
+       var UU, pU;
+       return null !== (UU = null === (pU = performance.memory) || void 0 === pU ? void 0 : pU.pC) && void 0 !== UU ? UU : null
+     }
+ 
+     function DU(UU) {
+       return "floor" === UU ? HU : dU
+     }
+     class vU {
+ ... (50 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L253` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L253)

```diff
-   44782: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Om,
-       e: () => nm
-     });
-     var am = Qm(2705);
-     let Xm = !1;
- 
-     function Om() {
-       Xm = !0
-     }
- 
-     function nm() {
-       Xm && (Xm = !1, (0, am.e)())
-     }
-   },
- ... (234 more removed lines; see GitHub link above)
+   42514: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L606` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L17) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L606)

```diff
-   44760: (mm, xm, Qm) => {
+   42873: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L608` → after: `L19-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L19-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L19-L62) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L608)

```diff
-       c: () => gm,
+       e: () => EU,
+       g: () => DU,
+       h: () => dU,
+       l: () => cU,
+       m: () => HU,
+       o: () => hU
+     });
+     class EU extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function cU(UU) {
+       return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
+     }
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L610` → after: `L64-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L64-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L64-L69) · [Before (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L610)

```diff
-       g: () => nm
+       j: () => KU,
+       m: () => VU,
+       q: () => AU,
+       t: () => nU,
+       x: () => DU,
+       z: () => vU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L612-L618` → after: `L71-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L71-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L71-L90) · [Before (L612-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L612-L618)

```diff
-     var am = Qm(44548);
-     const Xm = {
-       reason: "none",
-       blurToHideMs: NaN,
-       lockLossToHideMs: NaN
-     };
-     let Om = 0;
+     class EU extends Error {
+       constructor(UU) {
+         super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
+           cause: UU
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
+       }
+     }
+     let cU = null,
+       XU = null,
+       dU = null;
+     const HU = [];
+     let sU = null;
+ 
+     function hU(UU, pU) {
+       try {
+         UU(pU)
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L621` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L93) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L621)

```diff
-       Om++
+       return sU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L623-L626` → after: `L95-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L95-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L95-L114) · [Before (L623-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L623-L626)

```diff
-     class gm {
-       constructor() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => Om;
-         this.menus = mm, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = mm()
+ 
+     function vU(UU) {
+       null === sU ? HU.push(UU) : hU(UU, sU)
+     }
+ 
+     function AU(UU) {
+       return cU ??= Promise.all([aU.e(103), aU.e(102), aU.e(140), aU.e(230), aU.e(107), aU.e(268), aU.e(311), aU.e(166), aU.e(294), aU.e(137), aU.e(315), aU.e(293), aU.e(351), aU.e(352), aU.e(113), aU.e(114), aU.e(170), aU.e(272), aU.e(60), aU.e(128), aU.e(353), aU.e(339), aU.e(3 … [truncated]
+         pU.loadAudio(UU), sU = pU;
+         for (const UU of HU.splice(0)) hU(UU, pU);
+         return pU
+       })).catch((UU => {
+         throw cU = null, UU
+       })), cU
+     }
+     async function nU(UU, pU) {
+       try {
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L628-L629` → after: `L116-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L116-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L116-L121) · [Before (L628-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L628-L629)

```diff
-       blurred(mm) {
-         this.blurAtMs = mm
+     }
+ 
+     function MU(UU, pU) {
+       XU = {
+         running: UU,
+         shell: pU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L631-L669` → after: `L123-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L123-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/309.js#L123-L141) · [Before (L631-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/309.js#L631-L669)

```diff
-       focused(mm) {
-         this.focusAtMs = mm
-       }
-       lockChanged(mm, xm, Qm) {
-         this.lockLostAtMs = !mm && xm ? Qm : -1, mm && (this.menusSeen = this.menus())
-       }
-       shown(mm) {
-         this.lastShowMs = mm, this.menusSeen = this.menus()
-       }
-       causeAt(mm) {
-         const xm = xm => xm >= 0 && xm >= this.lastShowMs && mm - xm <= 3e3 ? mm - xm : NaN,
-           Qm = this.focusAtMs > this.blurAtMs && this.focusAtMs <= mm ? NaN : xm(this.blurAtMs),
-           am = xm(this.lockLostAtMs);
-         let Xm = "none";
-         return Number.isNaN(am) || this.menus() === this.menusSeen ? !Number.isNaN(am) && (Number.isNaN(Qm) || this.lockLostAtMs <= this.blurAtMs) ? Xm = "lock_loss_first" : Number.isNaN(Qm) || (Xm = "blur") : Xm = "lock_loss_menu", {
-           reason: Xm,
- ... (23 more removed lines; see GitHub link above)
+     }
+ 
+     function KU() {
+       return dU
+     }
+     async function VU(UU) {
+       const pU = XU;
+       if ((null === pU || void 0 === pU ? void 0 : pU.running) !== UU) throw new Error("the core's session has ended");
+       const aU = await AU(pU.shell.audio).catch((UU => {
+         throw new EU(UU)
+       }));
+       if (null !== dU) return dU;
+       if (XU !== pU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (dU = aU.startGameHost(UU, pU.shell), null === dU) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return dU
+     }
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L8` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L13) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L8)

```diff
-   42e3: (mm, xm, Qm) => {
-     function am(mm, xm, Qm) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, xm).getContext("2d", Qm);
-       const am = document.createElement("canvas");
-       return am.width = mm, am.height = xm, am.getContext("2d", Qm)
+   45367: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => XU,
+       e: () => dU
+     });
+     var EU = aU(2770);
+     let cU = !1;
+ 
+     function XU() {
+       cU = !0
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L11-L12` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L16-L17) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L11-L12)

```diff
-     function Xm(mm, xm) {
-       return mm.getContext("2d", xm)
+     function dU() {
+       cU && (cU = !1, (0, EU.c)())
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L19` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L20) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L19)

```diff
-   42281: (mm, xm, Qm) => {
+   43256: (UU, pU, aU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L21` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L22-L24) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L21)

```diff
-       b: () => gm
+       d: () => XU,
+       f: () => dU,
+       g: () => HU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L23-L26` → after: `L26-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L26-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L26-L38) · [Before (L23-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L23-L26)

```diff
-     const am = 1 << 20,
-       Xm = 1 << 21,
-       Om = 1024,
-       nm = 2048;
+     let EU = !1;
+     const cU = [];
+ 
+     function XU() {
+       return EU
+     }
+ 
+     function dU(UU) {
+       if (EU === UU) return !1;
+       EU = UU;
+       for (const pU of cU) pU();
+       return !0
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L28-L32` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L40-L41) · [Before (L28-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L28-L32)

```diff
-     function gm(mm, xm, Qm) {
-       const gm = mm + am,
-         Ym = xm + Om,
-         cm = Qm + am;
-       return gm < 0 || gm >= Xm || cm < 0 || cm >= Xm || Ym < 0 || Ym >= nm ? -1 : (gm * Xm + cm) * nm + Ym
+     function HU(UU) {
+       cU.push(UU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L35` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L44) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L35)

```diff
-   42279: (mm, xm, Qm) => {
+   45358: (UU, pU, aU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L37` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L46) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L37)

```diff
-       d: () => am,
+       c: () => dU,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L39-L44` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L48) · [Before (L39-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L39-L44)

```diff
-       h: () => Xm,
-       i: () => Om,
-       k: () => Km,
-       n: () => cm,
-       q: () => Ym,
-       r: () => gm
+       k: () => sU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L46-L47` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L50-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L50-L65) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L46-L47)

```diff
-     Qm(6485);
-     Qm(42281);
+     var EU = aU(44920),
+       cU = aU(42927);
+     new Set(Object.keys({
+       glCalls: !0,
+       glDraws: !0,
+       glBufferBinds: !0,
+       glRangeBinds: !0,
+       glAttributes: !0,
+       glUniforms: !0,
+       glBufferWrites: !0,
+       glBufferBytes: !0,
+       glTextureUploads: !0,
+       glTextureBytes: !0,
+       glPrograms: !0,
+       glTextureBinds: !0
+     }));
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L49-L57` → after: `L67-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L67-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L67-L98) · [Before (L49-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L49-L57)

```diff
-     function am(mm) {}
- 
-     function Xm(mm) {}
- 
-     function Om(mm) {}
- 
-     function nm(mm) {}
- 
-     function gm(mm) {}
+     function XU(UU) {
+       if (UU.queries.drawCensus() < EU.yb.BYTES) return null;
+       const pU = UU.memoryData(UU.scratch(), EU.yb.BYTES, 4, "the draw census");
+       return null === pU ? null : {
+         terrainOpaque: EU.yb.terrainOpaque(pU, 0),
+         terrainTransparent: EU.yb.terrainTransparent(pU, 0),
+         terrainPack: EU.yb.terrainPack(pU, 0),
+         earthSky: EU.yb.earthSky(pU, 0),
+         skyMeshes: EU.yb.skyMeshes(pU, 0),
+         regular: EU.yb.regular(pU, 0),
+         thin: EU.yb.thin(pU, 0),
+         line: EU.yb.line(pU, 0),
+         text: EU.yb.text(pU, 0),
+         particles: EU.yb.particles(pU, 0),
+         terrainParts: EU.yb.terrainParts(pU, 0),
+         terrainCompiling: EU.yb.terrainCompiling(pU, 0),
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L59` → after: `L100-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L100-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L100-L113) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L59)

```diff
-     function Ym(mm, xm, Qm) {}
+     function dU(UU) {
+       const {
+         terrainOpaque: pU,
+         terrainTransparent: aU,
+         earthSky: EU,
+         skyMeshes: cU,
+         regular: XU,
+         thin: dU,
+         line: HU,
+         text: sU,
+         particles: hU
+       } = UU;
+       return pU + aU + EU + cU + XU + dU + HU + sU + hU
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L61` → after: `L115-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L115-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L115-L146) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L61)

```diff
-     function cm(mm) {}
+     function HU(UU) {
+       const pU = XU(UU);
+       if (null === pU) return [];
+       const {
+         terrainOpaque: aU,
+         terrainTransparent: EU,
+         terrainPack: cU,
+         earthSky: HU,
+         skyMeshes: sU,
+         regular: hU,
+         thin: DU,
+         line: vU,
+         text: AU,
+         particles: nU
+       } = pU;
+       return [{
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L63` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L148-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L148-L151) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L63)

```diff
-     function Km(mm) {}
+     function sU() {
+       const UU = (0, cU.j)();
+       return !0 === (null === UU || void 0 === UU ? void 0 : UU.isCoreRunning) ? HU(UU.api) : []
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L65` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L153) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L65)

```diff
-   42273: (mm, xm, Qm) => {
+   45324: (UU, pU, aU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L68-L81` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L156-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L156-L157) · [Before (L68-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L68-L81)

```diff
-       f: () => Hm,
-       i: () => fm,
-       k: () => Nm,
-       n: () => wm,
-       o: () => Zm,
-       s: () => Jm,
-       w: () => Am,
-       A: () => Gm,
-       E: () => jm,
-       H: () => Tm,
-       J: () => lm,
-       L: () => Rm,
-       O: () => Im,
-       S: () => Bm
+       g: () => AU,
+       h: () => nU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L83-L182` → after: `L159-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L159-L167) · [Before (L83-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L83-L182)

```diff
-     var am = Qm(8528),
-       Xm = Qm(42277),
-       Om = (Qm(42279), Qm(10));
-     class nm {
-       constructor(mm, xm) {
-         this.memory = mm, this.access = xm, this.cursor = 0, this.dropped = 0, this.onRoomAsked = null, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Om.l(0), this.f32 = new Om.f(0), this.u8 = new Om.c(0), this.dataView = new Om.i(new ArrayBuffer(0)), this.r … [truncated]
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Om.F)(this.memory()), this.u32 = new Om.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Om.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Om.c(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, Om.F)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (84 more removed lines; see GitHub link above)
+     var EU = aU(2779),
+       cU = aU(13798),
+       XU = aU(1709),
+       dU = aU(44940),
+       HU = aU(45330),
+       sU = aU(44945),
+       hU = aU(44963);
+     const DU = new XU.b;
+     let vU = !1;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L184-L207` → after: `L169-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L169-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L169-L179) · [Before (L184-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L184-L207)

```diff
-     function Ym(mm) {
-       if (0 === mm) return gm;
-       const xm = new Om.c(am.bc);
-       for (let Qm = 0; Qm < am.bc; Qm++) xm[Qm] = mm >>> 8 * Qm & 255;
-       return xm
-     }
-     class cm {
-       constructor(mm, xm) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new nm(xm, {
-           ptr: () => mm.gF(),
-           capacity: () => mm.rR(),
-           reserve: xm => mm.I9(xm)
-         }), this.net = new nm(xm, {
-           ptr: () => mm.pH(),
-           capacity: () => mm.IH(),
-           reserve: xm => mm.H0(xm)
- ... (8 more removed lines; see GitHub link above)
+     function AU() {
+       vU || (vU = !0, (0, hU.p)(dU.k, (UU => {
+         var pU, aU;
+         const EU = (0, sU.f)(dU.k, UU);
+         if (!(0, sU.e)(EU)) return;
+         const XU = EU;
+         (0, cU.e)(XU.za, HU.d) && nU(XU.Ba, {
+           icon: XU.Ya,
+           level: XU.La,
+           displayName: null !== (pU = XU.ua) && void 0 !== pU ? pU : null,
+           durationMs: null !== (aU = XU.Na) && void 0 !== aU ? aU : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L209-L215` → after: `L181-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L181-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L181-L190) · [Before (L209-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L209-L215)

```diff
-       }
-       watchWrites(mm) {
-         this.net.onRoomAsked = mm, this.worker.onRoomAsked = mm, this.cmd.onRoomAsked = mm
-       }
-       reset(mm, xm, Qm) {
-         this.input.consume(mm), this.worker.consume(xm), this.cmd.consume(Qm)
-       }
+       })), (0, hU.p)(dU.W, (UU => {
+         const pU = (0, sU.f)(dU.W, UU);
+         if (!(0, sU.e)(pU)) return;
+         const aU = pU;
+         (0, cU.e)(aU.za, HU.d) && EU.c.remove(aU.Ba)
+       })), (0, hU.i)((() => {
+         EU.c.clear()
+       })), (0, cU.l)((() => {
+         EU.c.clear()
+       })))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L245-L256` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L194-L195) · [Before (L245-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L245-L256)

```diff
-       mm.forEachWorkerOut(((Qm, Xm, Om) => {
-         if ((0, am.re)(Qm)) try {
-           var nm;
-           null === (nm = xm.worldgen) || void 0 === nm || nm.take(Qm, Om)
-         } catch (Ym) {
-           mm.crash(Tm, Ym)
-         } else try {
-           var gm;
-           null === (gm = xm.mesh) || void 0 === gm || gm.take(Qm, Xm, Om)
-         } catch (Ym) {
-           mm.crash(wm, Ym)
-         }
+       EU.c.update(UU, pU), DU.forEach((pU => {
+         pU(UU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L259` → after: `L198-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L198-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L198-L214) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L259)

```diff
-     const Em = 1048576;
+     const MU = {
+       localEffectUpdated: {
+         watch: UU => DU.add(UU)
+       }
+     }
+   },
+   45338: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => DU
+     });
+     var EU = aU(8673),
+       cU = aU(8668),
+       XU = aU(44951),
+       dU = aU(44963);
+     const HU = new Set(EU.tb),
+       sU = EU.tb.map((UU => (new TextEncoder).encode(UU))),
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L262-L268` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L217-L218) · [Before (L262-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L262-L268)

```diff
-       let Qm = !1;
-       const am = () => {
-         Qm = !1, xm()
-       };
-       return () => {
-         !Qm && mm.cursor >= Em && (Qm = !0, queueMicrotask(am))
-       }
+       var aU;
+       return null === (aU = hU.get(UU)) || void 0 === aU ? void 0 : aU[pU]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L273` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L222-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L222-L231) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L273)

```diff
-       return Um.has(mm.site) ? mm.error instanceof WebAssembly.RuntimeError || (0, Xm.l)(mm.error) : !pm.has(mm.site) && mm.error instanceof Error
+       if (null === UU || "object" !== typeof UU || null === UU.settings || "object" !== typeof UU.settings) return;
+       const pU = String(UU.eId),
+         aU = UU.settings;
+       let EU = hU.get(pU);
+       for (const cU in aU) {
+         if (!HU.has(cU)) continue;
+         const UU = aU[cU];
+         null === UU || void 0 === UU ? EU && delete EU[cU] : (EU ??= {}, EU[cU] = UU)
+       }
+       EU && hU.set(pU, EU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L285-L298` → after: `L235-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L235-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L235-L256) · [Before (L285-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L285-L298)

```diff
-       const {
-         site: Qm,
-         error: Xm,
-         header: Om
-       } = mm, nm = Om ? (0, am.ne)(Om.lastError) : "noFrame", gm = `CORE-${Qm===tm?nm:Qm}`, Ym = null === Xm || void 0 === Xm ? "" : ` ${(0,Fm.d)(Xm)}`, cm = {
-         site: Qm,
-         wasmBuild: xm.wasm,
-         clientVersion: xm.client
-       };
-       return Om && (cm.status = String(Om.status), cm.lastError = nm, cm.lastErrorCode = String(Om.lastError), cm.lastErrorDetail = String(Om.lastErrorDetail), cm.errorCount = String(Om.errorCount), cm.frameIndex = String(Om.frameIndex), cm.tickIndex = String(Om.tickIndex)), {
-         code: gm,
-         message: `core ${Qm}, last error ${nm};${Ym}`,
-         details: cm
-       }
+       const aU = pU[0];
+       for (let EU = UU.indexOf(aU); - 1 !== EU && EU + pU.length <= UU.length; EU = UU.indexOf(aU, EU + 1)) {
+         let aU = 1;
+         for (; aU < pU.length && UU[EU + aU] === pU[aU];) aU++;
+         if (aU === pU.length) return !0
+       }
+       return !1
+     }(0, dU.p)(EU.Tc.NewOtherEntitySettings, (UU => {
+       UU.payloadKind === cU.Fc.Msgpack && sU.some((pU => AU(UU.payload, pU))) && vU((0, XU.e)(UU.payload))
+     })), (0, dU.i)((() => {
+       hU.clear()
+     }))
+   },
+   45330: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => cU
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L300-L479` → after: `L258-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L258-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L258-L292) · [Before (L300-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L300-L479)

```diff
-     class Hm {
-       constructor(mm, xm, Qm) {
-         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = mm, this.memory = xm, this.handlers = Qm, this.webGpu = am, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames =  … [truncated]
-           ptr: 0,
-           len: 0,
-           net: im,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.joinAwaited = !1, this.firstViewShown = !1, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, thi … [truncated]
-       }
-       get netKeptFrames() {
-         return this.keptFrames
-       }
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
- ... (164 more removed lines; see GitHub link above)
+   },
+   45322: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => AU,
+       f: () => sU,
+       j: () => DU
+     });
+     var EU = aU(2766),
+       cU = aU(1709),
+       XU = aU(44940),
+       dU = aU(44945),
+       HU = aU(44963);
+     const sU = new class {
+       constructor() {
+         this.members = new Map
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L485-L597` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L295-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L295-L296) · [Before (L485-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L485-L597)

```diff
-         return !0
-       }
-       setHoldDraws(mm) {
-         this.drawsHeld = mm
-       }
-       setUiPrefs(mm) {
-         this.unsentUiPrefs = {
-           ...mm
-         }
-       }
-       setEnvPrefs(mm) {
-         this.unsentEnvPrefs = {
-           ...mm
-         }
-       }
-       setLookPrefs(mm) {
- ... (97 more removed lines; see GitHub link above)
+         for (const EU of UU.Dd) {
+           const UU = this.members.get(EU);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L599-L767` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L298-L301) · [Before (L599-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L599-L767)

```diff
-           null === (Xm = am.mR) || void 0 === Xm || Xm.call(am, mm, xm, Qm)
-         }))
-       }
-       noteFirstView() {
-         this.firstViewShown = !0
-       }
-       get joinWarming() {
-         return this.joinAwaited && !this.firstViewShown
-       }
-       firstViewTerrainCodes() {
-         return this.callCore(Lm, null, (mm => {
-           var xm, Qm;
-           return null !== (xm = null === (Qm = mm.gR) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
-         }))
-       }
-       takeJoinWarmCounts() {
- ... (153 more removed lines; see GitHub link above)
+           if (UU) this.members.delete(EU), pU.removed.push({
+             playerId: EU,
+             name: null !== (aU = UU.name) && void 0 !== aU ? aU : void 0
+           })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L771-L864` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L305-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L305-L306) · [Before (L771-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L771-L864)

```diff
-       takeSends(mm) {
-         this.atSendsStop = !0;
-         try {
-           mm()
-         } catch (xm) {
-           this.crashOn(hm, xm)
-         } finally {
-           this.atSendsStop = !1
-         }
-         return !this.stopped
-       }
-       forEachNetOut(mm) {
-         this.forEachOut(om, "net-out", am.qb.NetOutPtr, am.qb.NetOutLen, am.ec, 0, ((xm, Qm, Xm, Om) => {
-           const nm = (0, am.ye)(Qm);
-           nm === am.gc.Frame ? mm((0, am.ue)(Qm), Xm) : this.crash(om, `net-out record at ${Om} is kind ${nm}, not a frame`)
-         }))
- ... (78 more removed lines; see GitHub link above)
+       has(UU) {
+         return this.members.has(UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L866-L868` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L308-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L308-L309) · [Before (L866-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L866-L868)

```diff
-       readFillCounts(mm) {
-         const xm = this.loadCountWords();
-         return null !== xm && (mm.chunksWanted = xm[am.Pb.ChunksWanted], mm.jobsOpen = xm[am.Pb.JobsInFlight] + xm[am.Pb.JobsQueued], mm.jobsDone = xm[am.Pb.JobsDone], !0)
+       ids() {
+         return [...this.members.keys()]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L870-L881` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L311) · [Before (L870-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L870-L881)

```diff
-       readFirstViewChunks() {
-         const mm = this.loadCountWords();
-         return null === mm ? null : {
-           received: mm[am.Pb.ChunksReceived],
-           bQ: this.headerView()[am.qb.ChunksCancelled],
-           stored: mm[am.Pb.ChunksStored],
-           generated: mm[am.Pb.WorldgenResults],
-           requestsWaiting: mm[am.Pb.RequestsWaiting],
-           oldestRequestMs: mm[am.Pb.OldestRequestMs]
-         }
-       }
-       readViewQueuedPrograms() {
+       getName(UU) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L883-L884` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L313) · [Before (L883-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L883-L884)

```diff
-         const Qm = null !== (mm = null === (xm = this.loadCountWords()) || void 0 === xm ? void 0 : xm[am.Pb.ViewQueuedPrograms]) && void 0 !== mm ? mm : 0;
-         return 0 === Qm ? null : Qm - 1
+         return null !== (pU = null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : void 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L886-L888` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L315-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L315-L317) · [Before (L886-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L886-L888)

```diff
-       readFirstViewWait(mm, xm) {
-         const Qm = this.loadCountWords();
-         return null === Qm ? null : [Qm[am.Pb.FirstViewLinkMs], Qm[am.Pb.FirstViewTerrainMs], Qm[am.Pb.FirstViewHeldMs], Qm[am.Pb.FirstViewOtherMs], Qm[am.Pb.FirstViewGaps], Qm[am.Pb.FirstViewGapMs], mm, xm]
+       getSettings(UU) {
+         var pU;
+         return null === (pU = this.members.get(UU)) || void 0 === pU ? void 0 : pU.settings
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L890-L895` → after: `L319-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L319-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L319-L321) · [Before (L890-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L890-L895)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const mm = this.core.eF();
-         if (0 === mm) return null;
-         const xm = this.memory().buffer;
-         return xm !== this.loadCountsBuffer && (this.loadCountsBuffer = xm, this.loadCounts = new Uint32Array(xm, mm, am.Lb)), this.loadCounts
+       getSetting(UU, pU) {
+         var aU;
+         return null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.settings[pU]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L897-L899` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L323-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L323-L324) · [Before (L897-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L897-L899)

```diff
-       headerView() {
-         const mm = this.memory().buffer;
-         return mm !== this.headerBuffer && (this.headerBuffer = mm, this.header = new Uint32Array(mm, this.core.oR(), am.ob)), this.header
+       clear() {
+         this.members.clear()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L903` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L403) · [Before (L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L903)

```diff
-   42283: (mm, xm, Qm) => {
+   45350: (UU, pU, aU) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L906` → after: `L406-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L406-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L406-L408) · [Before (L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L906)

```diff
-       c: () => ym
+       e: () => bU,
+       h: () => LU,
+       i: () => GU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L908-L914` → after: `L410-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L410-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L410-L421) · [Before (L908-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L908-L914)

```diff
-     var am = Qm(1588),
-       Xm = Qm(6548),
-       Om = Qm(42288);
-     const nm = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
-     let gm = null,
-       Ym = null,
-       cm = !1;
+     var EU = aU(438),
+       cU = aU(1641),
+       XU = aU(106),
+       dU = aU(8673),
+       HU = aU(44920),
+       sU = aU(44936),
+       hU = aU(42927),
+       DU = aU(45338),
+       vU = aU(45330),
+       AU = aU(45322),
+       nU = aU(44945),
+       MU = aU(44963);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L917` → after: `L424-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L424-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L424-L455) · [Before (L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L917)

```diff
-       mm !== Om.e.Joined ? (gm ??= xm, cm ||= null !== Ym) : Ym = xm
+       let {
+         deadEId: aU,
+         killerEId: EU,
+         killerLifeformType: cU,
+         withItem: XU,
+         killstreak: dU
+       } = UU;
+       return {
+         killer: pU({
+           eId: EU,
+           lifeformType: cU
+         }),
+         victim: pU({
+           eId: aU
+         }),
+         withItem: XU,
+ ... (16 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L921-L954` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L459) · [Before (L921-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L921-L954)

```diff
-       const xm = mm.webGpu ? (0, Xm.n)() : null;
-       if (null === xm || null === gm || null === Ym) return;
-       const Qm = Ym - gm;
-       (0, am.C)(cm ? [{
-         value: "warm_rejoined",
-         amount: Qm
-       }] : function(mm, xm, Qm) {
-         if (!mm) return [{
-           value: "warm_app",
-           amount: Qm
-         }];
-         if (0 === xm.length) return [{
-           value: "warm_unstarted",
-           amount: Qm
-         }];
-         const [am, Xm, Om, gm] = xm, Ym = nm[am];
- ... (18 more removed lines; see GitHub link above)
+       ZU && zU((() => "killed" === UU.kind ? KU(UU.body, lU) : VU(UU.body, lU)))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L956-L964` → after: `L461-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L461-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L461-L466) · [Before (L956-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L956-L964)

```diff
-   },
-   42288: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => am
-     });
-     const am = {
-       Home: 0,
-       Play: 1,
-       Joined: 2
+     const CU = "#2727f1",
+       rU = "#912c2c";
+ 
+     function TU(UU, pU) {
+       var aU;
+       return AU.f.has(UU) ? null === (aU = AU.f.getSettings(UU)) || void 0 === aU ? void 0 : aU[pU] : (0, DU.e)(UU, pU)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L976-L983` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L470) · [Before (L976-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L976-L983)

```diff
-       Xm = {
-         scanned: !1
-       };
-       try {
-         return mm()
-       } finally {
-         Xm = null
-       }
+       return void 0 !== UU && null !== UU && "" !== UU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L986-L1000` → after: `L473-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L473-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L473-L487) · [Before (L986-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L986-L1000)

```diff
-     function nm() {
-       const mm = Xm;
-       if (null === mm) return (0, am.d)();
-       const xm = (0, am.d)(!mm.scanned);
-       return mm.scanned = !0, xm
-     }
-   },
-   42395: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => am
-     });
-     const am = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+     function WU(UU) {
+       let {
+         name: pU,
+         colour: aU,
+         lifeformType: EU
+       } = UU;
+       const cU = pU || null;
+       return {
+         id: null,
+         shownName: cU,
+         lifeformType: null === cU && null !== EU && void 0 !== EU ? EU : null,
+         colour: aU || null,
+         local: !1,
+         realName: null
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1014` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L491) · [Before (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1014)

```diff
-       return null !== mm && void 0 !== mm && mm.sunShadow ? "all" : null !== mm && void 0 !== mm && mm.airShadow ? "air" : "none"
+       return EU.d.includes(UU) ? UU : null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1017-L1026` → after: `L494-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L494-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L494-L501) · [Before (L1017-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1017-L1026)

```diff
-     function nm(mm, xm) {
-       if (void 0 === mm.builtIn) return function(mm, xm) {
-         const Qm = mm.filter((mm => (0, am.p)([mm], xm))),
-           Xm = mm => Qm.some((xm => xm[mm]));
-         return {
-           sceneDepth: Xm("sceneDepth"),
-           sunShadow: Xm("sunShadow"),
-           airShadow: Xm("airShadow")
-         }
-       }(mm.variants, xm);
+     function lU(UU) {
+       var pU, aU;
+       if (!fU(UU.eId)) return WU(UU);
+       const EU = String(UU.eId),
+         cU = null === (pU = (0, hU.j)()) || void 0 === pU ? void 0 : pU.api,
+         dU = qU(null === cU || void 0 === cU ? void 0 : cU.getEntityType(EU)),
+         HU = null !== dU && !XU.featureFlags.canSeeRealPlayerNames,
+         DU = cU && (0, sU.i)(cU, +EU, HU) || null;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1028-L1030` → after: `L503-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L503-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L503-L508) · [Before (L1028-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1028-L1030)

```diff
-         sceneDepth: (0, Xm.j)(xm) && Xm.d[mm.builtIn].sceneDepth,
-         sunShadow: !1,
-         airShadow: !1
+         id: EU,
+         shownName: DU,
+         lifeformType: null === DU && null !== (aU = null !== dU && void 0 !== dU ? dU : UU.lifeformType) && void 0 !== aU ? aU : null,
+         colour: UU.colour || rU,
+         local: !1,
+         realName: null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1034-L1037` → after: `L512-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L512-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L512-L538) · [Before (L1034-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1034-L1037)

```diff
-     function gm(mm, xm) {
-       return xm && function(mm) {
-         return Ym.test(mm)
-       }(mm) ? `${mm}_spot` : mm
+     function RU(UU) {
+       var pU, aU, EU, dU, HU;
+       const {
+         eId: DU,
+         colour: nU,
+         lifeformType: MU
+       } = UU;
+       if (!fU(DU)) return WU(UU);
+       const KU = String(DU),
+         VU = null === (pU = (0, hU.j)()) || void 0 === pU ? void 0 : pU.api,
+         bU = (0, vU.d)(KU),
+         lU = null !== (aU = AU.f.getName(KU)) && void 0 !== aU ? aU : null,
+         RU = null !== (EU = TU(KU, "hideNameSeed")) && void 0 !== EU ? EU : null;
+       let FU = null === lU ? null : (0, cU.b)(lU, !XU.featureFlags.canSeeRealPlayerNames, RU) || null,
+         PU = null;
+       if (null === FU && void 0 !== VU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1039` → after: `L540-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L540-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L540-L544) · [Before (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1039)

```diff
-     const Ym = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);
+     const FU = 32;
+     let PU = [],
+       IU = null,
+       ZU = !1,
+       xU = !1;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1042-L1045` → after: `L547-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L547-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L547-L559) · [Before (L1042-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1042-L1045)

```diff
-       if (void 0 === mm.builtIn) return "compiled";
-       const xm = mm.plantless ? "builtin_plantless" : "builtin",
-         Qm = (0, Xm.i)(mm.builtIn);
-       return 0 === Qm ? xm : `${xm}_levers${Qm}`
+       null === IU ? (PU.length === FU && PU.shift(), PU.push(UU)) : IU(UU())
+     }
+ 
+     function BU() {
+       xU || (xU = !0, (0, MU.p)(dU.Tc.PlayerKilled, (UU => {
+         const pU = (0, nU.h)(UU);
+         (0, nU.e)(pU) && zU((() => KU(pU, RU)))
+       })), (0, MU.p)(dU.Tc.CustomKillfeed, (UU => {
+         const pU = (0, nU.h)(UU);
+         (0, nU.e)(pU) && (0, nU.e)(pU.killer) && (0, nU.e)(pU.victim) && zU((() => VU(pU, RU)))
+       })), (0, MU.i)((() => {
+         PU = []
+       })))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1048` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L601) · [Before (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1048)

```diff
-   41938: (mm, xm, Qm) => {
+   42514: (UU, pU, aU) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1051-L1052` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L604-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L604-L605) · [Before (L1051-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1051-L1052)

```diff
-       c: () => Om,
-       d: () => cm
+       e: () => cU,
+       i: () => XU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1054-L1055` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L607-L608) · [Before (L1054-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1054-L1055)

```diff
-     var am = Qm(10);
-     const Xm = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+     const EU = 1024,
+       cU = 1024 * EU;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1058-L1060` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L611) · [Before (L1058-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1058-L1060)

```diff
-       if (mm instanceof WebAssembly.RuntimeError) return !0;
-       const xm = mm instanceof Error ? mm.stack : void 0;
-       return "string" === typeof xm && Xm.test(xm)
+       return (UU / cU).toFixed(1)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1062` → after: `L613-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L613-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L613-L626) · [Before (L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1062)

```diff
-     const nm = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+   },
+   45345: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => HU,
+       g: () => cU,
+       i: () => dU
+     });
+     var EU = aU(45120);
+     const cU = {
+       reason: "none",
+       blurToHideMs: NaN,
+       lockLossToHideMs: NaN
+     };
+     let XU = 0;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1064-L1073` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L628-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L628-L629) · [Before (L1064-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1064-L1073)

```diff
-     function gm(mm) {
-       var xm;
-       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(mm instanceof Error) || !nm.test(mm.message)) return {};
-       if (!("detached" in Qm)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, am.U)(null === (xm = (0, am.M)(Qm, "detached")) || void 0 === xm ? void 0 : xm.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+     function dU() {
+       XU++
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1075-L1087` → after: `L631-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L631-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/310.js#L631-L676) · [Before (L1075-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/310.js#L1075-L1087)

```diff
-     const Ym = 500;
- 
-     function cm(mm) {
-       let xm = "[object Object]";
-       try {
-         xm = String(mm)
-       } catch {}
-       if ("[object Object]" !== xm) return xm;
-       try {
-         var Qm, am;
-         return null !== (Qm = null === (am = JSON.stringify(mm)) || void 0 === am ? void 0 : am.slice(0, Ym)) && void 0 !== Qm ? Qm : xm
-       } catch {
-         return xm
+     class HU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => XU;
+         this.menus = UU, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = UU()
+       }
+       blurred(UU) {
+         this.blurAtMs = UU
+       }
+       focused(UU) {
+         this.focusAtMs = UU
+       }
+       lockChanged(UU, pU, aU) {
+         this.lockLostAtMs = !UU && pU ? aU : -1, UU && (this.menusSeen = this.menus())
+       }
+       shown(UU) {
+         this.lastShowMs = UU, this.menusSeen = this.menus()
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L16` → after: `L4-L1095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L1095) · [Before (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L16)

```diff
-   41952: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       ITEM_FILES_WITHOUT_SPRITE: () => gm,
-       ITEM_SPRITES: () => Om,
-       ITEM_SPRITES_WITHOUT_FILE: () => nm,
-       ITEM_SPRITE_RUNS: () => Xm,
-       MAX_SPRITE_ITEM_ID: () => am
-     });
-     const am = 14758,
-       Xm = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Om = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       nm = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       gm = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+   42591: (UU, pU, aU) => {
+     function EU(UU, pU, aU) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, pU).getContext("2d", aU);
+       const EU = document.createElement("canvas");
+       return EU.width = UU, EU.height = pU, EU.getContext("2d", aU)
+     }
+ 
+     function cU(UU, pU) {
+       return UU.getContext("2d", pU)
+     }
+     aU.d(pU, {
+       b: () => cU,
+       f: () => EU
+     })
+   },
+   42886: (UU, pU, aU) => {
+ ... (1076 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/312.js#L4)

```diff
-   41988: (mm, xm, Qm) => {
+   42538: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/312.js#L6-L10) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/312.js#L6)

```diff
-       rasterNametag: () => nm
+       ITEM_FILES_WITHOUT_SPRITE: () => HU,
+       ITEM_SPRITES: () => XU,
+       ITEM_SPRITES_WITHOUT_FILE: () => dU,
+       ITEM_SPRITE_RUNS: () => cU,
+       MAX_SPRITE_ITEM_ID: () => EU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L8-L226` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L12-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/312.js#L12-L16) · [Before (L8-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L226)

```diff
-     var am = Qm(41993),
-       Xm = Qm(41997),
-       Om = Qm(42078);
-     async function nm(mm) {
-       var xm;
-       await Om.l.load();
-       const Qm = {
-           name: mm.name,
-           info: null,
-           colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
-           ranks: mm.ranks,
-           effects: [],
-           health: null,
-           Ig: null,
-           hideNameSeed: null,
-           player: !mm.isYou && void 0 === mm.relation
- ... (203 more removed lines; see GitHub link above)
+     const EU = 14758,
+       cU = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       XU = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       dU = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       HU = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6)

```diff
-   44721: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => ym
+   42580: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rasterNametag: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L26` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L11) · [Before (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L26)

```diff
-     var am = Qm(1595),
-       Xm = Qm(1210);
-     const Om = "canvas gave no texture",
-       nm = 8,
-       gm = 5,
-       Ym = "canvasTextureLines",
-       cm = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
- 
-     function Km(mm) {
-       try {
-         var xm;
-         const Qm = Number(null !== (xm = sessionStorage.getItem(Ym)) && void 0 !== xm ? xm : 0);
-         return Qm < ("preview" === mm ? gm : nm) && (sessionStorage.setItem(Ym, String(Qm + 1)), !0)
-       } catch {
-         return !1
-       }
- ... (3 more removed lines; see GitHub link above)
+     var EU = aU(42582),
+       cU = aU(42588),
+       XU = aU(42668);
+     async function dU(UU) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L28-L39` → after: `L13-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L13-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L13-L33) · [Before (L28-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L28-L39)

```diff
-       let Qm = null === mm || void 0 === mm || null === (xm = mm.Yq) || void 0 === xm ? void 0 : xm.call(mm);
-       for (; void 0 !== Qm;) {
-         var nm, gm;
-         const [, xm, Ym, ym, em, Fm] = null !== (nm = cm.exec(Qm)) && void 0 !== nm ? nm : [];
-         void 0 !== xm && Km(xm) && (0, am.logClientLineFromEveryPage)(Om, {
-           ...(0, Xm.b)(),
-           canvas: xm,
-           what: Ym,
-           why: ym,
-           frames: em,
-           ms: Fm
-         }), Qm = null === mm || void 0 === mm || null === (gm = mm.Yq) || void 0 === gm ? void 0 : gm.call(mm)
+       await XU.i.load();
+       const aU = {
+           name: UU.name,
+           info: null,
+           colour: null !== (pU = UU.nameColour) && void 0 !== pU ? pU : "default",
+           ranks: UU.ranks,
+           effects: [],
+           health: null,
+           bs: null,
+           hideNameSeed: null,
+           player: !UU.isYou && void 0 === UU.relation
+         },
+         dU = document.createElement("canvas");
+       dU.getContext("2d", {
+         willReadFrequently: !0
+       });
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L43-L63` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L37-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L37-L43) · [Before (L43-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L43-L63)

```diff
-   44709: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => nm,
-       d: () => Om
-     });
-     var am = Qm(3154),
-       Xm = Qm(127);
- 
-     function Om(mm, xm) {
-       return null !== mm.gameSource && (0, am.p)(xm, mm.gameSource)
-     }
- 
-     function nm(mm, xm) {
-       if (null === mm.gameSource || "" === mm.gameSource || null === xm) return !0;
-       const Qm = (0, Xm.g)(xm) ? (0, Xm.p)(xm) : null;
-       return null !== Qm && Om(mm, Qm)
- ... (5 more removed lines; see GitHub link above)
+   42547: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       holdPreviewsLow: () => XU.e,
+       openLiveFigure: () => ZU,
+       pageRenderBackend: () => qU.O,
+       rasterNametag: () => WU.rasterNametag,
+       yoursOnly: () => lU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L65-L83` → after: `L45-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L45-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L45-L65) · [Before (L65-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L65-L83)

```diff
-     var am = Qm(436);
- 
-     function Xm(mm, xm) {
-       const {
-         width: Qm,
-         height: am
-       } = mm, Xm = 32 - Math.clz32(Math.max(Qm, am)), nm = Array.from({
-         length: Xm
-       }, ((mm, xm) => [Math.max(Qm >> xm, 1), Math.max(am >> xm, 1)])), gm = new Uint8Array(nm.reduce(((mm, xm) => {
-         let [Qm, am] = xm;
-         return mm + Qm * am * 4
-       }), 0));
-       let Ym = mm.pixels,
-         cm = nm[0],
-         Km = 0;
-       for (const [ym, em] of nm.entries()) {
- ... (3 more removed lines; see GitHub link above)
+     var EU = aU(3828),
+       cU = aU(40427),
+       XU = aU(42555),
+       dU = aU(42557),
+       HU = aU(6452),
+       sU = aU(7266);
+     var hU = aU(42563),
+       DU = aU(42568);
+     const vU = 16,
+       AU = 40;
+     let nU = null;
+ 
+     function MU(UU) {
+       const pU = VU({
+         canvas: UU,
+         x: 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L85-L117` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L67-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L67-L69) · [Before (L85-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L85-L117)

```diff
-         width: Qm,
-         height: am,
-         texels: gm
-       }
-     }
- 
-     function Om(mm, xm, Qm, am, Xm) {
-       let [Om, nm] = xm, [gm, Ym] = am;
-       const cm = new Float64Array(7),
-         Km = (xm, Qm, am, Xm) => {
-           cm.fill(0);
-           for (let nm = Qm; nm < Xm; nm++)
-             for (let Qm = xm; Qm < am; Qm++) {
-               const xm = 4 * (nm * Om + Qm),
-                 am = mm[xm + 3];
-               cm[3] += am;
- ... (17 more removed lines; see GitHub link above)
+         cols: pU.cols,
+         rows: pU.rows,
+         drawn: aU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L210-L211` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L73-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L73-L75) · [Before (L210-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L210-L211)

```diff
-     function Km(mm, xm, Qm) {
-       return Qm || 0 !== (null === mm || void 0 === mm ? void 0 : mm.terrainCompiling) ? "waiting" : mm.terrainOpaque + mm.terrainTransparent > 0 ? "ground" : 0 === xm ? "empty" : "waiting"
+     function KU(UU) {
+       const pU = VU((0, hU.c)(UU), vU);
+       return null !== pU && (0, DU.b)(pU.pixels)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L216-L218` → after: `L91-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L91-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L91-L94) · [Before (L216-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L216-L218)

```diff
-       return {
-         lastKillAt: "number" === typeof(null === Qm || void 0 === Qm ? void 0 : Qm.lastKillAt) && Number.isFinite(Qm.lastKillAt) && Qm.lastKillAt <= xm ? Qm.lastKillAt : null,
-         restoresAt: Array.isArray(null === Qm || void 0 === Qm ? void 0 : Qm.restoresAt) ? Qm.restoresAt.filter((mm => "number" === typeof mm && mm > xm - 864e5 && mm <= xm)) : []
+       return dU.imageSmoothingQuality = "high", dU.drawImage(aU, EU, 0, cU, aU.height, 0, 0, XU.width, XU.height), {
+         cols: XU.width,
+         rows: XU.height,
+         pixels: dU.getImageData(0, 0, XU.width, XU.height).data
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L221-L362` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L97-L100) · [Before (L221-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L221-L362)

```diff
-     const em = new class {
-       constructor(mm) {
-         this.deps = mm, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.drawFrameAt = null, this.frameHidden = !1, this.log = null, this.awaited = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
-       }
-       beforeFrame(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
-           am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           Xm = null;
-         "game" === Qm && (Xm = this.watch(xm, am), am && (this.drawFrameAt = xm)), this.frameAt = xm;
-         const Om = this.mark(xm, Qm),
-           {
-             Qq: nm
-           } = mm;
-         return null === nm || void 0 === nm || nm(Om), Xm
-       }
-       mark(mm, xm) {
- ... (126 more removed lines; see GitHub link above)
+     var bU = aU(789),
+       CU = aU(5509);
+     const rU = 30,
+       TU = 1e4;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L364-L408` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L102-L103) · [Before (L364-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L364-L408)

```diff
-     function tm(mm) {
-       (0, nm.q)().catch((() => {}));
-       let xm = null;
-       return {
-         glbUrl: mm,
-         lifeformAtlasUrl: async mm => (await (0, nm.q)()).lifeformAtlasUrl(mm),
-         armourAtlasUrl: async () => (await Qm.e(9).then((() => Qm(40004)))).armourAtlasUrl,
-         capeUrl: async mm => (await (0, nm.q)()).capeUrl(mm),
-         attachmentImageUrl: async mm => (await (0, nm.q)()).attachmentImageUrl(mm),
-         blockImageUrl: async mm => (await (0, nm.q)()).blockImageUrl(mm),
-         groupAtlasUrl: async mm => (await (0, nm.q)()).groupAtlasUrl(mm),
-         particleTextureUrl: async mm => (await (0, nm.q)()).particleTextureUrl(mm),
-         particleItemUrl: async mm => (xm ??= Qm.e(53).then((() => Qm(55987))).catch((mm => {
-           throw xm = null, mm
-         })), (await xm).particleItemUrl(mm))
-       }
- ... (29 more removed lines; see GitHub link above)
+     function fU(UU, pU, aU) {
+       for (const dU of bU.o) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L410-L474` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L105) · [Before (L410-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L410-L474)

```diff
-         this.glbTakenCount.set(mm, (null !== (Qm = this.glbTakenCount.get(mm)) && void 0 !== Qm ? Qm : 0) + 1), void 0 === xm ? this.glbImages.delete(mm) : this.glbImages.set(mm, xm);
-         const am = new Map;
-         for (const Xm of [this.loading, this.late])
-           for (const [xm, {
-               key: Qm
-             }] of Xm) Qm.kind === Dm.Glb && Qm.word === mm && am.set(xm, Qm);
-         for (let Xm = this.ready.length - 1; Xm >= 0; Xm--) {
-           const {
-             key: xm,
-             id: Qm
-           } = this.ready[Xm];
-           xm.kind === Dm.Glb && xm.word === mm && (this.ready.splice(Xm, 1), null !== Qm && (this.answered.delete(Qm), this.release(Qm)), am.set(Am(xm), xm))
-         }
-         this.loadAgain(am.values())
-       }
-       onEvent(mm) {
- ... (49 more removed lines; see GitHub link above)
+         UU.setCosmetic(dU, null !== (EU = pU.cosmetics[dU]) && void 0 !== EU ? EU : (0, CU.b)(dU))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L476-L488` → after: `L107-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L107-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L107-L143) · [Before (L476-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L476-L488)

```diff
-       dispose() {
-         this.UF = !0, this.loading.clear();
-         for (const mm of this.late.keys()) this.forgetFailure(mm);
-         this.failed.clear(), this.ready.length = 0;
-         for (const mm of this.answered.keys()) this.release(mm);
-         this.answered.clear()
-       }
-       want(mm) {
-         const xm = Am(mm);
-         if (this.loading.has(xm)) return;
-         this.forgetFailure(xm);
-         const Qm = {
-           key: mm
+       const cU = Promise.all(bU.o.map((pU => UU.untilDrawn(pU)))).then((() => {
+           var pU;
+           return null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU)
+         })).then((() => !0)),
+         XU = new Promise((UU => {
+           setTimeout((() => {
+             aU((() => {
+               UU(!1)
+             }))
+           }), TU)
+         }));
+       return Promise.race([cU, XU])
+     }
+     var WU = aU(42580),
+       qU = aU(42715);
+     const lU = !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L490-L510` → after: `L145-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L145-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L145-L148) · [Before (L490-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L490-L510)

```diff
-         this.loading.set(xm, Qm), this.loadKey(mm).then((am => {
-           this.UF || this.loading.get(xm) !== Qm ? this.release(am.id) : (this.loading.delete(xm), this.answerLoaded(mm, am))
-         }), (am => {
-           if (this.UF || this.loading.get(xm) !== Qm) return;
-           this.loading.delete(xm), this.onFailure({
-             key: mm,
-             error: am
-           });
-           const Xm = om(am);
-           this.ready.push({
-             record: rm(mm, Xm, null),
-             key: mm,
-             id: null
-           }), mm.kind !== Dm.Particle && this.failed.add(xm), this.tryLater(mm, Xm, 0)
-         }))
-       }
- ... (5 more removed lines; see GitHub link above)
+       const bU = (UU, pU) => {
+         VU = (0, HU.i)(VU, UU, pU), DU.setOrbit({
+           yaw: VU.alpha,
+           pitch: VU.beta
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L512-L521` → after: `L150-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L150-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L150-L158) · [Before (L512-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L512-L521)

```diff
-       }
-       tryLater(mm, xm, Qm) {
-         const am = Am(mm);
-         if (Tm.includes(xm) && this.failed.delete(am), Qm >= Pm.length || Sm.includes(xm) || mm.kind === Dm.Particle) return;
-         const Xm = setTimeout((() => {
-             this.loadKey(mm).then((xm => {
-               var Qm;
-               this.late.get(am) === Om ? (this.late.delete(am), this.answerLoaded(mm, xm), null === (Qm = this.onLateAnswer) || void 0 === Qm || Qm.call(this)) : this.release(xm.id)
-             }), (xm => {
-               this.late.get(am) === Om && (this.late.delete(am), this.tryLater(mm, om(xm), Qm + 1))
+       };
+       let CU = null,
+         TU = null,
+         WU = !1;
+       const qU = UU => pU => {
+           const aU = () => {
+             (0, XU.c)((() => {
+               const EU = DU.lastShown();
+               vU || !WU || "whole" === EU || UU && "capped" === EU ? pU() : aU()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L528-L539` → after: `L161-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L161-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L161-L183) · [Before (L528-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L528-L539)

```diff
-         this.late.set(am, Om)
-       }
-       forgetFailure(mm) {
-         var xm;
-         this.failed.delete(mm), clearTimeout(null === (xm = this.late.get(mm)) || void 0 === xm ? void 0 : xm.timer), this.late.delete(mm)
-       }
-       async loadKey(mm) {
-         var xm, Qm = this;
-         const am = function(xm, am) {
-           var Xm;
-           let Om = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           return Qm.load(xm, am, Om, null !== (Xm = mm.mips) && void 0 !== Xm ? Xm : null)
+           aU()
+         },
+         lU = async () => {
+           const UU = DU.dev.canvas(),
+             pU = await (EU = () => UU.isConnected && KU(UU), cU = qU(!0), XU = () => !vU && DU.isReady(), dU = RU, new Promise((UU => {
+               let pU = Number.NEGATIVE_INFINITY;
+               const aU = () => {
+                 cU((() => {
+                   try {
+                     if (!XU()) return void UU(!1);
+                     const cU = dU.now(),
+                       HU = "function" === typeof dU.minGapMs ? dU.minGapMs() : dU.minGapMs;
+                     if (cU - pU >= HU && (pU = cU, EU())) return void UU(!0);
+                     aU()
+                   } catch (cU) {
+                     console.warn("[loading-character] couldn't read a figure's frame", cU), UU(!1)
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L541-L577` → after: `L185-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L185-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L185-L214) · [Before (L541-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L541-L577)

```diff
-         switch (mm.kind) {
-           case Dm.Glb:
-             return am(await this.glbImage(mm), "none");
-           case Dm.LifeformAtlas:
-             return am(Zm(await this.sources.lifeformAtlasUrl(mm.word), mm), "none", !0);
-           case Dm.ArmourAtlas:
-             return am(Zm(await this.sources.armourAtlasUrl(), mm), "none");
-           case Dm.Cape:
-             return am(Zm(await this.sources.capeUrl(mm.word), mm), "none");
-           case Dm.AttachmentImage:
-             return am(Zm(await this.sources.attachmentImageUrl(mm.word), mm), "none");
-           case Dm.GroupAtlas:
-             return am(Zm(await this.sources.groupAtlasUrl(mm.word), mm), "none");
-           case Dm.BlockImage:
-             return am(Zm(await this.sources.blockImageUrl(mm.word), mm), "none");
-           case Dm.Particle:
- ... (21 more removed lines; see GitHub link above)
+       return DU.ready.then((() => !vU && fU(DU, pU, XU.c))).then((async UU => {
+         if (!vU && DU.isReady() && (WU = UU, await lU() && UU)) return (0, hU.e)(DU.dev.canvas(), (() => !vU && DU.isReady()), sU, rU, qU(!1))
+       })).catch((UU => {
+         console.warn("[loading-character] a figure couldn't draw", UU)
+       })), {
+         resize: (UU, pU) => {
+           const EU = (0, dU.g)(UU, pU, window.devicePixelRatio, void 0, IU),
+             cU = null !== nU && (nU[0] !== EU[0] || nU[1] !== EU[1]);
+           nU = EU, DU.resize(UU, pU, IU), cU && AU && (AU = !1, aU(!1), lU())
+         },
+         turn: (UU, pU) => {
+           !vU && DU.isReady() && bU(UU, pU)
+         },
+         readHitMask: () => {
+           var UU;
+           null === (UU = TU) || void 0 === UU || UU();
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L649` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L219) · [Before (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L649)

```diff
-   44558: (mm, xm, Qm) => {
+   42557: (UU, pU, aU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L651-L721` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L221) · [Before (L651-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L651-L721)

```diff
-       c: () => gm
-     });
-     var am = Qm(1246),
-       Xm = Qm(998),
-       Om = Qm(989),
-       nm = Qm(42395);
-     const gm = new class {
-       constructor(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-         this.report = mm, this.now = xm, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
-       }
-       setGameInView(mm) {
-         this.gameInView = mm
-       }
-       watch(mm, xm) {
-         this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
- ... (55 more removed lines; see GitHub link above)
+       d: () => EU,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L723-L724` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L223) · [Before (L723-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L723-L724)

```diff
-       h: () => ym,
-       j: () => nm
+       g: () => dU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L726-L808` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L225-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L225-L227) · [Before (L726-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L726-L808)

```diff
-     var am = Qm(44630),
-       Xm = Qm(42361);
-     const Om = new class {
-       constructor() {
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
-       }
-       get current() {
-         return void 0 === this.session ? this.page : this.session
-       }
-       setPageFiles(mm) {
-         this.change((() => {
-           this.page = mm
-         }))
-       }
-       setSessionFiles(mm) {
-         const xm = void 0 !== this.session && void 0 === mm;
- ... (67 more removed lines; see GitHub link above)
+     const EU = 4e5,
+       cU = 16e5,
+       XU = 2;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L811-L855` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L230-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/313.js#L230-L232) · [Before (L811-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/313.js#L811-L855)

```diff
-       return cm(mm, (async () => {
-         var mm;
-         const Qm = await gm(),
-           am = null === Qm ? null : xm(Qm),
-           Xm = null !== (mm = null === am || void 0 === am ? void 0 : am.slice(am.lastIndexOf("/") + 1)) && void 0 !== mm ? mm : null;
-         return "Player_Atlas" === Xm ? null : Xm
-       }), Qm)
-     }
-     async function cm(mm, xm, Qm) {
-       if (null !== mm) {
-         const Qm = await xm(),
-           am = null === Qm ? null : mm.textureUrl(Qm);
-         if (null !== am) return am
-       }
-       return Qm()
-     }
- ... (29 more removed lines; see GitHub link above)
+       let [cU, dU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, pU], HU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EU, sU = Math.min(Number.isFinite(aU) && aU > 0 ? aU : 1, XU);
+       const hU = Math.max(0, cU, UU) * Math.max(0, dU, pU) * sU * sU;
+       return hU > HU && (sU *= Math.sqrt(HU / hU)), [Math.max(1, Math.floor(Math.max(0, UU) * sU)), Math.max(1, Math.floor(Math.max(0, pU) * sU))]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L4-L7)

```diff
-   44652: (mm, xm, Qm) => {
-     function am(mm) {
-       return `hidden ${mm.changes} changes, ${Math.round(mm.hiddenMs)} ms`
-     }
+   45294: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L9-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L9-L10)

```diff
-       e: () => Xm,
-       g: () => am
+       d: () => vU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L12-L17` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L22) · [Before (L12-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L12-L17)

```diff
-     class Xm {
-       constructor() {
-         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
-       }
-       changed(mm) {
-         this.changes++, document.hidden ? this.hiddenSinceMs = mm : this.hiddenSinceMs >= 0 && (this.hiddenMs += mm - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+     var EU = aU(1718),
+       cU = aU(1297);
+     const XU = "canvas gave no texture",
+       dU = 8,
+       HU = 5,
+       sU = "canvasTextureLines",
+       hU = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;
+ 
+     function DU(UU) {
+       try {
+         var pU;
+         const aU = Number(null !== (pU = sessionStorage.getItem(sU)) && void 0 !== pU ? pU : 0);
+         return aU < ("preview" === UU ? HU : dU) && (sessionStorage.setItem(sU, String(aU + 1)), !0)
+       } catch {
+         return !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L19-L23` → after: `L24-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L24-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L24-L39) · [Before (L19-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L19-L23)

```diff
-       totals(mm) {
-         return {
-           changes: this.changes,
-           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? mm - this.hiddenSinceMs : 0)
-         }
+     }
+ 
+     function vU(UU) {
+       var pU;
+       let aU = null === UU || void 0 === UU || null === (pU = UU.dJ) || void 0 === pU ? void 0 : pU.call(UU);
+       for (; void 0 !== aU;) {
+         var dU, HU;
+         const [, pU, sU, vU, AU, nU] = null !== (dU = hU.exec(aU)) && void 0 !== dU ? dU : [];
+         void 0 !== pU && DU(pU) && (0, EU.logClientLineFromEveryPage)(XU, {
+           ...(0, cU.c)(),
+           canvas: pU,
+           what: sU,
+           why: vU,
+           frames: AU,
+           ms: nU
+         }), aU = null === UU || void 0 === UU || null === (HU = UU.dJ) || void 0 === HU ? void 0 : HU.call(UU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L27` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L43) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L27)

```diff
-   44661: (mm, xm, Qm) => {
+   45279: (UU, pU, aU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L30-L35` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L46) · [Before (L30-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L30-L35)

```diff
-       e: () => Fm,
-       i: () => Km,
-       l: () => ym,
-       m: () => Ym,
-       q: () => cm,
-       s: () => gm
+       c: () => XU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L37-L50` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L48-L49) · [Before (L37-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L37-L50)

```diff
-     var am = Qm(2338),
-       Xm = Qm(23);
-     const Om = {
-       pageDraws: 0,
-       modelPageDraws: 0,
-       textureMs: 0,
-       rasterMs: 0,
-       encodeMs: 0,
-       modelMs: 0,
-       maxMs: 0,
-       workerDraws: 0,
-       workerAskedMs: -1,
-       workerStartedMs: -1
-     };
+     var EU = aU(3255),
+       cU = aU(144);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L52-L53` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L51-L52) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L52-L53)

```diff
-     function nm() {
-       return (0, am.o)("frame")
+     function XU(UU, pU) {
+       return null !== UU.gameSource && (0, EU.q)(pU, UU.gameSource)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L57-L64` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L56-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L56-L58) · [Before (L57-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L57-L64)

```diff
-       if (!nm()) return xm();
-       const Qm = performance.now();
-       try {
-         return xm()
-       } finally {
-         const xm = performance.now() - Qm;
-         Om[mm] += xm, Om.maxMs = Math.max(Om.maxMs, xm)
-       }
+       if (null === UU.gameSource || "" === UU.gameSource || null === pU) return !0;
+       const aU = (0, cU.i)(pU) ? (0, cU.s)(pU) : null;
+       return null !== aU && XU(UU, aU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L67-L68` → after: `L67-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L67-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L67-L88) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L67-L68)

```diff
-     function Ym(mm) {
-       nm() && (mm ? Om.modelPageDraws++ : Om.pageDraws++)
+     function cU(UU, pU) {
+       const {
+         width: aU,
+         height: EU
+       } = UU, cU = 32 - Math.clz32(Math.max(aU, EU)), dU = Array.from({
+         length: cU
+       }, ((UU, pU) => [Math.max(aU >> pU, 1), Math.max(EU >> pU, 1)])), HU = new Uint8Array(dU.reduce(((UU, pU) => {
+         let [aU, EU] = pU;
+         return UU + aU * EU * 4
+       }), 0));
+       let sU = UU.pixels,
+         hU = dU[0],
+         DU = 0;
+       for (const [vU, AU] of dU.entries()) {
+         const UU = HU.subarray(DU, DU + AU[0] * AU[1] * 4);
+         0 !== vU || pU ? XU(sU, hU, UU, AU, pU) : UU.set(sU), sU = UU, hU = AU, DU += UU.length
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L71-L72` → after: `L91-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L91-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L91-L118) · [Before (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L71-L72)

```diff
-     function cm() {
-       nm() && Om.workerDraws++
+     function XU(UU, pU, aU, EU, cU) {
+       let [XU, dU] = pU, [HU, sU] = EU;
+       const hU = new Float64Array(7),
+         DU = (pU, aU, EU, cU) => {
+           hU.fill(0);
+           for (let dU = aU; dU < cU; dU++)
+             for (let aU = pU; aU < EU; aU++) {
+               const pU = 4 * (dU * XU + aU),
+                 EU = UU[pU + 3];
+               hU[3] += EU;
+               for (let aU = 0; aU < 3; aU++) hU[aU] += UU[pU + aU] * EU, hU[4 + aU] += UU[pU + aU]
+             }
+         },
+         vU = (UU, pU, aU) => Math.floor(Math.max(UU, 0) * aU / pU),
+         AU = (UU, pU, aU) => Math.min(Math.ceil((Math.min(UU, pU - 1) + 1) * aU / pU), aU);
+       for (let nU = 0, MU = 0; nU < sU; nU++) {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L75-L76` → after: `L123-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L123-L126) · [Before (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L75-L76)

```diff
-     function Km() {
-       nm() && Om.workerAskedMs < 0 && (Om.workerAskedMs = performance.now())
+     function sU(UU, pU) {
+       const aU = new Uint8ClampedArray(UU.length);
+       for (let EU = 0; EU < UU.length; EU += 4) aU[EU] = Math.round(UU[EU] * pU[0] / 255), aU[EU + 1] = Math.round(UU[EU + 1] * pU[1] / 255), aU[EU + 2] = Math.round(UU[EU + 2] * pU[2] / 255), aU[EU + 3] = UU[EU + 3];
+       return aU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L79-L80` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L129-L130) · [Before (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L79-L80)

```diff
-     function ym() {
-       nm() && Om.workerStartedMs < 0 && (Om.workerStartedMs = performance.now())
+     function hU(UU) {
+       return [UU >>> 16 & 255, UU >>> 8 & 255, 255 & UU]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L82` → after: `L132-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L132-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L132-L207) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L82)

```diff
-     let em = null;
+     async function DU(UU) {
+       return (0, dU.c)((() => (0, HU.n)({
+         Helmet: aU(45249),
+         Chestplate: aU(45252),
+         Gauntlets: aU(45255),
+         Leggings: aU(45257),
+         Boots: aU(45261)
+       } [EU.b[UU]])))
+     }
+     const vU = new class {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DU,
+           pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HU.x,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HU.t;
+         this.decode = UU, this.register = pU, this.registerWithLevels = aU, this.decoded = new Map
+       }
+ ... (60 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L84-L85` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L209-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L209-L210) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L84-L85)

```diff
-     function Fm() {
-       return em
+     function DU(UU, pU, aU) {
+       return aU || 0 !== (null === UU || void 0 === UU ? void 0 : UU.terrainCompiling) ? "waiting" : UU.terrainOpaque + UU.terrainTransparent > 0 ? "ground" : 0 === pU ? "empty" : "waiting"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L88` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L213-L214) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L88)

```diff
-     function bm() {
+     function vU(UU, pU) {
+       const aU = UU;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L90` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L216-L217) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L90)

```diff
-         ...Om
+         lastKillAt: "number" === typeof(null === aU || void 0 === aU ? void 0 : aU.lastKillAt) && Number.isFinite(aU.lastKillAt) && aU.lastKillAt <= pU ? aU.lastKillAt : null,
+         restoresAt: Array.isArray(null === aU || void 0 === aU ? void 0 : aU.restoresAt) ? aU.restoresAt.filter((UU => "number" === typeof UU && UU > pU - 864e5 && UU <= pU)) : []
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L93-L98` → after: `L220-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L220-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L220-L323) · [Before (L93-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L93-L98)

```diff
-     Xm.k.subscribe("gameJoined", (() => {
-       nm() && (Om.maxMs = 0, em = {
-         atJoin: bm(),
-         joinedMs: performance.now()
-       })
-     }))
+     const AU = new class {
+       constructor(UU) {
+         this.deps = UU, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.drawFrameAt = null, this.frameHidden = !1, this.log = null, this.awaited = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
+       }
+       beforeFrame(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
+           EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           cU = null;
+         "game" === aU && (cU = this.watch(pU, EU), EU && (this.drawFrameAt = pU)), this.frameAt = pU;
+         const XU = this.mark(pU, aU),
+           {
+             FQ: dU
+           } = UU;
+         return null === dU || void 0 === dU || dU(XU), cU
+       }
+       mark(UU, pU) {
+ ... (88 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L100` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L325) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L100)

```diff
-   44642: (mm, xm, Qm) => {
+   45193: (UU, pU, aU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L103` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L328-L329) · [Before (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L103)

```diff
-       i: () => qm,
+       h: () => TU,
+       k: () => VU,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L105-L115` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L331) · [Before (L105-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L105-L115)

```diff
-       n: () => hm,
-       q: () => Wm,
-       u: () => sm,
-       w: () => Gm,
-       A: () => Um
-     });
-     var am = Qm(798),
-       Xm = Qm(89);
-     const Om = new(Qm(41985).b)(new URL(Qm.p + Qm.u(2), Qm.b), {
-       name: "blockIconWorker",
-       type: "module"
+       n: () => rU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L117-L139` → after: `L333-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L333-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L333-L361) · [Before (L117-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L117-L139)

```diff
-     var nm = Qm(44644),
-       gm = Qm(1123),
-       Ym = Qm(3139),
-       cm = Qm(44659),
-       Km = Qm(44661);
-     const ym = 1e4,
-       em = 3e4,
-       Fm = 2e3,
-       bm = 1e4;
-     let Vm = null,
-       Dm = null,
-       um = null,
-       Pm = 0,
-       tm = !1,
-       Jm = 0,
-       Am = null,
- ... (7 more removed lines; see GitHub link above)
+     var EU = aU(4233),
+       cU = aU(1882),
+       XU = aU(42935),
+       dU = aU(42990),
+       HU = aU(42982),
+       sU = aU(45199),
+       hU = aU(45206);
+     const DU = 396,
+       vU = 1,
+       AU = 2,
+       nU = 3,
+       MU = 1,
+       KU = 2,
+       VU = {
+         Glb: 1,
+         LifeformAtlas: 2,
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L142-L150` → after: `L364-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L364-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L364-L378) · [Before (L142-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L142-L150)

```diff
-       const xm = new Promise(((xm, Qm) => {
-         const am = new Image;
-         am.crossOrigin = "anonymous", am.fetchPriority = "high", am.onload = () => {
-           xm(am)
-         }, am.onerror = () => {
-           Qm(new Error(`A block icon's texture did not load: ${mm.slice(0,100)}`))
-         }, am.src = mm
-       }));
-       return (0, Ym.f)(xm)
+       (0, dU.r)().catch((() => {}));
+       let pU = null;
+       return {
+         glbUrl: UU,
+         lifeformAtlasUrl: async UU => (await (0, dU.r)()).lifeformAtlasUrl(UU),
+         armourAtlasUrl: async () => (await aU.e(9).then((() => aU(40599)))).armourAtlasUrl,
+         capeUrl: async UU => (await (0, dU.r)()).capeUrl(UU),
+         attachmentImageUrl: async UU => (await (0, dU.r)()).attachmentImageUrl(UU),
+         blockImageUrl: async UU => (await (0, dU.r)()).blockImageUrl(UU),
+         groupAtlasUrl: async UU => (await (0, dU.r)()).groupAtlasUrl(UU),
+         particleTextureUrl: async UU => (await (0, dU.r)()).particleTextureUrl(UU),
+         particleItemUrl: async UU => (pU ??= aU.e(53).then((() => aU(56661))).catch((UU => {
+           throw pU = null, UU
+         })), (await pU).particleItemUrl(UU))
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L152-L158` → after: `L380-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L380-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L380-L487) · [Before (L152-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L152-L158)

```diff
- 
-     function Gm(mm) {
-       let xm = dm.get(mm);
-       if (void 0 === xm) {
-         xm = (0, gm.m)(sm(mm), bm, "the block atlas sheet timed out"), dm.set(mm, xm);
-         const Qm = () => {
-           dm.delete(mm)
+     class TU {
+       constructor(UU, pU) {
+         var aU, EU, cU, XU, DU;
+         let vU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = UU, this.onFailure = pU, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release  … [truncated]
+         const AU = null !== (aU = vU.pace) && void 0 !== aU ? aU : HU.f,
+           nU = null !== (EU = vU.load) && void 0 !== EU ? EU : (UU, pU, aU, EU) => (0, hU.p)(this, UU, vU.fetchImage, pU, aU, EU);
+         this.load = (UU, pU, aU, EU) => AU((() => nU(UU, pU, aU, EU))), this.release = null !== (cU = vU.release) && void 0 !== cU ? cU : UU => {
+           (0, hU.B)(this, UU)
+         }, this.fetchFile = null !== (XU = vU.fetchFile) && void 0 !== XU ? XU : UU => (0, dU.k)(UU), this.greyscaleArmour = null !== (DU = vU.greyscaleArmour) && void 0 !== DU ? DU : sU.e, this.onLateAnswer = vU.onLateAnswer
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
+ ... (92 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L160` → after: `L489-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L489-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L489-L580) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L160)

```diff
-         xm.then(Qm, Qm)
+         this.loading.set(pU, aU), this.loadKey(UU).then((EU => {
+           this.gM || this.loading.get(pU) !== aU ? this.release(EU.id) : (this.loading.delete(pU), this.answerLoaded(UU, EU))
+         }), (EU => {
+           if (this.gM || this.loading.get(pU) !== aU) return;
+           this.loading.delete(pU), this.onFailure({
+             key: UU,
+             error: EU
+           });
+           const cU = lU(EU);
+           this.ready.push({
+             record: PU(UU, cU, null),
+             key: UU,
+             id: null
+           }), UU.kind !== VU.Particle && this.failed.add(pU), this.tryLater(UU, cU, 0)
+         }))
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L166-L172` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L585-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L585-L590) · [Before (L166-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L166-L172)

```diff
-       var xm, Qm;
-       tm || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${mm}`), tm = !0, null === (xm = Vm) || void 0 === xm || xm.terminate(), Vm = null, Dm = null, Sm.clear(), rm.clear(), Tm.clear();
-       for (const {
-           answer: am
-         }
-         of km.values()) am(null);
-       km.clear(), null === (Qm = om) || void 0 === Qm || Qm()
+       let {
+         kind: pU,
+         index: aU,
+         word: EU
+       } = UU;
+       return `${pU}:${aU}:${EU}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L175-L176` → after: `L593-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L593-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L593-L600) · [Before (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L175-L176)

```diff
-     function hm() {
-       return null !== Dm
+     function WU(UU, pU) {
+       if (null === UU) throw new qU(XU.c.NoUrl, `no URL for image ${fU(pU)}`);
+       return UU
+     }
+     class qU extends Error {
+       constructor(UU, pU) {
+         super(`${pU} is missing`), this.status = UU, this.name = "MissingImageError"
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L179-L214` → after: `L603-L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L603-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L603-L609) · [Before (L179-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L179-L214)

```diff
-     function Um() {
-       return (0, Km.i)(), um ??= async function() {
-         if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
-         if ("page" === am.e.ios_icon_worker_v1 && (0, Xm.isWebKit)()) return;
-         const mm = performance.now();
-         Am = mm;
-         try {
-           Vm = await async function() {
-             return await Om.ready(), Om.start()
-           }()
-         } catch (cm) {
-           return void fm(`did not start (${String(cm)})`)
-         }
-         let xm = () => {};
-         const Qm = new Promise((mm => {
-           xm = mm
- ... (20 more removed lines; see GitHub link above)
+     function lU(UU) {
+       if (UU instanceof qU) return UU.status;
+       const pU = !(UU instanceof hU.h);
+       if (pU && !(0, cU.d)(UU)) return XU.c.Other;
+       if (!pU && "decode" === UU.stage) return XU.c.Decode;
+       const aU = pU ? null : UU.cause;
+       return aU instanceof EU.i ? aU.retryable ? XU.c.HttpServer : XU.c.HttpRefused : "onLine" in navigator && !navigator.onLine ? XU.c.Offline : pU ? XU.c.DA : aU instanceof EU.q ? XU.c.Stalled : XU.c.Fetch
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L217-L230` → after: `L614-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L614-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L614-L618) · [Before (L217-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L217-L230)

```diff
-     function Nm() {
-       return tm ? {
-         worker: "stopped",
-         workerStartMs: Zm
-       } : null !== Dm ? {
-         worker: "started",
-         workerStartMs: Zm
-       } : null !== Am ? {
-         worker: "starting",
-         workerStartMs: performance.now() - Am
-       } : {
-         worker: "none",
-         workerStartMs: Zm
-       }
+     function PU(UU, pU, aU) {
+       var EU, cU, XU;
+       const dU = new Uint8Array(16),
+         HU = new DataView(dU.buffer);
+       return HU.setUint8(0, UU.kind), HU.setUint8(1, UU.index), HU.setUint8(2, pU), HU.setUint32(4, UU.word, !0), HU.setUint32(8, null !== (EU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== EU ? EU : 0, !0), HU.setUint16(12, Math.min(null !== (cU = null === aU ||  … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L233-L242` → after: `L624-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L624-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L624-L644) · [Before (L233-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L233-L242)

```diff
-     function wm() {
-       if (null !== om || 0 === km.size) return;
-       const mm = new Promise((mm => {
-           om = mm
-         })),
-         xm = `did not answer in ${ym/1e3} s`;
-       (0, gm.m)(mm, ym, xm).then((() => {
-         om = null, wm()
-       }), (() => {
-         om = null, fm(xm)
+     function zU(UU) {
+       var pU;
+       const aU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       if (UU.byteLength < 20 || aU.getUint32(0, !0) !== IU || aU.getUint32(16, !0) !== ZU) return [];
+       let EU, cU = 20 + aU.getUint32(12, !0);
+       try {
+         EU = JSON.parse((new TextDecoder).decode(UU.subarray(20, cU)))
+       } catch {
+         return []
+       }
+       for (; cU + 8 <= UU.byteLength && aU.getUint32(cU + 4, !0) !== xU;) cU += 8 + aU.getUint32(cU, !0);
+       const XU = null !== (pU = EU.images) && void 0 !== pU ? pU : [];
+       if (0 === XU.length || cU + 8 > UU.byteLength) return XU.map((() => null));
+       const dU = UU.subarray(cU + 8, Math.min(UU.byteLength, cU + 8 + aU.getUint32(cU, !0)));
+       return XU.map((UU => {
+         var pU, aU, cU;
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L247-L248` → after: `L786-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L786-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L786-L806) · [Before (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L247-L248)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       mm.postMessage(xm, Qm)
+       return {
+         ...UU,
+         armourAtlasUrl: () => {
+           var aU, EU;
+           return null !== (aU = null === (EU = pU()) || void 0 === EU ? void 0 : EU.armourAtlasUrl()) && void 0 !== aU ? aU : UU.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: aU => sU(pU(), (UU => UU.LIFEFORM_ATLAS_PATHS[aU]), (() => UU.lifeformAtlasUrl(aU))),
+         groupAtlasUrl: aU => sU(pU(), (UU => UU.GROUP_ATLAS_PATHS[aU]), (() => UU.groupAtlasUrl(aU))),
+         particleItemUrl: EU => hU(pU(), (async () => {
+           const UU = await aU.e(53).then((() => aU(56661))).catch((() => null));
+           return (null === UU || void 0 === UU ? void 0 : UU.particleItemSprite(EU)) || null
+         }), (() => UU.particleItemUrl(EU))),
+         blockImageUrl: aU => hU(pU(), (async () => {
+           var UU, pU;
+           return null !== (UU = null === (pU = await HU()) || void 0 === pU ? void 0 : pU.blockImageName(aU)) && void 0 !== UU ? UU : null
+         }), (() => UU.blockImageUrl(aU)))
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L252-L255` → after: `L810-L816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L810-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L810-L816) · [Before (L252-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L252-L255)

```diff
-       let am = mm.get(xm);
-       return void 0 === am && (am = Qm(), am.catch((() => {
-         mm.get(xm) === am && mm.delete(xm)
-       })), mm.set(xm, am)), am
+       return hU(UU, (async () => {
+         var UU;
+         const aU = await HU(),
+           EU = null === aU ? null : pU(aU),
+           cU = null !== (UU = null === EU || void 0 === EU ? void 0 : EU.slice(EU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
+         return "Player_Atlas" === cU ? null : cU
+       }), aU)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L258-L262` → after: `L819-L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L819-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L819-L822) · [Before (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L258-L262)

```diff
-       try {
-         const am = await createImageBitmap(xm);
-         Im(mm, Qm(am), [am])
-       } catch (am) {
-         fm(`could not take an image (${String(am)})`)
+       if (null !== UU) {
+         const aU = await pU(),
+           EU = null === aU ? null : UU.textureUrl(aU);
+         if (null !== EU) return EU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L266-L297` → after: `L828-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L828-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L828-L838) · [Before (L266-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L266-L297)

```diff
-     function pm(mm, xm) {
-       const Qm = (0, cm.e)(xm);
-       return Em(Sm, Qm, (async () => {
-         if ("string" !== typeof xm) try {
-           return void await
-           function(mm, xm) {
-             let {
-               sheetUrl: Qm,
-               key: am,
-               top: Xm,
-               size: Om
-             } = xm, nm = rm.get(Qm);
-             if (void 0 === nm) {
-               const xm = [];
-               nm = {
-                 cells: xm,
- ... (16 more removed lines; see GitHub link above)
+     function vU(UU) {
+       const pU = [EU.k.ArmourAtlas, EU.k.LifeformAtlas, EU.k.GroupAtlas, EU.k.BlockImage, EU.k.Particle];
+       UU.reload(pU, (UU => {
+         switch (UU.kind) {
+           case EU.k.Particle:
+             return UU.index === EU.l.Item;
+           case EU.k.LifeformAtlas:
+             return UU.word !== DU;
+           default:
+             return !0
+         }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L300-L319` → after: `L841-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L841-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L841-L849) · [Before (L300-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L300-L319)

```diff
-     async function lm(mm, xm, Qm) {
-       try {
-         const am = await createImageBitmap(await Gm(xm));
-         Im(mm, {
-           type: "sheet",
-           bitmap: am,
-           cells: Qm
-         }, [am])
-       } finally {
-         rm.delete(xm)
-       }
-     }
-     async function Mm(mm, xm) {
-       Um();
-       const Qm = Dm;
-       if (null === Qm) return null;
- ... (4 more removed lines; see GitHub link above)
+   },
+   45108: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => EU,
+       f: () => HU,
+       j: () => cU,
+       k: () => XU
+     });
+     const EU = 1e3;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L321-L328` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L851-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L851-L853) · [Before (L321-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L321-L328)

```diff
-     function im(mm, xm, Qm) {
-       const am = ++Jm;
-       return new Promise((Xm => {
-         const Om = xm(am);
-         km.set(am, {
-           icon: "draw" === Om.type || "drawModel" === Om.type,
-           answer: Xm
-         }), Im(mm, Om, Qm), wm()
+     function cU() {
+       sU((() => {
+         window.location.reload()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L331-L368` → after: `L856-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L856-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L856-L858) · [Before (L331-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L331-L368)

```diff
-     async function Wm(mm, xm, Qm) {
-       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const Xm = Um();
-       if (tm) return "no_worker";
-       if (Pm > 0) return "late";
-       let Om = !1;
-       const Ym = (async () => {
-         var gm;
-         if (null === Dm && await Xm, null === Dm || Om) return "no_worker";
-         const Ym = mm.slice();
-         if ((0, nm.i)(), null !== am) {
-           const mm = [...km.values()].filter((mm => {
-             let {
-               icon: xm
-             } = mm;
-             return xm
- ... (22 more removed lines; see GitHub link above)
+ 
+     function XU() {
+       return new Promise((() => {}))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L371-L377` → after: `L861-L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L861-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L861-L870) · [Before (L371-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L371-L377)

```diff
-     function jm(mm, xm, Qm) {
-       return Mm((xm => Promise.all([mm.top, mm.left, mm.right].map((mm => pm(xm, mm))))), (am => {
-         const {
-           top: Xm,
-           left: Om,
-           right: nm,
-           itemType: gm
+     function dU(UU) {
+       sU((() => {
+         window.location.replace(UU(window.location.href))
+       }))
+     }
+ 
+     function HU(UU) {
+       Promise.resolve().then((() => aU(116))).then((pU => {
+         let {
+           currentUrl: aU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L379-L388` → after: `L872-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L872-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L872-L874) · [Before (L379-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L379-L388)

```diff
-         return {
-           type: "draw",
-           id: am,
-           top: (0, cm.e)(Xm),
-           left: (0, cm.e)(Om),
-           right: (0, cm.e)(nm),
-           itemType: gm,
-           size: xm,
-           outlineWidth: Qm
-         }
+         dU((() => aU.mergeSearchParamsInto(UU)))
+       }), (() => {
+         dU((() => UU))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L392-L412` → after: `L878-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L878-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L878-L891) · [Before (L392-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L392-L412)

```diff
-     function qm(mm, xm, Qm, am) {
-       return Mm((Qm => function(mm, xm, Qm) {
-         return Em(Tm, xm, (async () => {
-           const {
-             texture: am,
-             ...Xm
-           } = await Qm();
-           await Bm(mm, await sm(am), (mm => ({
-             type: "model",
-             name: xm,
-             bitmap: mm,
-             geometry: Xm
-           })))
-         }))
-       }(Qm, mm, xm)), (xm => ({
-         type: "drawModel",
- ... (5 more removed lines; see GitHub link above)
+     function sU(UU) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => aU(2485))).then((pU => {
+         let {
+           prepareForUnloadWithoutConfirmation: aU
+         } = pU;
+         try {
+           aU()
+         } catch (EU) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", EU), window.onbeforeunload = null
+         }
+         UU()
+       }), (() => {
+         window.onbeforeunload = null, UU()
+       })) : UU()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L415` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L894) · [Before (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L415)

```diff
-   44644: (mm, xm, Qm) => {
+   42555: (UU, pU, aU) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L417-L419` → after: `L896-L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L896-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L896-L907) · [Before (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L417-L419)

```diff
-       d: () => Fm,
-       h: () => Km,
-       i: () => ym
+       D: () => PU,
+       E: () => WU,
+       F: () => lU,
+       c: () => BU,
+       e: () => rU,
+       g: () => zU,
+       k: () => RU,
+       n: () => fU,
+       r: () => qU,
+       u: () => TU,
+       y: () => uU,
+       z: () => FU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L421-L425` → after: `L909-L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L909-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L909-L947) · [Before (L421-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L421-L425)

```diff
-     var am = Qm(1680),
-       Xm = Qm(44652);
-     const Om = -1,
-       nm = new Set;
-     let gm = null;
+     var EU = aU(7974);
+     const cU = 30,
+       XU = 4,
+       dU = 10,
+       HU = 5,
+       sU = 3;
+     let hU = 0,
+       DU = [],
+       vU = !1,
+       AU = !1,
+       nU = null,
+       MU = !1,
+       KU = Number.NEGATIVE_INFINITY,
+       VU = [],
+       bU = [],
+       CU = [];
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L428-L432` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L950) · [Before (L428-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L428-L432)

```diff
-       let {
-         startTime: xm,
-         duration: Qm
-       } = mm;
-       for (const am of nm) am.addLongTask(xm, xm + Qm)
+       UU && !AU && (AU = !0, nU = performance.now())
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L436` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L954) · [Before (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L436)

```diff
-       for (const mm of nm) mm.noteVisibility()
+       return nU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L440` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L958) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L440)

```diff
-       for (const xm of nm) xm.addIconAnswered(mm)
+       MU = UU
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L444` → after: `L962-L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L962-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L962-L966) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L444)

```diff
-       for (const mm of nm) mm.addPictureSent()
+       return MU
+     }
+ 
+     function RU(UU) {
+       vU = UU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L448-L449` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L970) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L448-L449)

```diff
-       var mm;
-       nm.clear(), document.removeEventListener("visibilitychange", cm), null === (mm = gm) || void 0 === mm || mm.disconnect(), gm = null
+       return hU > 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L451-L501` → after: `L972-L976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L972-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L972-L976) · [Before (L451-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L451-L501)

```diff
-     class Fm {
-       constructor() {
-         this.hidden = new Xm.e, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === nm.size && (document.addEventListener("visibilitychange", cm), gm = (0, am.f)("longtask", Ym)), nm.add(this)
-       }
-       markSent(mm, xm, Qm) {
-         this.sent = {
-           atMs: performance.now(),
-           lastId: mm,
-           iconsAhead: xm,
-           iconsAheadLeft: xm,
-           iconsAheadMs: Om,
-           iconsDrawn: 0,
-           otherPictures: Qm
-         }
-       }
-       markUnsent() {
- ... (35 more removed lines; see GitHub link above)
+ 
+     function PU(UU) {
+       if ((0, EU.b)(UU), hU + DU.length > 0) {
+         const pU = xU() ? bU.length < sU ? 0 : Math.min(...bU) : 0;
+         if (vU || UU - KU < IU(Math.min(hU > 0 ? cU : 1 / 0, ...DU.map((UU => UU.fps))), pU) - XU) return !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L503-L525` → after: `L978-L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L978-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L978-L1004) · [Before (L503-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L503-L525)

```diff
-       sentNumbers(mm) {
-         if (null === this.sent) return {
-           sentAfterMs: Om,
-           iconsAhead: Om,
-           iconsAheadMs: Om,
-           iconsDrawn: Om,
-           otherPictures: Om
-         };
-         const {
-           atMs: xm,
-           iconsAhead: Qm,
-           iconsAheadLeft: am,
-           iconsAheadMs: Xm,
-           iconsDrawn: nm,
-           otherPictures: gm
-         } = this.sent;
- ... (7 more removed lines; see GitHub link above)
+       return KU = UU, !0
+     }
+ 
+     function IU(UU, pU) {
+       return Math.max(1e3 / UU, dU * pU)
+     }
+ 
+     function ZU(UU) {
+       return UU.costAware
+     }
+ 
+     function xU() {
+       return 0 === hU && DU.length > 0 && DU.every(ZU)
+     }
+ 
+     function zU() {
+ ... (11 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L527-L528` → after: `L1006-L1017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1006-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1006-L1017) · [Before (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L527-L528)

```diff
-       end() {
-         nm.delete(this), 0 === nm.size && em()
+     }
+ 
+     function uU(UU) {
+       xU() && (bU.push(UU), bU.length > HU && bU.shift());
+       for (const EU of CU) EU.draws++, EU.costMs += UU, EU.maxMs = Math.max(EU.maxMs, UU);
+       if (0 === VU.length) return;
+       const pU = VU;
+       VU = [];
+       for (const EU of pU) try {
+         EU()
+       } catch (aU) {
+         console.warn("[bloxd-previews] an after-draw callback threw", aU)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L532` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1021) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L532)

```diff
-   41985: (mm, xm, Qm) => {
+   45274: (UU, pU, aU) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L536-L544` → after: `L1025-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1025-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1025-L1027) · [Before (L536-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L536-L544)

```diff
-     const am = {
-       wait: function(mm) {
-         return new Promise((xm => {
-           setTimeout(xm, mm)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class Xm {
+     var EU = aU(45279),
+       cU = aU(45270);
+     const XU = new class {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L546-L553` → after: `L1029-L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1029-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1029-L1045) · [Before (L546-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L546-L553)

```diff
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am;
-         this.url = mm, this.options = xm, this.timing = Qm, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = mm
-       }
-       ready() {
-         if (null === this.fetched) {
-           const mm = new AbortController;
-           this.fetchAbort = mm, this.fetched = this.fetchWithRetries(mm.signal).then((xm => (this.fetchAbort === mm && (this.fetchAbort = null), xm)))
+         this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(UU) {
+         if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const pU = this.inGame();
+         if (this.game = UU, this.update(), this.inGame() !== pU)
+           for (const aU of this.gameListeners) aU()
+       }
+       inGame() {
+         return void 0 !== this.game
+       }
+       onGameChange(UU) {
+         return this.gameListeners.add(UU), () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L557-L558` → after: `L1048-L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1048-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1048-L1051) · [Before (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L557-L558)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       unwantedLeave(UU) {
+         UU && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L560-L561` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1053-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1053-L1054) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L560-L561)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       rejoinHold() {
+         return this.hold
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L563-L564` → after: `L1056-L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1056-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1056-L1057) · [Before (L563-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L563-L564)

```diff
-       get href() {
-         return this.url.href
+       releaseHold(UU) {
+         null !== UU && UU === this.hold && this.release()
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L566-L567` → after: `L1059-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1059-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1059-L1062) · [Before (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L566-L567)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
+       release() {
+         if (null === this.hold) return;
+         const UU = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, UU && this.setGame(void 0)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L569-L575` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1064-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1064-L1065) · [Before (L569-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L569-L575)

```diff
-       async fetchWithRetries(mm) {
-         for (let xm = 0;; xm++) {
-           const Qm = new URL(this.url);
-           if (xm > 0 && Qm.searchParams.set("cache-bust", `${Date.now()}-${xm}`), await this.fetchWhole(Qm, mm)) return this.scriptUrl = Qm, !0;
-           if (xm >= 3 || mm.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** xm), mm.aborted) return !1
-         }
+       setSettled(UU) {
+         this.settle = UU, this.update()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L577-L610` → after: `L1067-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1067-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1067-L1068) · [Before (L577-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L577-L610)

```diff
-       async fetchWhole(mm, xm) {
-         const Qm = new AbortController;
-         let am;
-         const Xm = () => {
-             clearTimeout(am), am = setTimeout((() => {
-               Qm.abort()
-             }), this.timing.stallMs)
-           },
-           Om = () => {
-             Qm.abort()
-           };
-         xm.addEventListener("abort", Om, {
-           once: !0
-         }), Xm();
-         try {
-           var nm;
- ... (18 more removed lines; see GitHub link above)
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, EU.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L612` → after: `L1070-L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1070-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/314.js#L1070-L1085) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/314.js#L612)

```diff
-     }
+     }(cU.g)
+   },
+   45261: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
+   },
+   45252: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
+   },
+   45255: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
+   },
+   45249: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
+   },
+   45257: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L10) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   41988: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       rasterNametag: () => nm
+   45232: (UU, pU, aU) => {
+     function EU(UU) {
+       return `hidden ${UU.changes} changes, ${Math.round(UU.hiddenMs)} ms`
+     }
+     aU.d(pU, {
+       c: () => cU,
+       f: () => EU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L11` → after: `L12-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L12-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L12-L452) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L11)

```diff
-     var am = Qm(41993),
-       Xm = Qm(41997),
-       Om = Qm(42078);
-     async function nm(mm) {
+     class cU {
+       constructor() {
+         this.changes = 0, this.hiddenMs = 0, this.hiddenSinceMs = document.hidden ? performance.now() : -1
+       }
+       changed(UU) {
+         this.changes++, document.hidden ? this.hiddenSinceMs = UU : this.hiddenSinceMs >= 0 && (this.hiddenMs += UU - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+       }
+       totals(UU) {
+         return {
+           changes: this.changes,
+           hiddenMs: this.hiddenMs + (this.hiddenSinceMs >= 0 ? UU - this.hiddenSinceMs : 0)
+         }
+       }
+     }
+   },
+   45239: (UU, pU, aU) => {
+ ... (425 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L13-L33` → after: `L454-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L454-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L454-L533) · [Before (L13-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/315.js#L13-L33)

```diff
-       await Om.l.load();
-       const Qm = {
-           name: mm.name,
-           info: null,
-           colour: null !== (xm = mm.nameColour) && void 0 !== xm ? xm : "default",
-           ranks: mm.ranks,
-           effects: [],
-           health: null,
-           Ig: null,
-           hideNameSeed: null,
-           player: !mm.isYou && void 0 === mm.relation
-         },
-         nm = document.createElement("canvas");
-       nm.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       dU.clear(), document.removeEventListener("visibilitychange", hU), null === (UU = HU) || void 0 === UU || UU.disconnect(), HU = null
+     }
+     class nU {
+       constructor() {
+         this.hidden = new cU.c, this.askedMs = performance.now(), this.stallMs = 0, this.sent = null, 0 === dU.size && (document.addEventListener("visibilitychange", hU), HU = (0, EU.g)("longtask", sU)), dU.add(this)
+       }
+       markSent(UU, pU, aU) {
+         this.sent = {
+           atMs: performance.now(),
+           lastId: UU,
+           iconsAhead: pU,
+           iconsAheadLeft: pU,
+           iconsAheadMs: XU,
+           iconsDrawn: 0,
+           otherPictures: aU
+         }
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L37-L46` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L537) · [Before (L37-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/315.js#L37-L46)

```diff
-   42e3: (mm, xm, Qm) => {
-     function am(mm, xm, Qm) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, xm).getContext("2d", Qm);
-       const am = document.createElement("canvas");
-       return am.width = mm, am.height = xm, am.getContext("2d", Qm)
-     }
- 
-     function Xm(mm, xm) {
-       return mm.getContext("2d", xm)
-     }
+   42577: (UU, pU, aU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L48-L50` → after: `L539-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L539-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/315.js#L539-L617) · [Before (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/315.js#L48-L50)

```diff
-       e: () => Xm,
-       h: () => am
-     })
+       b: () => cU
+     });
+     const EU = {
+       wait: function(UU) {
+         return new Promise((pU => {
+           setTimeout(pU, UU)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class cU {
+       constructor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU;
+         this.url = UU, this.options = pU, this.timing = aU, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = UU
+       }
+ ... (63 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L6)

```diff
-   44848: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => gm
+   42580: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rasterNametag: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L8-L19` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L8-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L23) · [Before (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/316.js#L8-L19)

```diff
-     var am = Qm(42447),
-       Xm = Qm(2720),
-       Om = Qm(5355);
-     const nm = 1e3;
- 
-     function gm(mm) {
-       let xm;
-       const Qm = () => {
-           clearTimeout(xm);
-           const mm = (0, Om.v)(),
-             Qm = (0, am.h)(mm);
-           null !== Qm && (xm = setTimeout(gm, Math.min(Qm - mm + nm, Xm.c)))
+     var EU = aU(42582),
+       cU = aU(42588),
+       XU = aU(42668);
+     async function dU(UU) {
+       var pU;
+       await XU.i.load();
+       const aU = {
+           name: UU.name,
+           info: null,
+           colour: null !== (pU = UU.nameColour) && void 0 !== pU ? pU : "default",
+           ranks: UU.ranks,
+           effects: [],
+           health: null,
+           bs: null,
+           hideNameSeed: null,
+           player: !UU.isYou && void 0 === UU.relation
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L21-L26` → after: `L25-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L25-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L25-L33) · [Before (L21-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/316.js#L21-L26)

```diff
-         gm = () => {
-           mm(), Qm()
-         },
-         Ym = (0, Om.p)(gm);
-       return Qm(), () => {
-         clearTimeout(xm), Ym()
+         dU = document.createElement("canvas");
+       dU.getContext("2d", {
+         willReadFrequently: !0
+       });
+       const [HU, sU] = (0, cU.e)((0, cU.f)(EU.d.Nametag, aU), dU, !0);
+       return 0 === HU || 0 === sU ? null : {
+         src: dU.toDataURL("image/png"),
+         width: HU,
+         height: sU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L30-L74` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L37-L41) · [Before (L30-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/316.js#L30-L74)

```diff
-   44843: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Om,
-       d: () => nm,
-       e: () => Xm
-     });
-     var am = Qm(42005);
- 
-     function Xm(mm) {
-       const xm = new Map;
-       for (const am of mm) {
-         var Qm;
-         if (am) xm.set(am.currency, (null !== (Qm = xm.get(am.currency)) && void 0 !== Qm ? Qm : 0) + am.amount)
-       }
-       return [...xm].map((mm => {
-         let [xm, Qm] = mm;
- ... (29 more removed lines; see GitHub link above)
+   42591: (UU, pU, aU) => {
+     function EU(UU, pU, aU) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, pU).getContext("2d", aU);
+       const EU = document.createElement("canvas");
+       return EU.width = UU, EU.height = pU, EU.getContext("2d", aU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L78-L84` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L45) · [Before (L78-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/316.js#L78-L84)

```diff
-       const Qm = [mm.newLevel, xm.newLevel].filter((mm => null !== mm));
-       return {
-         keys: [...mm.keys, ...xm.keys],
-         xp: mm.xp + xm.xp,
-         rewards: Xm([...mm.rewards, ...xm.rewards]),
-         newLevel: 0 === Qm.length ? null : Math.max(...Qm)
-       }
+       return UU.getContext("2d", pU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L717-L949` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/316.js#L49-L50) · [Before (L717-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/316.js#L717-L949)

```diff
-       f: () => Vm,
-       j: () => bm,
-       n: () => ym
-     });
-     var am = Qm(39912);
-     const Xm = !1,
-       Om = 12e3,
-       nm = 101,
-       gm = am.c,
-       Ym = (() => {
-         const mm = (Om / 1e3) ** (1 / (nm - 2)),
-           xm = 1e3 / gm,
-           Qm = [0, 0];
-         for (let am = 2; am <= nm; am++) Qm.push(Qm[am - 1] + Math.round(xm * mm ** (am - 2)) * gm);
-         return Qm
-       })();
- ... (217 more removed lines; see GitHub link above)
+       f: () => EU
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L623) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   42099: (mm, xm, Qm) => {
+   45437: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => HU
+     });
+     var EU = aU(43083),
+       cU = aU(2788),
+       XU = aU(5405);
+     const dU = 1e3;
+ 
+     function HU(UU) {
+       let pU;
+       const aU = () => {
+           clearTimeout(pU);
+           const UU = (0, XU.A)(),
+             aU = (0, EU.i)(UU);
+           null !== aU && (pU = setTimeout(HU, Math.min(aU - UU + dU, cU.e)))
+ ... (604 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L15` → after: `L625-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L625-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L625-L682) · [Before (L6-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L15)

```diff
-       return Qm(42103)
-     }
- 
-     function Xm() {
-       return Qm(42112)
-     }
- 
-     function Om(mm) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
-     }
+       return {
+         hasRecord: !1,
+         releasedScopes: DU.c.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, EU.k)(),
+         claims: (0, EU.k)(),
+         counters: (0, EU.k)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, EU.k)()
+       }
+     }
+ 
+     function TU(UU) {
+ ... (42 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L17` → after: `L684-L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L684-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L684-L793) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/317.js#L17)

```diff
-       d: () => Om,
+       c: () => DU,
+       f: () => sU,
+       h: () => hU
+     });
+     var EU = aU(43074),
+       cU = aU(5328),
+       XU = aU(5320),
+       dU = aU(5324);
+ 
+     function HU(UU) {
+       return (0, cU.f)() || EU.g.includes(UU)
+     }
+ 
+     function sU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, cU.f)() || (0, EU.d)(UU, pU, aU)
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L20` → after: `L796-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L796-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L796-L833) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/317.js#L20)

```diff
-     })
+     });
+     var EU = aU(139),
+       cU = aU(5320),
+       XU = aU(5324),
+       dU = aU(5314);
+     const HU = 3,
+       sU = 64,
+       hU = 20,
+       DU = 64,
+       vU = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function AU() {
+       return {
+         unlocks: (0, EU.k)(),
+         claims: (0, EU.k)(),
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L22-L23` → after: `L835-L928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L835-L928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L835-L928) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/317.js#L22-L23)

```diff
-   42103: (mm, xm, Qm) => {
-     mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   45405: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => VU
+     });
+     var EU = aU(139),
+       cU = aU(45409),
+       XU = aU(5320),
+       dU = aU(43069),
+       HU = aU(5324);
+ 
+     function sU(UU) {
+       return (0, HU.eb)(UU, Number.POSITIVE_INFINITY)
+     }
+ 
+     function hU(UU) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sU(UU)).reduce(((pU, aU) => pU + (0, HU.bb)(UU.achievements[aU])), 0)
+ ... (78 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L25-L26` → after: `L930-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L930-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/317.js#L930-L954) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/317.js#L25-L26)

```diff
-   42112: (mm, xm, Qm) => {
-     mm.exports = Qm.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   45416: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => HU
+     });
+     var EU = aU(5320),
+       cU = aU(5324);
+ 
+     function XU(UU, pU) {
+       var aU, XU;
+       const dU = (0, EU.l)(pU),
+         HU = dU && UU.getAchievementSet(dU.scope),
+         sU = null === (aU = UU.getDefinition(pU)) || void 0 === aU || null === (XU = aU.progress) || void 0 === XU ? void 0 : XU.counter;
+       return HU && void 0 !== sU ? (0, cU.W)(HU, sU).map((UU => (0, EU.g)(HU.scope, UU))) : []
+     }
+ 
+     function dU(UU, pU, aU) {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   42277: (mm, xm, Qm) => {
+   45046: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L6) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L6-L11)

```diff
-       d: () => am,
-       h: () => Km,
-       k: () => nm,
-       l: () => Xm,
-       o: () => gm,
-       p: () => cm
+       c: () => cU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L13-L44` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L13) · [Before (L13-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L13-L44)

```diff
-     class am extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function Xm(mm) {
-       return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
-     }
-     const Om = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function nm(mm) {
-       var xm;
-       return mm instanceof WebAssembly.RuntimeError || mm instanceof am || Xm(mm) && Om.test(null !== (xm = mm.stack) && void 0 !== xm ? xm : "")
-     }
- 
- ... (16 more removed lines; see GitHub link above)
+     var EU = aU(851);
+     const cU = (XU = function(UU) {
+       const pU = new URLSearchParams(UU).get("wasmFill");
+       return "any" === pU || "cores" === pU ? pU : null
+     }("undefined" === typeof window ? "" : window.location.search), dU = EU.b.wasm_fill_any_cores_v1, null !== XU ? "any" === XU : "any_cores" === dU);
+     var XU, dU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L46-L988` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L15) · [Before (L46-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L46-L988)

```diff
-   42137: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => JQ,
-       c: () => ex,
-       f: () => oQ,
-       g: () => dx,
-       j: () => px,
-       k: () => Bx,
-       o: () => eQ,
-       q: () => Sx,
-       s: () => ox,
-       w: () => PQ,
-       y: () => vQ,
-       C: () => cQ,
-       D: () => DQ,
-       F: () => bQ,
- ... (927 more removed lines; see GitHub link above)
+   42682: (UU, pU, aU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L990-L1094` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L17) · [Before (L990-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L990-L1094)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === wx(new URLSearchParams(mm).get(ym.e))
-       } catch {
-         return !1
-       }
-     }
- 
-     function bQ(mm) {
-       return !!DQ(mm) || mm instanceof Error && !(mm instanceof WebAssembly.RuntimeError) && mm.message.startsWith(`${fm.I.RenderSurfaceUnusable}:`)
-     }
-     const VQ = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;
- 
-     function DQ(mm) {
-       const xm = mm instanceof Nm.d ? mm.trap : mm,
-         {
- ... (89 more removed lines; see GitHub link above)
+       return aU(42688)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1098-L1102` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L21) · [Before (L1098-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L1098-L1102)

```diff
-       return Ym
-     }
- 
-     function ym(mm) {
-       null === Ym ? gm.push(mm) : cm(mm, Ym)
+       return aU(42693)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1106-L1112` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L25) · [Before (L1106-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L1106-L1112)

```diff
-       return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(3 … [truncated]
-         xm.loadAudio(mm), Ym = xm;
-         for (const mm of gm.splice(0)) cm(mm, xm);
-         return xm
-       })).catch((mm => {
-         throw Xm = null, mm
-       })), Xm
+       return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1688-L1806` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L30-L31) · [Before (L1688-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L1688-L1806)

```diff
-       i: () => Km,
-       m: () => nm
-     });
-     var am = Qm(1010),
-       Xm = Qm(1015);
-     let Om;
- 
-     function nm(mm) {
-       var xm;
-       const Qm = Om;
-       return Om = void 0, null !== (xm = Ym(mm)) && void 0 !== xm ? xm : Qm
-     }
- 
-     function gm(mm) {
-       let xm;
-       try {
- ... (103 more removed lines; see GitHub link above)
+       h: () => cU
+     })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1808-L1850` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L33-L34) · [Before (L1808-L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L1808-L1850)

```diff
-   42224: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => cm
-     });
-     var am = Qm(941),
-       Xm = Qm(89),
-       Om = Qm(785);
-     const nm = new Set(["android", "ios"]);
-     let gm = null;
- 
-     function Ym() {
-       return gm ??= function() {
-         let mm = null;
-         try {
-           var xm, Qm, Xm;
-           const nm = document.createElement("canvas"),
- ... (27 more removed lines; see GitHub link above)
+   42688: (UU, pU, aU) => {
+     UU.exports = aU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1852-L1884` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/318.js#L36-L37) · [Before (L1852-L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/318.js#L1852-L1884)

```diff
-   42177: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => gm,
-       e: () => Ym
-     });
-     var am = Qm(785);
-     let Xm = !1;
- 
-     function Om() {
-       let mm = null;
-       try {
-         return mm = document.createElement("canvas").getContext("webgl2"), null !== mm
-       } catch {
-         return !1
-       } finally {
-         try {
- ... (17 more removed lines; see GitHub link above)
+   42693: (UU, pU, aU) => {
+     UU.exports = aU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L4)

```diff
-   42416: (mm, xm, Qm) => {
+   42873: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6` → after: `L6-L1187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L6-L1187) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L6)

```diff
-       e: () => Vm
+       e: () => EU,
+       g: () => DU,
+       h: () => dU,
+       l: () => cU,
+       m: () => HU,
+       o: () => hU
+     });
+     class EU extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function cU(UU) {
+       return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
+     }
+ ... (1166 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L18` → after: `L1189-L1210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1189-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1189-L1210) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L8-L18)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm),
-       nm = Qm(42432),
-       gm = Qm(5261),
-       Ym = Qm(42423),
-       cm = Qm(1835),
-       Km = Qm(1375);
-     const ym = new Map;
-     const em = 128;
-     let Fm = 0;
+     var EU = aU(8427),
+       cU = aU(6598),
+       XU = aU(1135),
+       dU = aU(6617);
+ 
+     function HU() {
+       return (0, cU.g)() || (0, dU.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, XU.e)() ? "low" : "classic"
+     }
+     const sU = {
+         classic: 0,
+         low: 1
+       },
+       hU = 0,
+       DU = 1,
+       vU = 2,
+       AU = 3,
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L21-L76` → after: `L1213-L1221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1213-L1221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1213-L1221) · [Before (L21-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L21-L76)

```diff
-       let {
-         src: xm,
-         silhouette: Qm
-       } = mm;
-       const [Xm] = (0, am.useState)((() => Fm++)), [Om, nm] = (0, am.useState)(!1);
-       if (Om) return null;
-       const gm = `AchievementArtOutline${Xm}${Qm?"Silhouette":""}`;
-       return (0, Km.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, Km.jsxs)("filter", {
-           id: gm,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, Km.jsx)("feComponentTransfer", {
-             in: Qm ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (40 more removed lines; see GitHub link above)
+       const pU = MU[UU] ??= ("low" === UU ? aU.e(46).then((() => aU.t(46295, 17))) : aU.e(45).then((() => aU.t(46300, 17)))).then((UU => {
+         let {
+           default: pU
+         } = UU;
+         return pU
+       }));
+       return pU.catch((() => {
+         MU[UU] === pU && delete MU[UU]
+       })), pU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L78-L87` → after: `L1223-L1235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1223-L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1223-L1235) · [Before (L78-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L78-L87)

```diff
-     const Vm = (0, am.memo)((function(mm) {
-       let {
-         scope: xm,
-         id: Qm,
-         locked: Xm,
-         hidden: em = !1,
-         lockBadge: Fm = !0,
-         className: Vm
-       } = mm;
-       const Dm = function(mm) {
+     class VU {
+       constructor(UU) {
+         this.module = UU, this.loading = {}
+       }
+       oV() {
+         return this.module.oV()
+       }
+       loaded(UU) {
+         return this.module.CUU(sU[UU])
+       }
+       ensure(UU) {
+         if (this.loaded(UU)) return Promise.resolve();
+         const pU = this.loading[UU] ??= KU(UU).then((pU => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L89-L129` → after: `L1237-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1237-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1237-L1249) · [Before (L89-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L89-L129)

```diff
-           const [Qm, Xm] = (0, am.useState)(null);
-           return (0, am.useEffect)((() => {
-             if (null === mm || ym.has(mm) || !(0, Ym.b)(mm)) return;
-             let xm = !0;
-             return (0, Ym.c)(mm).then((Qm => {
-               null !== Qm && (ym.set(mm, Qm), xm && Xm({
-                 scope: mm,
-                 art: Qm
-               }))
-             })), () => {
-               xm = !1
-             }
-           }), [mm]), null === mm ? null : (null === Qm || void 0 === Qm ? void 0 : Qm.scope) === mm ? Qm.art : null !== (xm = ym.get(mm)) && void 0 !== xm ? xm : null
-         }(em ? null : xm),
-         um = Dm && Object.hasOwn(Dm, Qm) ? Dm[Qm] : null,
-         Pm = em ? null : function(mm, xm) {
- ... (25 more removed lines; see GitHub link above)
+           const cU = this.module.rUU(sU[UU], pU);
+           if (cU !== hU) throw cU === vU && (0, EU.r)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${UU} look's file was refused (${null!==(aU=nU[cU])&&void 0!==aU?aU:cU})`)
+         }));
+         return pU.catch((() => {
+           this.loading[UU] === pU && delete this.loading[UU]
+         })), pU
+       }
+     }
+ 
+     function bU(UU) {
+       const pU = UU;
+       return "function" !== typeof pU.rUU || "function" !== typeof pU.CUU ? null : new VU(pU)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L131` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1251) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L131)

```diff
-   42423: (mm, xm, Qm) => {
+   42778: (UU, pU, aU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L133-L134` → after: `L1253-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1253-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1253-L1255) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L133-L134)

```diff
-       b: () => Om,
-       c: () => nm
+       e: () => sU,
+       i: () => DU,
+       m: () => hU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L136-L139` → after: `L1257-L1265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1257-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1257-L1265) · [Before (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L136-L139)

```diff
-     var am = Qm(5268);
-     const Xm = new Map([
-       [am._, () => Qm.e(360).then((() => Qm(54682))).then((mm => mm.default))]
-     ]);
+     var EU = aU(1729),
+       cU = aU(1041);
+     const XU = "wasmNoContextWaited",
+       dU = "wasmNoContextBlockedAt",
+       HU = cU.b + 1e4;
+ 
+     function sU(UU, pU) {
+       return UU && (0, EU.e)(dU, pU, EU.c), (0, EU.e)(XU, pU, EU.c) ? "full" : UU && hU(pU) > 0 ? "blockLeft" : null
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L142` → after: `L1268-L1270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1268-L1270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1268-L1270) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L142)

```diff
-       return Xm.has(mm)
+       var pU;
+       const aU = Number(null !== (pU = (0, EU.n)((0, EU.u)(), dU)) && void 0 !== pU ? pU : NaN) + HU - UU;
+       return aU > 0 && aU <= HU ? aU : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L144-L146` → after: `L1272-L1277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1272-L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1272-L1277) · [Before (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L144-L146)

```diff
-     async function nm(mm) {
-       const xm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm).get(mm);
-       return xm ? xm().catch((xm => (console.error(`Failed to load achievement art for ${mm}`, xm), null))) : null
+ 
+     function DU() {
+       try {
+         var UU;
+         null === (UU = (0, EU.u)()) || void 0 === UU || UU.removeItem(dU)
+       } catch {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L149` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1280) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L149)

```diff
-   42456: (mm, xm, Qm) => {
+   42756: (UU, pU, aU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L151` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1282-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1282-L1283) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L151)

```diff
-       C: () => Am,
+       A: () => AU,
+       D: () => vU,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L153-L161` → after: `L1285-L1287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1285-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1285-L1287) · [Before (L153-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L153-L161)

```diff
-       G: () => Jm,
-       I: () => Km,
-       K: () => Dm,
-       M: () => Pm,
-       P: () => Fm,
-       T: () => um,
-       V: () => sm,
-       Y: () => em,
-       e: () => Sm,
+       H: () => rU,
+       c: () => DU,
+       d: () => sU,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L163-L164` → after: `L1289-L1290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1289-L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1289-L1290) · [Before (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L163-L164)

```diff
-       j: () => cm,
-       n: () => Zm,
+       i: () => MU,
+       m: () => bU,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L168-L169` → after: `L1293-L1294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1293-L1294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1293-L1294) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L168-L169)

```diff
-       v: () => om,
-       y: () => gm
+       t: () => VU,
+       x: () => KU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L171-L174` → after: `L1296-L1311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1296-L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1296-L1311) · [Before (L171-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L171-L174)

```diff
-     var am = Qm(5268),
-       Xm = Qm(5261),
-       Om = Qm(42447),
-       nm = Qm(5355);
+     var EU = aU(6655),
+       cU = aU(851),
+       XU = aU(106);
+     const dU = 1,
+       HU = 3,
+       sU = 4,
+       hU = 8,
+       DU = 16,
+       vU = 32,
+       AU = 64,
+       nU = 128,
+       MU = 512,
+       KU = 256,
+       VU = 1024,
+       bU = 2048,
+       CU = 16384;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L177` → after: `L1314-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1314-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1314-L1318) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L177)

```diff
-       return mm(`achievements:set_${xm}`)
+       return 0 === pU ? UU : (null !== UU && void 0 !== UU ? UU : 0) | pU
+     }
+ 
+     function TU(UU, pU, aU, EU) {
+       return (aU ? EU : "android" === pU) && "webgl" === UU ? dU : void 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L190-L198` → after: `L1322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1322) · [Before (L190-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L190-L198)

```diff
-       let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const Om = mm(Ym[xm], {
-         game: gm(mm, Qm),
-         minutes: am.n
-       });
-       return null === Xm ? Om : mm("achievements:countsInWithMaxPerMinute", {
-         where: Om,
-         max: Xm
-       })
+       return "windows" !== pU || "webgl" !== UU && "webgpu" !== UU || "capped" !== aU ? void 0 : HU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L201-L215` → after: `L1325-L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1325-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1325-L1328) · [Before (L201-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L201-L215)

```diff
-     function Km(mm, xm, Qm, Om) {
-       const nm = Om.filter((mm => {
-         var xm;
-         return (null === (xm = (0, Xm.m)(mm)) || void 0 === xm ? void 0 : xm.scope) === Qm
-       })).length;
-       if (Qm === am._) return 1 === nm ? mm("achievements:toastBackfillAccountOne") : mm("achievements:toastBackfillAccountMany", {
-         count: nm.toLocaleString(xm)
-       });
-       const Ym = gm(mm, Qm);
-       return 1 === nm ? mm("achievements:toastBackfillOne", {
-         game: Ym
-       }) : mm("achievements:toastBackfillMany", {
-         count: nm.toLocaleString(xm),
-         game: Ym
-       })
+     function WU(UU) {
+       var pU;
+       const aU = (0, XU.pageOperatingSystem)();
+       return null !== (pU = TU(UU, aU, (0, XU.isMobileApp)(), (0, EU.h)())) && void 0 !== pU ? pU : fU(UU, aU, cU.b.cpu_warm_links_v1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L219-L224` → after: `L1385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1385) · [Before (L219-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L219-L224)

```diff
-       const am = Qm.amount.toLocaleString(xm);
-       return 1 === Qm.amount ? mm(`achievements:reward_${Qm.currency}_one`, {
-         count: am
-       }) : mm(`achievements:reward_${Qm.currency}_many`, {
-         count: am
-       })
+       return "webgl" === UU && "windows" === pU ? aU() : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L227-L229` → after: `L1388-L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1388-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1388-L1394) · [Before (L227-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L227-L229)

```diff
-     function em() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, Om.j)((0, nm.v)(mm))
+     function ZU(UU, pU, aU, EU) {
+       const cU = IU(UU, pU, EU);
+       if (null !== cU) return RU.has(cU) || FU.has(cU) && "capped" === aU ? lU : void 0
+     }
+ 
+     function xU(UU) {
+       return ZU(UU.backend, (0, dU.pageOperatingSystem)(), WU.b.khr_warm_links_v1, (() => (0, qU.c)(UU)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L233` → after: `L1398-L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1398-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1398-L1412) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L233)

```diff
-       return em(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? bm(mm, xm, Qm) : null
+       const EU = IU(UU, pU, aU);
+       return null !== EU && FU.has(EU)
+     }
+ 
+     function BU(UU) {
+       const {
+         khr_warm_links_v1: pU,
+         khr_later_links_v1: aU
+       } = WU.b;
+       return EU = UU.backend, cU = (0, dU.pageOperatingSystem)(), XU = aU, HU = () => (0, qU.c)(UU), "capped" === pU && "side_by_side" === XU && zU(EU, cU, HU) ? fU.m : 0;
+       var EU, cU, XU, HU
+     }
+ 
+     function uU(UU) {
+       return zU(UU.backend, (0, dU.pageOperatingSystem)(), (() => (0, qU.c)(UU)))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L237-L239` → after: `L1416-L1418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1416-L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1416-L1418) · [Before (L237-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L237-L239)

```diff
-       return Qm > 0 ? mm("achievements:seasonPassXp", {
-         xp: Qm.toLocaleString(xm)
-       }) : null
+       if ("android" === pU) return !1;
+       const EU = IU(UU, pU, aU);
+       return (null === EU || !PU.has(EU)) && void 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L242-L244` → after: `L1421-L1542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1421-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1421-L1542) · [Before (L242-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L242-L244)

```diff
-     function Vm(mm, xm, Qm, am) {
-       const Xm = null === Qm ? [] : [Qm];
-       for (const Om of am) Xm.push(ym(mm, xm, Om));
+     function NU(UU) {
+       return YU(UU.backend, (0, dU.pageOperatingSystem)(), (() => (0, qU.c)(UU)))
+     }
+     var LU = aU(42817),
+       GU = (aU(42877), aU(43036)),
+       SU = aU(993),
+       iU = aU(996),
+       jU = aU(871),
+       eU = aU(924);
+     const QU = new Set(["windows", "macos", "chrome_os"]);
+ 
+     function tU() {
+       const UU = (0, dU.getOperatingSystem)();
+       if ((0, dU.isWebKit)()) return {
+         vendor: "apple",
+         family: "apple",
+ ... (106 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L248-L249` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1547-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1547-L1548) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L248-L249)

```diff
-     function Dm(mm, xm, Qm, am) {
-       return Vm(mm, xm, Fm(mm, xm, Qm), am)
+     function Dp() {
+       hp = !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L252-L253` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1551-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1551-L1552) · [Before (L252-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L252-L253)

```diff
-     function um(mm, xm, Qm, am) {
-       return Vm(mm, xm, bm(mm, xm, Qm), am)
+     function vp() {
+       return hp
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L256-L266` → after: `L1555-L1614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1555-L1614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1555-L1614) · [Before (L256-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L256-L266)

```diff
-     function Pm(mm, xm, Qm, am, Xm) {
-       const Om = Dm(mm, xm, Qm, am);
-       if (0 === Om.length) return null;
-       const nm = 1 === Om.length ? Om[0] : mm("achievements:claimAnd", {
-         first: Om.slice(0, -1).join(", "),
-         last: Om.at(-1)
-       });
-       return null === Xm ? nm : mm("achievements:toastClaimIn", {
-         what: nm,
-         game: gm(mm, Xm)
-       })
+     function Ap() {
+       return cp
+     }
+     let np = null;
+ 
+     function Mp(UU) {
+       np = UU, (0, vU.d)(UU), MU.c.noteOpened()
+     }
+     const Kp = "wasmClientRenderLost";
+ 
+     function Vp() {
+       nU.j.setItem(Kp, !0)
+     }
+ 
+     function bp() {
+       return !0 === nU.j.getItem(Kp)
+ ... (44 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L270` → after: `L1618-L1687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1618-L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1618-L1687) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L270)

```diff
-       return mm(`achievements:difficulty_${xm}`)
+       const aU = nU.g.getItem(pp);
+       return null === aU ? Ip(UU) : "none" === aU ? null : "string" === typeof aU && void 0 !== (0, EU.c)(UU, aU) ? aU : (pU && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(aU)}, is none of this client's: guessing WebGL2's`), "webgl")
+     }
+     async function Fp() {
+       if (null === LU.e) return Wp(null);
+       const UU = Rp(LU.e, !0);
+       return "webgl" === UU && (0, bU.b)((0, bU.i)()).catch((() => {})), null === UU ? null : LU.e[UU]()
+     }
+ 
+     function Pp() {
+       if (null !== ap || null === LU.e) return;
+       const UU = Rp(LU.e, !1);
+       ("webgl" === UU || "webgpu" === UU && (0, HU.n)()) && (0, Up.d)()
+     }
+ 
+     function Ip(UU) {
+ ... (54 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L274` → after: `L1699-L1705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1699-L1705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1699-L1705) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L274)

```diff
-       return xm.hidden ? mm("achievements:secretTitle") : xm.definition.title
+       if ("webgl" !== UU) return;
+       const aU = new URLSearchParams(pU).get(cU);
+       return "first" === aU || "last" !== aU && null
+     }
+ 
+     function dU(UU, pU, aU) {
+       return aU.includes("Windows") && "adreno_6" === (0, EU.k)(UU, pU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L278-L280` → after: `L1710-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1710-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1710-L1723) · [Before (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L278-L280)

```diff
-       return mm("achievements:tier", {
-         tier: `${xm.index}/${xm.count}`
-       })
+       var aU, EU;
+       let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (aU = null === (EU = globalThis.navigator) || void 0 === EU ? void 0 : EU.userAgent) && void 0 !== aU ? aU : "";
+       try {
+         !1 === pU || HU.has(UU) || (HU.add(UU), UU.addEventListener("webglcontextrestored", (() => {
+           sU(UU, pU, cU)
+         })));
+         const aU = UU.getContext("webgl2");
+         if (null === aU || aU.isContextLost()) return !1;
+         if (!(null !== pU && void 0 !== pU ? pU : hU(aU, cU))) return !1;
+         const EU = aU.getExtension("WEBGL_provoking_vertex");
+         return null !== EU && (EU.provokingVertexWEBGL(EU.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
+       } catch (XU) {
+         return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", XU), !1
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L284-L286` → after: `L1727-L1769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1727-L1769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1727-L1769) · [Before (L284-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L284-L286)

```diff
-       return xm.hidden ? xm.definition.hint ? mm("achievements:secretHint", {
-         hint: xm.definition.hint
-       }) : "" : xm.definition.description
+       var aU, EU;
+       const cU = UU.getExtension("WEBGL_debug_renderer_info");
+       return null !== cU && dU(String(null !== (aU = UU.getParameter(cU.UNMASKED_VENDOR_WEBGL)) && void 0 !== aU ? aU : ""), String(null !== (EU = UU.getParameter(cU.UNMASKED_RENDERER_WEBGL)) && void 0 !== EU ? EU : ""), pU)
+     }
+   },
+   42771: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => hU,
+       d: () => HU,
+       f: () => DU,
+       g: () => dU
+     });
+     var EU = aU(1064),
+       cU = aU(1072);
+     let XU;
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L290` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1773) · [Before (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L290)

```diff
-       return null !== xm.unlockedAt || xm.hidden || null === xm.progressLimit ? null : mm(`achievements:progressLimit_${xm.progressLimit}`)
+       return "lost" !== UU && "frames_refused" !== UU ? {} : (0, EU.q)("frames_refused" === UU ? UU : null === pU || void 0 === pU ? void 0 : pU.reason, null === pU || void 0 === pU ? void 0 : pU.message)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L293-L302` → after: `L1784-L1800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1784-L1800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1784-L1800) · [Before (L293-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L293-L302)

```diff
-     function om(mm, xm, Qm) {
-       const am = mm(`achievements:rarity_${Qm.tier}`);
-       if (Qm.percent > 0 && Qm.percent < .1) return mm("achievements:rarityUnderTenth", {
-         tier: am
-       });
-       const Xm = Qm.percent < 1 ? 1 : 0;
-       return mm("achievements:rarityLine", {
-         tier: am,
-         percent: (Math.floor(Qm.percent * 10 ** Xm) / 10 ** Xm).toLocaleString(xm, {
-           maximumFractionDigits: Xm
+     function XU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+       if (void 0 === UU || cU.has(UU.prototype)) return;
+       cU.add(UU.prototype);
+       const pU = UU.prototype.requestDevice;
+       UU.prototype.requestDevice = function(UU) {
+         var aU;
+         const cU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.requiredLimits) && void 0 !== aU ? aU : {},
+           XU = Object.keys(cU).filter((UU => !(UU in this.limits)));
+         if (0 === XU.length) return pU.call(this, UU);
+         const dU = Object.fromEntries(Object.entries(cU).filter((UU => {
+           let [pU] = UU;
+           return pU in this.limits
+         })));
+         return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${XU.join(", ")}`), (0, EU.reportDroppedRequiredLimits)(XU), pU.call(this, {
+           ...UU,
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L304` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1802) · [Before (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L304)

```diff
-       })
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L307-L312` → after: `L1809-L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1809-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1809-L1817) · [Before (L307-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L307-L312)

```diff
-     function Sm(mm, xm) {
-       return new Date(1e3 * xm).toLocaleDateString(mm, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+     function DU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
+       if (void 0 === UU || sU.has(UU.prototype)) return;
+       sU.add(UU.prototype);
+       const pU = UU.prototype.requestDevice;
+       UU.prototype.requestDevice = function(UU) {
+         const aU = pU.call(this, UU);
+         return (null === UU || void 0 === UU ? void 0 : UU.label) === dU && aU.then(vU).catch((() => {})), aU
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L315-L320` → after: `L1820-L1827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1820-L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1820-L1827) · [Before (L315-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L315-L320)

```diff
-     function Tm(mm, xm) {
-       return new Date(xm).toLocaleDateString(mm, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+     function vU(UU) {
+       var pU;
+       const aU = UU;
+       aU.addEventListener("uncapturederror", AU, {
+         once: !0
+       }), null === (pU = aU.lost) || void 0 === pU || pU.then((() => {
+         aU.removeEventListener("uncapturederror", AU)
+       })).catch((() => {}))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L323-L326` → after: `L1830-L1839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1830-L1839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1830-L1839) · [Before (L323-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L323-L326)

```diff
-     function rm(mm, xm, Qm) {
-       return mm(`achievements:timeLeft_${Qm.unit}`, {
-         count: Qm.count.toLocaleString(xm)
-       })
+     function AU(UU) {
+       if (!hU) {
+         hU = !0;
+         try {
+           const {
+             error: pU
+           } = UU;
+           (0, EU.reportGpuRefused)(nU(pU), MU(null === pU || void 0 === pU ? void 0 : pU.message))
+         } catch {}
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L329-L332` → after: `L1842-L1855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1842-L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1842-L1855) · [Before (L329-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L329-L332)

```diff
-     function dm(mm, xm, Qm) {
-       return mm("achievements:endsIn", {
-         time: rm(mm, xm, Qm)
-       })
+     function nU(UU) {
+       const pU = globalThis,
+         aU = aU => {
+           const EU = pU[aU];
+           return "function" === typeof EU && UU instanceof EU
+         };
+       return aU("GPUValidationError") ? "validation" : aU("GPUOutOfMemoryError") ? "memory" : aU("GPUInternalError") ? "internal" : "other"
+     }
+ 
+     function MU(UU) {
+       if ("string" !== typeof UU) return "unknown";
+       for (const [, pU] of UU.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)*)"/g))
+         if (pU !== dU) return HU.includes(pU) ? pU : "unlisted";
+       return "unknown"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L336-L340` → after: `L1874-L1909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1874-L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/319.js#L1874-L1909) · [Before (L336-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/319.js#L336-L340)

```diff
-       return mm("achievements:levelProgress", {
-         value: Qm.xpIntoLevel.toLocaleString(xm),
-         target: Qm.xpForNextLevel.toLocaleString(xm),
-         next: (Qm.level + 1).toLocaleString(xm)
-       })
+       const cU = "software_adapter" === UU.reason ? null : UU.adapter,
+         XU = null === cU || "" === cU.vendor ? null : (0, EU.j)(cU.vendor, cU.architecture);
+       return null !== XU && "other_intel" !== XU ? XU : dU.has(pU) ? null : aU()
+     }
+     let sU = null;
+ 
+     function hU() {
+       return sU ??= DU(), sU
+     }
+ 
+     function DU() {
+       let UU = null;
+       try {
+         var pU, aU, cU;
+         const dU = document.createElement("canvas"),
+           HU = {
+ ... (20 more added lines; see GitHub link above)
```
