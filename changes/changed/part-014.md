# Changed — Bundle Modifications Report (Part 014 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `14 / 182` (**319** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 32. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L666` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L361-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L361-L366) · [Before (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L666)

```diff
-         releasedGames: Hm
+         title: xm,
+         stacks: Qm,
+         busy: am,
+         newIds: Xm,
+         onAct: Om,
+         note: nm
```

#### 33. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L668-L690` → after: `L368-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L368-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L368-L380) · [Before (L668-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L668-L690)

```diff
-       const {
-         t: Um
-       } = (0, qm.I)();
-       return (0, tm.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, tm.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: Um("homePage:profileReleasedGames")
-         }), 0 === Hm.length && (0, tm.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: Um("homePage:profileNoReleasedGames")
-         }), Hm.length > 0 && (0, tm.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: Hm.map((mm => (0, tm.jsx)(MH.e, {
-             source: {
-               type: "preview",
- ... (7 more removed lines; see GitHub link above)
+       return 0 === Qm.length ? null : (0, sm.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, sm.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [xm, nm]
+         }), (0, sm.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: Qm.map((mm => (0, sm.jsx)(Im, {
+             stack: mm,
+             busy: am,
+             newIds: Xm,
+             onAct: Om
+           }, mm.key)))
```

#### 34. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L701-L711` → after: `L385-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L385-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L385-L396) · [Before (L701-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L701-L711)

```diff
-     function jH(mm, Hm, Um) {
-       const dm = [];
-       for (let xm = Um - (0, qH.s)(Um); xm + qH.c > Hm; xm -= qH.c) {
-         const Am = [];
-         for (let dm = xm; dm < xm + qH.c; dm++) Am.push(dm < Hm || dm > Um ? null : {
-           day: dm,
-           played: mm.has(dm)
-         });
-         dm.push({
-           start: xm,
-           days: Am
+     function pm() {
+       const {
+         t: mm
+       } = (0, cm.A)(), xm = (0, Fm.useNavigatePreserveSearch)(), {
+         userContext: Qm,
+         isUserContextUpdating: am
+       } = (0, Dm.d)(), Pm = (0, dm.x)(Qm), tm = (0, dm.k)(), [Am, Zm] = (0, nm.useState)(!1), km = (0, Vm.h)(), om = (0, dm.u)();
+       (0, nm.useEffect)((() => {
+         om && xm((0, gm.h)({
+           name: Qm.getPlayerName()
+         }), {
+           replace: !0
```

#### 35. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L713-L777` → after: `L398-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L398-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L398-L428) · [Before (L713-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L713-L777)

```diff
-       }
-       return dm
-     }
-     const ZH = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function CH(mm) {
-       return mm instanceof HTMLElement && void 0 !== mm.dataset.day ? {
-         element: mm,
-         day: Number(mm.dataset.day)
-       } : null
-     }
-     const nH = (0, dm.memo)((function(mm) {
- ... (49 more removed lines; see GitHub link above)
+       }), [om, xm, Qm]);
+       const [Sm, Tm] = (0, nm.useState)(null);
+       (0, nm.useEffect)((() => {
+         Tm(null)
+       }), [Qm]), (0, nm.useEffect)((() => {
+         if (null === Pm || null !== Sm) return;
+         const mm = Pm.items.filter((mm => mm.isNew));
+         Tm(mm.length < Pm.items.length ? new Set(mm.map((mm => mm.id))) : wm), (0, dm.j)(Qm, !0)
+       }), [Pm, Sm, Qm]);
+       const rm = async mm => {
+         if ("giftVoucher" !== mm.kind) {
+           if (Zm(!0), "xpBoost" === mm.kind) {
+             const xm = await (0, dm.t)(Qm, mm.id);
+             Km.i.showMessage("used" === xm ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L779-L783` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L430-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L430-L435) · [Before (L779-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L779-L783)

```diff
-         }), [rm, Tm, Rm]);
-         const gm = (0, dm.useCallback)(((mm, Hm) => {
-             cm(null === mm ? null : {
-               refusal: mm,
-               day: Hm
+           Zm(!1)
+         } else ! function(mm) {
+           Jm.NotificationProvider.showCustomPopup({
+             body: xm => (0, sm.jsx)(Gm, {
+               item: mm,
+               close: xm
```

#### 37. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L785-L803` → after: `L437-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L437-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L437-L452) · [Before (L785-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L785-L803)

```diff
-           }), []),
-           [ym, Em] = (0, dm.useState)(null),
-           Vm = null === Km || null === um || Km.day !== um && "dayChanged" !== Km.refusal || "inGame" === Km.refusal && null === rm ? null : Km.refusal,
-           Wm = (0, qH.u)(jm),
-           {
-             weeks: Om,
-             daysPlayed: fm,
-             streak: Gm
-           } = (0, dm.useMemo)((() => {
-             const {
-               first: mm,
-               last: Hm
-             } = (0, qH.m)(Nm, jm);
-             let Um = 0;
-             for (const dm of Xm) dm >= mm && dm <= Hm && !nm.has(dm) && Um++;
-             return {
- ... (3 more removed lines; see GitHub link above)
+           })
+         }(mm)
+       }, fm = mm => {
+         rm(mm)
+       }, hm = null === Pm ? [] : (0, Um.e)(Pm.items), Nm = function() {
+         for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+         return hm.filter((mm => xm.includes(mm.items[0].kind)))
+       }, Im = null === Pm && (!tm || am), pm = null !== Sm && void 0 !== Sm ? Sm : wm;
+       return (0, sm.jsxs)("div", {
+         className: Xm()("MetaInventoryPage", (0, Om.o)()),
+         children: [(0, sm.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, sm.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${Ym})`
```

#### 38. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L805-L846` → after: `L454-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L454-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L454-L473) · [Before (L805-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L805-L846)

```diff
-           }), [Xm, jm, Nm, nm]),
-           wm = (0, dm.useMemo)((() => {
-             const mm = [{
-               value: "last12Months",
-               label: lm("homePage:profileDaysPlayedLast12Months")
-             }];
-             for (let Hm = Wm; Hm >= qH.g; Hm--) mm.push({
-               value: String(Hm),
-               label: String(Hm)
-             });
-             return mm
-           }), [Wm, lm]),
-           Ym = (0, dm.useMemo)((() => new Intl.DateTimeFormat(Im.code, {
-             month: "short",
-             timeZone: "UTC"
-           })), [Im.code]),
- ... (26 more removed lines; see GitHub link above)
+           })
+         }), (0, sm.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, sm.jsx)(bm.e, {
+             padBack: !0,
+             onClick: km,
+             children: mm("general:back")
+           })
+         }), (0, sm.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, sm.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, sm.jsx)(um.d, {}), mm("metaInventory:title")]
+           }), Im && (0, sm.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, sm.jsx)(em.c, {})
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L848-L849` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L475-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L475-L481) · [Before (L848-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L848-L849)

```diff
-               className: "PlayerProfilePlayGraphHidden",
-               children: lm("homePage:profileDaysPlayedHidden")
+               className: "MetaInventoryPageMessageText",
+               children: mm("metaInventory:loadFailed")
+             }), (0, sm.jsx)(bm.f, {
+               onClick: () => {
+                 (0, dm.p)(Qm)
+               },
+               children: mm("general:tryAgain")
```

#### 40. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L851-L903` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L483-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L483-L489) · [Before (L851-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L851-L903)

```diff
-           }), !Bm && (0, tm.jsxs)(tm.Fragment, {
-             children: [(0, tm.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, tm.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === fm ? lm("homePage:profileDaysPlayedCountOne") : lm("homePage:profileDaysPlayedCount", {
-                   count: fm.toLocaleString(Im.code)
-                 })
-               }), Gm > 0 && (0, tm.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: lm("homePage:profileDaysPlayedStreak", {
-                   count: Gm.toLocaleString(Im.code)
-                 })
-               }), (null !== om || null !== zm) && (0, tm.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== um && null !== om && (0, tm.jsx)(tH.b, {
- ... (37 more removed lines; see GitHub link above)
+           }), null !== Pm && 0 === hm.length && (0, sm.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+             children: [(0, sm.jsx)(um.d, {
+               className: "MetaInventoryPageEmptyIcon"
+             }), (0, sm.jsx)("div", {
+               className: "MetaInventoryPageMessageText",
+               children: mm("metaInventory:empty")
```

#### 41. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L905-L951` → after: `L491-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L491-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L491-L517) · [Before (L905-L951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L905-L951)

```diff
-               className: "PlayerProfilePlayGraphWeeks",
-               "data-click-sound": "off",
-               onPointerOver: HH,
-               onPointerLeave: UH,
-               onClick: dH,
-               children: Om.map((mm => {
-                 let {
-                   start: Hm,
-                   days: Um
-                 } = mm;
-                 const dm = function(mm) {
-                   for (const Hm of mm)
-                     if (null !== Hm && 1 === new Date(Hm.day * BH.g).getUTCDate()) return Hm.day;
-                   return null
-                 }(Um);
-                 return (0, tm.jsxs)("div", {
- ... (31 more removed lines; see GitHub link above)
+               className: "MetaInventoryPageMessageNote",
+               children: mm("metaInventory:emptyDetail")
+             })]
+           }), null !== Pm && (0, sm.jsxs)("div", {
+             className: "MetaInventorySections",
+             children: [(0, sm.jsx)(Bm, {
+               title: mm("metaInventory:boosts"),
+               stacks: Nm("xpBoost"),
+               busy: Am,
+               newIds: pm,
+               onAct: fm,
+               note: null !== Pm.runningBoost && (0, sm.jsx)(Em, {
+                 boost: Pm.runningBoost
+               })
+             }), (0, sm.jsx)(Bm, {
+               title: mm("metaInventory:toGift"),
+ ... (11 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L953-L1013` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L519-L520) · [Before (L953-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L953-L1013)

```diff
-         })
-       })),
-       oH = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
- ... (45 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 43. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1015` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L522-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L522-L523) · [Before (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L1015)

```diff
- 
+   },
+   10693: (mm, xm, Qm) => {
```

#### 44. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1017-L1044` → after: `L525-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L525-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L525-L531) · [Before (L1017-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L1017-L1044)

```diff
-       const [Hm, Um] = mm.split("-").map(Number);
-       return Date.UTC(Hm, Um - 1, 1)
-     }
-     var SH = Um(1814),
-       rH = Um(5667),
-       gH = Um(1585);
-     const yH = {
-       rare: "PlayerProfileTagRare",
-       epic: "PlayerProfileTagEpic",
-       legendary: "PlayerProfileTagLegendary"
-     };
- 
-     function EH() {
-       const {
-         t: mm,
-         selectedLanguage: Hm
- ... (12 more removed lines; see GitHub link above)
+       switch (mm.kind) {
+         case "giftVoucher":
+           return `voucher:${mm.pack}`;
+         case "xpBoost":
+           return `boost:${mm.multiplier}:${mm.minutes}`;
+         case "gameGold":
+           return `gold:${mm.currency}:${mm.amount}`
```

#### 45. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1049-L1094` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L536-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L536-L540) · [Before (L1049-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L1049-L1094)

```diff
-       var Hm;
-       let {
-         profileTags: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, qm.I)(), xm = EH(), Am = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.tags.filter(uH)) && void 0 !== Hm ? Hm : [];
-       return Um && 0 !== Am.length ? (0, tm.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, tm.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: dm("homePage:profileTagsTitle")
-         }), (0, tm.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: Am.map((mm => {
-             const Hm = xm(mm);
- ... (30 more removed lines; see GitHub link above)
+       const xm = new Map;
+       for (const Xm of mm) {
+         var Qm;
+         const mm = am(Xm);
+         xm.set(mm, [...null !== (Qm = xm.get(mm)) && void 0 !== Qm ? Qm : [], Xm])
```

#### 46. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L1096-L2342` → after: `L542-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L542-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L542-L548) · [Before (L1096-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L1096-L2342)

```diff
-     };
- 
-     function OH(mm) {
-       let {
-         tag: Hm,
-         holders: Um,
-         detail: dm
-       } = mm;
-       const {
-         t: xm
-       } = (0, qm.I)(), Am = EH(), {
-         rarity: Dm,
-         descriptionKey: Bm
-       } = TH(Hm), Pm = function(mm) {
-         const {
-           t: Hm
- ... (1231 more removed lines; see GitHub link above)
+       return [...xm.entries()].map((mm => {
+         let [xm, Qm] = mm;
+         return {
+           key: xm,
+           items: [...Qm].sort(((mm, xm) => {
+             var Qm, am;
+             return (null !== (Qm = mm.expiresAt) && void 0 !== Qm ? Qm : 1 / 0) - (null !== (am = xm.expiresAt) && void 0 !== am ? am : 1 / 0) || mm.createdAt - xm.createdAt
```

#### 47. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2435-L2530` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L551) · [Before (L2435-L2530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L2435-L2530)

```diff
-       }
-     }
- 
-     function Bm(mm, Hm) {
-       for (const [Um, dm] of Hm) mm.setPlayerCosmetics(Um, dm);
-       if (null === dm.gameBridge.latest("connectedGame").websocketUrl) Am.save(mm, Hm);
-       else
-         for (const [Um, xm] of Hm) dm.gameBridge.send("updateMyCosmetic", {
-           Hx: Um,
-           Ux: xm
-         })
-     }
-   },
-   39733: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Nm,
- ... (80 more removed lines; see GitHub link above)
+       }))
```

#### 48. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2535-L2541` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L554-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L554-L555) · [Before (L2535-L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L2535-L2541)

```diff
-       b: () => dm,
-       f: () => xm,
-       i: () => Am
-     });
-     const dm = 50,
-       xm = ["gameAndTime", "gameOnly", "hidden"],
-       Am = ["shown", "hidden"]
+       e: () => Xm
+     })
```

#### 49. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L2543` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L557) · [Before (L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L2543)

```diff
-   10705: () => {}
+   10682: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L4-L239) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   39794: (mm, Hm, Um) => {
+   10691: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       e: () => Ym
+     });
+     var am = Qm(5862),
+       Xm = Qm(4893),
+       Om = Qm(6041),
+       nm = Qm(1375);
+ 
+     function gm(mm) {
+       let {
+         item: xm
+       } = mm;
+       if ("giftVoucher" === xm.kind) {
+         const mm = (0, am.b)(xm.pack);
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L6` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L241) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L6)

```diff
-       MetaInventoryTutorial: () => om
+       default: () => tQ
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L24` → after: `L243-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L243-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L243-L479) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L8-L24)

```diff
-     Um(10705);
-     var dm = Um(50),
-       xm = Um(65),
-       Am = Um(2008),
-       Dm = Um(14),
-       Bm = Um(13595),
-       Pm = Um(1471),
-       Lm = Um(1946),
-       Fm = Um(1822),
-       hm = Um(39798),
-       bm = Um(1376),
-       am = Um(7291),
-       km = Um(483),
-       Rm = Um(1321),
-       lm = Um(1336),
-       Im = Um(1814),
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(727),
+       nm = Qm(2127),
+       gm = Qm(5322),
+       Ym = Qm(5308),
+       cm = Qm(1391),
+       Km = Qm(2120),
+       ym = Qm(5326),
+       em = Qm(7980),
+       Fm = Qm(1394),
+       bm = Qm(2653),
+       Vm = Qm(715),
+       Dm = Qm(1949),
+       um = Qm(3791),
+       Pm = Qm(3834),
+ ... (221 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L27-L29` → after: `L482-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L482-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L482-L1752) · [Before (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L27-L29)

```diff
-       const mm = (0, Rm.n)();
-       if (function() {
-           const [mm, Hm] = (0, dm.useState)((() => Im.NotificationProvider.hasPopup()));
+       const mm = (0, am.useRef)(null);
+       return (0, am.useLayoutEffect)((() => {
+         const xm = mm.current;
+         if (!xm) return;
+         const Qm = () => {
+           ! function(mm) {
+             var xm;
+             mm.style.removeProperty(ax), mm.classList.remove(Xx);
+             const Qm = mm.querySelector(".PlayerProfileName"),
+               am = null === Qm || void 0 === Qm ? void 0 : Qm.querySelector(".TextFromServerEntityName"),
+               Xm = mm.querySelector(".PlayerProfileModel");
+             if (!Qm || !am || !Xm || 0 === Xm.offsetWidth || !(0, xx.b)(cm.g)) return;
+             const Om = parseFloat(getComputedStyle(Qm).fontSize),
+               nm = mm.clientWidth;
+             Qm.style.width = "max-content", Qm.style.maxWidth = "none";
+             const gm = Math.max(0, Qm.getBoundingClientRect().width - am.getBoundingClientRect().width);
+ ... (1255 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L32` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1757) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L32)

```diff
-               Hm(Im.NotificationProvider.hasPopup())
+               Qm || Om() || (xm = setTimeout(am, 100))
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L34-L101` → after: `L1759-L1760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1759-L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1759-L1760) · [Before (L34-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L34-L101)

```diff
-             return mm(), Im.NotificationProvider.subscribePopupChanges(mm)
-           }), []), mm
-         }()) return "other";
-       if (0 === mm.length) return null;
-       if ((0, lm.s)(mm)) return "hub";
-       const Hm = (0, lm.F)(mm);
-       return Hm === km.q.SETTINGS ? "settings" : Hm === km.q.SEASON_PASS && (0, Nm.F)() ? "blockPass" : "other"
-     }
-     var pm = Um(8245),
-       Mm = Um(1361);
-     const Km = {
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
-       },
-       Qm = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
- ... (52 more removed lines; see GitHub link above)
+             return am(), () => {
+               Qm = !0, clearTimeout(xm)
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L103-L113` → after: `L1762-L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1762-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1762-L1830) · [Before (L103-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L103-L113)

```diff
-             if ("settings" === mm) {
-               var Um;
-               const mm = nm(Xm, !0);
-               if (mm) return {
-                 element: mm,
-                 step: "viewProfile"
-               };
-               const Hm = null !== (Um = nm(tm, !0)) && void 0 !== Um ? Um : nm(jm, !0);
-               return Hm && {
-                 element: Hm,
-                 step: "accountTab"
+           }), [mm, Om]), Om
+         }(Vx, Cm, qm, Bx),
+         Mx = (0, uQ.g)("matchHistory"),
+         ix = (0, am.useMemo)((() => pm && !jm ? (0, Hx.c)(Wm, pm, tx, Mx) : null), [Mm, Wm, jm, tx, Mx]),
+         Wx = Ox();
+       return (0, rm.jsxs)("div", {
+         className: km()("PlayerProfile", vx, {
+           PlayerProfilePortrait: om,
+           PlayerProfileShownAtOnce: !Fx
+         }),
+         children: [Dx && (0, rm.jsx)(nm.b, {
+           meta: Dx
+         }), (0, rm.jsx)(Jm.d, {
+           effect: Px && (0, rm.jsx)(Px, {}),
+           children: Vx && !jm && !tx && Em.featureFlags.useSocialFeatures && (0, rm.jsx)("div", {
+             className: "PlayerProfileExclusionActions",
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L115-L150` → after: `L1832-L1842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1832-L1842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1832-L1842) · [Before (L115-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L115-L150)

```diff
-             }
-             const dm = nm(Zm, !0);
-             if (dm) return {
-               element: dm,
-               step: "row"
-             };
-             const xm = nm(Qm);
-             return xm && {
-               element: null !== (Hm = xm.closest("[data-pad-reticle-box]")) && void 0 !== Hm ? Hm : xm,
-               step: "opener"
-             }
-           }(Im);
-           zm((mm => null !== mm && null !== Hm && mm.element === Hm.element && mm.step === Hm.step ? mm : Hm)), mm++, null === Hm && mm >= 6 && um(!0)
-         };
-         Hm();
-         const Um = setInterval(Hm, 500);
- ... (20 more removed lines; see GitHub link above)
+             })]
+           }), (0, rm.jsx)(DQ, {
+             profile: Vx,
+             isOwnProfile: tx,
+             userContext: Wm,
+             loginMode: dx,
+             ownPrivacy: rx,
+             friendsFeed: ox,
+             ownAchievementsPlayer: ex,
+             refetchProfile: Zx,
+             matchHistorySource: ix
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L180` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1848) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L180)

```diff
-   39798: (mm, Hm, Um) => {
+   10961: (mm, xm, Qm) => {
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L182-L183` → after: `L1850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1850) · [Before (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L182-L183)

```diff
-       d: () => qm,
-       f: () => Km,
+       e: () => Fm,
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L185` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1852) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L185)

```diff
-       i: () => km
+       j: () => bm
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L187-L208` → after: `L1854-L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1854-L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1854-L1864) · [Before (L187-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L187-L208)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
-       Dm = Um(65),
-       Bm = Um(1824),
-       Pm = Um(1946),
-       Lm = Um(1822),
-       Fm = Um(1559),
-       hm = Um(1471),
-       bm = Um(39801),
-       am = Um(1361);
- 
-     function km(mm) {
-       const [Hm, Um] = (0, Am.useState)((() => (0, bm.n)(mm)));
-       return (0, Am.useEffect)((() => (Um((0, bm.n)(mm)), (0, bm.J)((() => {
-         Um((0, bm.n)(mm))
- ... (6 more removed lines; see GitHub link above)
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(10940),
+       Om = Qm(1469),
+       nm = Qm(1805),
+       gm = Qm(1969),
+       Ym = Qm(1934),
+       cm = Qm(1835),
+       Km = Qm(10926),
+       ym = Qm(10923),
+       em = Qm(1375);
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L212-L214` → after: `L1868-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1868-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1868-L1871) · [Before (L212-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L212-L214)

```diff
-         tutorial: Hm,
-         step: Um,
-         enabled: dm = !0
+         clips: xm,
+         saver: Qm,
+         goTo: nm,
+         openFullList: Ym
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L216-L223` → after: `L1873-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1873-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1873-L1898) · [Before (L216-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L216-L223)

```diff
-       const xm = km(Hm);
-       return dm && xm === Um
-     }
- 
-     function Im(mm, Hm) {
-       const Um = (0, bm.p)(mm),
-         dm = Um.indexOf(Hm);
-       return !Um.slice(dm + 1).some((Hm => (0, bm.w)(mm, Hm)))
+       const {
+         t: cm
+       } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
+       if (0 === Fm.length) return null;
+       const Dm = Fm.length > Xm.d && !Km;
+       return (0, em.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, em.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: cm("matchHistory:savedMatches")
+         }), (0, em.jsx)(Vm, {
+           clips: Dm ? Fm.slice(0, Xm.d) : Fm,
+           saver: Qm,
+           goTo: nm
+         }), Dm && (0, em.jsx)("button", {
+           type: "button",
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L226-L241` → after: `L1901-L1905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1901-L1905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1901-L1905) · [Before (L226-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L226-L241)

```diff
-     function Nm(mm, Hm, Um, dm) {
-       let {
-         tutorial: xm,
-         step: Am,
-         waitForClick: Dm = !1,
-         onPrevious: Bm
-       } = mm;
-       const Pm = Hm && (0, bm.s)(xm, Am),
-         Lm = Hm && !Im(xm, Am),
-         hm = Dm ? dm : Um;
-       let am = null;
-       Pm ? am = () => {
-         null === Bm || void 0 === Bm || Bm(), (0, bm.r)(xm, Am)
-       } : Lm && (am = () => {
-         (0, bm.j)(xm)
-       }), (0, Fm.v)("popup", null !== hm && void 0 !== hm ? hm : Um, am, Hm && null !== hm, null, Pm ? void 0 : "controller:menusSkipTutorial")
+     function bm(mm) {
+       const {
+         removed: xm
+       } = (0, Km.o)();
+       return mm.filter((mm => !xm.has(mm.key)))
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L246-L250` → after: `L1910-L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1910-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1910-L1912) · [Before (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L246-L250)

```diff
-         tutorial: Hm,
-         step: Um,
-         text: dm,
-         waitForClick: xm = !1,
-         onPrevious: Am
+         clips: xm,
+         saver: Qm,
+         goTo: Xm
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L253-L281` → after: `L1915-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1915-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1915-L1989) · [Before (L253-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L253-L281)

```diff
-         t: Dm
-       } = (0, hm.I)(), Bm = Im(Hm, Um);
-       return (0, am.jsxs)(am.Fragment, {
-         children: [(0, am.jsx)("div", {
-           className: "TutorialStepText",
-           children: dm
-         }), (0, am.jsxs)("div", {
-           className: "TutorialStepButtons",
-           children: [(0, bm.s)(Hm, Um) && (0, am.jsx)(Pm.e, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               null === Am || void 0 === Am || Am(), (0, bm.r)(Hm, Um)
-             },
-             children: Dm("tutorial:back")
-           }), !xm && (0, am.jsx)(Pm.d, {
-             className: "TutorialStepButton",
- ... (13 more removed lines; see GitHub link above)
+         t: Fm,
+         selectedLanguage: bm
+       } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
+       return (0, em.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: xm.map((mm => {
+           const xm = (0, ym.u)(mm.game);
+           return (0, em.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, em.jsxs)("button", {
+               type: "button",
+               className: "MatchHistoryRow Result-none",
+               onClick: () => {
+                 Xm((0, ym.E)(mm.key, mm.game))
+               },
+               ...(0, gm.getAnalyticsClickAttributes)({
+ ... (59 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L284` → after: `L1992-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1992-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L1992-L2034) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L284)

```diff
-     const pm = 6;
+   },
+   39457: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7764),
+       nm = Qm(1469),
+       gm = Qm(1835),
+       Ym = Qm(1934),
+       cm = Qm(1994),
+       Km = Qm(1805),
+       ym = Qm(5247),
+       em = Qm(1523),
+       Fm = Qm(1375);
+ ... (27 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L288-L289` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2038) · [Before (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L288-L289)

```diff
-         rect: Hm,
-         margin: Um
+         platform: xm
```

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L291-L327` → after: `L2040-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2040-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2040-L2049) · [Before (L291-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L291-L327)

```diff
-       const dm = Math.max(0, Hm.top - Um),
-         xm = Hm.bottom + Um,
-         Am = Math.max(0, Hm.left - Um),
-         Dm = Hm.right + Um;
-       return (0, am.jsxs)(am.Fragment, {
-         children: [(0, am.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: dm
-           }
-         }), (0, am.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (21 more removed lines; see GitHub link above)
+       const Qm = "youtube" === xm;
+       return (0, Fm.jsxs)("span", {
+         className: Xm()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: Qm
+         }),
+         children: [Qm && (0, Fm.jsx)(ym.d, {
+           variant: "white"
+         }), !Qm && (0, Fm.jsx)(gm.d, {
+           name: bm[xm].icon,
+           kit: "brands"
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L334-L340` → after: `L2056-L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2056-L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2056-L2060) · [Before (L334-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L334-L340)

```diff
-         target: Hm,
-         placement: Um,
-         boxRef: dm,
-         className: Pm,
-         spotlight: Fm = !0,
-         spotlightMargin: hm = pm,
-         children: bm
+         platform: xm,
+         link: Qm,
+         editable: am,
+         userContext: Xm,
+         onLinksUpdated: ym
```

#### 22. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L343-L370` → after: `L2063-L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2063-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2063-L2090) · [Before (L343-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L343-L370)

```diff
-         getArrowProps: km,
-         getTooltipProps: Rm,
-         setTooltipRef: lm,
-         setTriggerRef: Im,
-         update: Nm
-       } = (0, Bm.d)({
-         placement: Um,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, hm]
-       });
-       (0, Am.useLayoutEffect)((() => {
-         Im(Hm)
-       }), [Hm, Im]);
- ... (12 more removed lines; see GitHub link above)
+         t: Dm
+       } = (0, nm.A)(), um = bm[xm];
+       if (!Qm && !am) return null;
+ 
+       function Pm() {
+         var mm;
+         if (!Xm || !ym) return;
+         Km.NotificationProvider.showInputPopup({
+           title: "homePage:profileSocialLinkEditTitle",
+           textOpts: {
+             title: {
+               platform: um.name
+             }
+           },
+           prefixText: Om.s[xm],
+           placeholderText: "playBloxd",
+ ... (12 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L389-L404` → after: `L2093-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2093-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2093-L2135) · [Before (L389-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L389-L404)

```diff
-       }), [Hm, Fm]);
-       const Km = (0, Am.useCallback)((mm => {
-         lm(mm), dm && (dm.current = mm)
-       }), [lm, dm]);
-       return (0, Dm.createPortal)((0, am.jsxs)(am.Fragment, {
-         children: [sm && (0, am.jsx)(Mm, {
-           rect: sm,
-           margin: hm
-         }), (0, am.jsxs)("div", {
-           ref: Km,
-           ...Rm({
-             className: xm()("tooltip-container SmallTextLight TutorialStep", Pm)
-           }),
-           children: [bm, (0, am.jsx)("div", {
-             ...km({
-               className: "tooltip-arrow"
+       }
+       if (Qm) {
+         const mm = `@${Qm.handle}`;
+         return (0, Fm.jsxs)(em.e, {
+           as: "a",
+           level: 3,
+           interactive: !0,
+           className: "PlayerProfileSocialLink",
+           style: {
+             "--boxBackground": um.color
+           },
+           href: Qm.profileUrl,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: [(0, Fm.jsxs)("div", {
+             className: "PlayerProfileSocialLinkMain",
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L407-L431` → after: `L2138-L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2138-L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2138-L2169) · [Before (L407-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L407-L431)

```diff
-         })]
-       }), (0, Lm.i)())
-     }
-     const Qm = (0, Am.forwardRef)((function(mm, Hm) {
-       let {
-         placement: Um = "right",
-         children: dm,
-         ...xm
-       } = mm;
-       const Dm = lm(xm),
-         Bm = (0, Am.useRef)(null),
-         Pm = (0, Am.useRef)(null);
-       Nm(xm, Dm, Bm, Pm);
-       const [Lm, Fm] = (0, Am.useState)(null), hm = dm.ref, bm = (0, Am.useCallback)((mm => {
-         Pm.current = mm, Fm(mm), Rm(Hm, mm), Rm(hm, mm)
-       }), [Hm, hm]);
- ... (9 more removed lines; see GitHub link above)
+         })
+       }
+       return (0, Fm.jsxs)(em.e, {
+         as: "button",
+         level: 3,
+         interactive: !0,
+         type: "button",
+         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
+         style: {
+           "--boxBackground": um.color
+         },
+         ...(0, Ym.ib)(),
+         onClick: () => {
+           Pm()
+         },
+         children: [(0, Fm.jsx)(Vm, {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L435` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2173) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L435)

```diff
-     }));
+     }
```

#### 26. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L438-L441` → after: `L2176-L2186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2176-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2176-L2186) · [Before (L438-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L438-L441)

```diff
-       const Hm = lm(mm),
-         Um = (0, Am.useRef)(null);
-       return Nm(mm, Hm, Um, null), Hm ? (0, Dm.createPortal)((0, am.jsx)("div", {
-         className: "TutorialCentreBackdrop",
+       let {
+         socialLinks: xm,
+         editable: Qm = !1,
+         userContext: am,
+         onLinksUpdated: Xm
+       } = mm;
+       if (!Qm && 0 === xm.length) return null;
+       const nm = new Map(xm.map((mm => [mm.platform, mm]))),
+         gm = Qm ? Om.r : xm.map((mm => mm.platform));
+       return (0, Fm.jsx)("div", {
+         className: "PlayerProfileSocialLinks",
```

#### 27. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L443-L447` → after: `L2188-L2195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2188-L2195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2188-L2195) · [Before (L443-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L443-L447)

```diff
-           ref: Um,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, am.jsx)(sm, {
-             ...mm
-           })
+           className: "PlayerProfileSocialLinksList",
+           children: gm.map((mm => (0, Fm.jsx)(Dm, {
+             platform: mm,
+             link: nm.get(mm),
+             editable: Qm,
+             userContext: am,
+             onLinksUpdated: Xm
+           }, mm)))
```

#### 28. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L449` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2197) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L449)

```diff
-       }), (0, Lm.i)()) : null
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L452-L524` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2200) · [Before (L452-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L452-L524)

```diff
-   13595: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => am,
-       e: () => bm,
-       g: () => xm.m,
-       i: () => xm.o,
-       m: () => xm.s,
-       n: () => xm.v
-     });
-     var dm = Um(3326),
-       xm = Um(1559);
-     const Am = mm => {
-         const Hm = [];
-         let Um = mm;
-         for (; Um && Um !== document.body;) {
-           const mm = getComputedStyle(Um).zIndex;
- ... (57 more removed lines; see GitHub link above)
+   10801: (mm, xm, Qm) => {
```

#### 30. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L526-L539` → after: `L2202-L2204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2202-L2204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2202-L2204) · [Before (L526-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L526-L539)

```diff
-       A: () => Jm,
-       B: () => um,
-       D: () => Tm,
-       G: () => zm,
-       J: () => em,
-       d: () => Pm,
-       e: () => jm,
-       h: () => Bm,
-       j: () => om,
-       n: () => Xm,
-       p: () => Km,
-       r: () => nm,
-       s: () => Cm,
-       w: () => cm
+       b: () => nm,
+       c: () => gm,
+       f: () => cm
```

#### 31. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L541-L566` → after: `L2206-L2208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2206-L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2206-L2208) · [Before (L541-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L541-L566)

```diff
-     var dm = Um(25);
-     const xm = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       Am = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       Dm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       Bm = Am.filter((mm => "docsButton" !== mm)),
-       Pm = Dm.filter((mm => "aiHelperButton" !== mm)),
-       Lm = "codeEditorTutorials",
-       Fm = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       hm = {
-         welcome: "welcomeComplete",
- ... (10 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1994),
+       Om = Qm(10803);
```

#### 32. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L569-L571` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2211) · [Before (L569-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L569-L571)

```diff
-       Nm.forEach((mm => {
-         mm()
-       }))
+       return Qm.e(188).then((() => Qm(44290)))
```

#### 33. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L574-L586` → after: `L2215-L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2215-L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2215-L2216) · [Before (L574-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L574-L586)

```diff
-     function pm() {
-       if (!bm) {
-         const mm = dm.f.getItem(Lm);
-         bm = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof mm && null !== mm ? mm : {}
-         }
-       }
-       return bm
+     function Ym(mm, xm, Qm) {
+       return Xm.b.setFriendsFeedPrivacy(mm, xm, Qm)
```

#### 34. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L589-L594` → after: `L2219-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2219-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2219-L2277) · [Before (L589-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L589-L594)

```diff
-     function Mm(mm) {
-       const Hm = pm();
-       Hm[mm] || (bm = {
-         ...Hm,
-         [mm]: !0
-       }, dm.f.setItem(Lm, bm))
+     function cm(mm, xm) {
+       var Qm;
+       const [cm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), Fm = (0, am.useRef)({
+         userContext: mm,
+         target: xm
+       });
+       Fm.current = {
+         userContext: mm,
+         target: xm
+       };
+       const bm = (0, am.useRef)(0),
+         Vm = (0, am.useCallback)(((mm, xm) => {
+           const Qm = () => Fm.current.userContext === mm && Fm.current.target === xm;
+           if (!Qm()) return Promise.resolve(!1);
+           const am = ++bm.current;
+           return em(null), Xm.b.getFriendsFeed(mm, xm === gm ? null : xm).then((Xm => {
+ ... (43 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L597-L598` → after: `L2287-L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2287-L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2287-L2291) · [Before (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L597-L598)

```diff
-     function Km(mm) {
-       return "docsOverview" === mm ? Am : "aiHelperOverview" === mm ? Dm : am ? xm[am] : []
+     function Om(mm, xm, Qm) {
+       const am = {
+         ...mm
+       };
+       return am[xm] = Qm, am
```

#### 36. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L601-L602` → after: `L2294-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2294-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2294-L2356) · [Before (L601-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L601-L602)

```diff
-     function Qm(mm) {
-       return ("worldCodeButton" !== mm || !pm().worldCodeIntroShown) && !Im.has(mm)
+     function nm(mm, xm, Qm, nm, gm) {
+       const [Ym, cm] = (0, am.useState)(null), [Km, ym] = (0, am.useState)(xm);
+       Km !== xm && (ym(xm), cm(null));
+       const em = (0, am.useRef)({}),
+         Fm = (0, am.useRef)(0),
+         bm = (0, am.useRef)(null),
+         Vm = (0, am.useRef)({}),
+         Dm = (0, am.useRef)(!0);
+       (0, am.useEffect)((() => (Dm.current = !0, () => {
+         Dm.current = !1
+       })), []);
+       const um = (0, am.useCallback)(((mm, xm, Qm) => {
+           cm((am => {
+             const Xm = (null === am || void 0 === am ? void 0 : am.userContext) === mm ? am.bySection : {};
+             return {
+               userContext: mm,
+ ... (47 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L605-L607` → after: `L2428-L2435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2428-L2435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2428-L2435) · [Before (L605-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L605-L607)

```diff
-     function qm(mm) {
-       var Hm;
-       return (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm ? lm.stepsDone : km
+     function nm() {
+       const mm = Om.sendCount;
+       return {
+         whenSaved: async () => {
+           const xm = await Om.whenSaved();
+           return Om.failedSince(mm) ? "failed" : xm ? "saved" : "unsaved"
+         }
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L611-L621` → after: `L2439-L2445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2439-L2445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2439-L2445) · [Before (L611-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L611-L621)

```diff
-       if (! function(mm) {
-           return lm ? lm.name === mm : "welcome" === mm
-         }(mm) || !Qm(Hm) || qm(mm).has(Hm)) return !1;
-       if (lm) return !0;
-       const Um = Fm[Hm];
-       return Um ? !pm()[Um] || Rm.has(Hm) : !pm()[hm[mm]]
-     }
- 
-     function Xm(mm) {
-       var Hm;
-       return null !== (Hm = Km(mm).find((Hm => cm(mm, Hm)))) && void 0 !== Hm ? Hm : null
+       for (const [Qm, am] of xm) mm.setPlayerCosmetics(Qm, am);
+       if (null === am.gameBridge.latest("connectedGame").websocketUrl) Om.save(mm, xm);
+       else
+         for (const [Qm, Xm] of xm) am.gameBridge.send("updateMyCosmetic", {
+           CQ: Qm,
+           RQ: Xm
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L625-L626` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2468) · [Before (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L625-L626)

```diff
-       var Hm;
-       Mm(hm[mm]), (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm && (lm = null)
+       return Ym[mm]
```

#### 40. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L630-L634` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2472) · [Before (L630-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L630-L634)

```diff
-       const Hm = (lm ? [lm.name] : ["welcome", "docsOverview"]).find((Hm => Xm(Hm) === mm));
-       if (!Hm) return;
-       qm(Hm).add(mm);
-       const Um = Fm[mm];
-       Um && (Mm(Um), lm || Rm.add(mm)), null === Xm(Hm) && tm(Hm), sm()
+       return (0, gm.d)(mm) ? "outdated" : mm instanceof am.d ? 429 === mm.httpCode ? "busy" : "server" : "offline"
```

#### 41. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L637-L651` → after: `L2475-L2481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2475-L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2475-L2481) · [Before (L637-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L637-L651)

```diff
-     function Zm(mm, Hm) {
-       const Um = Km(mm),
-         dm = qm(mm);
-       for (let xm = Um.indexOf(Hm) - 1; xm >= 0; xm--)
-         if (dm.has(Um[xm]) && Qm(Um[xm])) return Um[xm];
-       return null
-     }
- 
-     function Cm(mm, Hm) {
-       return null !== Zm(mm, Hm)
-     }
- 
-     function nm(mm, Hm) {
-       const Um = Zm(mm, Hm);
-       Um && (qm(mm).delete(Um), sm())
+     function ym(mm, xm, Qm) {
+       return (0, nm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}${xm}`, Qm, {
+         retries: 3
+       }, mm.getMetricsCookies()).catch((mm => (console.error("Bad response from the server when trying to change name:", xm, mm), {
+         outcome: "failed",
+         failure: Km(mm)
+       })))
```

#### 42. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L655-L658` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2485) · [Before (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L655-L658)

```diff
-       tm(mm), "welcome" === mm && Km("welcome").forEach((mm => {
-         const Hm = Fm[mm];
-         Hm && Mm(Hm)
-       })), sm()
+       return "outcome" in mm && "failed" === mm.outcome
```

#### 43. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L662-L665` → after: `L2489-L2492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2489-L2492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2489-L2492) · [Before (L662-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L662-L665)

```diff
-       lm = {
-         name: mm,
-         stepsDone: new Set
-       }, sm()
+       return console.error("Error when trying to get with new name from DB", mm), {
+         outcome: "refused",
+         message: mm
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L667-L669` → after: `L2494-L2499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2494-L2499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2494-L2499) · [Before (L667-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L667-L669)

```diff
- 
-     function Jm() {
-       (lm || 0 !== km.size || 0 !== Rm.size) && (lm = null, km.clear(), Rm.clear(), sm())
+     async function bm(mm) {
+       const xm = await ym(mm, "/index/name/random", {});
+       return em(xm) ? xm : "err" in xm ? Fm(xm.err) : (mm.setPlayerName(xm.name), {
+         outcome: "changed",
+         name: xm.name
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L671-L674` → after: `L2501-L2510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2501-L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2501-L2510) · [Before (L671-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L671-L674)

```diff
- 
-     function um(mm, Hm) {
-       const Um = Hm ? mm : am === mm ? null : am;
-       Um !== am && (am = Um, sm())
+     async function Vm(mm, xm) {
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+       return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
+         outcome: "taken"
+       } : (mm.setPlayerName(xm), {
+         outcome: "changed",
+         name: xm
+       })
```

#### 46. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L678` → after: `L2514-L2517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2514-L2517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2514-L2517) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L678)

```diff
-       Im.has(mm) === Hm && (Hm ? Im.delete(mm) : Im.add(mm), sm())
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
```

#### 47. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L680-L683` → after: `L2519-L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2519-L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2519-L2529) · [Before (L680-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L680-L683)

```diff
- 
-     function em(mm) {
-       return Nm.add(mm), () => {
-         Nm.delete(mm)
+     const um = [1, 2, 3, 4];
+     async function Pm(mm, xm) {
+       const Qm = await Vm(mm, xm);
+       if ("taken" !== Qm.outcome) return Qm;
+       for (const am of um) {
+         const Qm = Dm(xm, am),
+           Xm = await Vm(mm, Qm);
+         if ("taken" !== Xm.outcome) return Xm
+       }
+       return {
+         outcome: "taken"
```

#### 48. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L687` → after: `L2533-L2543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2533-L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/183.js#L2533-L2543) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/183.js#L687)

```diff
-   10705: () => {}
+   10793: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       e: () => Xm,
+       h: () => Om
+     });
+     const am = 50,
+       Xm = ["gameAndTime", "gameOnly", "hidden"],
+       Om = ["shown", "hidden"]
+   },
+   10682: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   10771: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Im
+   39501: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       MetaInventoryTutorial: () => hm
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L22` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L8-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L8-L72) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L8-L22)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
-       Dm = Um(2838),
-       Bm = Um(144),
-       Pm = Um(2036),
-       Lm = Um(10725),
-       Fm = Um(1471),
-       hm = Um(1814),
-       bm = Um(1997),
-       am = Um(8672),
-       km = Um(1946),
-       Rm = Um(10775),
-       lm = Um(1361);
-     const Im = (0, Am.memo)((function(mm) {
+     Qm(10682);
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(2014),
+       nm = Qm(16),
+       gm = Qm(13495),
+       Ym = Qm(1469),
+       cm = Qm(1934),
+       Km = Qm(1809),
+       ym = Qm(39508),
+       em = Qm(1394),
+       Fm = Qm(7333),
+       bm = Qm(454),
+       Vm = Qm(1351),
+       Dm = Qm(1361),
+       um = Qm(1805),
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L30-L80` → after: `L75-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L75-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L75-L132) · [Before (L30-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L30-L80)

```diff
-         t: Nm,
-         selectedLanguage: sm
-       } = (0, Fm.I)(), [pm, Mm] = (0, Am.useState)(!1), [Km, Qm] = (0, Am.useState)(null), {
-         delegationId: qm,
-         game: cm,
-         membershipName: Xm,
-         cores: tm,
-         lockedUntil: jm,
-         unlocked: Zm
-       } = Um, Cm = null !== (Hm = null === cm || void 0 === cm ? void 0 : cm.name) && void 0 !== Hm ? Hm : Nm("memberCores:unavailableGame"), nm = (0, Dm.N)(tm), om = Zm || Date.now() >= jm, zm = mm => Nm("memberCores:lockedUntil", {
-         date: (0, Rm.e)(sm.code, "memberCores:lockedUntil", mm)
-       });
-       let Jm = null;
-       null !== dm ? Jm = Nm("memberCores:endsOn", {
-         date: (0, Rm.e)(sm.code, "memberCores:endsOn", dm)
-       }) : om || (Jm = zm(jm));
- ... (35 more removed lines; see GitHub link above)
+         t: xm
+       } = (0, Ym.A)(), {
+         userContext: Qm
+       } = (0, em.d)(), bm = (0, Pm.x)(Qm), {
+         pathname: Vm
+       } = (0, Om.s)(), {
+         gameState: Dm
+       } = (0, nm.s)(["gameState"]), um = tm(), [hm, Um] = (0, am.useState)(null), [Nm, wm] = (0, am.useState)(!1), Im = (0, am.useRef)(null), [Em, Bm] = (0, am.useState)(Gm), pm = null !== (mm = null === bm || void 0 === bm ? void 0 : bm.items[bm.items.length - 1]) && void 0 !==  … [truncated]
+       (0, am.useEffect)((() => {
+         if (Um(null), wm(!1), !lm) return;
+         let mm = 0;
+         const xm = () => {
+           const xm = function(mm) {
+             var xm;
+             if ("blockPass" === mm) {
+               const mm = fm(Sm, !0);
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L82-L113` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L134-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L134-L149) · [Before (L82-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L82-L113)

```diff
-       };
-       return (0, lm.jsxs)("div", {
-         className: xm()("MemberCoreDelegation", {
-           MemberCoreDelegationCompact: Im
-         }),
-         children: [!Im && null !== cm && (0, lm.jsx)(bm.LinkPreserveSearch, {
-           "aria-label": cm.name,
-           to: (0, Pm.z)((0, Bm.x)(cm.schematicId), null === cm.urlId ? null : {
-             urlId: cm.urlId,
-             name: cm.name
-           }),
-           children: (0, lm.jsx)("div", {
-             className: "MemberCoreDelegationImage",
-             children: (0, lm.jsx)(am.c, {
-               game: cm
-             })
- ... (16 more removed lines; see GitHub link above)
+       }), [lm, um, Vm]);
+       const Mm = lm && null !== pm && (null !== hm || null === hm && Nm && null === um),
+         im = null === hm || "row" === hm.step,
+         Wm = im ? () => {
+           (0, Pm.j)(Qm, !0)
+         } : () => {
+           Gm = !0, Bm(!0)
+         },
+         jm = null !== hm && "blockPassExit" === hm.step;
+       if ((0, gm.o)("popup", Im, Wm, Mm && !jm), !Mm) return null;
+       let qm;
+       qm = null === hm ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialWhere")}` : "opener" === hm.step ? `${xm(Zm[pm.kind])} ${xm("metaInventory:tutorialOpener")}` : "blockPassExit" === hm.step ? `${xm(Zm.xpBoost)} ${xm("metaInventory:tutorialOpener")}` : "hubSettings" === hm. … [truncated]
+       const zm = (0, Am.jsxs)(Am.Fragment, {
+         children: [(0, Am.jsxs)("div", {
+           className: "TutorialStepText MetaInventoryTutorialText",
+           children: [null !== hm && (0, Am.jsx)(Fm.d, {}), (0, Am.jsx)("span", {
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L116-L126` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L152-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L152-L159) · [Before (L116-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L116-L126)

```diff
-         }), (0, lm.jsxs)("div", {
-           className: "MemberCoreDelegationActions",
-           children: [om && (0, lm.jsx)(km.N, {
-             className: "MemberCoreDelegationButton",
-             loading: pm,
-             padDestructive: !0,
-             onClick: () => {
-               um()
-             },
-             children: Nm("memberCores:end")
-           }), !1]
+         }), (0, Am.jsx)("div", {
+           className: "TutorialStepButtons",
+           children: (0, Am.jsx)(cm.g, {
+             className: "TutorialStepButton",
+             padDefaultFocus: !0,
+             onClick: Wm,
+             children: xm(im ? "tutorial:done" : "metaInventory:later")
+           })
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L129` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L178) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L129)

```diff
-     }))
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L131` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L180) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L131)

```diff
-   10786: (mm, Hm, Um) => {
+   39508: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L133-L135` → after: `L182-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L182-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L182-L185) · [Before (L133-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L133-L135)

```diff
-       c: () => Nm,
-       e: () => pm,
-       h: () => Im
+       d: () => om,
+       f: () => Zm,
+       i: () => km,
+       m: () => bm
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L137` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L187) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L137)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L139-L150` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L189-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L189-L204) · [Before (L139-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L139-L150)

```diff
-       Am = Um(50),
-       Dm = Um(2838),
-       Bm = Um(5790),
-       Pm = Um(10733),
-       Lm = Um(1471),
-       Fm = Um(5708),
-       hm = Um(5738),
-       bm = Um(4911),
-       am = Um(6017),
-       km = Um(1946),
-       Rm = Um(6020),
-       lm = Um(1361);
+       Om = Qm(54),
+       nm = Qm(63),
+       gm = Qm(1811),
+       Ym = Qm(1934),
+       cm = Qm(1809),
+       Km = Qm(1541),
+       ym = Qm(1469),
+       em = Qm(39515),
+       Fm = Qm(1375);
+ 
+     function bm(mm) {
+       const [xm, Qm] = (0, Om.useState)((() => (0, em.q)(mm)));
+       return (0, Om.useEffect)((() => (Qm((0, em.q)(mm)), (0, em.H)((() => {
+         Qm((0, em.q)(mm))
+       })))), [mm]), xm
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L153-L155` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L207) · [Before (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L153-L155)

```diff
-       var Um, dm, xm;
-       let Am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return null === mm ? null : null !== (Um = null !== (dm = null !== (xm = mm.find((mm => mm.cores === Hm))) && void 0 !== xm ? xm : (0, Pm.r)(mm, Am)) && void 0 !== dm ? dm : mm.at(-1)) && void 0 !== Um ? Um : null
+       "function" === typeof mm ? mm(xm) : mm && (mm.current = xm)
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L161-L172` → after: `L212-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L212-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L212-L214) · [Before (L161-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L161-L172)

```diff
-         plans: Um,
-         loadingLevels: dm = Dm.H,
-         actionLabel: xm,
-         busy: Pm,
-         paymentPending: bm = !1,
-         notice: Nm,
-         closed: pm = !1,
-         analyticsClick: Mm,
-         quiet: Km = !1,
-         startOnCores: Qm = 0,
-         Mk: qm,
-         onChoose: cm
+         tutorial: xm,
+         step: Qm,
+         enabled: am = !0
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L174-L225` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L216-L217) · [Before (L174-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L174-L225)

```diff
-       const {
-         t: Xm
-       } = (0, Lm.I)(), tm = Km ? km.d : km.h, [jm, Zm] = (0, Am.useState)(null), Cm = void 0 === qm ? jm : qm.cores, nm = Im(Um, Cm, Qm), om = null === nm ? "\u2026" : (0, Bm.e)(Xm, nm.pkg, "short"), zm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.map((mm => ({
-         cores: mm.cores,
-         pkg: mm.pkg
-       })))) && void 0 !== Hm ? Hm : dm.map((mm => ({
-         cores: mm,
-         pkg: null
-       })));
-       return (0, lm.jsxs)(lm.Fragment, {
-         children: [(0, lm.jsx)("div", {
-           className: "MemberCorePlans",
-           children: zm.map((mm => {
-             let {
-               cores: Hm,
-               pkg: dm
- ... (36 more removed lines; see GitHub link above)
+       const Xm = bm(xm);
+       return am && Xm === Qm
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L266-L279` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L220-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L220-L223) · [Before (L266-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L266-L279)

```diff
-     function pm(mm) {
-       let {
-         retry: Hm
-       } = mm;
-       return (0, lm.jsx)("section", {
-         className: "MemberCoresSection",
-         children: (0, lm.jsx)(hm.d, {
-           messageKey: "memberCores:plansLoadFailed",
-           retry: Hm,
-           unwrapped: !0,
-           noticeClassName: "MemberCoresError",
-           buttonClassName: "MemberCoresButton MemberCorePlansRetry"
-         })
-       })
+     function um(mm, xm) {
+       const Qm = (0, em.s)(mm),
+         am = Qm.indexOf(xm);
+       return !Qm.slice(am + 1).some((xm => (0, em.z)(mm, xm)))
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L295` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L226) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L295)

```diff
-     function hm(mm) {
+     function Pm(mm, xm, Qm, am) {
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L297-L301` → after: `L228-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L228-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L228-L231) · [Before (L297-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L297-L301)

```diff
-         upgrading: Hm,
-         quiet: Um = !1,
-         Mk: hm,
-         startOnCores: bm = 0,
-         saysWhyClosed: am = !0
+         tutorial: Xm,
+         step: Om,
+         waitForClick: nm = !1,
+         onPrevious: gm
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L303-L351` → after: `L233-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L233-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L233-L241) · [Before (L303-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L303-L351)

```diff
-       const {
-         t: km
-       } = (0, Pm.I)(), {
-         plans: Rm,
-         loadFailed: lm,
-         retry: Im,
-         purchaseUnderWay: Nm,
-         subscribeHeld: sm,
-         notice: pm,
-         changePlan: Mm
-       } = (0, Bm.c)(Dm.e), Km = null === Rm ? null : (0, xm.h)(Rm, Hm.levels), Qm = Hm.subscription.actions.planChangedToday;
-       return lm ? (0, Fm.jsx)(Lm.e, {
-         retry: Im
-       }) : 0 === (null === Km || void 0 === Km ? void 0 : Km.length) ? null : (0, Fm.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [(0, Fm.jsx)("h2", {
- ... (33 more removed lines; see GitHub link above)
+       const Ym = xm && (0, em.y)(Xm, Om),
+         cm = xm && !um(Xm, Om),
+         ym = nm ? am : Qm;
+       let Fm = null;
+       Ym ? Fm = () => {
+         null === gm || void 0 === gm || gm(), (0, em.w)(Xm, Om)
+       } : cm && (Fm = () => {
+         (0, em.m)(Xm)
+       }), (0, Km.w)("popup", null !== ym && void 0 !== ym ? ym : Qm, Fm, xm && null !== ym, null, Ym ? void 0 : "controller:menusSkipTutorial")
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L364-L365` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L246-L250) · [Before (L364-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L364-L365)

```diff
-         mine: Hm,
-         amountClassName: Um
+         tutorial: xm,
+         step: Qm,
+         text: am,
+         waitForClick: Xm = !1,
+         onPrevious: Om
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L369` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L254) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L369)

```diff
-       } = (0, dm.I)();
+       } = (0, ym.A)(), gm = um(xm, Qm);
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L371-L375` → after: `L256-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L256-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L256-L280) · [Before (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L371-L375)

```diff
-         children: [(0, Am.jsx)(xm.b, {
-           amount: Hm.freeCores,
-           className: Um
-         }), Dm(1 === Hm.ownedCores ? "memberCores:freeOf_one" : "memberCores:freeOf_other", {
-           owned: String(Hm.ownedCores)
+         children: [(0, Fm.jsx)("div", {
+           className: "TutorialStepText",
+           children: am
+         }), (0, Fm.jsxs)("div", {
+           className: "TutorialStepButtons",
+           children: [(0, em.y)(xm, Qm) && (0, Fm.jsx)(Ym.g, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               null === Om || void 0 === Om || Om(), (0, em.w)(xm, Qm)
+             },
+             children: nm("tutorial:back")
+           }), !Xm && (0, Fm.jsx)(Ym.f, {
+             className: "TutorialStepButton",
+             onClick: () => {
+               (0, em.f)(Qm)
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L379-L414` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L284) · [Before (L379-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L379-L414)

```diff
-   },
-   10747: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => hm
-     });
-     var dm = Um(2838),
-       xm = Um(2803),
-       Am = Um(1471),
-       Dm = Um(5826),
-       Bm = Um(1361);
-     const Pm = {
-         keepsUntil: "memberCores:cancelKeepsUntil",
-         endsNow: "memberCores:cancelEndsNow"
-       },
-       Lm = {
-         appStore: {
- ... (20 more removed lines; see GitHub link above)
+     const Jm = 6;
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L418-L419` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L288-L289) · [Before (L418-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L418-L419)

```diff
-         management: Hm,
-         backsMemberships: Um
+         rect: xm,
+         margin: Qm
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L421-L428` → after: `L291-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L291-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L291-L328) · [Before (L421-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L421-L428)

```diff
-       const {
-         t: dm
-       } = (0, Am.I)();
-       return (0, Bm.jsx)(Dm.f, {
-         management: Hm,
-         name: dm("memberCores:planName"),
-         cancelSubtitleKeys: Um ? Pm : void 0,
-         storePageKeys: Fm(Hm)
+       const am = Math.max(0, xm.top - Qm),
+         Xm = xm.bottom + Qm,
+         Om = Math.max(0, xm.left - Qm),
+         nm = xm.right + Qm;
+       return (0, Fm.jsxs)(Fm.Fragment, {
+         children: [(0, Fm.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: am
+           }
+         }), (0, Fm.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L438-L461` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L332) · [Before (L438-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L438-L461)

```diff
-     function xm(mm, Hm, Um) {
-       return (0, dm.h)(mm, Hm, function(mm) {
-         return 6e4 * Math.ceil(mm / 6e4)
-       }(Um), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10756: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => km
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(50),
- ... (8 more removed lines; see GitHub link above)
+     function Zm(mm) {
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L463-L468` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L334-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L334-L340) · [Before (L463-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L463-L468)

```diff
-         entry: {
-           game: Hm
-         },
-         lit: Um,
-         analyticsValue: dm,
-         onClick: am
+         target: xm,
+         placement: Qm,
+         boxRef: am,
+         className: Ym,
+         spotlight: Km = !0,
+         spotlightMargin: ym = Jm,
+         children: em
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L471-L486` → after: `L343-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L343-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L343-L400) · [Before (L471-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L471-L486)

```diff
-         schematicId: km,
-         name: Rm
-       } = Hm, lm = (0, Am.useRef)(null), Im = (0, hm.d)(lm);
-       return (0, bm.jsx)("li", {
-         ref: lm,
-         className: xm()("MemberCoresGameTile", {
-           MemberCoresGameTileLit: Um
-         }),
-         children: (0, bm.jsxs)(Lm.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, Bm.z)((0, Dm.x)(km), Hm),
-           showPress: !0,
-           title: Rm,
-           ...(0, Pm.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: dm
+         getArrowProps: bm,
+         getTooltipProps: Vm,
+         setTooltipRef: Dm,
+         setTriggerRef: um,
+         update: Pm
+       } = (0, gm.d)({
+         placement: Qm,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, ym]
+       });
+       (0, Om.useLayoutEffect)((() => {
+         um(xm)
+       }), [xm, um]);
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L488-L493` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L402-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L402-L404) · [Before (L488-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L488-L493)

```diff
-           onClick: am,
-           children: [(0, bm.jsx)("span", {
-             className: "MemberCoresGameTileImage",
-             children: (0, bm.jsx)(Fm.c, {
-               game: Hm,
-               defer: !Im
+           children: [em, (0, Fm.jsx)("div", {
+             ...bm({
+               className: "tooltip-arrow"
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L499` → after: `L407-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L407-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L407-L433) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L499)

```diff
-         })
+         })]
+       }), (0, cm.o)())
+     }
+     const km = (0, Om.forwardRef)((function(mm, xm) {
+       let {
+         placement: Qm = "right",
+         children: am,
+         ...Xm
+       } = mm;
+       const nm = Dm(Xm),
+         gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null);
+       Pm(Xm, nm, gm, Ym);
+       const [cm, Km] = (0, Om.useState)(null), ym = am.ref, em = (0, Om.useCallback)((mm => {
+         Ym.current = mm, Km(mm), Vm(xm, mm), Vm(ym, mm)
+       }), [xm, ym]);
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L504-L525` → after: `L438-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L438-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L438-L449) · [Before (L504-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L504-L525)

```diff
-       let {
-         games: Hm,
-         layout: Um,
-         joinable: dm,
-         analyticsValue: Am,
-         onClick: Dm
-       } = mm;
-       return (0, bm.jsx)("ul", {
-         className: xm()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === Um,
-           MemberCoresGameTilesFew: "card" === Um && Hm.length <= 3
-         }),
-         children: Hm.map((mm => {
-           var Hm;
-           return (0, bm.jsx)(am, {
-             entry: mm,
- ... (6 more removed lines; see GitHub link above)
+       const xm = Dm(mm),
+         Qm = (0, Om.useRef)(null);
+       return Pm(mm, xm, Qm, null), xm ? (0, nm.createPortal)((0, Fm.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, Fm.jsx)("div", {
+           ref: Qm,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, Fm.jsx)(tm, {
+             ...mm
+           })
+         })
+       }), (0, cm.o)()) : null
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L528` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L452) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L528)

```diff
-   10765: (mm, Hm, Um) => {
+   13495: (mm, xm, Qm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L530-L532` → after: `L454-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L454-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L454-L459) · [Before (L530-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L530-L532)

```diff
-       c: () => km,
-       g: () => Im,
-       i: () => lm
+       b: () => Fm,
+       f: () => em,
+       g: () => Xm.m,
+       j: () => Xm.o,
+       k: () => Xm.s,
+       o: () => Xm.w
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L534-L567` → after: `L461-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L461-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L461-L488) · [Before (L534-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L534-L567)

```diff
-     var dm = Um(50),
-       xm = Um(2838),
-       Am = Um(2803),
-       Dm = Um(10725),
-       Bm = Um(10733),
-       Pm = Um(5438),
-       Lm = Um(1988),
-       Fm = Um(1385),
-       hm = Um(2829);
- 
-     function bm(mm, Hm) {
-       var Um;
-       const dm = null !== (Um = mm.settledGames) && void 0 !== Um ? Um : null;
-       if (null === dm) return null;
-       if (!Hm) return mm.gamesOnly ??= {
-         games: dm,
- ... (18 more removed lines; see GitHub link above)
+     var am = Qm(3300),
+       Xm = Qm(1541);
+     const Om = mm => {
+         const xm = [];
+         let Qm = mm;
+         for (; Qm && Qm !== document.body;) {
+           const mm = getComputedStyle(Qm).zIndex;
+           "auto" !== mm && xm.push(Number(mm) || 0), Qm = Qm.parentElement
+         }
+         return xm.reverse()
+       },
+       nm = (mm, xm) => {
+         const Qm = ((mm, xm) => {
+           const Qm = Math.max(mm.length, xm.length);
+           for (let Om = 0; Om < Qm; Om++) {
+             var am, Xm;
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L569-L585` → after: `L490-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L490-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L490-L521) · [Before (L569-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L569-L585)

```diff
-         const Um = null !== (Hm = this.fresh()) && void 0 !== Hm ? Hm : this.start();
-         return mm && (Um.plans ??= this.fetchPlans().then((mm => (Um.settledPlans = mm, mm)))), await Promise.all([Um.games, mm ? Um.plans : null]), bm(Um, mm)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const mm = {
-           staleAt: this.now() + hm.e,
-           games: this.fetchGames().then((Hm => {
-             let {
-               games: Um
-             } = Hm;
-             return mm.settledGames = Um, Um
-           }), (Hm => (console.error("MemberCores: loading the games to spend MemberCores in failed:", Hm), mm.settledGames = null, mm.staleAt = this.now() + 6e4, null)))
-         };
- ... (1 more removed lines; see GitHub link above)
+         return null !== (Qm = nm(mm.root, xm.root)) && void 0 !== Qm ? Qm : mm.order > xm.order
+       },
+       Ym = (mm, xm) => xm.some((xm => !xm.contains(mm) && !mm.contains(xm) && !0 === nm(xm, mm)));
+     let cm = null,
+       Km = null,
+       ym = -1;
+     const em = () => {
+         var mm;
+         const xm = null === (mm = document.timeline) || void 0 === mm ? void 0 : mm.currentTime,
+           Qm = "number" === typeof xm ? xm : null;
+         if (null !== Qm && Qm === Km && ym === (0, Xm.e)()) return cm;
+         let Om = null;
+         const nm = [],
+           em = [...document.querySelectorAll("[data-pad-covers]")].filter(am.q);
+         for (const cm of (0, Xm.h)()) {
+           const mm = cm.getRoot(),
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L587-L590` → after: `L523-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L523-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L523-L566) · [Before (L587-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L587-L590)

```diff
-     }((async () => await Lm.d.makeSocialApiRequest("/social/membercore-games", await Fm.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, Bm.l)(await (0, Pm.l)(xm.R))));
+   },
+   39515: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Nm,
+       D: () => wm,
+       E: () => Im,
+       G: () => Um,
+       H: () => Em,
+       e: () => Ym,
+       f: () => dm,
+       i: () => gm,
+       m: () => hm,
+       q: () => Tm,
+       s: () => Zm,
+       w: () => fm,
+       y: () => Gm,
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L593-L599` → after: `L569-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L569-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L569-L571) · [Before (L593-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L593-L599)

```diff
-       if (!(0, Am.memberCorePlansSold)()) return;
-       am.load(!0);
-       const {
-         data: mm,
-         failed: Hm
-       } = Dm.d.getState();
-       null !== mm || Hm || Dm.d.refreshUnlessFetching()
+       Pm.forEach((mm => {
+         mm()
+       }))
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L602-L610` → after: `L574-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L574-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L574-L583) · [Before (L602-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L602-L610)

```diff
-     function Rm(mm, Hm) {
-       const [Um, xm] = (0, dm.useState)((() => mm ? am.peek(Hm) : null));
-       return (0, dm.useEffect)((() => {
-         if (!mm) return;
-         let Um = !1;
-         return am.load(Hm).then((mm => {
-           Um || xm(mm)
-         })), () => {
-           Um = !0
+     function Jm() {
+       if (!em) {
+         const mm = am.f.getItem(cm);
+         em = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof mm && null !== mm ? mm : {}
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L612` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L585-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L585-L586) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L612)

```diff
-       }), [mm, Hm]), mm ? Um : null
+       }
+       return em
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L615-L631` → after: `L589-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L589-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L589-L594) · [Before (L615-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L615-L631)

```diff
-     function lm() {
-       let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const Hm = (0, Am.useMemberCorePlansSold)(),
-         Um = Rm(mm && Hm, !0);
-       return (0, dm.useMemo)((() => null === Um ? null : function(mm, Hm) {
-         const [Um] = Hm;
-         return void 0 === Um ? null : {
-           games: mm,
-           levels: Hm.map((mm => {
-             let {
-               cores: Hm
-             } = mm;
-             return Hm
-           })),
-           smallestPlan: Um.pkg
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Am(mm) {
+       const xm = Jm();
+       xm[mm] || (em = {
+         ...xm,
+         [mm]: !0
+       }, am.f.setItem(cm, em))
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L634-L636` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L597-L598) · [Before (L634-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L634-L636)

```diff
-     function Im() {
-       var mm, Hm;
-       return null !== (mm = null === (Hm = Rm(!0, !1)) || void 0 === Hm ? void 0 : Hm.games) && void 0 !== mm ? mm : null
+     function Zm(mm) {
+       return "docsOverview" === mm ? Om : "aiHelperOverview" === mm ? nm : Fm ? Xm[Fm] : []
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L638-L679` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L600-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L600-L602) · [Before (L638-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L638-L679)

```diff
-   },
-   10725: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Fm,
-       e: () => bm,
-       g: () => hm
-     });
-     var dm = Um(50),
-       xm = Um(3393),
-       Am = Um(1988),
-       Dm = Um(2191),
-       Bm = Um(1376),
-       Pm = Um(1385);
-     class Lm extends xm.c {
-       constructor() {
-         super("MemberCore delegations", ((mm, Hm) => Am.d.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
- ... (26 more removed lines; see GitHub link above)
+ 
+     function km(mm) {
+       return ("worldCodeButton" !== mm || !Jm().worldCodeIntroShown) && !um.has(mm)
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L683-L692` → after: `L605-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L605-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L605-L607) · [Before (L683-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L683-L692)

```diff
-     function hm() {
-       const {
-         userContext: mm
-       } = (0, Bm.e)();
-       (0, dm.useEffect)((() => Fm.refetchWhileShown()), []);
-       const Hm = (0, xm.f)(Fm, !0);
-       return Hm.accountId === mm.whamm ? Hm : {
-         ...Hm,
-         data: null
-       }
+     function om(mm) {
+       var xm;
+       return (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm ? Dm.stepsDone : bm
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L696` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L611-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L611-L616) · [Before (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L696)

```diff
-       return null !== mm && 0 === mm.ownedCores && Hm.loaded && null === Hm.subscription
+       if (! function(mm) {
+           return Dm ? Dm.name === mm : "welcome" === mm
+         }(mm) || !km(xm) || om(mm).has(xm)) return !1;
+       if (Dm) return !0;
+       const Qm = Km[xm];
+       return Qm ? !Jm()[Qm] || Vm.has(xm) : !Jm()[ym[mm]]
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L711` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L619) · [Before (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L711)

```diff
-     function Am(mm, Hm) {
+     function Tm(mm) {
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L713` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L621) · [Before (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L713)

```diff
-       return null !== (Um = mm.find((mm => mm.cores >= Hm))) && void 0 !== Um ? Um : null
+       return null !== (xm = Zm(mm).find((xm => Sm(mm, xm)))) && void 0 !== xm ? xm : null
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L717-L723` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L625-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L625-L626) · [Before (L717-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L717-L723)

```diff
-       return mm.flatMap((mm => {
-         const Hm = (0, dm.O)(mm.productId);
-         return null === Hm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
-           cores: Hm,
-           pkg: mm
-         }]
-       })).sort(((mm, Hm) => mm.cores - Hm.cores))
+       var xm;
+       Am(ym[mm]), (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm && (Dm = null)
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L731-L734` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L630-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L630-L634) · [Before (L731-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L731-L734)

```diff
-       return mm.flatMap((mm => {
-         const Hm = (0, dm.O)(mm);
-         return null === Hm ? (console.warn(`Billing: a MemberCore subscription can change to ${mm}, which is no MemberCore plan`), []) : [Hm]
-       }))
+       const xm = (Dm ? [Dm.name] : ["welcome", "docsOverview"]).find((xm => Tm(xm) === mm));
+       if (!xm) return;
+       om(xm).add(mm);
+       const Qm = Km[mm];
+       Qm && (Am(Qm), Dm || Vm.add(mm)), null === Tm(xm) && rm(xm), tm()
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L738` → after: `L638-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L638-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L638-L642) · [Before (L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L738)

```diff
-       return mm.filter((mm => Hm.includes(mm.cores)))
+       const Qm = Zm(mm),
+         am = om(mm);
+       for (let Xm = Qm.indexOf(xm) - 1; Xm >= 0; Xm--)
+         if (am.has(Qm[Xm]) && km(Qm[Xm])) return Qm[Xm];
+       return null
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L741-L749` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L645-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L645-L646) · [Before (L741-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L741-L749)

```diff
-     function Fm(mm, Hm, Um) {
-       if (null === mm) return new Map;
-       let dm = [];
-       return mm.date.renews ? null !== Hm && (dm = (0, xm.b)(Um, Hm)) : dm = Um, new Map(dm.map((Hm => {
-         let {
-           delegationId: Um
-         } = Hm;
-         return [Um, mm.date.at]
-       })))
+     function Gm(mm, xm) {
+       return null !== sm(mm, xm)
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L766-L767` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L649-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L649-L651) · [Before (L766-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L766-L767)

```diff
-     function Fm(mm) {
-       return null !== mm && mm.info.store === (0, Dm.getBillingStore)()
+     function fm(mm, xm) {
+       const Qm = sm(mm, xm);
+       Qm && (om(mm).delete(Qm), tm())
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L771` → after: `L655-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L655-L658) · [Before (L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L771)

```diff
-       return (0, dm.useMemo)((() => null === mm ? [] : (0, Pm.e)(mm)), [mm])
+       rm(mm), "welcome" === mm && Zm("welcome").forEach((mm => {
+         const xm = Km[mm];
+         xm && Am(xm)
+       })), tm()
```

#### 51. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L775-L784` → after: `L662-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L662-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L662-L665) · [Before (L775-L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L775-L784)

```diff
-       let {
-         subscription: Hm,
-         reload: Um
-       } = mm;
-       const dm = hm(Fm(Hm) && (0, Dm.storeChangesPlansHere)() ? Hm.actions.changeTo : null);
-       return null === Hm || 0 === dm.length ? null : {
-         subscription: Hm,
-         levels: dm,
-         reload: Um
-       }
+       Dm = {
+         name: mm,
+         stepsDone: new Set
+       }, tm()
```

#### 52. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L787-L799` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L668-L669) · [Before (L787-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L787-L799)

```diff
-     function am(mm) {
-       let {
-         subscription: Hm
-       } = mm;
-       const Um = Fm(Hm),
-         dm = hm(Um ? Hm.actions.changeAtRenewalTo : null),
-         Am = Um ? Hm.info.pendingProductId : null,
-         Dm = null === Am ? null : (0, xm.O)(Am);
-       return null === Hm || 0 === dm.length && null === Dm ? null : {
-         subscription: Hm,
-         levels: dm,
-         movingTo: Dm
-       }
+     function Nm() {
+       (Dm || 0 !== bm.size || 0 !== Vm.size) && (Dm = null, bm.clear(), Vm.clear(), tm())
```

#### 53. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L809-L848` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L672-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L672-L674) · [Before (L809-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L809-L848)

```diff
-     function Rm(mm) {
-       let {
-         inPopup: Hm = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Um = (0, Dm.useMemberCorePlansSold)(),
-         {
-           offer: Fm,
-           purchaseUnderWay: hm,
-           notice: bm,
-           subscribeHeld: am,
-           mountedRef: Rm,
-           checkOut: lm,
-           retry: Im
-         } = (0, Lm.e)(km, mm),
-         [Nm, sm] = (0, dm.useState)(!1);
-       let pm = null;
- ... (24 more removed lines; see GitHub link above)
+     function wm(mm, xm) {
+       const Qm = xm ? mm : Fm === mm ? null : Fm;
+       Qm !== Fm && (Fm = Qm, tm())
```

#### 54. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L871-L878` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L678) · [Before (L871-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L871-L878)

```diff
-       let {
-         customerInfo: Um
-       } = mm;
-       const dm = (0, Dm.c)(Um.entitlements, Hm);
-       if (void 0 !== dm) return Object.entries(Um.subscriptions).find((mm => {
-         let [, Hm] = mm;
-         return Hm.productId === dm.productId && Hm.store === dm.store && !(0, xm.n)(Hm.status)
-       }))
+       um.has(mm) === xm && (xm ? um.delete(mm) : um.add(mm), tm())
```

#### 55. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L882-L984` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L682-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L682-L683) · [Before (L882-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L882-L984)

```diff
-       var Hm;
-       return null !== (Hm = mm.pendingProductId) && void 0 !== Hm ? Hm : mm.productId
-     }
- 
-     function Nm(mm, Hm) {
-       var Um;
-       const {
-         userContext: xm
-       } = (0, Bm.e)(), Nm = (0, Lm.usePurchasesAllowed)(), sm = Hm && Nm, pm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.placementId) && void 0 !== Um ? Um : null, Mm = (0, dm.useRef)(mm);
-       Mm.current = mm;
-       const [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.useState)(null), [Cm, nm] = (0, dm.useState)(0);
-       (0, dm.useEffect)((() => {
-         if (!sm) return;
-         let mm = !1;
-         const Hm = () => {
-           (async function(mm) {
- ... (87 more removed lines; see GitHub link above)
+       return Pm.add(mm), () => {
+         Pm.delete(mm)
```

#### 56. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L988-L1009` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/184.js#L687) · [Before (L988-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/184.js#L988-L1009)

```diff
-   10736: (mm, Hm, Um) => {
-     function dm(mm, Hm) {
-       let Um = function(mm) {
-         let Hm = 0;
-         for (const {
-             cores: Um
-           }
-           of mm) Hm += Um;
-         return Hm
-       }(mm);
-       const dm = [],
-         xm = [...mm].sort(((mm, Hm) => Hm.startedAt - mm.startedAt));
-       for (const Am of xm) {
-         if (Um <= Hm) break;
-         dm.push(Am), Um -= Am.cores
-       }
- ... (6 more removed lines; see GitHub link above)
+   10682: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4-L21` → after: `L4-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L4-L528) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L4-L21)

```diff
-   39709: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       prefetchStoreOffers: () => Bm
-     });
-     var dm = Um(14),
-       xm = Um(5438),
-       Am = Um(2455),
-       Dm = Um(10765);
- 
-     function Bm(mm) {
-       let Hm = !1;
-       (0, Am.i)((() => {
-         (0, xm.p)();
-         (Hm || void 0 === mm ? "landingPage" === dm.d.get("gameState") : mm) && (0, Dm.c)()
-       })), Hm = !0
-     }
- ... (2 more removed lines; see GitHub link above)
+   10753: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(54),
+       nm = Qm(2833),
+       gm = Qm(127),
+       Ym = Qm(2042),
+       cm = Qm(10707),
+       Km = Qm(1469),
+       ym = Qm(1805),
+       em = Qm(2007),
+       Fm = Qm(8632),
+       bm = Qm(1934),
+ ... (509 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L25-L35` → after: `L532-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L532-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L532-L542) · [Before (L25-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L25-L35)

```diff
-       i: () => lm
-     });
-     var dm = Um(50),
-       xm = Um(2838),
-       Am = Um(2803),
-       Dm = Um(10725),
-       Bm = Um(10733),
-       Pm = Um(5438),
-       Lm = Um(1988),
-       Fm = Um(1385),
-       hm = Um(2829);
+       k: () => Dm
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(2798),
+       nm = Qm(10707),
+       gm = Qm(10712),
+       Ym = Qm(5615),
+       cm = Qm(1994),
+       Km = Qm(1397),
+       ym = Qm(2826);
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L39` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L546) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L39)

```diff
-       const dm = null !== (Um = mm.settledGames) && void 0 !== Um ? Um : null;
+       const am = null !== (Qm = mm.settledGames) && void 0 !== Qm ? Qm : null;
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L62` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L569) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L62)

```diff
-         const Um = null !== (Hm = this.fresh()) && void 0 !== Hm ? Hm : this.start();
+         const Qm = null !== (xm = this.fresh()) && void 0 !== xm ? xm : this.start();
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L70` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L577) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L70)

```diff
-           staleAt: this.now() + hm.e,
+           staleAt: this.now() + ym.c,
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L80` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L587) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L80)

```diff
-     }((async () => await Lm.d.makeSocialApiRequest("/social/membercore-games", await Fm.userContextManager.getCurrentUserContext(), {}, {
+     }((async () => await cm.b.makeSocialApiRequest("/social/membercore-games", await Km.userContextManager.getCurrentUserContext(), {}, {
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L83` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L590) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L83)

```diff
-     })), (async () => (0, Bm.l)(await (0, Pm.l)(xm.R))));
+     })), (async () => (0, gm.h)(await (0, Ym.j)(Xm.O))));
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L91-L92` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L598-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L598-L599) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L91-L92)

```diff
-       } = Dm.d.getState();
-       null !== mm || Hm || Dm.d.refreshUnlessFetching()
+       } = nm.b.getState();
+       null !== mm || xm || nm.b.refreshUnlessFetching()
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L105` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L612) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L105)

```diff
-       }), [mm, Hm]), mm ? Um : null
+       }), [mm, xm]), mm ? Qm : null
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L132-L135` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L639-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L639-L642) · [Before (L132-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L132-L135)

```diff
-   10725: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Fm,
-       e: () => bm,
+   10707: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Km,
+       c: () => em,
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L138-L144` → after: `L645-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L645-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L645-L651) · [Before (L138-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L138-L144)

```diff
-     var dm = Um(50),
-       xm = Um(3393),
-       Am = Um(1988),
-       Dm = Um(2191),
-       Bm = Um(1376),
-       Pm = Um(1385);
-     class Lm extends xm.c {
+     var am = Qm(54),
+       Xm = Qm(3370),
+       Om = Qm(1994),
+       nm = Qm(2177),
+       gm = Qm(1394),
+       Ym = Qm(1397);
+     class cm extends Xm.b {
```

#### 12. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L146` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L653) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L146)

```diff
-         super("MemberCore delegations", ((mm, Hm) => Am.d.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
+         super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
```

#### 13. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L168` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L675) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L168)

```diff
-         return await Am.d.makeSocialApiRequest(mm, await Pm.userContextManager.getCurrentUserContext(), Hm, {
+         return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
```

#### 14. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L179` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L686) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L179)

```diff
-       } = (0, Bm.e)();
+       } = (0, gm.d)();
```

#### 15. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L182` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L689) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L182)

```diff
-       return Hm.accountId === mm.whamm ? Hm : {
+       return xm.accountId === mm.whamm ? xm : {
```

#### 16. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L192-L194` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L699-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L699-L702) · [Before (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L192-L194)

```diff
-   10733: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Pm,
+   10712: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Ym,
+       f: () => cm,
```

#### 17. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L196` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L704) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L196)

```diff
-       l: () => Dm,
+       j: () => Km,
```

#### 18. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L201-L202` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L708-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L708-L709) · [Before (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L201-L202)

```diff
-     var dm = Um(2838),
-       xm = Um(10736);
+     var am = Qm(2833),
+       Xm = Qm(10716);
```

#### 19. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L206` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L713) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L206)

```diff
-       return null !== (Um = mm.find((mm => mm.cores >= Hm))) && void 0 !== Um ? Um : null
+       return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
```

#### 20. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L211` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L718) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L211)

```diff
-         const Hm = (0, dm.O)(mm.productId);
+         const xm = (0, am.M)(mm.productId);
```

#### 21. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L219-L220` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L726-L727) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L219-L220)

```diff
-       entitlementId: dm.L,
-       placementId: dm.R
+       entitlementId: am.H,
+       placementId: am.O
```

#### 22. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L225` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L732) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L225)

```diff
-         const Hm = (0, dm.O)(mm);
+         const xm = (0, am.M)(mm);
```

#### 23. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L245` → after: `L752-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L752-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/185.js#L752-L988) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/185.js#L245)

```diff
-   10736: (mm, Hm, Um) => {
+   10719: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Vm,
+       f: () => Fm,
+       h: () => em
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(5937),
+       nm = Qm(2798),
+       gm = Qm(10707),
+       Ym = Qm(10712),
+       cm = Qm(6155);
+ 
+     function Km(mm) {
+       return null !== mm && mm.info.store === (0, nm.getBillingStore)()
+ ... (221 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/186.js#L4)

```diff
-   10801: (mm, Hm, Um) => {
+   39402: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L6-L37` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/186.js#L6-L11) · [Before (L6-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/186.js#L6-L37)

```diff
-       default: () => nm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(7897),
-       Dm = Um(50),
-       Bm = Um(2008),
-       Pm = Um(2704),
-       Lm = Um(1321),
-       Fm = Um(7903),
-       hm = Um(1471),
-       bm = Um(1844),
-       am = Um(1957),
-       km = Um(1997),
-       Rm = Um(1946),
-       lm = Um(7679),
- ... (16 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => gm
+     });
+     var am = Qm(16),
+       Xm = Qm(5615),
+       Om = Qm(2415),
+       nm = Qm(10749);
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L40-L529` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L14-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/186.js#L14-L21) · [Before (L40-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/186.js#L40-L529)

```diff
-       let {
-         hidden: Hm,
-         setHidden: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, hm.I)(), [Am, Bm] = (0, Dm.useState)(!1), Pm = (0, Dm.useRef)(null), Lm = (0, Dm.useRef)(null), Fm = (0, Dm.useCallback)((() => {
-         Bm(!1)
-       }), []);
-       (0, Mm.b)(Pm, Fm), (0, sm.v)("popup", Lm, Fm, Am), (0, Dm.useEffect)((() => {
-         if (!Am) return;
-         const mm = mm => {
-           "Escape" === mm.key && (mm.stopPropagation(), Fm())
-         };
-         return window.addEventListener("keydown", mm, !0), () => {
-           window.removeEventListener("keydown", mm, !0)
- ... (474 more removed lines; see GitHub link above)
+       let xm = !1;
+       (0, Om.g)((() => {
+         (0, Xm.k)();
+         (xm || void 0 === mm ? "landingPage" === am.e.get("gameState") : mm) && (0, nm.c)()
+       })), xm = !0
+     }
+   },
+   10749: (mm, xm, Qm) => {
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L533-L542` → after: `L25-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L25-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/186.js#L25-L232) · [Before (L533-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/186.js#L533-L542)

```diff
-       h: () => Lm
-     });
-     var dm = Um(50),
-       xm = Um(1988),
-       Am = Um(10817);
- 
-     function Dm() {
-       return Um.e(187).then((() => Um(44651)))
-     }
-     const Bm = "own";
+       k: () => Dm
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(2798),
+       nm = Qm(10707),
+       gm = Qm(10712),
+       Ym = Qm(5615),
+       cm = Qm(1994),
+       Km = Qm(1397),
+       ym = Qm(2826);
+ 
+     function em(mm, xm) {
+       var Qm;
+       const am = null !== (Qm = mm.settledGames) && void 0 !== Qm ? Qm : null;
+       if (null === am) return null;
+ ... (192 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L545-L680` → after: `L235-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L235-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/186.js#L235-L250) · [Before (L545-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/186.js#L545-L680)

```diff
-       return xm.d.setFriendsFeedPrivacy(mm, Hm, Um)
-     }
- 
-     function Lm(mm, Hm) {
-       var Um;
-       const [Lm, Fm] = (0, dm.useState)(null), [hm, bm] = (0, dm.useState)(null), am = (0, dm.useRef)({
-         userContext: mm,
-         target: Hm
-       });
-       am.current = {
-         userContext: mm,
-         target: Hm
-       };
-       const km = (0, dm.useRef)(0),
-         Rm = (0, dm.useCallback)(((mm, Hm) => {
-           const Um = () => am.current.userContext === mm && am.current.target === Hm;
- ... (120 more removed lines; see GitHub link above)
+       if (null === mm) return new Map;
+       let am = [];
+       return mm.date.renews ? null !== xm && (am = (0, Xm.b)(Qm, xm)) : am = Qm, new Map(am.map((xm => {
+         let {
+           delegationId: Qm
+         } = xm;
+         return [Qm, mm.date.at]
+       })))
+     }
+   },
+   10716: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       let Qm = function(mm) {
+         let xm = 0;
+         for (const {
+             cores: Qm
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L682-L696` → after: `L252-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L252-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/186.js#L252-L265) · [Before (L682-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/186.js#L682-L696)

```diff
-           return Hm
-         }), [Pm, mm]),
-         setPick: Nm
-       }
-     }
-   },
-   10809: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       f: () => xm,
-       i: () => Am
-     });
-     const dm = 50,
-       xm = ["gameAndTime", "gameOnly", "hidden"],
-       Am = ["shown", "hidden"]
+           of mm) xm += Qm;
+         return xm
+       }(mm);
+       const am = [],
+         Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
+       for (const Om of Xm) {
+         if (Qm <= xm) break;
+         am.push(Om), Qm -= Om.cores
+       }
+       return am
+     }
+     Qm.d(xm, {
+       b: () => am
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   44651: (mm, Hm, Um) => {
+   10786: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L10-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L8) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L10-L11)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
+     var am = Qm(1349),
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L13-L35` → after: `L10-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L10-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L10-L37) · [Before (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L13-L35)

```diff
-       Dm = Um(151),
-       Bm = Um(785),
-       Pm = Um(5138),
-       Lm = Um(2036),
-       Fm = Um(1471),
-       hm = Um(5853),
-       bm = Um(1544),
-       am = Um(3734),
-       km = Um(3097),
-       Rm = Um(1997),
-       lm = Um(1844),
-       Im = Um(1373),
-       Nm = Um(10805),
-       sm = Um(3255);
-     var pm = Um(8250),
-       Mm = Um(1361);
- ... (7 more removed lines; see GitHub link above)
+       Om = Qm(7907),
+       nm = Qm(54),
+       gm = Qm(2014),
+       Ym = Qm(2695),
+       cm = Qm(1351),
+       Km = Qm(7912),
+       ym = Qm(1469),
+       em = Qm(1835),
+       Fm = Qm(1949),
+       bm = Qm(2007),
+       Vm = Qm(1934),
+       Dm = Qm(7705),
+       um = Qm(7978),
+       Pm = Qm(1394),
+       tm = Qm(1541),
+       Jm = Qm(1523),
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L39-L64` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L41-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L41-L42) · [Before (L39-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L39-L64)

```diff
-         entry: Hm,
-         achievements: Um,
-         listed: dm
-       } = mm;
-       const xm = dm ? void 0 : cm(Hm, Um)[0],
-         Am = void 0 !== xm && !0 === (null === Um || void 0 === Um ? void 0 : Um.hasFriendsFeedAchievementIcon(xm)) ? xm : void 0;
-       if (void 0 !== Am && Um) return (0, Mm.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, Mm.jsx)(Um.FriendsFeedAchievementIcon, {
-           achievementKey: Am
-         })
-       });
-       const Dm = "played" === Hm.ffKind && null !== Hm.ffMinutes ? "stopwatch" : Nm.h[Hm.ffKind];
-       return (0, Mm.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${Hm.ffKind}`,
-         children: (0, Mm.jsx)(lm.d, {
- ... (10 more removed lines; see GitHub link above)
+         hidden: xm,
+         setHidden: Qm
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L68-L96` → after: `L46-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L46-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L46-L98) · [Before (L68-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L68-L96)

```diff
-       } = (0, Fm.I)(), [Dm, Bm] = (0, dm.useState)(!1), Pm = (0, dm.useRef)(null), Lm = cm(Hm, Um);
-       if ((0, dm.useEffect)((() => {
-           var mm;
-           Dm && (null === (mm = Pm.current) || void 0 === mm || mm.focus())
-         }), [Dm]), "achievements" !== Hm.ffKind || !Um || 0 === Lm.length) return null;
-       if (1 === Lm.length) return (0, Mm.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: Um.getFriendsFeedAchievementDescription(Lm[0])
-       });
-       const hm = xm ? Lm.slice(1) : Lm,
-         bm = Lm.length - hm.length,
-         am = xm ? 1 / 0 : Nm.d,
-         {
-           listed: km,
-           more: Rm,
-           canOpen: Im
- ... (13 more removed lines; see GitHub link above)
+       } = (0, ym.A)(), [Om, gm] = (0, nm.useState)(!1), Ym = (0, nm.useRef)(null), cm = (0, nm.useRef)(null), Km = (0, nm.useCallback)((() => {
+         gm(!1)
+       }), []);
+       (0, Am.b)(Ym, Km), (0, tm.w)("popup", cm, Km, Om), (0, nm.useEffect)((() => {
+         if (!Om) return;
+         const mm = mm => {
+           "Escape" === mm.key && (mm.stopPropagation(), Km())
+         };
+         return window.addEventListener("keydown", mm, !0), () => {
+           window.removeEventListener("keydown", mm, !0)
+         }
+       }), [Om, Km]);
+       return (0, om.jsxs)("div", {
+         ref: Ym,
+         className: "FriendsFeedFilter",
+         onClick: mm => {
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L98` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L100) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L98)

```diff
-                 name: Nm.h.achievements
+                 name: Zm.f[mm]
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L100-L108` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L102-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L102-L104) · [Before (L100-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L100-L108)

```diff
-             }), (0, Mm.jsxs)("span", {
-               className: "PlayerProfileFriendsFeedRowAchievementText",
-               children: [(0, Mm.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementTitle",
-                 children: Um.getFriendsFeedAchievementTitle(mm)
-               }), (0, Mm.jsx)("span", {
-                 className: "PlayerProfileFriendsFeedRowAchievementDescription",
-                 children: Um.getFriendsFeedAchievementDescription(mm)
-               })]
+             }), (0, om.jsx)("span", {
+               className: "FriendsFeedFilterName",
+               children: am(Sm[mm])
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L110-L124` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L106) · [Before (L110-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L110-L124)

```diff
-           }, mm)
-         })), Rm > 0 && (0, Mm.jsx)("li", {
-           className: "PlayerProfileFriendsFeedRowAchievementMore",
-           children: Im ? (0, Mm.jsx)("button", {
-             type: "button",
-             className: "PlayerProfileFriendsFeedRowAchievementMoreButton",
-             onClick: () => {
-               Bm(!0)
-             },
-             children: Am("friendsFeed:andMore", {
-               count: Rm
-             })
-           }) : Am("friendsFeed:andMore", {
-             count: Rm
-           })
+           }, mm)))
```

#### 9. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L128-L137` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L110-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L110-L116) · [Before (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L128-L137)

```diff
-     const jm = (0, dm.memo)((function(mm) {
-       let {
-         entry: Hm,
-         player: Um,
-         isYou: xm,
-         names: Am,
-         nowMs: Bm,
-         achievements: Pm,
-         expanded: Lm
-       } = mm;
+     var dm = Qm(10801);
+     const sm = new Set,
+       Gm = (0, nm.lazy)((() => (0, dm.b)().then((mm => ({
+         default: mm.FriendsFeedList
+       })))));
+ 
+     function fm() {
```

#### 10. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L139-L181` → after: `L118-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L118-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L118-L149) · [Before (L139-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L139-L181)

```diff
-         t: hm,
-         selectedLanguage: bm
-       } = (0, Fm.I)(), am = cm(Hm, Pm).length, km = Lm && am >= 2, [Rm, lm] = (0, dm.useState)(!1), Im = !km && am >= 2, sm = (0, Nm.j)(hm, Hm, xm, km ? function(mm) {
-         return {
-           ...mm,
-           achievementTitle: () => null
-         }
-       }(Am) : Am), pm = "homePage:profileTimeAgo", Km = "streakMilestone" === Hm.ffKind || "streakLost" === Hm.ffKind ? null : hm(pm, {
-         time: (0, Dm.O)((0, Fm.s)(bm.code, pm), Hm.ffAt, Bm)
-       });
-       return (0, Mm.jsxs)("li", {
-         className: "PlayerProfileFriendsFeedRow",
-         children: [(0, Mm.jsx)(Zm, {
-           player: Um,
-           isYou: xm
-         }), (0, Mm.jsx)(Xm, {
- ... (27 more removed lines; see GitHub link above)
+         t: mm
+       } = (0, ym.A)(), xm = (0, bm.useNavigatePreserveSearch)(), Qm = (0, gm.s)(), {
+         userContext: am,
+         isUserContextUpdating: tm
+       } = (0, Pm.d)(), {
+         feed: Jm,
+         answer: Am,
+         refetch: Zm
+       } = (0, dm.f)(am, tm ? null : dm.c), [km, Sm] = (0, nm.useState)(sm);
+       (0, nm.useEffect)((() => {
+         Ym.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), cm.d.close({
+           gameState: "landingPage"
+         })
+       }), [Qm.key]);
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L183-L196` → after: `L151-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L151-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L151-L188) · [Before (L183-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L183-L196)

```diff
-             return "player" === mm.ffSlot ? (0, Mm.jsx)(Cm, {
-               player: Um,
-               isYou: xm
-             }, Hm) : (0, Mm.jsx)(nm, {
-               game: sm.game
-             }, Hm)
-           }))
-         }), null !== Km && (0, Mm.jsx)("span", {
-           className: "PlayerProfileFriendsFeedRowTime",
-           children: Km
-         }), (Lm || Im && Rm) && (0, Mm.jsx)(tm, {
-           entry: Hm,
-           achievements: Pm,
-           beyondNamed: !Lm
+           })
+         }), (0, om.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, om.jsx)(Vm.e, {
+             padBack: !0,
+             onClick: Gm,
+             children: mm("general:back")
+           })
+         }), (0, om.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, om.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, om.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: mm("friendsFeed:title")
+             }), Jm && Jm.entries.length > 0 && (0, om.jsx)(rm, {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L227-L228` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L195-L196) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L227-L228)

```diff
-         player: Hm,
-         isYou: Um
+         feed: xm,
+         hiddenKinds: Qm
```

#### 13. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L232-L242` → after: `L200-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L200-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L200-L210) · [Before (L232-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L232-L242)

```diff
-       } = (0, Fm.I)();
-       return Um || !Hm ? (0, Mm.jsx)("span", {
-         className: "PlayerProfileFriendsFeedName",
-         children: Um ? dm("friendsFeed:you") : "?"
-       }) : (0, Mm.jsx)(Rm.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
-         to: (0, Bm.h)({
-           urlId: Hm.ffUrlId,
-           name: Hm.ffName
-         }),
-         children: Hm.ffName
+       } = (0, ym.A)(), Xm = (0, nm.useMemo)((() => (0, Zm.r)(xm.entries)), [xm]), Om = (0, nm.useMemo)((() => Xm.filter((mm => !Qm.has(mm.ffKind)))), [Xm, Qm]);
+       return 0 === Om.length ? (0, om.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: am("friendsFeed:filteredEmpty")
+       }) : (0, om.jsx)(nm.Suspense, {
+         fallback: (0, om.jsx)(Fm.c, {}),
+         children: (0, om.jsx)(Gm, {
+           feed: xm,
+           entries: Om,
+           expanded: !0
+         })
```

#### 14. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L366` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L214) · [Before (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L366)

```diff
-   10805: (mm, Hm, Um) => {
+   10788: (mm, xm, Qm) => {
```

#### 15. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L369-L370` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L217) · [Before (L369-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L369-L370)

```diff
-       h: () => Am,
-       i: () => pm,
+       f: () => Om,
```

#### 16. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L372-L375` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L219-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L219-L223) · [Before (L372-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L372-L375)

```diff
-       l: () => Bm,
-       n: () => sm,
-       p: () => Nm,
-       t: () => bm
+       k: () => Ym,
+       m: () => gm,
+       q: () => tm,
+       r: () => Pm,
+       u: () => em
```

#### 17. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L377-L378` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L225-L226) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L377-L378)

```diff
-     var dm = Um(10809),
-       xm = Um(151);
+     var am = Qm(10793),
+       Xm = Qm(135);
```

#### 18. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L457` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L305) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L457)

```diff
-               return (null !== (Um = Hm.minutes) && void 0 !== Um ? Um : -1) - (null !== (dm = mm.minutes) && void 0 !== dm ? dm : -1)
+               return (null !== (Qm = xm.minutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.minutes) && void 0 !== am ? am : -1)
```

#### 19. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L459` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L307) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L459)

```diff
-           }((null !== (xm = Hm.ffPlays) && void 0 !== xm ? xm : [Hm]).map((Hm => ({
+           }((null !== (Xm = xm.ffPlays) && void 0 !== Xm ? Xm : [xm]).map((xm => ({
```

#### 20. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L515` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L363) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L515)

```diff
-       return "ffGame" in dm ? null !== (xm = Um.bloxdGame(dm.ffGame)) && void 0 !== xm ? xm : {
+       return "ffGame" in am ? null !== (Xm = Qm.bloxdGame(am.ffGame)) && void 0 !== Xm ? Xm : {
```

#### 21. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L543-L546` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L391-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L391-L394) · [Before (L543-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L543-L546)

```diff
-         player: `${Fm}player${Fm}`,
-         game: `${Fm}game${Fm}`,
-         games: `${Fm}games${Fm}`,
-         more: `${Fm}more${Fm}`
+         player: `${Km}player${Km}`,
+         game: `${Km}game${Km}`,
+         games: `${Km}games${Km}`,
+         more: `${Km}more${Km}`
```

#### 22. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L557` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L405) · [Before (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L557)

```diff
-               game: `${Fm}game${Fm}`,
+               game: `${Km}game${Km}`,
```

#### 23. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L564` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L412) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L564)

```diff
-         }(mm, null !== (dm = Hm.games) && void 0 !== dm ? dm : []) : [{
+         }(mm, null !== (am = xm.games) && void 0 !== am ? am : []) : [{
```

#### 24. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L578` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L426) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L578)

```diff
-       return "ffGame" in Hm || null !== Hm.ffSchematicId ? "ffGame" in Hm ? `g${Hm.ffGame}` : `c${Hm.ffSchematicId}` : null
+       return "ffGame" in xm || null !== xm.ffSchematicId ? "ffGame" in xm ? `g${xm.ffGame}` : `c${xm.ffSchematicId}` : null
```

#### 25. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L584` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L432) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L584)

```diff
-           return `${mm.ffPlayer}|played|${am(mm.ffAt)}`;
+           return `${mm.ffPlayer}|played|${Fm(mm.ffAt)}`;
```

#### 26. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L586` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L434) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L586)

```diff
-           return `${mm.ffPlayer}|achievements|${am(mm.ffAt)}`;
+           return `${mm.ffPlayer}|achievements|${Fm(mm.ffAt)}`;
```

#### 27. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L594` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L442) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L594)

```diff
-       return (null !== (Um = Hm.ffMinutes) && void 0 !== Um ? Um : -1) - (null !== (dm = mm.ffMinutes) && void 0 !== dm ? dm : -1) || Hm.ffAt - mm.ffAt
+       return (null !== (Qm = xm.ffMinutes) && void 0 !== Qm ? Qm : -1) - (null !== (am = mm.ffMinutes) && void 0 !== am ? am : -1) || xm.ffAt - mm.ffAt
```

#### 28. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L613` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L461) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L613)

```diff
-         }(null !== Um && void 0 !== Um ? Um : [dm], Hm), Am = Math.max(mm.ffAt, Hm.ffAt);
+         }(null !== Qm && void 0 !== Qm ? Qm : [am], xm), Om = Math.max(mm.ffAt, xm.ffAt);
```

#### 29. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L626` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L474) · [Before (L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L626)

```diff
-         const Um = Array.from(new Set([...mm.ffKeys, ...Hm.ffKeys])).slice(0, dm.b);
+         const Qm = Array.from(new Set([...mm.ffKeys, ...xm.ffKeys])).slice(0, am.c);
```

#### 30. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L642` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/187.js#L490) · [Before (L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/187.js#L642)

```diff
-             if ("streakMilestone" !== mm.ffKind && "streakLost" !== mm.ffKind || mm.ffAt % xm.g !== xm.g - 1) return mm;
+             if ("streakMilestone" !== mm.ffKind && "streakLost" !== mm.ffKind || mm.ffAt % Xm.e !== Xm.e - 1) return mm;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/188.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/188.js#L4)

```diff
-   10826: (mm, Hm, Um) => {
+   44290: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L8-L29` → after: `L10-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L10-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/188.js#L10-L65) · [Before (L8-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/188.js#L8-L29)

```diff
-     var dm = Um(50),
-       xm = Um(2008),
-       Am = Um(2704),
-       Dm = Um(1321),
-       Bm = Um(1471),
-       Pm = Um(1844),
-       Lm = Um(1957),
-       Fm = Um(1997),
-       hm = Um(1946),
-       bm = Um(7958),
-       am = Um(1376),
-       km = Um(3815),
-       Rm = Um(10831),
-       lm = Um(10970),
-       Im = Um(7953),
-       Nm = Um(10972),
- ... (6 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(135),
+       gm = Qm(727),
+       Ym = Qm(5275),
+       cm = Qm(2042),
+       Km = Qm(1469),
+       ym = Qm(6017),
+       em = Qm(1523),
+       Fm = Qm(3758),
+       bm = Qm(3062),
+       Vm = Qm(2007),
+       Dm = Qm(1835),
+       um = Qm(1391),
+       Pm = Qm(10788),
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L32-L56` → after: `L68-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L68-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/188.js#L68-L123) · [Before (L32-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/188.js#L32-L56)

```diff
-       } = (0, Bm.I)(), Um = (0, Fm.useNavigatePreserveSearch)(), Km = (0, xm.q)(), {
-         urlId: Qm = ""
-       } = (0, xm.A)(), {
-         userContext: qm,
-         isUserContextUpdating: cm
-       } = (0, am.e)(), [Xm, tm] = (0, dm.useState)({
-         status: "loading"
-       }), [jm, Zm] = (0, dm.useState)(0), [Cm] = (0, dm.useState)(Date.now);
-       (0, dm.useEffect)((() => {
-         Am.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), Dm.d.close({
-           gameState: "landingPage"
-         })
-       }), [Km.key]), (0, dm.useEffect)((() => {
-         if (cm) return;
- ... (9 more removed lines; see GitHub link above)
+       } = (0, Km.A)(), [nm, gm] = (0, am.useState)(!1), Ym = (0, am.useRef)(null), cm = Sm(xm, Qm);
+       if ((0, am.useEffect)((() => {
+           var mm;
+           nm && (null === (mm = Ym.current) || void 0 === mm || mm.focus())
+         }), [nm]), "achievements" !== xm.ffKind || !Qm || 0 === cm.length) return null;
+       if (1 === cm.length) return (0, Am.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: Qm.getFriendsFeedAchievementDescription(cm[0])
+       });
+       const ym = Xm ? cm.slice(1) : cm,
+         em = cm.length - ym.length,
+         Fm = Xm ? 1 / 0 : Pm.d,
+         {
+           listed: bm,
+           more: Vm,
+           canOpen: um
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L58-L63` → after: `L125-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L125-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/188.js#L125-L144) · [Before (L58-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/188.js#L58-L63)

```diff
-         }), (Hm => {
-           console.warn("Failed to load the profile of a Match history page", Hm), mm || tm({
-             status: "failed"
-           })
-         })), () => {
-           mm = !0
+         })]
+       })
+     }
+     const dm = (0, am.memo)((function(mm) {
+       let {
+         entry: xm,
+         player: Qm,
+         isYou: Xm,
+         names: Om,
+         nowMs: gm,
+         achievements: Ym,
+         expanded: cm
+       } = mm;
+       const {
+         t: ym,
+         selectedLanguage: em
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L65-L130` → after: `L146-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L146-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/188.js#L146-L211) · [Before (L65-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/188.js#L65-L130)

```diff
-       }), [Qm, qm, cm, jm]);
-       const nm = "loaded" !== Xm.status || cm ? null : Xm.profile,
-         om = null !== (mm = null === nm || void 0 === nm ? void 0 : nm.player.name) && void 0 !== mm ? mm : null,
-         zm = null !== om && qm.getPlayerName().toLowerCase() === om.toLowerCase(),
-         Jm = (0, sm.f)("matchHistory"),
-         um = (0, dm.useMemo)((() => null === om ? null : (0, Nm.d)(qm, {
-           urlId: Qm
-         }, zm, Jm)), [om, Qm, qm, zm, Jm]),
-         Tm = (0, Im.j)(Km.pathname),
-         em = (0, bm.m)(Tm);
-       return (0, Mm.jsxs)(lm.h, {
-         title: Hm("matchHistory:title"),
-         owner: null === om || zm ? null : om,
-         goBack: em,
-         children: ["failed" === Xm.status && (0, Mm.jsxs)(lm.d, {
-           children: [(0, Mm.jsx)(Pm.d, {
- ... (50 more removed lines; see GitHub link above)
+       }(Om) : Om), Jm = "homePage:profileTimeAgo", Zm = "streakMilestone" === xm.ffKind || "streakLost" === xm.ffKind ? null : ym(Jm, {
+         time: (0, nm.K)((0, Km.n)(em.code, Jm), xm.ffAt, gm)
+       });
+       return (0, Am.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, Am.jsx)(sm, {
+           player: Qm,
+           isYou: Xm
+         }), (0, Am.jsx)(Tm, {
+           entry: xm,
+           achievements: Ym,
+           listed: bm
+         }), (0, Am.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowText",
+           children: (0, Pm.u)(ym, tm).map(((mm, xm) => {
+             if ("ffText" in mm) return (0, Am.jsx)("span", {
+ ... (50 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L135-L143` → after: `L232-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L232-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/188.js#L232-L410) · [Before (L135-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/188.js#L135-L143)

```diff
-       } = (0, Bm.I)();
-       return (0, Lm.c)(dm), (0, Fm.jsxs)("div", {
-         className: xm()("MatchListPage", (0, Am.k)()),
-         children: [(0, Fm.jsx)("div", {
-           className: "MatchListPageBackground",
-           children: (0, Fm.jsx)("div", {
-             className: "MatchListPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${Dm})`
+       } = (0, Km.A)();
+       return Qm || !xm ? (0, Am.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: Qm ? am("friendsFeed:you") : "?"
+       }) : (0, Am.jsx)(Vm.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, gm.h)({
+           urlId: xm.ffUrlId,
+           name: xm.ffName
+         }),
+         children: xm.ffName
+       })
+     }
+ 
+     function fm(mm) {
+       let {
+ ... (163 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L145-L171` → after: `L412-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L412-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/188.js#L412-L678) · [Before (L145-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/188.js#L145-L171)

```diff
-           })
-         }), (0, Fm.jsx)("div", {
-           className: "MatchListPageHeader",
-           children: (0, Fm.jsx)(Pm.b, {
-             onClick: dm,
-             children: bm("general:back")
-           })
-         }), (0, Fm.jsxs)("div", {
-           className: "MatchListPageBody",
-           children: [(0, Fm.jsxs)("h1", {
-             className: "MatchListPageTitle FullyFancyText",
-             children: [Hm, null !== Um && (0, Fm.jsx)("span", {
-               className: "MatchListPageOwner SmallTextLight",
-               children: Um
-             })]
-           }), hm]
- ... (11 more removed lines; see GitHub link above)
+           }
+         }
+         case "achievements": {
+           const mm = xm.ffKeys.map(am.achievementTitle).find((mm => null !== mm));
+           if (mm) {
+             const Qm = xm.ffCount - 1;
+             return Qm > 0 ? {
+               key: "friendsFeed:achievementAndMore",
+               values: {
+                 achievement: mm,
+                 count: Qm
+               },
+               game: null
+             } : {
+               key: "friendsFeed:achievement",
+               values: {
+ ... (251 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L4-L7)

```diff
-   10831: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => tm,
-       f: () => jm
+   10811: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Zm
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L9-L24` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L8-L26) · [Before (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L9-L24)

```diff
-     Um(10838);
-     var dm = Um(50),
-       xm = Um(1471),
-       Am = Um(1814),
-       Dm = Um(1585),
-       Bm = Um(1319),
-       Pm = Um.n(Bm),
-       Lm = Um(1946),
-       Fm = Um(1844),
-       hm = Um(1957),
-       bm = Um(10844),
-       am = Um(10872),
-       km = Um(10934),
-       Rm = Um(10938),
-       lm = Um(1822),
-       Im = Um(1361);
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(2695),
+       nm = Qm(1351),
+       gm = Qm(1469),
+       Ym = Qm(1835),
+       cm = Qm(1949),
+       Km = Qm(2007),
+       ym = Qm(1934),
+       em = Qm(7978),
+       Fm = Qm(1394),
+       bm = Qm(3834),
+       Vm = Qm(10819),
+       Dm = Qm(10945),
+       um = Qm(7975),
+       Pm = Qm(10953),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L26-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L28-L29) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L26-L29)

```diff
-     function Nm(mm) {
-       let {
-         className: Hm
-       } = mm;
+     function Zm() {
+       var mm;
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L32-L44` → after: `L32-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L32-L44) · [Before (L32-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L32-L44)

```diff
-       } = (0, xm.I)();
-       return (0, Im.jsx)(lm.d, {
-         delayShow: 0,
-         tapToggles: !0,
-         tooltipInner: (0, Im.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: Um("matchHistory:potgMeaning")
-         }),
-         children: (0, Im.jsx)("button", {
-           type: "button",
-           className: Pm()("PotgTerm", Hm),
-           "aria-label": Um("matchHistory:potgMeaning"),
-           children: Um("matchHistory:potg")
+       } = (0, gm.A)(), Qm = (0, Km.useNavigatePreserveSearch)(), Zm = (0, Xm.s)(), {
+         urlId: km = ""
+       } = (0, Xm.C)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, Fm.d)(), [Tm, rm] = (0, am.useState)({
+         status: "loading"
+       }), [dm, sm] = (0, am.useState)(0), [Gm] = (0, am.useState)(Date.now);
+       (0, am.useEffect)((() => {
+         Om.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), nm.d.close({
+           gameState: "landingPage"
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L46-L91` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L46-L47) · [Before (L46-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L46-L91)

```diff
-       })
-     }
-     var sm = Um(10944);
- 
-     function pm(mm) {
-       let {
-         save: Hm,
-         game: Um,
-         className: dm
-       } = mm;
-       const {
-         t: Am
-       } = (0, xm.I)(), {
-         view: Dm
-       } = Hm;
-       return (0, Im.jsxs)(Lm.e, {
- ... (30 more removed lines; see GitHub link above)
+       }), [Zm.key]), (0, am.useEffect)((() => {
+         if (Sm) return;
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L95` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L51-L53) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L95)

```diff
-         }), Hm.getReport(Um).then((Hm => {
+         }), bm.e.get(om, {
+           urlId: km
+         }).then((xm => {
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L98` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L56) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L98)

```diff
-             view: Hm
+             profile: xm
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L101-L102` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L59-L60) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L101-L102)

```diff
-           mm || bm({
-             status: (0, km.l)(Hm) ? "gone" : "failed"
+           console.warn("Failed to load the profile of a Match history page", xm), mm || rm({
+             status: "failed"
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L107-L117` → after: `L65-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L65-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L65-L84) · [Before (L107-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L107-L117)

```diff
-       }), [Hm, Um, am]), (0, Im.jsxs)("div", {
-         className: "MatchReportScreen",
-         children: ["loading" === Fm.status && (0, Im.jsx)("div", {
-           className: "MatchReportCentred",
-           children: (0, Im.jsx)(hm.e, {})
-         }), "gone" === Fm.status && (0, Im.jsx)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: Pm("matchHistory:matchGone")
-         }), "failed" === Fm.status && (0, Im.jsxs)("div", {
-           className: "MatchReportCentred SmallTextLight",
-           children: [Pm("matchHistory:reportFailed"), (0, Im.jsx)(Lm.e, {
+       }), [km, om, Sm, dm]);
+       const fm = "loaded" !== Tm.status || Sm ? null : Tm.profile,
+         hm = null !== (mm = null === fm || void 0 === fm ? void 0 : fm.player.name) && void 0 !== mm ? mm : null,
+         Um = null !== hm && om.getPlayerName().toLowerCase() === hm.toLowerCase(),
+         Nm = (0, tm.g)("matchHistory"),
+         wm = (0, am.useMemo)((() => null === hm ? null : (0, Pm.c)(om, {
+           urlId: km
+         }, Um, Nm)), [hm, km, om, Um, Nm]),
+         Im = (0, um.i)(Zm.pathname),
+         Em = (0, em.l)(Im);
+       return (0, Am.jsxs)(Dm.h, {
+         title: xm("matchHistory:title"),
+         owner: null === hm || Um ? null : hm,
+         goBack: Em,
+         children: ["failed" === Tm.status && (0, Am.jsxs)(Dm.e, {
+           children: [(0, Am.jsx)(Ym.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L121` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L88) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L121)

```diff
-             children: Pm("matchHistory:tryAgain")
+             children: xm("general:tryAgain")
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L123-L125` → after: `L90-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L90-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L90-L94) · [Before (L123-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L123-L125)

```diff
-         }), "loaded" === Fm.status && (0, Im.jsx)(Km, {
-           view: Fm.view,
-           entry: Am,
+         }), "failed" !== Tm.status && (null === hm || null === wm) && (0, Am.jsx)(Dm.e, {
+           children: (0, Am.jsx)(cm.c, {})
+         }), null !== hm && null !== wm && (0, Am.jsx)(Jm.e, {
+           texts: (0, Vm.c)(xm, hm, Um),
+           source: wm,
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L127-L129` → after: `L96-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L96-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L96-L108) · [Before (L127-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L127-L129)

```diff
-           goTo: Bm,
-           saver: Hm.saver
-         })]
+           onOpen: mm => {
+             null !== hm && null !== wm && (0, Vm.g)({
+               name: hm,
+               isOwnProfile: Um,
+               source: wm,
+               start: {
+                 kind: "match",
+                 entry: mm
+               },
+               goTo: Qm
+             })
+           }
+         }, `${km}:${String(Um)}:${String(Nm)}`)]
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L136-L140` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L128-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L128-L131) · [Before (L136-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L136-L140)

```diff
-         view: Um,
-         entry: Am,
-         now: Dm,
-         goTo: Bm,
-         saver: hm
+         title: xm,
+         owner: Qm,
+         goBack: am,
+         children: ym
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L143-L166` → after: `L134-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L134-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L134-L158) · [Before (L143-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L143-L166)

```diff
-         t: lm,
-         selectedLanguage: sm
-       } = (0, xm.I)(), pm = (0, dm.useMemo)((() => (0, km.g)(Um)), [Um]), [Mm, Km] = (0, dm.useState)(!1), [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(null), jm = (0, km.I)(Um.key, null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.savedKey) && void 0 !==  … [truncated]
-         dateStyle: "medium",
-         timeStyle: "short"
-       }), (0, km.c)(Um.lengthMs)].join(" \xb7 "), Jm = pm.advanced.length > 0, um = (0, km.y)(Um), Tm = (0, km.r)(Um) ? Lm.h : Lm.e, em = mm => {
-         Cm ? cm(!0) : Bm((0, km.z)(Zm, Um.game, null === mm ? {
-           from: "start",
-           followEntityId: (0, km.v)(Um)
-         } : {
-           from: "playOfTheGame",
-           followEntityId: mm
-         }))
-       };
-       return (0, Im.jsxs)(Im.Fragment, {
-         children: [(0, Im.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+         t: em
+       } = (0, gm.A)();
+       return (0, cm.c)(am), (0, Km.jsxs)("div", {
+         className: Xm()("MatchListPage", (0, Om.o)()),
+         children: [(0, Km.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, Km.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${nm})`
+             }
+           })
+         }), (0, Km.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, Km.jsx)(Ym.e, {
+             padBack: !0,
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L178-L243` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L161) · [Before (L178-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L178-L243)

```diff
-           }), (0, Im.jsxs)("div", {
-             className: "MatchReportActions",
-             children: [(0, Im.jsxs)(Lm.e, {
-               className: Pm()("MatchReportAction", {
-                 Expired: Cm
-               }),
-               onClick: () => {
-                 em(null)
-               },
-               title: Cm ? lm(nm) : void 0,
-               analyticsClick: {
-                 id: "match_history.watch",
-                 value: Cm ? "expired" : Um.game
-               },
-               children: [(0, Im.jsx)(Fm.d, {
-                 name: "play"
- ... (50 more removed lines; see GitHub link above)
+           }), ym]
```

#### 16. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L250-L254` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L168) · [Before (L250-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L250-L254)

```diff
-         saver: Hm,
-         matchKey: Um,
-         game: Am,
-         saved: Dm,
-         onNote: Bm
+         children: xm
```

#### 17. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L256-L644` → after: `L170-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L170-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/189.js#L170-L172) · [Before (L256-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/189.js#L256-L644)

```diff
-       const Pm = function(mm, Hm, Um) {
-         const {
-           t: Am
-         } = (0, xm.I)(), [Dm, Bm] = (0, dm.useState)(Um ? "saved" : "idle");
-         (0, dm.useEffect)((() => {
-           Bm(Um ? "saved" : "idle")
-         }), [Um]);
-         const Pm = (0, sm.g)(Dm);
-         return {
-           view: Pm,
-           note: null === Pm.note ? null : Am(Pm.note.key),
-           save: () => {
-             Bm("saving"), mm.save(Hm).then((mm => {
-               "ok" in mm ? (Bm("saved"), (0, Rm.e)(Hm, mm.clip.key)) : "notPlayed" === mm.error ? Bm("failed") : Bm(mm.error)
-             }))
-           }
- ... (373 more removed lines; see GitHub link above)
+       return (0, Km.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: xm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L4)

```diff
-   10934: (mm, Hm, Um) => {
+   10819: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L182-L244` → after: `L9-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L9-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L9-L90) · [Before (L182-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L182-L244)

```diff
-     var dm = Um(50),
-       xm = Um(3926),
-       Am = Um(10938),
-       Dm = Um(1988),
-       Bm = Um(10934),
-       Pm = Um(10944);
-     const Lm = {
-       save: Am.n,
-       remove: Am.l
-     };
- 
-     function Fm(mm) {
-       const Hm = new Error(`Social answered with no ${mm}`);
-       return console.error(Hm), Hm
-     }
- 
- ... (47 more removed lines; see GitHub link above)
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(1469),
+       Om = Qm(1805),
+       nm = Qm(1577),
+       gm = Qm(1349),
+       Ym = Qm.n(gm),
+       cm = Qm(1934),
+       Km = Qm(1835),
+       ym = Qm(1949),
+       em = Qm(10828),
+       Fm = Qm(10855),
+       bm = Qm(10923),
+       Vm = Qm(10926),
+       Dm = Qm(1809),
+       um = Qm(1375);
+ ... (66 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L248-L249` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L93-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L93-L99) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L248-L249)

```diff
-         return hm().then((Hm => {
-           mm || Bm([...bm, ...Hm.labSavedClips(Date.now())])
+         return em({
+           status: "loading"
+         }), xm.getReport(Qm).then((xm => {
+           mm || em({
+             status: "loaded",
+             view: xm
+           })
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L251` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L101-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L101-L103) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L251)

```diff
-           console.warn("Failed to load sample saved matches", mm)
+           mm || em({
+             status: (0, bm.n)(xm) ? "gone" : "failed"
+           })
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L255-L256` → after: `L107-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L107-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L107-L249) · [Before (L255-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L255-L256)

```diff
-       }), [Um, Pm]), Um ? {
-         clips: Dm,
+       }), [xm, Qm, Fm]), (0, um.jsxs)("div", {
+         className: "MatchReportScreen",
+         children: ["loading" === Km.status && (0, um.jsx)("div", {
+           className: "MatchReportCentred",
+           children: (0, um.jsx)(ym.c, {})
+         }), "gone" === Km.status && (0, um.jsx)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: Ym("matchHistory:matchGone")
+         }), "failed" === Km.status && (0, um.jsxs)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: [Ym("matchHistory:reportFailed"), (0, um.jsx)(cm.g, {
+             onClick: () => {
+               Vm(Fm + 1)
+             },
+             children: Ym("matchHistory:tryAgain")
+           })]
+ ... (127 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L258-L262` → after: `L251-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L251-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L251-L336) · [Before (L258-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L258-L262)

```diff
-         sample: Um
-       } : {
-         clips: Hm,
-         saver: mm ? Lm : null,
-         sample: Um
+         matchKey: Qm,
+         game: Om,
+         saved: nm,
+         onNote: gm
+       } = mm;
+       const Ym = function(mm, xm, Qm) {
+         const {
+           t: Om
+         } = (0, Xm.A)(), [nm, gm] = (0, am.useState)(Qm ? "saved" : "idle");
+         (0, am.useEffect)((() => {
+           gm(Qm ? "saved" : "idle")
+         }), [Qm]);
+         const Ym = (0, tm.f)(nm);
+         return {
+           view: Ym,
+           note: null === Ym.note ? null : Om(Ym.note.key),
+ ... (70 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L266` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L360) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L266)

```diff
-   10944: (mm, Hm, Um) => {
+   10935: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L269` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L363) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L269)

```diff
-       g: () => Am
+       i: () => Vm
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L271-L335` → after: `L365-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L365-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L365-L513) · [Before (L271-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L271-L335)

```diff
-     var dm = Um(1176);
- 
-     function xm(mm) {
-       return null !== mm && mm !== dm.b.ANONYMOUS
-     }
- 
-     function Am(mm) {
-       switch (mm) {
-         case "saved":
-           return {
-             saved: !0, disabled: !0, loading: !1, note: null
-           };
-         case "saving":
-           return {
-             saved: !1, disabled: !1, loading: !0, note: null
-           };
- ... (49 more removed lines; see GitHub link above)
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(10940),
+       Om = Qm(1469),
+       nm = Qm(1969),
+       gm = Qm(1934),
+       Ym = Qm(1349),
+       cm = Qm.n(Ym),
+       Km = Qm(1835),
+       ym = Qm(10923),
+       em = Qm(10926),
+       Fm = Qm(1375);
+ 
+     function bm(mm) {
+       var xm, Qm, am;
+       let {
+ ... (133 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L337-L413` → after: `L515-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L515-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/190.js#L515-L647) · [Before (L337-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/190.js#L337-L413)

```diff
-       }
-     }
-     async function Pm(mm) {
-       try {
-         return await dm.d.removeMatchHighlight(await xm.userContextManager.getCurrentUserContext(), mm), !0
-       } catch (Hm) {
-         return console.warn("Couldn't remove the saved match", Hm), !1
-       }
-     }
-     const Lm = new class {
-       constructor(mm) {
-         this.value = mm, this.listeners = new Dm.d
-       }
-       get() {
-         return this.value
-       }
- ... (61 more removed lines; see GitHub link above)
+       }), [cm, tm, Qm]);
+       const km = "loaded" === Dm.status ? Dm.page : null;
+       return (0, Fm.jsxs)("div", {
+         className: `ProfileMatchList ${xm}`,
+         children: [(0, Fm.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: Qm
+         }), !0 === (null === km || void 0 === km ? void 0 : km.hidden) && (0, Fm.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: Ym.hidden
+         }), null !== km && !km.hidden && 0 === km.entries.length && (0, Fm.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: Ym.empty
+         }), "failed" === Dm.status && (0, Fm.jsxs)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: [Vm("matchHistory:loadFailed"), (0, Fm.jsx)(gm.g, {
+ ... (117 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4-L17` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L4-L13) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L4-L17)

```diff
-   10916: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => xm
-     });
-     var dm = Um(10924);
- 
-     function xm() {
-       return (0, dm.g)("Leave current game and play recording?")
-     }
-   },
-   10911: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       D: () => Bm,
-       b: () => xm,
+   10923: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => dm,
+       E: () => Gm,
+       H: () => tm,
+       K: () => Zm,
+       O: () => km,
+       S: () => fm,
+       U: () => om,
+       c: () => Pm,
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L22-L24` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L18-L20) · [Before (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L22-L24)

```diff
-       m: () => Fm,
-       o: () => bm,
-       s: () => km,
+       n: () => um,
+       p: () => Dm,
+       r: () => rm,
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L31-L43` → after: `L25-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L25-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L25-L54) · [Before (L31-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L31-L43)

```diff
-     const dm = [1, 2, 4, 8, 16, 32, 64],
-       xm = 5;
- 
-     function Am(mm, Hm) {
-       return Math.max(0, Math.min(mm, Hm))
-     }
- 
-     function Dm(mm) {
-       const Hm = mm.maxTick + 1,
-         Um = Math.max(1, Math.ceil(Hm / mm.zoomLevel)),
-         dm = Math.floor(Um / 2);
-       let xm = mm.centerTick - dm;
-       xm = Math.max(0, Math.min(xm, mm.maxTick - Um + 1));
+     var am = Qm(135),
+       Xm = Qm(123),
+       Om = Qm(433),
+       nm = Qm(10870),
+       gm = Qm(104),
+       Ym = Qm(110),
+       cm = Qm(10860),
+       Km = Qm(10845),
+       ym = Qm(10850);
+     const em = {
+         win: "matchHistory:win",
+         loss: "matchHistory:loss",
+         draw: "matchHistory:draw"
+       },
+       Fm = {
+         finalKills: {
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L45-L47` → after: `L56-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L56-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L56-L101) · [Before (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L45-L47)

```diff
-         viewStart: xm,
-         viewEnd: Math.min(mm.maxTick, xm + Um - 1)
-       }
+         result: mm.result,
+         resultKey: null === mm.result ? null : em[mm.result],
+         teamColour: Qm,
+         teamName: null === Qm ? null : mm.team,
+         place: mm.left ? null : mm.place,
+         kd: (Om = mm.kills, nm = mm.deaths, null === Om || null === nm ? null : {
+           kills: Om,
+           deaths: nm,
+           ratio: 0 === nm ? 0 === Om ? "0.00" : null : (Om / nm).toFixed(2)
+         }),
+         stats: mm.stats.flatMap((mm => {
+           const xm = (0, Xm.b)(Fm, mm.key);
+           return void 0 === xm ? [] : [{
+             key: mm.key,
+             value: mm.value,
+             ...xm
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L51` → after: `L105-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L105-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L105-L112) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L51)

```diff
-       return Um <= Hm ? 0 : (mm - Hm) / (Um - Hm) * 100
+       return (0, am.K)(mm, xm, Qm)
+     }
+ 
+     function Jm(mm) {
+       var xm, Qm;
+       const am = Ym.c,
+         Om = null !== (xm = (0, Xm.b)(am, mm)) && void 0 !== xm ? xm : (0, Xm.b)(am, mm.split("_")[0]);
+       return null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.title) && void 0 !== Qm ? Qm : null
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L55-L91` → after: `L116-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L116-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L116-L120) · [Before (L55-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L55-L91)

```diff
-       const dm = Um - Hm;
-       return Math.round(Hm + mm / 100 * dm)
-     }
- 
-     function Lm(mm, Hm) {
-       const Um = Math.floor(mm / Hm / 60),
-         dm = Math.floor(mm / Hm % 60),
-         xm = mm % Hm;
-       return `${Um.toString().padStart(2,"0")}:${dm.toString().padStart(2,"0")}:${xm.toString().padStart(2,"0")}`
-     }
- 
-     function Fm(mm) {
-       return Number.isInteger(mm) || dm.includes(mm) ? `${Math.round(mm)}\xd7` : `${mm.toFixed(1)}\xd7`
-     }
- 
-     function hm(mm, Hm) {
- ... (21 more removed lines; see GitHub link above)
+       return !xm && mm + nm.g < Qm
+     }
+ 
+     function Zm(mm, xm) {
+       return null !== xm && void 0 !== xm ? xm : mm
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L95-L103` → after: `L124-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L124-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L124-L212) · [Before (L95-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L95-L103)

```diff
-       const dm = [];
-       let xm = Math.ceil(mm / Um) * Um;
-       for (; xm <= Hm;) dm.push(xm), xm += Um;
-       return dm
-     }
- 
-     function Rm(mm, Hm) {
-       return null !== mm && null !== Hm && mm.inTick === Hm.inTick && mm.outTick === Hm.outTick
-     }
+       var am;
+       const Xm = null !== (am = Qm.saved.get(mm)) && void 0 !== am ? am : xm;
+       return null !== Xm && Qm.removed.has(Xm) ? null : Xm
+     }
+ 
+     function om(mm, xm) {
+       const Qm = km(mm.key, mm.savedKey, xm),
+         am = null !== Qm;
+       return am === mm.saved && Qm === mm.savedKey ? mm : {
+         ...mm,
+         saved: am,
+         savedKey: Qm
+       }
+     }
+ 
+     function Sm(mm) {
+ ... (73 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L106-L119` → after: `L215-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L215-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L215-L268) · [Before (L106-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L106-L119)

```diff
-       const xm = null !== Um && (mm < Um.inTick || mm > Um.outTick),
-         Am = Rm(Um, dm);
-       return {
-         Rb: Math.max(0, mm - 3 * Hm),
-         clearMark: xm && Am,
-         pastMark: xm && !Am
-       }
-     }
-   },
-   10896: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => km,
-       d: () => lm,
-       e: () => Rm,
+       return Qm && am ? function() {
+         const mm = Date.now();
+         let xm = null;
+         const Qm = () => (xm ??= ym().then((xm => xm.labMatchHistorySource("matches", mm))), xm);
+         return {
+           getPage: (mm, xm) => Qm().then((Qm => Qm.getPage(mm, xm))),
+           getReport: mm => Qm().then((xm => xm.getReport(mm))),
+           saver: bm
+         }
+       }() : function(mm, xm, Qm) {
+         return {
+           async getPage(Qm, am) {
+             const Xm = await nm.b.getMatchHistory(mm, xm, Qm, am);
+             if (!(0, gm.k)(Xm)) throw Km("match history page");
+             return Xm
+           },
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L122-L171` → after: `L271-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L271-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L271-L290) · [Before (L122-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L122-L171)

```diff
-     var dm = Um(50),
-       xm = Um(2704),
-       Am = Um(10905),
-       Dm = Um(10909),
-       Bm = Um(151);
-     const Pm = "Someone";
-     class Lm {
-       constructor(mm, Hm) {
-         this.found = mm, this.scope = Hm, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = mm.me, this.myTeam = null === mm.me ? void 0 : mm.teams.get(mm.me), this.subject = mm.ownRecording || "me" === Hm ? mm.me : null
-       }
-       shows(mm) {
-         const {
-           me: Hm,
-           myTeam: Um
-         } = this, dm = "me" === this.scope;
-         switch (mm.kind) {
- ... (34 more removed lines; see GitHub link above)
+     var am = Qm(1165);
+ 
+     function Xm(mm) {
+       return null !== mm && mm !== am.b.ANONYMOUS
+     }
+ 
+     function Om(mm) {
+       switch (mm) {
+         case "saved":
+           return {
+             saved: !0, disabled: !0, loading: !1, note: null
+           };
+         case "saving":
+           return {
+             saved: !1, disabled: !1, loading: !0, note: null
+           };
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L174-L713` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L315-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L315-L318) · [Before (L174-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L174-L713)

```diff
-           case "death":
-             return {
-               Rb: mm.Rb, icon: "skull", tone: mm.victim === Hm ? "bad" : "neutral", label: `${this.name(mm.victim)} died`
-             };
-           case "bed": {
-             var dm;
-             const xm = null === mm.breaker ? null !== (dm = mm.breakerName) && void 0 !== dm ? dm : "Something" : this.name(mm.breaker),
-               Am = mm.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Bm.w)(mm.team)} bed`,
-               Dm = mm.team === Um ? "bad" : mm.breaker === Hm && null !== Hm ? "good" : "neutral";
-             return {
-               Rb: mm.Rb,
-               icon: "hammer",
-               tone: Dm,
-               label: `${xm} broke ${Am}`
-             }
-           }
- ... (524 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   10926: (mm, xm, Qm) => {
```

#### 11. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L717-L744` → after: `L322-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L322-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/191.js#L322-L389) · [Before (L717-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/191.js#L717-L744)

```diff
-       i: () => xm,
-       m: () => bm
-     });
-     const dm = {
-       reason: "matchNotKept"
-     };
- 
-     function xm(mm) {
-       return "object" === typeof mm && null !== mm && mm.reason === dm.reason
-     }
-     const Am = "replays/m/",
-       Dm = 7776e6,
-       Bm = "A-Za-z0-9_",
-       Pm = new RegExp(`^${Am.replace(/\//g,"\\/")}\\d{8}\\/[${Bm}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
- 
-     function Lm(mm) {
- ... (12 more removed lines; see GitHub link above)
+       k: () => gm,
+       l: () => nm,
+       o: () => ym
+     });
+     var am = Qm(1994),
+       Xm = Qm(1397),
+       Om = Qm(7239);
+     async function nm(mm) {
+       try {
+         return await am.b.saveMatchHighlight(await Xm.userContextManager.getCurrentUserContext(), mm)
+       } catch (xm) {
+         return console.warn("Couldn't save the match", xm), {
+           error: "failed"
+         }
+       }
+     }
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L2)

```diff
- export const ids = [192, 193];
+ export const ids = [192];
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   10997: (mm, Hm, Um) => {
+   10902: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L6)

```diff
-       d: () => xm
+       e: () => Xm
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L8)

```diff
-     var dm = Um(1361);
+     var am = Qm(10909);
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L10-L24` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L10-L11) · [Before (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L10-L24)

```diff
-     function xm(mm) {
-       let {
-         href: Hm,
-         children: Um
-       } = mm;
-       return (0, dm.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Hm,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [Um, " ", (0, dm.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+     function Xm() {
+       return (0, am.e)("Leave current game and play recording?")
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L27` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L14) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L27)

```diff
-   10992: (mm, Hm, Um) => {
+   10900: (mm, xm, Qm) => {
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L29-L32` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L16-L19) · [Before (L29-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L29-L32)

```diff
-       WorldCodeAiChatGptNotice: () => am,
-       WorldCodeAiDeepSeekNotice: () => bm,
-       WorldCodeAiMistralNotice: () => hm,
-       b: () => Dm,
+       B: () => Dm,
+       F: () => ym,
+       H: () => gm,
+       c: () => Xm,
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L36` → after: `L23-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L23-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L23-L29) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L36)

```diff
-       m: () => Bm
+       l: () => cm,
+       m: () => Km,
+       o: () => em,
+       r: () => bm,
+       u: () => Vm,
+       v: () => Fm,
+       y: () => Ym
```

#### 9. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L38-L45` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L31-L32) · [Before (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L38-L45)

```diff
-     var dm = Um(1471),
-       xm = Um(10997),
-       Am = Um(1361);
-     const Dm = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Bm = "https://openai.com/policies/terms-of-use/",
-       Pm = "https://openai.com/policies/privacy-policy/",
-       Lm = "https://openai.com/enterprise-privacy/",
-       Fm = "https://legal.mistral.ai/terms/privacy-policy";
+     const am = [1, 2, 4, 8, 16, 32, 64],
+       Xm = 5;
```

#### 10. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L47-L59` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L34-L35) · [Before (L47-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L47-L59)

```diff
-     function hm() {
-       const {
-         t: mm
-       } = (0, dm.I)();
-       return (0, Am.jsxs)(Am.Fragment, {
-         children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Am.jsx)(xm.d, {
-           href: Lm,
-           children: mm("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Am.jsx)(xm.d, {
-           href: Fm,
-           children: mm("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function Om(mm, xm) {
+       return Math.max(0, Math.min(mm, xm))
```

#### 11. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L62-L71` → after: `L38-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L38-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L38-L47) · [Before (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L62-L71)

```diff
-     function bm() {
-       const {
-         t: mm
-       } = (0, dm.I)();
-       return (0, Am.jsxs)(Am.Fragment, {
-         children: [mm("superBotXd:deepSeekNotice"), " ", (0, Am.jsx)(xm.d, {
-           href: Dm,
-           children: mm("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function nm(mm) {
+       const xm = mm.maxTick + 1,
+         Qm = Math.max(1, Math.ceil(xm / mm.zoomLevel)),
+         am = Math.floor(Qm / 2);
+       let Xm = mm.centerTick - am;
+       Xm = Math.max(0, Math.min(Xm, mm.maxTick - Qm + 1));
+       return {
+         viewStart: Xm,
+         viewEnd: Math.min(mm.maxTick, Xm + Qm - 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L74-L86` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L50-L51) · [Before (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L74-L86)

```diff
-     function am() {
-       const {
-         t: mm
-       } = (0, dm.I)();
-       return (0, Am.jsxs)(Am.Fragment, {
-         children: [mm("aiHelperChatGpt:notice"), " ", (0, Am.jsx)(xm.d, {
-           href: Bm,
-           children: mm("aiHelperChatGpt:terms")
-         }), " ", (0, Am.jsx)(xm.d, {
-           href: Pm,
-           children: mm("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function gm(mm, xm, Qm) {
+       return Qm <= xm ? 0 : (mm - xm) / (Qm - xm) * 100
```

#### 13. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L107-L223` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L54-L56) · [Before (L107-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L107-L223)

```diff
-     function lm(mm) {
-       let {
-         allowsPersonalizedAds: Hm
-       } = mm;
-       return (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Rm.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, Rm.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, Rm.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, Rm.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, Rm.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, Rm.jsxs)("table", {
- ... (101 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm) {
+       const am = Qm - xm;
+       return Math.round(xm + mm / 100 * am)
```

#### 14. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L226-L585` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L59-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L59-L63) · [Before (L226-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L226-L585)

```diff
-     function Im(mm) {
-       let {
-         allowsPersonalizedAds: Hm
-       } = mm;
-       return (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Rm.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, Rm.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, Rm.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, Rm.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, Rm.jsxs)("table", {
-           children: [(0, Rm.jsxs)("tr", {
-             children: [(0, Rm.jsx)("td", {
- ... (344 more removed lines; see GitHub link above)
+     function cm(mm, xm) {
+       const Qm = Math.floor(mm / xm / 60),
+         am = Math.floor(mm / xm % 60),
+         Xm = mm % xm;
+       return `${Qm.toString().padStart(2,"0")}:${am.toString().padStart(2,"0")}:${Xm.toString().padStart(2,"0")}`
```

#### 15. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L590-L1091` → after: `L67-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L67-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L67-L87) · [Before (L590-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: Hm
-       } = mm;
-       const Um = Hm ? ", personalized with your consent" : "";
-       return (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Rm.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, Rm.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, Rm.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, Rm.jsxs)("table", {
-           children: [(0, Rm.jsxs)("tr", {
-             children: [(0, Rm.jsx)("td", {
-               children: (0, Rm.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       return Number.isInteger(mm) || am.includes(mm) ? `${Math.round(mm)}\xd7` : `${mm.toFixed(1)}\xd7`
+     }
+ 
+     function ym(mm, xm) {
+       const Qm = am.indexOf(mm);
+       if (-1 !== Qm) return "in" === xm ? am[Math.min(Qm + 1, am.length - 1)] : am[Math.max(Qm - 1, 0)];
+       if ("in" === xm) {
+         for (const xm of am)
+           if (xm >= mm) return xm;
+         return mm
+       }
+       for (let Xm = am.length - 1; Xm >= 0; Xm--)
+         if (am[Xm] <= mm) return am[Xm];
+       return am[0]
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1532` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L91) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1532)

```diff
-       return mm.replace(/^the /, "").localeCompare(Hm.replace(/^the /, ""))
+       return xm <= 0 ? 0 : mm / xm * 100
```

#### 17. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1534-L1535` → after: `L93-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L93-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L93-L120) · [Before (L1534-L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1534-L1535)

```diff
-     const Qm = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+ 
+     function bm(mm, xm, Qm) {
+       const am = [];
+       let Xm = Math.ceil(mm / Qm) * Qm;
+       for (; Xm <= xm;) am.push(Xm), Xm += Qm;
+       return am
+     }
+ 
+     function Vm(mm, xm) {
+       return null !== mm && null !== xm && mm.inTick === xm.inTick && mm.outTick === xm.outTick
+     }
+ 
+     function Dm(mm, xm, Qm, am) {
+       const Xm = null !== Qm && (mm < Qm.inTick || mm > Qm.outTick),
+         Om = Vm(Qm, am);
+       return {
+ ... (12 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1539-L1558` → after: `L367-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L367-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L367-L392) · [Before (L1539-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1539-L1558)

```diff
-       const {
-         countries: mm,
-         subdivisions: Hm
-       } = function(mm) {
-         const Hm = [],
-           Um = [];
-         for (const [dm, xm] of Object.entries(pm))
-           if ("bySubdivision" === xm.status) {
-             const Hm = Object.entries(Mm).filter((Hm => {
-               let [Um, xm] = Hm;
-               return Um.startsWith(`${dm}-`) && mm(xm)
-             })).map((mm => {
-               let [, Hm] = mm;
-               return Hm.name
-             }));
-             Hm.length > 0 && Um.push({
- ... (4 more removed lines; see GitHub link above)
+       return Fm
+     }
+     async function Vm(mm, xm) {
+       const Qm = Fm;
+       Fm = void 0 !== xm.matchKey;
+       try {
+         await em.open(mm, (() => (0, Om.d)().open(mm, xm)), (0, nm.b)(mm, xm))
+       } catch (am) {
+         throw Fm = Qm, am
+       }
+     }
+ 
+     function Dm(mm, xm, Qm) {
+       em.noteCrop(mm, xm, Qm)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1560-L1561` → after: `L394-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L394-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L394-L409) · [Before (L1560-L1561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1560-L1561)

```diff
-             status: xm.status
-           }) && Hm.push(xm.name);
+             me: xm.Tm
+           } : mm
+         }(Xm, nm, xm, Om)), [Xm, nm, xm, Om]),
+         Km = em.scopeFor(mm),
+         Fm = null === gm || null === gm.me ? "all" : null !== Km && void 0 !== Km ? Km : gm.ownRecording ? "me" : "all",
+         bm = (0, am.useMemo)((() => null === gm ? [] : function(mm, xm) {
+           const Qm = new cm(mm, null === mm.me ? "all" : xm);
+           return mm.moments.filter((mm => Qm.shows(mm))).map((mm => Qm.marker(mm)))
+         }(gm, Fm)), [gm, Fm]),
+         Vm = (0, am.useCallback)((xm => {
+           null !== mm && em.chooseScope(mm, xm)
+         }), [mm]);
+       return (0, am.useMemo)((() => {
+         if (null === gm || 0 === gm.moments.length) return null;
+         const mm = null === gm.me ? null : gm.ownRecording ? "Me" : gm.names.get(gm.me) || Ym,
+           xm = gm.ownRecording ? null : Om;
```

#### 20. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1563-L1564` → after: `L411-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L411-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L411-L415) · [Before (L1563-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1563-L1564)

```diff
-           countries: Hm.sort(Km),
-           subdivisions: Um.sort(((mm, Hm) => Km(mm.country, Hm.country)))
+           markers: bm,
+           followed: mm,
+           scope: Fm,
+           onScopeChange: Vm,
+           gameMark: xm
```

#### 21. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1566-L1568` → after: `L417-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L417-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L417-L448) · [Before (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1566-L1568)

```diff
-       }((mm => {
-         let {
-           status: Hm
+       }), [gm, bm, Vm, Om, Fm])
+     }
+   },
+   10855: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Pm,
+       e: () => Jm,
+       g: () => bm,
+       i: () => Vm,
+       j: () => Dm
+     });
+     var am = Qm(2695),
+       Xm = Qm(2724),
+       Om = Qm(10860),
+       nm = Qm(10867),
+       gm = Qm(7234),
+ ... (16 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1570-L1583` → after: `L450-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L450-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L450-L457) · [Before (L1570-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1570-L1583)

```diff
-         return "off" === Hm
-       }));
-       return (0, Rm.jsxs)("ul", {
-         children: [(0, Rm.jsxs)("li", {
-           children: ["Countries and territories: ", Qm.format(mm), "."]
-         }), Hm.map((mm => {
-           let {
-             country: Hm,
-             names: Um
-           } = mm;
-           return (0, Rm.jsxs)("li", {
-             children: ["In ", Hm, ": ", Qm.format(Um), "."]
-           }, Hm)
-         }))]
+       await tm(null === am ? Qm : {
+         bytes: Qm.bytes,
+         source: {
+           ...Qm.source,
+           followEntityId: am
+         }
+       }, {
+         fromStart: "start" === xm.from
```

#### 23. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1588-L1621` → after: `L504-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L504-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L504-L561) · [Before (L1588-L1621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1588-L1621)

```diff
-       return (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Rm.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, Rm.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, Rm.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, Rm.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, Rm.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, Rm.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, Rm.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
- ... (18 more removed lines; see GitHub link above)
+       const {
+         websocketUrl: mm,
+         replay: xm
+       } = am.gameBridge.latest("connectedGame");
+       return null !== mm && !xm
+     }
+     async function tm(mm, xm) {
+       let {
+         fromStart: Qm
+       } = xm;
+       await Am({
+         bytes: mm.bytes,
+         source: Qm ? {
+           ...mm.source,
+           fromStart: Qm
+         } : mm.source
+ ... (42 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1625-L1633` → after: `L565-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L565-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L565-L587) · [Before (L1625-L1633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1625-L1633)

```diff
-       return (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Rm.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, Rm.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, Rm.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+       const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
+       return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
+         const xm = mm.includes(Km),
+           Qm = xm ? Km : cm,
+           Xm = mm.indexOf(Qm),
+           Om = Xm < 0 ? mm : mm.slice(0, Xm);
+         if (!(0, am.j)(Om)) return null;
+         if (Xm < 0) return {
+           key: Om,
+           start: {
+             from: "start",
+             followEntityId: null
+           }
+         };
+         const nm = mm.slice(Xm + Qm.length);
+         return "" === nm || nm.startsWith("~") ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1639-L1718` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L591) · [Before (L1639-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1639-L1718)

```diff
-       return (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Rm.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, Rm.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, Rm.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, Rm.jsxs)("ul", {
-           children: [(0, Rm.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, Rm.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, Rm.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, Rm.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
```

#### 26. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1722-L1761` → after: `L595-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L595-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L595-L617) · [Before (L1722-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1722-L1761)

```diff
-       let {
-         section: Hm
-       } = mm;
-       return (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Rm.jsxs)("h3", {
-           children: [Hm, " The AI Helper in the Code Editor"]
-         }), (0, Rm.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, Rm.jsxs)("ul", {
-           children: [(0, Rm.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: Nm.f,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, Rm.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
+       if (null === xm) return mm;
+       const Qm = new URL(mm, window.location.origin);
+       return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
+     }
+     async function Vm(mm) {
+       (0, Ym.l)(Ym.d.matchDownloading);
+       try {
+         return {
+           bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
+           source: {
+             fileName: mm.slice(mm.lastIndexOf("/") + 1),
+             matchKey: mm
+           }
+         }
+       } catch (xm) {
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1765-L1853` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L665) · [Before (L1765-L1853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1765-L1853)

```diff
-       let {
-         section: Hm
-       } = mm;
-       return (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Rm.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, Rm.jsxs)("table", {
-           children: [(0, Rm.jsxs)("tr", {
-             children: [(0, Rm.jsx)("td", {
-               children: (0, Rm.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Rm.jsx)("td", {
-               children: (0, Rm.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       am = mm
```

#### 28. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1857-L2025` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L669) · [Before (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L1857-L2025)

```diff
-       const {
-         t: mm
-       } = (0, Am.I)(), Hm = !(0, Bm.shouldUseUkPrivacyPolicy)(), Um = am.d ? "2.7" : "2.5";
-       return (0, Rm.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Rm.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: mm("homePage:privacyPolicy")
-         }), (0, Rm.jsx)("p", {
-           children: (0, Rm.jsxs)("em", {
-             children: ["Last updated: ", bm.j.toLocaleDateString()]
-           })
-         }), (0, Rm.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, Rm.jsx)("h2", {
-           children: "1. Who We Are"
- ... (153 more removed lines; see GitHub link above)
+       return am
```

#### 29. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2028-L2045` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L725-L726) · [Before (L2028-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L2028-L2045)

```diff
-     function zm() {
-       const {
-         adMobPrivacyOptionsRequired: mm
-       } = (0, Fm.l)(["adMobPrivacyOptionsRequired"]);
-       if (!mm) return null;
-       return (0, Rm.jsx)(Pm.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await hm.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (mm) {
-               console.error("Failed to open AdMob privacy options:", mm)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function Xm(mm) {
+       return "object" === typeof mm && null !== mm && mm.reason === am.reason
```

#### 30. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L2048-L2065` → after: `L733-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L733-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/192.js#L733-L743) · [Before (L2048-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/192.js#L2048-L2065)

```diff
-     function Jm() {
-       return (0, xm.useEffect)((() => {
-         const mm = window.location.hash.slice(1);
-         var Hm;
-         "" !== mm && (null === (Hm = document.getElementById(mm)) || void 0 === Hm || Hm.scrollIntoView())
-       }), []), (0, Rm.jsxs)(Rm.Fragment, {
-         children: [(0, Dm.isDiscordClient)() && (0, Rm.jsx)(Rm.Fragment, {
-           children: (0, Rm.jsx)(Pm.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, Lm.o)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, Rm.jsx)(zm, {}), (0, Rm.jsx)(km.e, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function cm(mm) {
+       return "string" === typeof mm && Ym.test(mm)
+     }
+     const Km = /^[0-9A-Za-z_-]{1,24}$/;
+     const ym = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${Ym.source})|(${ym.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+ 
+     function em(mm) {
+       return cm(mm) || function(mm) {
+         return "string" === typeof mm && ym.test(mm)
+       }(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193];
+ export const ids = [193, 194];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L4-L27) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10992: (mm, Hm, Um) => {
+   10986: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm
+     });
+     var am = Qm(1375);
+ 
+     function Xm(mm) {
+       let {
+         href: xm,
+         children: Qm
+       } = mm;
+       return (0, am.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: xm,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L9-L11` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L32-L34) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L9-L11)

```diff
-       b: () => Dm,
-       e: () => Fm,
-       f: () => Lm,
+       c: () => nm,
+       d: () => Km,
+       g: () => cm,
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L13` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L36) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L13)

```diff
-       m: () => Bm
+       k: () => gm
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L38-L40) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L15-L17)

```diff
-     var dm = Um(1471),
-       xm = Um(10997),
-       Am = Um(1361);
+     var am = Qm(1469),
+       Xm = Qm(10986),
+       Om = Qm(1375);
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L50) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L27)

```diff
-       } = (0, dm.I)();
+       } = (0, am.A)();
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L29` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L52) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L29)

```diff
-         children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Am.jsx)(xm.d, {
+         children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Om.jsx)(Xm.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L32` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L55) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L32)

```diff
-         }), " ", (0, Am.jsx)(xm.d, {
+         }), " ", (0, Om.jsx)(Xm.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L65) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L42)

```diff
-       } = (0, dm.I)();
+       } = (0, am.A)();
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L44` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L67) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L44)

```diff
-         children: [mm("superBotXd:deepSeekNotice"), " ", (0, Am.jsx)(xm.d, {
+         children: [mm("superBotXd:deepSeekNotice"), " ", (0, Om.jsx)(Xm.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L77) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L54)

```diff
-       } = (0, dm.I)();
+       } = (0, am.A)();
```

#### 12. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L56` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L79) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L56)

```diff
-         children: [mm("aiHelperChatGpt:notice"), " ", (0, Am.jsx)(xm.d, {
+         children: [mm("aiHelperChatGpt:notice"), " ", (0, Om.jsx)(Xm.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L59` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/193.js#L82) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/193.js#L59)

```diff
-         }), " ", (0, Am.jsx)(xm.d, {
+         }), " ", (0, Om.jsx)(Xm.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L2)

```diff
- export const ids = [193, 194, 712];
+ export const ids = [194];
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L4) · [Before (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L4-L27)

```diff
-   10997: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => xm
-     });
-     var dm = Um(1361);
- 
-     function xm(mm) {
-       let {
-         href: Hm,
-         children: Um
-       } = mm;
-       return (0, dm.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Hm,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (8 more removed lines; see GitHub link above)
+   10979: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L32-L34` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L9-L11) · [Before (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L32-L34)

```diff
-       b: () => Dm,
-       e: () => Fm,
-       f: () => Lm,
+       c: () => nm,
+       d: () => Km,
+       g: () => cm,
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L36` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L13) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L36)

```diff
-       m: () => Bm
+       k: () => gm
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L15-L17) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L38-L40)

```diff
-     var dm = Um(1471),
-       xm = Um(10997),
-       Am = Um(1361);
+     var am = Qm(1469),
+       Xm = Qm(10986),
+       Om = Qm(1375);
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L27) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L50)

```diff
-       } = (0, dm.I)();
+       } = (0, am.A)();
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L52` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L29) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L52)

```diff
-         children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Am.jsx)(xm.d, {
+         children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Om.jsx)(Xm.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L55` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L32) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L55)

```diff
-         }), " ", (0, Am.jsx)(xm.d, {
+         }), " ", (0, Om.jsx)(Xm.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L42) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L65)

```diff
-       } = (0, dm.I)();
+       } = (0, am.A)();
```

#### 10. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L67` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L44) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L67)

```diff
-         children: [mm("superBotXd:deepSeekNotice"), " ", (0, Am.jsx)(xm.d, {
+         children: [mm("superBotXd:deepSeekNotice"), " ", (0, Om.jsx)(Xm.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L54) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L77)

```diff
-       } = (0, dm.I)();
+       } = (0, am.A)();
```

#### 12. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L79` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L56) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L79)

```diff
-         children: [mm("aiHelperChatGpt:notice"), " ", (0, Am.jsx)(xm.d, {
+         children: [mm("aiHelperChatGpt:notice"), " ", (0, Om.jsx)(Xm.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L82` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/194.js#L59) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/194.js#L82)

```diff
-         }), " ", (0, Am.jsx)(xm.d, {
+         }), " ", (0, Om.jsx)(Xm.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [195];
+ export const ids = [194, 195, 714];
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/195.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/195.js#L4-L6)

```diff
-   11e3: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => Am
+   10986: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/195.js#L8-L45) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/195.js#L8-L9)

```diff
-     var dm = Um(1471),
-       xm = Um(1361);
+     var am = Qm(1375);
+ 
+     function Xm(mm) {
+       let {
+         href: xm,
+         children: Qm
+       } = mm;
+       return (0, am.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: xm,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Qm, " ", (0, am.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L14-L244` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L50-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/195.js#L50-L84) · [Before (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/195.js#L14-L244)

```diff
-       } = (0, dm.I)();
-       return (0, xm.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, xm.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: mm("homePage:termsOfService")
-         }), (0, xm.jsx)("p", {
-           children: (0, xm.jsx)("em", {
-             children: "Last updated: December 22, 2026"
-           })
-         }), (0, xm.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, xm.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, xm.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (215 more removed lines; see GitHub link above)
+       } = (0, am.A)();
+       return (0, Om.jsxs)(Om.Fragment, {
+         children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Om.jsx)(Xm.e, {
+           href: cm,
+           children: mm("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Om.jsx)(Xm.e, {
+           href: Km,
+           children: mm("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function em() {
+       const {
+         t: mm
+       } = (0, am.A)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   11002: (mm, Hm, Um) => {
+   10988: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L13` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/196.js#L8-L9) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/196.js#L8-L13)

```diff
-     var dm = Um(1957),
-       xm = Um(50),
-       Am = Um(106),
-       Dm = Um(2008),
-       Bm = Um(2565),
-       Pm = Um(1361);
+     var am = Qm(1469),
+       Xm = Qm(1375);
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L16-L36` → after: `L12-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L12-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/196.js#L12-L245) · [Before (L16-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/196.js#L16-L36)

```diff
-       const mm = (0, Dm.A)();
-       return (0, xm.useEffect)((() => {
-         const Hm = Am.currentUrl.getSearchParam("code");
-         Am.currentUrl.removeSearchParam("code"), null === Hm && (console.error("No authorization code found in the URL"), window.close());
-         const Um = {
-           type: `oauth_authentication_${mm.providerName}`,
-           code: Hm
-         };
-         for (const mm of (0, Bm.f)(window.location.origin)) {
-           var dm;
-           null === (dm = window.opener) || void 0 === dm || dm.postMessage(Um, mm)
-         }
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       }), [mm.providerName]), (0, Pm.jsx)("div", {
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: mm
+       } = (0, am.A)();
+       return (0, Xm.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Xm.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: mm("homePage:termsOfService")
+         }), (0, Xm.jsx)("p", {
+           children: (0, Xm.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, Xm.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, Xm.jsx)("h3", {
+           children: "1. General Information"
+ ... (218 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/197.js#L4)

```diff
-   11005: (mm, Hm, Um) => {
+   10991: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L8-L173` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/197.js#L8-L13) · [Before (L8-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/197.js#L8-L173)

```diff
-     var dm = Um(7897),
-       xm = Um(50),
-       Am = Um(2008),
-       Dm = Um(1319),
-       Bm = Um.n(Dm),
-       Pm = Um(11013),
-       Lm = Um(1844),
-       Fm = Um(1997),
-       hm = Um(7684),
-       bm = Um(1946),
-       am = Um(5958),
-       km = Um(7689),
-       Rm = Um(2317),
-       lm = Um(7679),
-       Im = Um(1376),
-       Nm = Um(1988),
- ... (150 more removed lines; see GitHub link above)
+     var am = Qm(1949),
+       Xm = Qm(54),
+       Om = Qm(102),
+       nm = Qm(2014),
+       gm = Qm(2564),
+       Ym = Qm(1375);
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L176-L210` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L16-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/197.js#L16-L35) · [Before (L176-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/197.js#L176-L210)

```diff
-       var mm, Hm, Um, Dm;
-       const {
-         t: Km
-       } = (0, Mm.I)(), Qm = (0, Fm.useNavigatePreserveSearch)(), cm = (0, Am.q)(), {
-         userContext: Xm,
-         isUserContextUpdating: jm
-       } = (0, Im.e)(), [nm, Tm] = (0, Zm.e)(), [em, Sm] = (0, Zm.d)(), rm = (0, xm.useRef)(!1), [gm, ym] = (0, hm.n)(), Em = (0, qm.z)(gm), [Vm, Wm] = (0, xm.useState)(null !== (mm = Em.searchQuery) && void 0 !== mm ? mm : ""), Om = (0, xm.useRef)(null), {
-         searchQuery: fm
-       } = Em;
-       (0, xm.useEffect)((() => {
-         Wm(null !== fm && void 0 !== fm ? fm : ""), Om.current && (Om.current.value = null !== fm && void 0 !== fm ? fm : "")
-       }), [fm]);
-       const [Gm, wm] = (0, xm.useState)(null), [Ym, im] = (0, xm.useState)(!1), [mH, HH] = (0, xm.useState)(!1), [UH, dH] = (0, xm.useState)(0), xH = (0, xm.useRef)(0), AH = JSON.stringify(Em), {
-         label: DH,
-         goBack: BH
-       } = (0, om.h)();
- ... (19 more removed lines; see GitHub link above)
+       const mm = (0, nm.C)();
+       return (0, Xm.useEffect)((() => {
+         const xm = Om.currentUrl.getSearchParam("code");
+         Om.currentUrl.removeSearchParam("code"), null === xm && (console.error("No authorization code found in the URL"), window.close());
+         const Qm = {
+           type: `oauth_authentication_${mm.providerName}`,
+           code: xm
+         };
+         for (const mm of (0, gm.f)(window.location.origin)) {
+           var am;
+           null === (am = window.opener) || void 0 === am || am.postMessage(Qm, mm)
+         }
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       }), [mm.providerName]), (0, Ym.jsx)("div", {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L4-L6)

```diff
-   11015: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Bm
+   11e3: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Im
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L8-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L8)

```diff
-     var dm = Um(1319),
+     var am = Qm(7907),
+       Xm = Qm(54),
+       Om = Qm(2014),
+       nm = Qm(1349),
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L10-L11` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L13-L32) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L10-L11)

```diff
-       Am = Um(1471),
-       Dm = Um(1361);
+       Ym = Qm(11011),
+       cm = Qm(1835),
+       Km = Qm(2007),
+       ym = Qm(7712),
+       em = Qm(1934),
+       Fm = Qm(6111),
+       bm = Qm(7715),
+       Vm = Qm(2307),
+       Dm = Qm(7705),
+       um = Qm(1394),
+       Pm = Qm(1994),
+       tm = Qm(1485),
+       Jm = Qm(89),
+       Am = Qm(1469),
+       Zm = Qm(1949),
+       km = Qm(715),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L15-L16` → after: `L36-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L36-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L36-L113) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L15-L16)

```diff
-         item: Hm,
-         className: Um
+         pack: xm,
+         view: Qm,
+         favourite: am,
+         notice: Xm
+       } = mm;
+       const {
+         width: Om,
+         height: nm
+       } = Ym.w.thumb, {
+         live: ym
+       } = xm;
+       return (0, rm.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, rm.jsx)(Tm.e, {
+           level: 3,
+           size: "medium",
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L20-L26` → after: `L117-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L117-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L117-L161) · [Before (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L20-L26)

```diff
-       } = (0, Am.I)();
-       return null === Hm.renderId || Hm.previewsOutdated ? (0, Dm.jsx)("div", {
-         className: xm()("ShaderPackPreviewsNotice", Um),
-         children: (0, Dm.jsx)("span", {
-           children: dm(null === Hm.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = (0, Am.A)(), cm = (0, sm.g)(), Km = Date.now(), ym = null === xm ? 0 : "owned" === xm.kind ? xm.packs.length : xm.page.results.length;
+       return (0, rm.jsxs)("div", {
+         className: gm()("ShaderPackBrowseResults", {
+           Loading: Qm && null !== xm
+         }),
+         children: [Qm && null === xm && (0, rm.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, rm.jsx)(Zm.c, {})
+         }), am && (0, rm.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [Ym("shaderPackListing:loadFailed"), (0, rm.jsx)(em.f, {
+             onClick: Xm,
+             children: Ym("general:tryAgain")
+           })]
+         }), "listing" === (null === xm || void 0 === xm ? void 0 : xm.kind) && ym > 0 && (0, rm.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L41-L45` → after: `L165-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L165-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L165-L176) · [Before (L41-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L41-L45)

```diff
-       let {
-         selected: Hm,
-         onSelect: Um,
-         imageUrl: dm
-       } = mm;
+       return "mine" === mm.section ? "shaderPackListing:noOwnPacks" : (0, om.r)(mm) ? "general:noResults" : "favourites" === mm.section ? "shaderPackListing:noFavourites" : "general:noResults"
+     }
+     var hm = Qm(7966),
+       Um = Qm(11025);
+     const Nm = 24,
+       wm = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function Im() {
+       var mm, xm, Qm, nm;
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L48-L101` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L179) · [Before (L48-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L48-L101)

```diff
-       } = (0, Dm.I)();
-       return (0, Pm.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Am.K.map((mm => {
-           const Am = dm(mm);
-           return (0, Pm.jsxs)("button", {
-             type: "button",
-             "aria-pressed": mm === Hm,
-             className: xm()("ShaderPackViewOption", {
-               Selected: mm === Hm
-             }),
-             onClick: () => {
-               Um(mm)
-             },
-             children: [null !== Am && (0, Pm.jsx)("img", {
-               src: Am,
- ... (38 more removed lines; see GitHub link above)
+       } = (0, Am.A)(), km = (0, Km.useNavigatePreserveSearch)(), Sm = (0, Om.s)(), {
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L104-L106` → after: `L182-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L182-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L182-L193) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L104-L106)

```diff
-       } = (0, Bm.e)(), [Um, xm] = (0, dm.useState)(null), Dm = (0, dm.useRef)(new Set);
- 
-       function Pm(mm, Hm) {
+       } = (0, um.d)(), [fm, Im] = (0, sm.d)(), [Em, Bm] = (0, sm.c)(), pm = (0, Xm.useRef)(!1), [lm, Mm] = (0, ym.p)(), im = (0, om.A)(lm), [Wm, jm] = (0, Xm.useState)(null !== (mm = im.searchQuery) && void 0 !== mm ? mm : ""), qm = (0, Xm.useRef)(null), {
+         searchQuery: zm
+       } = im;
+       (0, Xm.useEffect)((() => {
+         jm(null !== zm && void 0 !== zm ? zm : ""), qm.current && (qm.current.value = null !== zm && void 0 !== zm ? zm : "")
+       }), [zm]);
+       const [Lm, Cm] = (0, Xm.useState)(null), [Rm, Hm] = (0, Xm.useState)(!1), [mx, xx] = (0, Xm.useState)(!1), [Qx, ax] = (0, Xm.useState)(0), Xx = (0, Xm.useRef)(0), Ox = JSON.stringify(im), {
+         label: nx,
+         goBack: gx
+       } = (0, hm.l)();
+ 
+       function Yx(mm) {
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L108-L109` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L195-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L195-L199) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L108-L109)

```diff
-           const dm = new Set(Um);
-           return Hm ? dm.add(mm) : dm.delete(mm), dm
+           (0, om.ab)(xm, {
+             ...im,
+             pageNumber: 1,
+             ...mm
+           })
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L112` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L202-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L202-L212) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L112)

```diff
-       return (0, dm.useEffect)((() => {
+ 
+       function vx() {
+         const mm = Wm.trim() || null;
+         Yx({
+           searchQuery: mm,
+           ...null !== mm && !pm.current && (0, om.k)(im) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, Dm.c)(gx), (0, Xm.useEffect)((() => {
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L114-L116` → after: `L214-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L214-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L214-L238) · [Before (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L114-L116)

```diff
-         let Um = !1;
-         return Am.d.getFavouriteShaderPacks(mm).then((mm => {
-           Um || xm(new Set(mm))
+         const mm = ++Xx.current,
+           xm = JSON.parse(Ox);
+         Hm(!0), xx(!1), async function(mm) {
+           if ("mine" === mm.section) return {
+             kind: "owned",
+             packs: await Pm.b.getOwnedShaderPacks(Tm)
+           };
+           const xm = "favourites" === mm.section,
+             Qm = xm && (0, om.k)(mm),
+             am = await Pm.b.getShaderPacks(Tm, {
+               sort: xm ? om.g : mm.sort,
+               features: Qm ? [] : mm.withFeatures,
+               withoutFeatures: Qm ? [] : mm.withoutFeatures,
+               searchQuery: mm.searchQuery,
+               pageNumber: mm.pageNumber,
+               pageSize: Nm,
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L118-L131` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L240-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L240-L253) · [Before (L118-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L118-L131)

```diff
-           console.error("Failed to get favourite shader packs", mm), Um || xm(new Set)
-         })), () => {
-           Um = !0
-         }
-       }), [mm, Hm]), {
-         isFavourite: mm => null === Um ? null : Um.has(mm),
-         toggle: function(Hm) {
-           if (null === Um || Dm.current.has(Hm)) return;
-           Dm.current.add(Hm);
-           const dm = !Um.has(Hm);
-           Pm(Hm, dm), (dm ? Am.d.favouriteShaderPack(mm, Hm) : Am.d.unfavouriteShaderPack(mm, Hm)).catch((mm => {
-             console.error("Failed to change a favourite shader pack", mm), Pm(Hm, !dm)
-           })).finally((() => {
-             Dm.current.delete(Hm)
+           Xx.current === mm && (console.error("Failed to get shader packs", xm), Cm(null), xx(!0))
+         })).finally((() => {
+           Xx.current === mm && Hm(!1)
+         }))
+       }), [Ox, Tm, dm, Qx]);
+       const [cx, Kx] = (0, Xm.useState)(null), yx = null !== (Qm = null === (nm = ("listing" === (null === Lm || void 0 === Lm ? void 0 : Lm.kind) ? Lm.page.results : (null !== (xm = null === Lm || void 0 === Lm ? void 0 : Lm.packs) && void 0 !== xm ? xm : []).flatMap((mm => mm.l … [truncated]
+       (0, Xm.useEffect)((() => {
+         null !== yx && Kx(yx)
+       }), [yx]);
+       const ex = "mine" === im.section,
+         Fx = (0, om.n)(Tm),
+         bx = mm => {
+           "explore" !== im.section && (mm.stopPropagation(), mm.preventDefault(), Yx({
+             section: "explore"
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L133-L428` → after: `L255-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L255-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/198.js#L255-L432) · [Before (L133-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/198.js#L133-L428)

```diff
-         }
-       }
-     }
-   },
-   11010: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       A: () => Xm,
-       E: () => bm,
-       H: () => Jm,
-       J: () => om,
-       L: () => zm,
-       P: () => Lm,
-       R: () => Bm,
-       V: () => Cm,
-       Z: () => nm,
-       ab: () => lm,
- ... (280 more removed lines; see GitHub link above)
+         };
+       return (0, rm.jsxs)("div", {
+         className: gm()("ShaderPackBrowse AnimFadeIn", (0, am.o)()),
+         children: [(0, rm.jsx)(em.e, {
+           padBack: !0,
+           onClick: gx,
+           children: nx
+         }), (0, rm.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, rm.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, rm.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: Zm("shaderPackListing:title")
+             }), (0, rm.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+ ... (162 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L2)

```diff
- export const ids = [199, 206];
+ export const ids = [199];
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L4-L6)

```diff
-   45394: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       ShaderPackCategory: () => bH
+   11013: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => gm
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L8-L192` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L8) · [Before (L8-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L8-L192)

```diff
-     var dm = Um(50),
-       xm = Um(1946),
-       Am = Um(1471),
-       Dm = Um(92),
-       Bm = Um(11061),
-       Pm = Um(977),
-       Lm = Um(6419),
-       Fm = Um(11107),
-       hm = Um(11093),
-       bm = Um(11114),
-       am = Um(11102),
-       km = Um(6392),
-       Rm = Um(6431),
-       lm = Um(7951),
-       Im = Um(11116),
-       Nm = Um(11135),
- ... (169 more removed lines; see GitHub link above)
+     var am = Qm(1349),
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L194-L366` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L10-L11) · [Before (L194-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L194-L366)

```diff
-       Gm = Um(8811),
-       wm = Um(1844),
-       Ym = Um(11047);
-     const im = {
-         ready: "shaderPack:statusReady",
-         readyAfterReload: "shaderPack:statusReadyAfterReload",
-         noWebGpu: "shaderPack:statusNoWebGpu",
-         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
-         failed: "shaderPack:statusFailed",
-         failedRecheck: "shaderPack:statusFailedRecheck",
-         wrongApiVersion: "shaderPack:statusWrongApiVersion",
-         checking: "shaderPack:statusChecking",
-         unchecked: "shaderPack:statusUnchecked",
-         noCompiler: "shaderPack:statusNoCompiler"
-       },
-       mH = {
- ... (157 more removed lines; see GitHub link above)
+       Om = Qm(1469),
+       nm = Qm(1375);
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L375` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L15-L16) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L375)

```diff
-         setApplySettingsCallback: Um
+         item: xm,
+         className: Qm
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L379-L624` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L20-L26) · [Before (L379-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L379-L624)

```diff
-       } = (0, Am.I)(), pm = Vm(ym()), [Mm, Km] = (0, dm.useState)(null), Qm = FH(Rm.shaderPackPresetV2ShowsLow) && null === Mm, Xm = FH(Rm.shaderPackPresetV2OffersLow), Zm = (0, dm.useRef)(!1);
-       (0, dm.useEffect)((() => {
-         Qm && (Zm.current = !0)
-       }), [Qm]);
-       const [om, zm] = (0, dm.useState)(null), [Jm, um] = (0, dm.useState)(null), [Tm, em] = (0, dm.useState)(null), [Sm] = (0, dm.useState)(Pm.f), [rm, gm] = (0, dm.useState)(!1), [Em, Om] = (0, dm.useState)(!0), [fm, Gm] = (0, dm.useState)(!1), wm = (0, AH.e)(), [Ym, im] = (0,  … [truncated]
-         loading: mH,
-         error: HH,
-         setError: DH,
-         onFiles: bH
-       } = (0, nm.e)((async mm => {
-         const Hm = await (0, Bm.loadPageShaderPackCompiler)();
-         if (!Hm) return void DH(sm("shaderPack:compilerUnavailable"));
-         um(Hm);
-         const Um = (0, Fm.toStoredShaderPack)(mm, await (0, hm.i)(Hm, mm.files));
-         await (0, Fm.saveShaderPack)(Um, Hm) ? (zm(null), Km(Um), aH(Mm, Um, Hm)) : DH(sm("shaderPack:saveFailed"))
-       }));
- ... (230 more removed lines; see GitHub link above)
+       } = (0, Om.A)();
+       return null === xm.renderId || xm.previewsOutdated ? (0, nm.jsx)("div", {
+         className: Xm()("ShaderPackPreviewsNotice", Qm),
+         children: (0, nm.jsx)("span", {
+           children: am(null === xm.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L627` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L29) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L627)

```diff
-   11050: (mm, Hm, Um) => {
+   11025: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L629-L630` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L31) · [Before (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L629-L630)

```diff
-       b: () => Rm,
-       e: () => lm
+       b: () => cm
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L632-L633` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L33) · [Before (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L632-L633)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
+     var am = Qm(1349),
```

#### 10. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L635-L643` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L35-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L35-L38) · [Before (L635-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L635-L643)

```diff
-       Dm = Um(8769),
-       Bm = Um(1957),
-       Pm = Um(1844),
-       Lm = Um(1471),
-       Fm = Um(11052),
-       hm = Um(6756),
-       bm = Um(8809),
-       am = Um(8822),
-       km = Um(1361);
+       Om = Qm(11011),
+       nm = Qm(1469),
+       gm = Qm(11007),
+       Ym = Qm(1375);
```

#### 11. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L647-L650` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L42-L44) · [Before (L647-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L647-L650)

```diff
-         busy: Hm,
-         disabled: Um,
-         onFiles: dm,
-         footer: xm
+         selected: xm,
+         onSelect: Qm,
+         imageUrl: am
```

#### 12. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L654-L691` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L48-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L48-L69) · [Before (L654-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L654-L691)

```diff
-       } = (0, Lm.I)(), {
-         getRootProps: hm,
-         getInputProps: bm,
-         isDragActive: Rm,
-         open: lm
-       } = (0, Dm.b)({
-         onDrop: dm,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Um
-       });
-       return (0, km.jsxs)("div", {
-         ...hm({
-           className: Am()("ShaderPackDropZone", {
-             ActiveDrag: Rm,
- ... (22 more removed lines; see GitHub link above)
+       } = (0, nm.A)();
+       return (0, Ym.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Om.K.map((mm => {
+           const Om = am(mm);
+           return (0, Ym.jsxs)("button", {
+             type: "button",
+             "aria-pressed": mm === xm,
+             className: Xm()("ShaderPackViewOption", {
+               Selected: mm === xm
+             }),
+             onClick: () => {
+               Qm(mm)
+             },
+             children: [null !== Om && (0, Ym.jsx)("img", {
+               src: Om,
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L693-L700` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L71-L72) · [Before (L693-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L693-L700)

```diff
-           })]
-         }), xm && (0, km.jsx)("div", {
-           className: "ShaderPackDropZoneFooter",
-           onDrop: mm => {
-             mm.preventDefault()
-           },
-           children: xm
-         })]
+           }, mm)
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L727` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/199.js#L76) · [Before (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/199.js#L727)

```diff
-   11116: (mm, Hm, Um) => {
+   11018: (mm, xm, Qm) => {
```
