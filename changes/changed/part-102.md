# Changed — Bundle Modifications Report (Part 102 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `102 / 210` (**246** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 101](part-101.md) · [Part 103 →](part-103.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/main.js` (1363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 989. `bundles/bloxd.io/main.js` (Changed code · before: `L25689-L25691` → after: `L110374-L110375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110374-L110375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110374-L110375) · [Before (L25689-L25691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25689-L25691)

```diff
- 
-           function nD(DD) {
-             return (0, cD.t)(DD)
+           setInFlight(UU, pU) {
+             this.getInFlight(UU) !== pU && (this.inFlight.set(UU, pU), this.notify())
```

#### 990. `bundles/bloxd.io/main.js` (Changed code · before: `L25693-L25696` → after: `L110377-L110378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110377-L110378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110377-L110378) · [Before (L25693-L25696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25693-L25696)

```diff
- 
-           function sD(DD) {
-             const ED = (0, cD.r)(DD);
-             return ED && (0, mD.xc)(ED) ? ED : null
+           addInFlight(UU, pU) {
+             this.setInFlight(UU, Math.max(0, this.getInFlight(UU) + pU))
```

#### 991. `bundles/bloxd.io/main.js` (Changed code · before: `L25698-L25714` → after: `L110380-L110383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110380-L110383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110380-L110383) · [Before (L25698-L25714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25698-L25714)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => mD,
-             e: () => cD
-           });
-           const cD = ["arcadeMode", "backrooms", "bedwars", "bedwars_1v1", "bedwars_4v4", "bedwars_4v4v4v4", "bedwars_duo", "bedwars_solo", "bedwars_trio", "bingo", "brainrotBedwars", "bridge", "bridgeBattle", "buildAFactory2", "carDash", "classic", "classic_2d", "classic_anarchy … [truncated]
-             mD = ["ranked", "customGames", "survivalFactory", "parkourPlace", "holidayPlace"]
-         }, , , , , (DD, ED, aD) => {
-           function cD(DD) {
-             const ED = [],
-               aD = DD => {
-                 if (Array.isArray(DD))
-                   for (const ED of DD) aD(ED);
-                 else ED.push(DD)
-               };
-             for (const cD of Object.values(DD.availableGameNamesWithVariation)) cD && aD(cD);
- ... (1 more removed lines; see GitHub link above)
+           subscribe(UU) {
+             return this.listeners.add(UU), () => {
+               this.listeners.delete(UU)
+             }
```

#### 992. `bundles/bloxd.io/main.js` (Changed code · before: `L25716-L25717` → after: `L110385-L110389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110385-L110389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110385-L110389) · [Before (L25716-L25717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25716-L25717)

```diff
- 
-           function mD(DD) {
+           getLanding(UU) {
+             var pU, aU;
+             return null !== (pU = null === (aU = this.landings.get(UU)) || void 0 === aU ? void 0 : aU.at(-1)) && void 0 !== pU ? pU : null
+           }
+           getLandings(UU) {
```

#### 993. `bundles/bloxd.io/main.js` (Changed code · before: `L25719-L25739` → after: `L110391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110391) · [Before (L25719-L25739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25719-L25739)

```diff
-             return [...cD(DD), ...null !== (ED = DD.openGamesOffHomePage) && void 0 !== ED ? ED : []]
-           }
-           aD.d(ED, {
-             c: () => cD,
-             e: () => mD
-           })
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => nD,
-             g: () => mD,
-             j: () => uD,
-             m: () => yD,
-             q: () => SD,
-             u: () => ID,
-             w: () => kD
-           });
- ... (5 more removed lines; see GitHub link above)
+             return [...null !== (pU = this.landings.get(UU)) && void 0 !== pU ? pU : []].reverse()
```

#### 994. `bundles/bloxd.io/main.js` (Changed code · before: `L25741-L25813` → after: `L110393-L110395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110393-L110395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110393-L110395) · [Before (L25741-L25813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25741-L25813)

```diff
-           const TD = {
-               parkourPlace: "parkourObby",
-               holidayPlace: "other"
-             },
-             vD = "classic_playerSchematic|dR2m6qyt6euJs6N6nmMpD",
-             nD = {
-               parkourPlace: [{
-                 id: "coolParkour",
-                 category: "Cool Parkour",
-                 displayTranslationKey: "customGame:coolParkour",
-                 tintColour: "#3478db",
-                 selectedGames: ["classic_playerSchematic|jIfAJMhswKPXQjVMG5Bo4", "classic_playerSchematic|d9obQf6_rqQKEcaT9Tm2a", "classic_playerSchematic|OU880KInxcJrP66zAlGCU", "classic_playerSchematic|EXTuVGBlNOGyBQqNp4zY6"],
-                 maxGames: 4
-               }, {
-                 id: "progressiveParkour",
-                 category: "Progressive Parkour",
- ... (57 more removed lines; see GitHub link above)
+           hasLanding(UU, pU) {
+             var aU, EU;
+             return null !== (aU = null === (EU = this.landings.get(UU)) || void 0 === EU ? void 0 : EU.includes(pU)) && void 0 !== aU && aU
```

#### 995. `bundles/bloxd.io/main.js` (Changed code · before: `L25815-L25820` → after: `L110397-L110402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110397-L110402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110397-L110402) · [Before (L25815-L25820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25815-L25820)

```diff
- 
-           function uD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             const aD = sD[DD],
-               mD = void 0 === aD ? 0 : cD.g[aD].startsAt.getTime() - ED;
-             return mD > 0 ? mD : null
+           addLanding(UU, pU) {
+             var aU;
+             const EU = null !== (aU = this.landings.get(UU)) && void 0 !== aU ? aU : [];
+             return this.landings.set(UU, [...EU, pU]), this.notify(), () => {
+               this.landings.set(UU, this.landings.get(UU).filter((UU => UU !== pU))), this.notify()
+             }
```

#### 996. `bundles/bloxd.io/main.js` (Changed code · before: `L25822-L25824` → after: `L110404-L110405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110404-L110405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110404-L110405) · [Before (L25822-L25824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25822-L25824)

```diff
- 
-           function yD(DD) {
-             return DD.flatMap((DD => nD[DD].flatMap((DD => DD.selectedGames))))
+           notify() {
+             for (const UU of this.listeners) UU()
```

#### 997. `bundles/bloxd.io/main.js` (Changed code · before: `L25827-L25889` → after: `L110410-L110561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110410-L110561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110410-L110561) · [Before (L25827-L25889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25827-L25889)

```diff
-           function SD(DD, ED) {
-             return DD.filter((DD => TD[DD] === ED))
-           }
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => vD,
-             g: () => kD,
-             k: () => TD
-           });
-           const cD = new Date("2026-12-26T16:00:00Z"),
-             mD = {
-               startsAt: new Date("2026-12-11T15:00:00Z"),
-               endsAt: cD
-             },
-             kD = {
-               halloween2026: {
- ... (47 more removed lines; see GitHub link above)
+       function dU(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         const [XU, dU] = (0, EU.useState)((() => cU.getInFlight(UU)));
+         return (0, EU.useLayoutEffect)((() => {
+           if (!aU) return;
+           const pU = () => {
+             dU(cU.getInFlight(UU))
+           };
+           return pU(), cU.subscribe(pU)
+         }), [UU, aU]), Math.max(0, pU - XU)
+       }
+ 
+       function HU(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         (0, EU.useLayoutEffect)((() => {
+           if (aU) return cU.addLanding(UU, pU.current)
+ ... (136 more added lines; see GitHub link above)
```

#### 998. `bundles/bloxd.io/main.js` (Changed code · before: `L25891-L25906` → after: `L110563-L110582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110563-L110582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110563-L110582) · [Before (L25891-L25906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25891-L25906)

```diff
-                 prizeGoals: [{
-                   board: "holiday_minutes",
-                   target: 100,
-                   labelKey: "gameEvents:festiveKnit2026MinutesGoal"
-                 }]
-               },
-               jollyJim2026: {
-                 gameName: "snowballForts",
-                 ...mD,
-                 titleKey: "gameEvents:jollyJim2026Title",
-                 descriptionKey: "gameEvents:jollyJim2026Description",
-                 prizePack: "jollyJim2026",
-                 prizeNameKey: "gameEvents:jollyJim2026PrizeName",
-                 leaderboard: {
-                   board: "holiday_round_wins",
-                   titleKey: "gameEvents:jollyJim2026LeaderboardTitle"
+                 children: dU && (0, RU.jsx)(KU.c, {
+                   surface: "socialBar",
+                   bubble: "beside"
+                 })
+               }), null !== fU && "onShopEdge" === uU && (0, RU.jsx)(bU.e, {
+                 deal: fU,
+                 className: "SocialBarShopDealTag",
+                 look: "tag"
+               })]
+             }), null !== fU && "underShop" === uU && (0, RU.jsx)("div", {
+               ref: zU,
+               className: "SocialBarDealChipRow",
+               children: (0, RU.jsx)("button", {
+                 type: "button",
+                 className: "SocialBarDealChipButton",
+                 onClick: () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 999. `bundles/bloxd.io/main.js` (Changed code · before: `L25908-L25912` → after: `L110584-L110787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110584-L110787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110584-L110787) · [Before (L25908-L25912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25908-L25912)

```diff
-                 prizeGoals: [{
-                   board: "holiday_round_wins",
-                   target: 10,
-                   labelKey: "gameEvents:jollyJim2026WinsGoal"
-                 }]
+                 children: (0, RU.jsx)(bU.e, {
+                   deal: fU,
+                   look: "pill"
+                 })
+               })
+             }), YU && (0, RU.jsx)(MU.e, {
+               className: "SocialBarActionButton"
+             })]
+           })
+         })
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => TU
+       });
+       var EU = aU(1423),
+ ... (188 more added lines; see GitHub link above)
```

#### 1000. `bundles/bloxd.io/main.js` (Changed code · before: `L25914-L25918` → after: `L110789-L110798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110789-L110798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110789-L110798) · [Before (L25914-L25918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25914-L25918)

```diff
-             };
- 
-           function TD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-             return ED >= DD.startsAt.getTime() && ED < DD.endsAt.getTime()
+             })
+           })).catch((aU => {
+             (0, fU.j)(aU) ? (0, LU.b)(UU) : console.warn("Buy or gift: the own rank refund preview failed:", aU), pU && cU({
+               key: XU,
+               refund: {
+                 kind: (0, fU.j)(aU) ? "notSold" : "failed"
+               }
+             })
+           })), () => {
+             pU = !1
```

#### 1001. `bundles/bloxd.io/main.js` (Changed code · before: `L25920-L25921` → after: `L110800-L110905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110800-L110905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110800-L110905) · [Before (L25920-L25921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25920-L25921)

```diff
-           const vD = ["overall", "friends"]
-         }, , , , , (DD, ED) => {
+         }), [UU, XU]), null === UU ? null : null !== aU && aU.key === XU ? aU.refund : {
+           kind: "loading"
+         }
+       }
+       var SU = aU(6263),
+         iU = aU(6125),
+         jU = aU(5863),
+         eU = aU(6271),
+         QU = aU(1455);
+ 
+       function tU(UU) {
+         return "rankTime" === UU.product.kind ? "superRank" : UU.product.pack
+       }
+ 
+       function JU(UU) {
+         let {
+ ... (90 more added lines; see GitHub link above)
```

#### 1002. `bundles/bloxd.io/main.js` (Changed code · before: `L25923-L25957` → after: `L110907-L110909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110907-L110909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110907-L110909) · [Before (L25923-L25957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25923-L25957)

```diff
-           ! function() {
-             var cD = {}.hasOwnProperty;
- 
-             function mD() {
-               for (var DD = [], ED = 0; ED < arguments.length; ED++) {
-                 var aD = arguments[ED];
-                 if (aD) {
-                   var kD = typeof aD;
-                   if ("string" === kD || "number" === kD) DD.push(aD);
-                   else if (Array.isArray(aD)) {
-                     if (aD.length) {
-                       var TD = mD.apply(null, aD);
-                       TD && DD.push(TD)
-                     }
-                   } else if ("object" === kD)
-                     if (aD.toString === Object.prototype.toString)
- ... (19 more removed lines; see GitHub link above)
+           if (Mp.current) return;
+           Mp.current = !0, pp({
+             kind: "paying"
```

#### 1003. `bundles/bloxd.io/main.js` (Changed code · before: `L25959-L26015` → after: `L110911-L111563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R110911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L110911-L111563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L110911-L111563) · [Before (L25959-L26015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L25959-L26015)

```diff
-           var cD = aD(442),
-             mD = aD(70),
-             kD = aD(25),
-             TD = aD(1411),
-             vD = aD(28),
-             nD = aD(1415),
-             sD = aD(1424);
-           const ID = new class {
-             constructor(DD) {
-               this.app = DD, this.backHandlers = [], this.dialogGate = null
-             }
-             stack() {
-               return this.app.get("menuStack")
-             }
-             top() {
-               return (0, nD.O)(this.stack())
- ... (41 more removed lines; see GitHub link above)
+           const cU = null !== (EU = null === UU || void 0 === UU ? void 0 : UU.toLowerCase()) && void 0 !== EU ? EU : null,
+             XU = Kp.take(cU, {
+               picks: pU
+             }),
+             {
+               purchaseId: dU,
+               picks: sU
+             } = XU;
+           (0, WU.reportAnalyticsClick)({
+             id: "buy_or_gift.pay",
+             value: `${null!==UU?"gift":"self"}:${tU(aU)}`
+           }), null !== UU && (0, FU.j)("gift.send", fp, sU.giftWrap ? `${aU.id}:${sU.giftWrap}` : aU.id);
+           const hU = await KU.premiumCurrencyWalletStore.purchase(aU.id, UU, sU, jU, dU);
+           if (Kp.settle(cU, XU, hU), Mp.current = !1, hU === HU.h.rankTierNotSold && (0, LU.b)(aU.id), hU) return np.current = !1, Yp((UU => UU + 1)), void(Ap.current && (Ep(hU), pp({
+             kind: "choose"
+           })));
+ ... (637 more added lines; see GitHub link above)
```

#### 1004. `bundles/bloxd.io/main.js` (Changed code · before: `L26017-L26018` → after: `L111565-L111639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111565-L111639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111565-L111639) · [Before (L26017-L26018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26017-L26018)

```diff
-             back() {
-               this.leaveTop(!1)
+           })]
+         })
+       }
+ 
+       function Ap(UU) {
+         let {
+           label: pU,
+           price: aU,
+           disabled: EU,
+           padDefaultFocus: cU,
+           onCancel: XU,
+           onBuy: dU,
+           children: HU
+         } = UU;
+         const {
+           t: sU
+ ... (59 more added lines; see GitHub link above)
```

#### 1005. `bundles/bloxd.io/main.js` (Changed code · before: `L26020-L26021` → after: `L111641-L111651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111641-L111651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111641-L111651) · [Before (L26020-L26021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26020-L26021)

```diff
-             closeTop() {
-               this.leaveTop(!0)
+           }), WU > 0 && (0, Up.jsx)(vp, {
+             shortBy: WU,
+             source: dU,
+             onBuy: null === aU ? void 0 : UU => {
+               (0, LU.j)("gift.topup", KU, `${pU.id}:${UU}`)
+             },
+             onClose: () => {
+               vU(null)
+             },
+             logIn: () => {
+               EU(pU, aU)
```

#### 1006. `bundles/bloxd.io/main.js` (Changed code · before: `L26023-L26027` → after: `L111653-L111694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111653-L111694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111653-L111694) · [Before (L26023-L26027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26023-L26027)

```diff
-             closeBackTo(DD) {
-               for (;
-                 (0, nD.g)(this.stack(), DD) && (0, nD.y)(this.stack()) !== DD;) {
-                 const DD = this.stack();
-                 if (this.closeTop(), this.stack() === DD) return !1
+           }), VU && CU && aU && (0, Up.jsx)(NU.c, {
+             sender: VU,
+             recipientName: aU,
+             picks: CU,
+             onPicks: rU,
+             now: bU
+           }), (0, Up.jsx)(Ap, {
+             label: aU ? `${FU.b} ${nU("general:gift")}` : nU("general:buy"),
+             price: pU.price,
+             disabled: null === fU || WU > 0,
+             padDefaultFocus: null !== VU || null !== sU,
+             onCancel: () => {
+               null !== aU && (0, LU.j)("gift.cancel", KU, pU.id), vU(null)
+             },
+             onBuy: () => {
+               null !== aU && (0, LU.j)("gift.send", KU, CU ? `${pU.id}:${CU.wrap}` : pU.id), vU(TU)
+ ... (26 more added lines; see GitHub link above)
```

#### 1007. `bundles/bloxd.io/main.js` (Changed code · before: `L26029-L26036` → after: `L111696-L111755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111696-L111755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111696-L111755) · [Before (L26029-L26036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26029-L26036)

```diff
-               return (0, nD.y)(this.stack()) === DD
-             }
-             close() {
-               let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-               this.write([], DD)
-             }
-             toggleFromKey(DD) {
-               this.write(sD.C(this.stack(), DD))
+             } : void 0,
+             confirmText: "general:ok",
+             unlockPointerKey: "rankCheckFailed"
+           }), null
+         }
+         return "refund" !== aU.kind ? 0 : await (0, zU.f)(aU) ? aU.premiumCurrency : null
+       }
+       async function Kp(UU, pU, aU, EU) {
+         const cU = (0, XU.g)(UU);
+         if (!cU) return console.warn("Asked to confirm spending on a product the store doesn't sell:", UU), null;
+         const dU = "rankTime" === cU.product.kind && cU.product.tierId === sU.e.id ? await Mp(UU, pU) : 0;
+         if (null === dU) return null;
+         const HU = "cosmeticPack" === cU.product.kind && null === pU ? await cp(cU.product.pack, !0, Date.now()) : null;
+         return (0, YU.e)((UU => (0, Up.jsx)(np, {
+           priced: cU,
+           giftRecipient: pU,
+ ... (44 more added lines; see GitHub link above)
```

#### 1008. `bundles/bloxd.io/main.js` (Changed code · before: `L26038-L26039` → after: `L111757-L112215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R111757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L111757-L112215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L111757-L112215) · [Before (L26038-L26039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26038-L26039)

```diff
-             gameStateChanged() {
-               this.inGame() || this.write(sD.t(this.stack()))
+           })]
+         })
+       }
+       async function bp(UU, pU, aU, EU, cU) {
+         return !0 === await (0, YU.e)((XU => (0, Up.jsx)(Vp, {
+           title: UU,
+           card: "function" === typeof pU ? pU((() => {
+             XU(null)
+           })) : pU,
+           price: aU,
+           source: EU,
+           buyLabel: cU,
+           onDecide: XU
+         })), "SuperGemSpendConfirm")
+       }
+     }, , , , , , , (UU, pU, aU) => {
+ ... (443 more added lines; see GitHub link above)
```

#### 1009. `bundles/bloxd.io/main.js` (Changed code · before: `L26041-L26043` → after: `L112217-L112227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112217-L112227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112217-L112227) · [Before (L26041-L26043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26041-L26043)

```diff
-             registerDialogGate(DD) {
-               return this.dialogGate = DD, () => {
-                 this.dialogGate === DD && (this.dialogGate = null)
+           } catch (dU) {
+             const pU = dU instanceof XU.e && "invalidProof" === dU.code;
+             if (!pU || "googlePlay" !== UU.store) {
+               if (pU && "appStore" === UU.store) return console.error(`Billing: billing refused appStore transaction ${EU}'s proof, which Apple signed, so it stays unfinished: billing's App Store setup or policy refuses it`), {
+                 status: "refused"
+               };
+               {
+                 const pU = (0, XU.g)(dU);
+                 return console[pU ? "error" : "warn"](`Billing: ${UU.store} transaction ${EU} stays unfinished, as its receipt wasn't recorded:`, dU), {
+                   status: pU ? "failed" : "refused"
+                 }
```

#### 1010. `bundles/bloxd.io/main.js` (Changed code · before: `L26046-L26049` → after: `L112230-L112283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112230-L112283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112230-L112283) · [Before (L26046-L26049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26046-L26049)

```diff
-             registerStepBack(DD) {
-               return this.register({
-                 run: DD,
-                 kind: "stepBack"
+             console.error(`Billing: billing refused googlePlay transaction ${EU}'s proof, so it is finished unrecorded`), cU = {
+               status: "invalidProof"
+             }
+           }
+           return this.intentOfUnrecorded.delete(EU), await this.finish(EU), cU
+         }
+         async finish(UU) {
+           try {
+             await this.transport.request("finishTransaction", {
+               transactionId: UU
+             })
+           } catch (pU) {
+             console.error(`Billing: finishing ${this.store} transaction ${UU} failed:`, pU)
+           }
+         }
+       }
+ ... (38 more added lines; see GitHub link above)
```

#### 1011. `bundles/bloxd.io/main.js` (Changed code · before: `L26052-L26055` → after: `L112286-L112614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112286-L112614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112286-L112614) · [Before (L26052-L26055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26052-L26055)

```diff
-             registerHold(DD) {
-               return this.register({
-                 run: DD,
-                 kind: "hold"
+             case "failed":
+               throw new XU.e("network" === dU.failure ? "networkError" : "serverError", `Billing's ${EU} failed: ${dU.message}`)
+           }
+         }
+       }
+ 
+       function MU(UU) {
+         return "object" !== typeof UU || null === UU || "string" !== typeof UU.code ? null : UU
+       }
+       const KU = /^(?:[A-Za-z][A-Za-z_-]{0,39}\d{0,4}|(?!.*\d{5})(?:PUR|IAP)[-_][A-Za-z0-9_-]{1,36}|0x[0-9A-Fa-f]{8}|-\d{10}|\d{1,5})$/;
+ 
+       function VU(UU) {
+         const pU = "number" === typeof UU ? String(UU) : UU;
+         return "string" === typeof pU && KU.test(pU) ? pU : "unnamed_code"
+       }
+ 
+ ... (313 more added lines; see GitHub link above)
```

#### 1012. `bundles/bloxd.io/main.js` (Changed code · before: `L26057-L26088` → after: `L112616-L112636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112616-L112636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112616-L112636) · [Before (L26057-L26088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26057-L26088)

```diff
-             }
-             register(DD) {
-               return this.backHandlers.push(DD), () => {
-                 const ED = this.backHandlers.lastIndexOf(DD); - 1 !== ED && this.backHandlers.splice(ED, 1)
-               }
-             }
-             leaveTop(DD) {
-               if (!this.isOpen()) return;
-               if (null !== this.topDialog()) return void this.closeDialog();
-               const ED = () => {
-                 this.leaveTop(DD)
-               };
-               for (let aD = this.backHandlers.length - 1; aD >= 0; aD--) {
-                 const {
-                   run: cD,
-                   kind: mD
- ... (16 more removed lines; see GitHub link above)
+             };
+           this.waitingPurchases.add(hU), null === (EU = this.releaseWaiting) || void 0 === EU || EU.call(this);
+           const DU = this.exclusively((async () => {
+             if (!this.waitingPurchases.delete(hU)) return sU;
+             if (this.heldPacks.isConsuming(XU.storeId)) return dU({
+               kind: "failed",
+               code: "consume_unanswered"
+             }), {
+               status: "alreadyOwned"
+             };
+             let UU, EU;
+             (this.heldPacks.hasUnrecorded(XU.storeId) || this.keepsReceipt(XU.storeId)) && (this.cancelRetry(), this.extraSweep());
+             try {
+               UU = await this.options.iap()
+             } catch (MU) {
+               return console.error(`Billing: MSN Play's purchases couldn't load for intent ${cU}:`, MU), dU({
+ ... (5 more added lines; see GitHub link above)
```

#### 1013. `bundles/bloxd.io/main.js` (Changed code · before: `L26092-L26093` → after: `L112639-L112648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112639-L112648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112639-L112648) · [Before (L26092-L26093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26092-L26093)

```diff
-             inGame() {
-               return "inGame" === this.app.get("gameState")
+             dU({
+               kind: "opened"
+             });
+             try {
+               EU = await zU(UU.purchaseAsync({
+                 productId: XU.storeId
+               }))
+             } catch (MU) {
+               const UU = this.purchaseFailure(MU, cU, aU);
+               return dU(SU(UU.status, MU)), "pending" === UU.status ? (this.heldPacks.notePaid(XU.storeId), this.sweep()) : "alreadyOwned" === UU.status ? (this.heldPacks.noteSought(XU.storeId), this.sweep()) : (this.maybePaidUnseen.add(XU.storeId), this.listLacksSignIn && ("Fp"  … [truncated]
```

#### 1014. `bundles/bloxd.io/main.js` (Changed code · before: `L26095-L26100` → after: `L112650-L112686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112650-L112686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112650-L112686) · [Before (L26095-L26100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26095-L26100)

```diff
-             write(DD) {
-               let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-               this.app.set({
-                 ...ED,
-                 menuStack: DD
-               })
+             aU();
+             const DU = ZU(EU);
+             null !== DU && (console.error(`Billing: MSN Play answered intent ${cU}'s purchase with ${DU.detail}`), this.report("purchase", DU));
+             const vU = {
+                 signedJson: BU(EU.receipt),
+                 signature: EU.receiptSignature
+               },
+               AU = YU(vU.signedJson).at(0),
+               nU = await this.post(vU, pU, cU);
+             switch ("recorded" !== nU.kind && this.heldPacks.notePaid(XU.storeId, AU), nU.kind) {
+               case "recorded":
+                 return dU({
+                   kind: "completed"
+                 }), this.listLacksSignIn ? (HU({
+                   status: "completed"
+                 }), await this.sweepNow(!0, nU.toConsume)) : await this.heldPacks.consume(UU, nU.toConsume) || this.sweepSoon(), {
+ ... (21 more added lines; see GitHub link above)
```

#### 1015. `bundles/bloxd.io/main.js` (Changed code · before: `L26102-L26109` → after: `L112688-L112721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112688-L112721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112688-L112721) · [Before (L26102-L26109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26102-L26109)

```diff
-           }(kD.d);
- 
-           function uD(DD) {
-             (0, TD.d)(DD) && ID.close()
-           }
- 
-           function yD() {
-             return (0, kD.n)(["menuStack"]).menuStack
+           }));
+           return Promise.race([DU, sU])
+         }
+         sweep() {
+           return this.failedSweeps = 0, this.queueSweep(!1)
+         }
+         extraSweep() {
+           return this.failedSweeps = 0, this.queueSweep(!0)
+         }
+         sweepSoon() {
+           this.failedSweeps = 0, this.retryAfter(!0, !0)
+         }
+         queueSweep(UU) {
+           return null !== this.queuedSweep ? (this.queuedSweepExtra &&= UU, this.queuedSweep) : (this.queuedSweepExtra = UU, this.queuedSweep = this.exclusively((() => (this.queuedSweep = null, this.sweepNow(this.queuedSweepExtra)))), this.queuedSweep)
+         }
+         async sweepNow(UU) {
+ ... (18 more added lines; see GitHub link above)
```

#### 1016. `bundles/bloxd.io/main.js` (Changed code · before: `L26111-L26123` → after: `L112723-L112772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112723-L112772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112723-L112772) · [Before (L26111-L26123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26111-L26123)

```diff
- 
-           function SD(DD) {
-             const [ED, aD] = (0, mD.useState)((() => DD(ID.stack()))), cD = (0, mD.useRef)(ED);
-             return (0, mD.useEffect)((() => {
-               const ED = () => {
-                   const ED = DD(ID.stack());
-                   ED !== cD.current && (cD.current = ED, aD(ED))
-                 },
-                 mD = vD.l.subscribe("appManagerUpdated|menuStack", ED);
-               return ED(), () => {
-                 vD.l.unsubscribe(mD)
-               }
-             }), [DD]), ED
+           const dU = await this.postList(pU, {
+             extra: UU,
+             consumable: EU,
+             repostFailed: cU.failed,
+             unconsumed: !1
+           });
+           await this.heldPacks.consume(pU, XU.filter((UU => !dU.includes(UU)))) || this.listLacksSignIn || null !== this.retryTimer || this.sweepSoon()
+         }
+         async postList(UU, pU) {
+           let aU, {
+             extra: EU,
+             consumable: cU,
+             repostFailed: XU,
+             unconsumed: dU
+           } = pU;
+           try {
+ ... (34 more added lines; see GitHub link above)
```

#### 1017. `bundles/bloxd.io/main.js` (Changed code · before: `L26125-L26127` → after: `L112774-L112793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112774-L112793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112774-L112793) · [Before (L26125-L26127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26125-L26127)

```diff
- 
-           function CD() {
-             return (0, nD.d)(yD())
+           return pU
+         }
+         async listing(UU) {
+           let pU;
+           const aU = new Promise(((UU, aU) => {
+             pU = setTimeout((() => {
+               this.releaseWaiting = () => {
+                 if (0 !== this.waitingPurchases.size)
+                   if ("tryAgain" !== this.options.whenListOverdue) this.failedSweeps = 0, aU(new Error("MSN Play didn't list them within 5000 ms, and a purchase waits"));
+                   else {
+                     for (const UU of this.waitingPurchases) UU();
+                     this.waitingPurchases.clear()
+                   }
+               }, this.releaseWaiting()
+             }), 5e3)
+           }));
+ ... (4 more added lines; see GitHub link above)
```

#### 1018. `bundles/bloxd.io/main.js` (Changed code · before: `L26129-L26131` → after: `L112795-L112830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112795-L112830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112795-L112830) · [Before (L26129-L26131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26129-L26131)

```diff
- 
-           function FD() {
-             return (0, nD.K)(yD())
+         }
+         async postReceiptsAgain() {
+           const UU = [];
+           let pU = !1;
+           for (const aU of this.receiptsToRepost) {
+             const {
+               storeId: EU,
+               proof: cU,
+               intentId: XU
+             } = aU, dU = await this.post(cU, this.options.billing, XU);
+             "failed" === dU.kind ? pU = !0 : "refused" !== dU.kind && this.receiptsToRepost.delete(aU), "invalidProof" === dU.kind && this.maybePaidUnseen.add(EU), "recorded" === dU.kind && UU.push(...dU.toConsume)
+           }
+           return {
+             toConsume: UU,
+             failed: pU
+           }
+ ... (20 more added lines; see GitHub link above)
```

#### 1019. `bundles/bloxd.io/main.js` (Changed code · before: `L26133-L26135` → after: `L112832-L112837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112832-L112837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112832-L112837) · [Before (L26133-L26135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26133-L26135)

```diff
- 
-           function jD() {
-             return (0, nD.u)(yD())
+         }
+         report(UU, pU) {
+           try {
+             this.options.reportFailure(UU, pU)
+           } catch (aU) {
+             console.error(`Billing: reporting MSN Play's ${UU} failure ${pU.code} threw:`, aU)
```

#### 1020. `bundles/bloxd.io/main.js` (Changed code · before: `L26137-L26168` → after: `L112839-L112844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112839-L112844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112839-L112844) · [Before (L26137-L26168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26137-L26168)

```diff
-           vD.l.subscribe("appManagerUpdated|gameState", (() => {
-             ID.gameStateChanged()
-           }))
-         }, , , , (DD, ED, aD) => {
-           function cD(DD) {
-             return 0 === DD.button && !DD.metaKey && !DD.ctrlKey && !DD.shiftKey && !DD.altKey
-           }
-           aD.d(ED, {
-             d: () => cD
-           })
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             D: () => sD,
-             H: () => mD,
-             K: () => jD,
-             O: () => vD,
- ... (16 more removed lines; see GitHub link above)
+         }
+         purchaseFailure(UU, pU, aU) {
+           var EU;
+           const cU = MU(UU);
+           if ("IAP_PURCHASE_RECEIPT_FAILURE" === (null === cU || void 0 === cU ? void 0 : cU.code)) return aU(), {
+             status: "pending"
```

#### 1021. `bundles/bloxd.io/main.js` (Changed code · before: `L26170-L26178` → after: `L112846-L112867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112846-L112867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112846-L112867) · [Before (L26170-L26178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26170-L26178)

```diff
- 
-           function kD(DD) {
-             return {
-               kind: "page",
-               page: DD
-             }
-           }
- 
-           function TD(DD) {
+           if ("PUR-UserAlreadyOwnsContent" === CU(UU)) return {
+             status: "alreadyOwned"
+           };
+           const XU = null !== (EU = null === cU || void 0 === cU ? void 0 : cU.description) && void 0 !== EU ? EU : "";
+           return /dismissed/i.test(XU) ? {
+             status: "Fp"
+           } : /popup/i.test(XU) ? {
+             status: "blocked"
+           } : (console.error(`Billing: MSN Play's purchase failed for intent ${pU}:`, UU), bU(UU) || this.report("purchase", WU(UU)), {
+             status: "failed",
+             message: `MSN Play couldn't take the payment: ${XU||(null===cU||void 0===cU?void 0:cU.code)||String(UU)}`
+           })
+         }
+         async post(UU, pU, aU) {
+           try {
+             const {
+ ... (6 more added lines; see GitHub link above)
```

#### 1022. `bundles/bloxd.io/main.js` (Changed code · before: `L26180-L26182` → after: `L112869-L112870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112869-L112870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112869-L112870) · [Before (L26180-L26182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26180-L26182)

```diff
-               kind: "dialog",
-               menu: DD,
-               opt: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null
+               kind: "recorded",
+               toConsume: this.heldPacks.noteRecorded(YU(UU.signedJson), EU).filter((pU => !this.keepsUnrecorded(pU, UU)))
```

#### 1023. `bundles/bloxd.io/main.js` (Changed code · before: `L26184-L26186` → after: `L112872-L112896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112872-L112896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112872-L112896) · [Before (L26184-L26186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26184-L26186)

```diff
-           }
- 
-           function vD(DD) {
+           } catch (EU) {
+             if (EU instanceof XU.e && "invalidProof" === EU.code) return console.error("Billing: billing refused MSN Play's receipt, which stays unconsumed:", EU), {
+               kind: "invalidProof"
+             };
+             const UU = (0, XU.g)(EU);
+             return console[UU ? "error" : "warn"]("Billing: MSN Play's receipt stays unconsumed, as billing didn't record it:", EU), {
+               kind: UU ? "failed" : "refused"
+             }
+           }
+         }
+         keepsReceipt(UU) {
+           return [...this.receiptsToRepost].some((pU => pU.storeId === UU))
+         }
+         keepsUnrecorded(UU, pU) {
+           return [...this.receiptsToRepost].some((aU => aU.storeId === UU && aU.proof !== pU && (void 0 === aU.order || !this.heldPacks.isRecorded(aU.order))))
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 1024. `bundles/bloxd.io/main.js` (Changed code · before: `L26188-L26211` → after: `L112898-L112906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112898-L112906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112898-L112906) · [Before (L26188-L26211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26188-L26211)

```diff
-             return null !== (ED = DD.at(-1)) && void 0 !== ED ? ED : null
-           }
- 
-           function nD(DD) {
-             const ED = vD(DD);
-             return "page" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? ED.page : null
-           }
- 
-           function sD(DD) {
-             const ED = vD(DD),
-               aD = "dialog" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? DD.at(-2) : ED;
-             return "page" === (null === aD || void 0 === aD ? void 0 : aD.kind) ? aD.page : null
-           }
- 
-           function ID(DD, ED) {
-             return DD.some((DD => "page" === DD.kind && DD.page === ED))
- ... (8 more removed lines; see GitHub link above)
+             EU(UU) && (cU.created = UU, null === (pU = cU.onCreated) || void 0 === pU || pU.call(cU))
+           })).catch((UU => (console.warn("Billing: not listening for Discord's ENTITLEMENT_CREATE, so a purchase reads its entitlements instead:", UU), () => {})));
+         let dU = !1;
+         const HU = async () => {
+           try {
+             const pU = (await UU.getEntitlements()).find(EU);
+             return dU = !1, pU
+           } catch (pU) {
+             return console.warn("Billing: reading Discord's entitlements after a purchase failed:", pU), void(dU = !0)
```

#### 1025. `bundles/bloxd.io/main.js` (Changed code · before: `L26213-L26214` → after: `L112908-L112914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112908-L112914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112908-L112914) · [Before (L26213-L26214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26213-L26214)

```diff
- 
-           function SD(DD) {
+         };
+         try {
+           var sU, hU, DU, vU;
+           const aU = await QU(UU.startPurchase(pU));
+           let XU = null !== (sU = null !== (hU = "answered" === aU.kind ? null === (DU = aU.entitlements) || void 0 === DU ? void 0 : DU.find(EU) : void 0) && void 0 !== hU ? hU : cU.created) && void 0 !== sU ? sU : await HU();
+           const nU = "rejected" === aU.kind || "answered" === aU.kind && null === aU.entitlements;
+           if (void 0 === XU && nU) {
```

#### 1026. `bundles/bloxd.io/main.js` (Changed code · before: `L26216` → after: `L112916-L112996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112916-L112996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112916-L112996) · [Before (L26216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26216)

```diff
-             return "pause" === (null === (ED = vD(DD)) || void 0 === ED ? void 0 : ED.kind)
+             let UU;
+             await new Promise((pU => {
+               UU = setTimeout(pU, 5e3), cU.onCreated = pU, void 0 !== cU.created && pU()
+             })), clearTimeout(UU), XU = null !== (AU = cU.created) && void 0 !== AU ? AU : await HU()
+           }
+           return {
+             entitlement: null !== (vU = XU) && void 0 !== vU ? vU : null,
+             modal: aU,
+             mayHavePaidUnseen: void 0 === XU && nU && dU
+           }
+         } finally {
+           XU()
+         }
+       }
+       async function QU(UU) {
+         let pU;
+ ... (65 more added lines; see GitHub link above)
```

#### 1027. `bundles/bloxd.io/main.js` (Changed code · before: `L26218-L26220` → after: `L112998-L113053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R112998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L112998-L113053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L112998-L113053) · [Before (L26218-L26220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26218-L26220)

```diff
- 
-           function CD(DD) {
-             return DD.some((DD => "pause" === DD.kind))
+           const dU = Date.now();
+           if (EU.some((UU => UU.sku_id === XU && !this.recorded.has(UU.id) && tU(UU, dU)))) return this.drainUnfinished(), {
+             status: "alreadyOwned"
+           };
+           const HU = new Set(EU.map((UU => {
+             let {
+               id: pU
+             } = UU;
+             return pU
+           })));
+           let sU;
+           this.ungranted.delete(XU), this.skusUnderWay.add(XU);
+           try {
+             sU = await this.buy(XU, HU, cU, pU, aU)
+           } finally {
+             this.skusUnderWay.delete(XU)
+ ... (40 more added lines; see GitHub link above)
```

#### 1028. `bundles/bloxd.io/main.js` (Changed code · before: `L26222-L26224` → after: `L113055-L113067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113055-L113067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113055-L113067) · [Before (L26222-L26224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26222-L26224)

```diff
- 
-           function FD(DD) {
-             return DD.some((DD => "dialog" !== DD.kind))
+         }
+         async recordPurchase(UU, pU, aU) {
+           try {
+             return await this.postReceipt(UU, pU, aU), {
+               status: "completed"
+             }
+           } catch (EU) {
+             return EU instanceof XU.e && "invalidProof" === EU.code ? (console.error(`Billing: billing refused Discord entitlement ${UU} of intent ${pU}`), {
+               status: "failed",
+               message: `Billing refused Discord's entitlement ${UU}`
+             }) : (console[(0, XU.g)(EU) ? "error" : "warn"](`Billing: Discord entitlement ${UU} of intent ${pU} wasn't recorded yet:`, EU), this.intentOfUnrecorded.set(UU, pU), {
+               status: "pending"
+             })
```

#### 1029. `bundles/bloxd.io/main.js` (Changed code · before: `L26226-L26229` → after: `L113069-L113085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113069-L113085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113069-L113085) · [Before (L26226-L26229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26226-L26229)

```diff
- 
-           function jD(DD) {
-             const ED = vD(DD);
-             return "dialog" === (null === ED || void 0 === ED ? void 0 : ED.kind) ? ED : null
+         }
+         async postReceipt(UU, pU, aU) {
+           const EU = {
+             entitlementId: UU
+           };
+           await aU.request("receipts", {
+             store: this.store,
+             proof: EU,
+             intentId: pU
+           }), this.recorded.add(UU), this.intentOfUnrecorded.delete(UU)
+         }
+         async drainOnce() {
+           let UU;
+           try {
+             UU = await this.transport.getEntitlements()
+           } catch (aU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 1030. `bundles/bloxd.io/main.js` (Changed code · before: `L26231-L26240` → after: `L113087-L113153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113087-L113153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113087-L113153) · [Before (L26231-L26240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26231-L26240)

```diff
- 
-           function VD(DD) {
-             var ED;
-             switch (DD.kind) {
-               case "pause":
-                 return "PAUSE";
-               case "page":
-                 return "number" === typeof DD.page ? null !== (ED = cD.p[DD.page]) && void 0 !== ED ? ED : String(DD.page) : DD.page;
-               case "dialog":
-                 return DD.menu
+           let pU = !1;
+           for (const EU of UU) {
+             const {
+               id: UU,
+               sku_id: cU
+             } = EU;
+             if (!this.recorded.has(UU) && !this.skusUnderWay.has(cU) && tU(EU, Date.now())) try {
+               await this.postReceipt(UU, this.intentOf(EU), this.billing)
+             } catch (aU) {
+               const EU = (0, XU.g)(aU);
+               console[EU ? "error" : "warn"](`Billing: Discord entitlement ${UU} of SKU ${cU} wasn't recorded:`, aU), pU ||= EU
+             }
+           }
+           return pU
+         }
+         intentOf(UU) {
+ ... (51 more added lines; see GitHub link above)
```

#### 1031. `bundles/bloxd.io/main.js` (Changed code · before: `L26243-L26264` → after: `L113156-L113168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113156-L113168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113156-L113168) · [Before (L26243-L26264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26243-L26264)

```diff
- 
-           function eD(DD) {
-             return VD(DD).toLowerCase()
-           }
- 
-           function bD(DD) {
-             var ED, aD;
-             return null !== (ED = null === (aD = jD(DD)) || void 0 === aD ? void 0 : aD.menu) && void 0 !== ED ? ED : null
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             C: () => VD,
-             e: () => SD,
-             f: () => yD,
-             i: () => ID,
-             m: () => sD,
- ... (6 more removed lines; see GitHub link above)
+           dU.init({
+             access_token: EU,
+             sandbox: cU,
+             iframeOnly: !0,
+             lightbox: {
+               closeByClick: !1,
+               closeByKeyboard: !1
+             },
+             ...null === XU ? {} : {
+               queryParams: {
+                 parent_domain: XU
+               }
+             }
```

#### 1032. `bundles/bloxd.io/main.js` (Changed code · before: `L26266-L26271` → after: `L113170-L113180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113170-L113180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113170-L113180) · [Before (L26266-L26271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26266-L26271)

```diff
-           var cD = aD(442),
-             mD = aD(1415);
-           const kD = new Set(["makeReport", "makeDiscordReport", "inviteLink", "retentionFeatures"]);
- 
-           function TD(DD, ED) {
-             return nD(DD, ED, !1)
+           const HU = new Promise((UU => {
+             this.openCheckout = {
+               payment: "none",
+               resolve: UU,
+               listeners: pU
+             }
+           }));
+           try {
+             dU.open()
+           } catch (hU) {
+             throw this.openCheckout = null, hU
```

#### 1033. `bundles/bloxd.io/main.js` (Changed code · before: `L26273-L26275` → after: `L113182-L113190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113182-L113190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113182-L113190) · [Before (L26273-L26275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26273-L26275)

```diff
- 
-           function vD(DD, ED) {
-             return nD(DD, ED, !0)
+           this.showing = !0, Up(window.history.state) || window.history.pushState({
+             ...window.history.state,
+             [gU]: mU
+           }, "");
+           try {
+             var sU;
+             null === (sU = pU.onOpened) || void 0 === sU || sU.call(pU)
+           } catch (hU) {
+             console.error("Billing: a Pay Station opened listener threw:", hU)
```

#### 1034. `bundles/bloxd.io/main.js` (Changed code · before: `L26277-L26279` → after: `L113192-L113243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113192-L113243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113192-L113243) · [Before (L26277-L26279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26277-L26279)

```diff
- 
-           function nD(DD, ED, aD) {
-             var cD, kD;
+           return HU
+         }
+         close() {
+           var UU;
+           this.showing && (null === (UU = this.widget) || void 0 === UU || UU.close())
+         }
+         closed() {
+           return this.showing ? new Promise((UU => {
+             this.closeWaiters.push(UU)
+           })) : Promise.resolve()
+         }
+         load() {
+           return this.widgetLoad ??= new Promise(((UU, pU) => {
+             const aU = document.createElement("script"),
+               EU = UU => {
+                 clearTimeout(cU), aU.remove(), pU(new Error(`${oU} ${UU}`))
+ ... (36 more added lines; see GitHub link above)
```

#### 1035. `bundles/bloxd.io/main.js` (Changed code · before: `L26281-L26317` → after: `L113245-L113560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113245-L113560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113245-L113560) · [Before (L26281-L26317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26281-L26317)

```diff
-             return "page" !== (null === (cD = (0, mD.O)(TD)) || void 0 === cD ? void 0 : cD.kind) ? [...TD, (0, mD.z)(ED)] : (0, mD.y)(TD) === ED ? TD.length === DD.length ? DD : TD : aD ? [...yD(TD, ED), (0, mD.z)(ED)] : null !== (kD = function(DD, ED, aD) {
-               const cD = ED.findIndex((DD => "page" === DD.kind && DD.page === aD));
-               if (-1 === cD) return null;
-               const mD = ED.slice(0, cD + 1);
-               return mD.length === DD.length ? DD : mD
-             }(DD, TD, ED)) && void 0 !== kD ? kD : [...TD.slice(0, -1), (0, mD.z)(ED)]
-           }
- 
-           function sD(DD) {
-             return DD.length > 0 ? DD : [mD.H]
-           }
- 
-           function ID(DD, ED, aD) {
-             const cD = (0, mD.K)(DD);
-             return null !== cD && cD.menu === ED && cD.opt === aD ? DD : kD.has(ED) ? [...SD(DD), (0, mD.b)(ED, aD)] : [(0, mD.b)(ED, aD)]
-           }
- ... (21 more removed lines; see GitHub link above)
+             if (void 0 === pU) return;
+             const {
+               command: aU,
+               data: EU
+             } = pU;
+             var cU, XU, dU;
+             if ("error" === aU) null === (cU = this.openCheckout) || void 0 === cU || null === (XU = (dU = cU.listeners).onError) || void 0 === XU || XU.call(dU, pp(EU));
+             else if ("string" === typeof aU && aU.startsWith("open-") && !aU.startsWith("open-paystation")) {
+               var HU;
+               null === (HU = this.openCheckout) || void 0 === HU || HU.listeners.onPageOpened(aU.slice(5))
+             }
+           }))
+         }
+         onClosed() {
+           this.showing = !1, !this.reopening && Up(window.history.state) && window.history.back();
+           for (const UU of this.closeWaiters.splice(0)) UU();
+ ... (300 more added lines; see GitHub link above)
```

#### 1036. `bundles/bloxd.io/main.js` (Changed code · before: `L26319-L26321` → after: `L113562-L113572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113562-L113572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113562-L113572) · [Before (L26319-L26321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26319-L26321)

```diff
- 
-           function jD(DD) {
-             return 0 === DD.length || (0, mD.m)(DD)
+           this.holders.set(XU, (null !== (EU = this.holders.get(XU)) && void 0 !== EU ? EU : 0) + 1);
+           let hU = !1;
+           return {
+             asked: sU,
+             release: () => {
+               var UU;
+               if (hU) return;
+               hU = !0;
+               const pU = (null !== (UU = this.holders.get(XU)) && void 0 !== UU ? UU : 1) - 1;
+               pU > 0 ? this.holders.set(XU, pU) : (this.holders.delete(XU), this.prefetched.delete(XU))
+             }
```

#### 1037. `bundles/bloxd.io/main.js` (Changed code · before: `L26323-L26325` → after: `L113574-L113625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113574-L113625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113574-L113625) · [Before (L26323-L26325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26323-L26325)

```diff
- 
-           function VD(DD, ED) {
-             return 0 === DD.length ? [ED] : "page" === ED.kind && jD(DD) ? TD(DD, ED.page) : []
+         }
+         dropAll() {
+           this.prefetched.clear()
+         }
+         intentFor(UU, pU) {
+           var aU, EU;
+           const cU = Ap(UU, pU);
+           this.lastPurchase = cU;
+           const XU = async () => ({
+             source: "asked",
+             intent: await this.ask(UU, pU)
+           }), dU = this.prefetched.get(cU);
+           if (void 0 === dU || !np(dU, Date.now(), Dp)) return this.prefetched.delete(cU), XU();
+           if (null !== dU.settled) {
+             this.prefetched.delete(cU);
+             const {
+ ... (36 more added lines; see GitHub link above)
```

#### 1038. `bundles/bloxd.io/main.js` (Changed code · before: `L26327-L26329` → after: `L113627-L113722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113627-L113722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113627-L113722) · [Before (L26327-L26329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26327-L26329)

```diff
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => TD
+         }
+         wasLastPurchase(UU, pU) {
+           return this.lastPurchase === Ap(UU, pU)
+         }
+         ask(UU, pU) {
+           let {
+             hostInput: aU,
+             language: EU,
+             promoCode: cU
+           } = pU;
+           return this.api.request("createPurchaseIntent", {
+             surface: this.surface,
+             placementId: UU.placementId,
+             offeringId: UU.offeringId,
+             packageId: UU.id,
+             hostInput: aU,
+ ... (80 more added lines; see GitHub link above)
```

#### 1039. `bundles/bloxd.io/main.js` (Changed code · before: `L26331-L26337` → after: `L113724-L113777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113724-L113777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113724-L113777) · [Before (L26331-L26337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26331-L26337)

```diff
-           var cD = aD(1399),
-             mD = aD.n(cD),
-             kD = aD(1435);
- 
-           function TD(DD) {
-             let {
-               className: ED
+           if (null === (aU = this.onGuestsMayBuy) || void 0 === aU || aU.call(this, XU, UU), null === dU) return {
+             store: cU,
+             offering: null
+           };
+           const HU = dU.packages.map((UU => ({
+               ...UU,
+               placementId: dU.placementId,
+               offeringId: dU.id,
+               displayPrice: null
+             }))),
+             sU = null !== cU && (null === (EU = this.provider) || void 0 === EU ? void 0 : EU.store) === cU.id ? this.provider : null;
+           return {
+             store: cU,
+             offering: {
+               ...dU,
+               packages: null !== sU && void 0 !== sU && sU.presentPackages ? await sU.presentPackages(HU) : HU
+ ... (38 more added lines; see GitHub link above)
```

#### 1040. `bundles/bloxd.io/main.js` (Changed code · before: `L26339-L26376` → after: `L113779-L113956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113779-L113956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113779-L113956) · [Before (L26339-L26376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26339-L26376)

```diff
-             return (0, kD.jsx)("div", {
-               className: mD()("ChristmasSnowfall", ED),
-               "aria-hidden": "true"
-             })
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           DD.exports = aD(1439)
-         }, , , , (DD, ED, aD) => {
-           aD(81);
-           var cD = aD(70),
-             mD = 60103;
-           if (ED.Fragment = 60107, "function" === typeof Symbol && Symbol.for) {
-             var kD = Symbol.for;
-             mD = kD("react.element"), ED.Fragment = kD("react.fragment")
-           }
-           var TD = cD.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
- ... (22 more removed lines; see GitHub link above)
+           if (Kp([dU], DU, "intent ready"), nU.store !== HU.store) {
+             const UU = `Billing sells through ${nU.store} on surface ${this.surface}, but its provider pays at ${HU.store}`;
+             throw console.error(`Billing: ${UU}`), new XU.e("storeUnavailable", UU)
+           }
+           const MU = await HU.purchase({
+             intentId: AU,
+             start: nU
+           }, this.api, (() => {
+             Kp([cU], void 0, "confirming payment")
+           }));
+           switch (MU.status) {
+             case "completed":
+               return {
+                 customerInfo: await this.getCustomerInfo().catch((UU => (console.error(`Billing: intent ${AU} completed, but loading CustomerInfo after it failed:`, UU), null))), storeOrder: MU.storeOrder, intentId: AU
+               };
+             case "pending":
+ ... (162 more added lines; see GitHub link above)
```

#### 1041. `bundles/bloxd.io/main.js` (Changed code · before: `L26378-L26382` → after: `L113958-L114052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R113958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L113958-L114052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L113958-L114052) · [Before (L26378-L26382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26378-L26382)

```diff
-           }
-           ED.jsx = sD, ED.jsxs = sD
-         }, , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => mD
+             return cU
+           } catch (cU) {
+             if (cU instanceof xp.e && "busy" === cU.code) {
+               if (Np(UU) || "restore" === UU) {
+                 const aU = Np(UU) ? pU : {
+                   store: this.store,
+                   productId: "restore"
+                 };
+                 this.report(aU, "busy", EU, cU.message)
+               }
+               throw new dU(cU.message)
+             }
+             if (Np(UU)) {
+               const UU = `error_${cU instanceof xp.e?cU.code:"thrown"}`;
+               this.report(pU, UU, EU, cU instanceof Error ? cU.message : String(cU))
+             }
+ ... (79 more added lines; see GitHub link above)
```

#### 1042. `bundles/bloxd.io/main.js` (Changed code · before: `L26384-L26387` → after: `L114054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114054) · [Before (L26384-L26387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26384-L26387)

```diff
-           var cD = aD(104);
- 
-           function mD() {
-             const DD = cD.featureFlags.useChristmasTheme;
+           try {
```

#### 1043. `bundles/bloxd.io/main.js` (Changed code · before: `L26389-L26424` → after: `L114056-L114060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114056-L114060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114056-L114060) · [Before (L26389-L26424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26389-L26424)

```diff
-               theme: DD,
-               motion: DD && !("ios" === (0, cD.getOperatingSystem)() && !(0, cD.isMobileApp)())
-             }
-           }
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => yD,
-             e: () => sD,
-             f: () => mD,
-             h: () => SD,
-             j: () => uD,
-             k: () => CD,
-             o: () => TD,
-             p: () => nD,
-             r: () => FD
-           });
- ... (20 more removed lines; see GitHub link above)
+               kind: "ok",
+               body: await (0, Zp.l)(cU, EU, `${UU} got no answer in ${EU/1e3} s of visible time`)
+             }
+           } catch (XU) {
+             return ep(XU)
```

#### 1044. `bundles/bloxd.io/main.js` (Changed code · before: `L26426-L26429` → after: `L114062-L114142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114062-L114142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114062-L114142) · [Before (L26426-L26429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26426-L26429)

```diff
-           const yD = `(orientation: landscape) and (max-height: ${ID}px)`;
- 
-           function SD(DD, ED) {
-             return !mD(DD, ED) && ED <= ID
+         }
+       }
+ 
+       function ep(UU) {
+         if (UU instanceof bp.c) return 435 === UU.httpCode ? {
+           kind: "refused",
+           body: UU.responseBody
+         } : {
+           kind: "failed",
+           failure: "server",
+           message: UU.message
+         };
+         return {
+           kind: "failed",
+           failure: UU instanceof TypeError || UU instanceof Zp.f ? "network" : "server",
+           message: String(UU)
+ ... (65 more added lines; see GitHub link above)
```

#### 1045. `bundles/bloxd.io/main.js` (Changed code · before: `L26432-L26433` → after: `L114149-L114173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114149-L114173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114149-L114173) · [Before (L26432-L26433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26432-L26433)

```diff
-           function CD(DD, ED) {
-             return TD(DD, ED) || SD(DD, ED)
+       function Op() {
+         return mp ??= new jU({
+           iap: async () => {
+             const {
+               bloxdSdkManager: UU
+             } = await Promise.resolve().then((() => aU(1832))), pU = await UU.msn();
+             if (null === pU) throw new Error("MSN Play's SDK is unavailable");
+             return await pU.iap()
+           },
+           billing: new nU(new jp),
+           whenListOverdue: "tryAgain",
+           reportFailure: (UU, pU) => {
+             let {
+               code: aU,
+               detail: EU
+             } = pU;
+ ... (9 more added lines; see GitHub link above)
```

#### 1046. `bundles/bloxd.io/main.js` (Changed code · before: `L26435-L26437` → after: `L114175-L114615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114175-L114615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114175-L114615) · [Before (L26435-L26437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26435-L26437)

```diff
- 
-           function FD() {
-             return (0, cD.k)(cD.i)
+         }), mp
+       }
+ 
+       function Ua(UU) {
+         return Jp.add(UU), () => {
+           Jp.delete(UU)
+         }
+       }
+       let pa = null;
+ 
+       function aa() {
+         return pa ??= new JU({
+           app: (0, Sp.g)(),
+           transport: new Sp.e,
+           billing: new nU(new jp)
+         }), pa
+ ... (425 more added lines; see GitHub link above)
```

#### 1047. `bundles/bloxd.io/main.js` (Changed code · before: `L26439-L26449` → after: `L114617-L114834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114617-L114834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114617-L114834) · [Before (L26439-L26449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26439-L26449)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => SD
-           });
-           var cD = aD(70),
-             mD = aD(85),
-             kD = aD(28),
-             TD = aD(1456);
-           let vD = {
-             userContext: TD.NULL_USER_CONTEXT,
-             isUserContextUpdating: !0
+         },
+         lU = EU.n(["loginRequired", "storeUnavailable", "unknownPlacement", "unknownPackage", "unknownIntent", "invalidProof", "refusedByHost", "alreadySubscribed", "unknownSubscription", "subscriptionActionUnavailable", "planChangedToday", "promoCodeRefused"]),
+         RU = EU.E({
+           billingError: EU.E({
+             code: lU
+           })
+         })
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => nU,
+         g: () => MU,
+         j: () => AU,
+         l: () => HU,
+         o: () => vU
+       });
+       var EU = aU(882),
+ ... (202 more added lines; see GitHub link above)
```

#### 1048. `bundles/bloxd.io/main.js` (Changed code · before: `L26451-L26458` → after: `L114836-L114869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114836-L114869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114836-L114869) · [Before (L26451-L26458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26451-L26458)

```diff
-           const nD = new Set;
-           let sD = !1,
-             ID = 0,
-             uD = null;
- 
-           function yD(DD) {
-             vD = DD, (0, mD.unstable_batchedUpdates)((() => {
-               for (const ED of nD) ED(DD)
+         return null === pU ? {
+           kind: "info",
+           key: "inGameLogin:linked",
+           values: aU
+         } : (0, RU.t)(pU.code) ? null : {
+           kind: "error",
+           key: (0, lU.g)({
+             ...pU,
+             login: UU
+           }, "inGameLogin:linkFailed"),
+           values: aU
+         }
+       }
+ 
+       function zU(UU, pU) {
+         const [aU, cU] = (0, EU.useState)(!1), XU = (0, dU.b)();
+ ... (18 more added lines; see GitHub link above)
```

#### 1049. `bundles/bloxd.io/main.js` (Changed code · before: `L26461-L26513` → after: `L114872-L114915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114872-L114915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114872-L114915) · [Before (L26461-L26513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26461-L26513)

```diff
- 
-           function SD() {
-             const [DD, ED] = (0, cD.useState)(vD);
-             return (0, cD.useEffect)((() => (sD || (sD = !0, kD.l.subscribe("userContextUpdated", (DD => {
-               ID++, yD({
-                 userContext: DD,
-                 isUserContextUpdating: DD === TD.NULL_USER_CONTEXT
-               })
-             })), kD.l.subscribe("userContextIsUpdating", (() => {
-               ID++, vD.isUserContextUpdating || yD({
-                 ...vD,
-                 isUserContextUpdating: !0
-               })
-             }))), nD.add(ED), ED(vD), (vD.isUserContextUpdating || vD.userContext.hasExpired()) && function() {
-               const DD = ID;
-               uD !== DD && (uD = DD, TD.userContextManager.getCurrentUserContext().then((ED => {
- ... (37 more removed lines; see GitHub link above)
+         }
+       }
+       var BU = aU(5784),
+         uU = aU(5676);
+ 
+       function YU(UU) {
+         return UU.isLoggedIn() && UU.hasLogin()
+       }
+ 
+       function NU() {
+         var UU, pU;
+         let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bU.d;
+         const {
+           userContext: WU
+         } = (0, sU.d)(), qU = (0, fU.b)(), [lU, RU] = (0, EU.useState)(!1), FU = (0, dU.b)(), [PU, IU] = (0, EU.useState)(null), {
+           linking: ZU,
+ ... (28 more added lines; see GitHub link above)
```

#### 1050. `bundles/bloxd.io/main.js` (Changed code · before: `L26515-L26533` → after: `L114917-L114960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114917-L114960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114917-L114960) · [Before (L26515-L26533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26515-L26533)

```diff
-           var cD = aD(1153),
-             mD = aD(1463),
-             kD = aD.n(mD),
-             TD = aD(412),
-             vD = aD(436),
-             nD = aD(1222),
-             sD = aD(2697),
-             ID = aD(409),
-             uD = aD(711),
-             yD = aD(453);
- 
-           function SD(DD, ED) {
-             return "bloxd" === DD.type && "bloxd" === ED.type ? DD.gameNameWithVariation === ED.gameNameWithVariation : "custom" === DD.type && "custom" === ED.type && DD.schematicId === ED.schematicId
-           }
-           var CD = aD(128),
-             FD = aD(144),
- ... (3 more removed lines; see GitHub link above)
+           xU(UU, pU)
+         }
+ 
+         function gU(UU, pU) {
+           const aU = uU.pageBilling.purchaseRefusal(WU);
+           return "appBackup" !== aU ? mU(aU, UU, pU) : (RU(!0), DU.b.untilKnown().then((() => !FU.current || (RU(!1), mU(uU.pageBilling.purchaseRefusal(WU), UU, pU)))))
+         }
+ 
+         function mU(UU, pU, aU) {
+           return "appBackup" === UU ? IU({
+             kind: "info",
+             key: "payments:reopenAppToBuy"
+           }) : "login" === UU && oU(pU, aU), null !== UU
+         }
+ 
+         function wU(UU) {
+ ... (28 more added lines; see GitHub link above)
```

#### 1051. `bundles/bloxd.io/main.js` (Changed code · before: `L26535-L26549` → after: `L114962-L115006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R114962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L114962-L115006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L114962-L115006) · [Before (L26535-L26549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26535-L26549)

```diff
-             const mD = null === (cD = CD.c[ED]) || void 0 === cD ? void 0 : cD.recentlyPlayedAs,
-               kD = function(DD, ED) {
-                 var aD;
-                 if ((0, FD.k)(DD)) return {
-                   type: "custom",
-                   name: "",
-                   schematicId: (0, FD.r)(DD),
-                   recentLobbies: []
-                 };
-                 if ("classic" === DD && ED && !(0, jD.y)(ED)) return {
-                   type: "bloxd",
-                   gameNameWithVariation: "classic_worlds",
-                   recentLobbies: []
-                 };
-                 const cD = null === (aD = CD.c[DD]) || void 0 === aD ? void 0 : aD.recentlyPlayedAs;
+             let {
+               followPending: dU = !0,
+               heldBonus: HU
+             } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+             IU(null), LU(null), SU(null);
+             const sU = null !== (EU = null === pU || void 0 === pU ? void 0 : pU.recipientName) && void 0 !== EU ? EU : null,
+               DU = gU(UU.sku, sU);
+             if ("boolean" === typeof DU ? DU : await DU) return {
+               kind: "loginRequired"
+             };
+             cU.n.Ov("purchaseStarted", {
+               product: UU.sku
+             });
+             const AU = null === pU ? (0, KU.m)() : null;
+             let VU;
+             null === pU && (0, XU.k)(UU.tier);
+ ... (29 more added lines; see GitHub link above)
```

#### 1052. `bundles/bloxd.io/main.js` (Changed code · before: `L26551-L26553` → after: `L115008-L115011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115008-L115011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115008-L115011) · [Before (L26551-L26553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26551-L26553)

```diff
-                   type: "bloxd",
-                   gameNameWithVariation: null !== cD && void 0 !== cD ? cD : DD,
-                   recentLobbies: []
+                   amount: UU.amount,
+                   bonus: null !== (aU = null === pU || void 0 === pU ? void 0 : pU.bonusGems) && void 0 !== aU ? aU : 0,
+                   bonusTrack: null !== (EU = null === pU || void 0 === pU ? void 0 : pU.track) && void 0 !== EU ? EU : null,
+                   tier: UU.tier
```

#### 1053. `bundles/bloxd.io/main.js` (Changed code · before: `L26555-L26566` → after: `L115013-L115081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115013-L115081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115013-L115081) · [Before (L26555-L26566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26555-L26566)

```diff
-               }(ED, aD);
-             return function(DD, ED, aD) {
-               const cD = DD.find((DD => SD(DD, ED)));
-               let mD = cD ? cD.recentLobbies : [];
-               if (aD && aD.length <= 256) {
-                 mD = mD.filter((DD => DD !== aD)), mD.unshift(aD);
-                 const DD = "bloxd" === ED.type && "classic_worlds" === ED.gameNameWithVariation ? 20 : 5;
-                 mD = mD.slice(0, DD)
-               }
-               let kD = {
-                 ...ED,
-                 recentLobbies: mD
+               }));
+             switch (VU.kind) {
+               case "completed":
+                 null === pU ? (0, CU.h)(WU, TU, fU.then((UU => (0, MU.creditedOwnCheckout)(UU, AU)))) : pU.onSent(pU.recipientName);
+                 break;
+               case "pending":
+               case "blocked":
+                 if (null === pU) {
+                   const {
+                     intentId: pU
+                   } = VU;
+                   fU.then((aU => {
+                     (0, MU.followOwnPendingPack)(WU, pU, UU.sku, aU)
+                   })), (0, CU.f)(WU, {
+                     intentId: VU.intentId,
+                     item: TU
+ ... (53 more added lines; see GitHub link above)
```

#### 1054. `bundles/bloxd.io/main.js` (Changed code · before: `L26568-L26576` → after: `L115083-L115089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115083-L115089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115083-L115089) · [Before (L26568-L26576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26568-L26576)

```diff
-               "custom" === kD.type && 0 === kD.name.length && "custom" === (null === cD || void 0 === cD ? void 0 : cD.type) && cD.name.length > 0 && (kD = {
-                 ...kD,
-                 name: cD.name
-               });
-               const TD = DD.filter((DD => !SD(DD, ED)));
-               TD.unshift(kD);
-               const vD = {
-                 bloxd: 0,
-                 custom: 0
+             IU((0, nU.o)(qU, RU));
+             const PU = EU.purchasedItem,
+               ZU = pU => {
+                 null !== DU && (0, MU.followOwnPendingPack)(WU, pU, "productId" in UU.storeProduct ? UU.storeProduct.productId : UU.productId, DU)
+               },
+               xU = () => {
+                 (0, VU.d)(), eU((UU => UU + 1)), null !== DU && hU.premiumCurrencyWalletStore.refresh()
```

#### 1055. `bundles/bloxd.io/main.js` (Changed code · before: `L26578-L26585` → after: `L115091-L115115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115091-L115115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115091-L115115) · [Before (L26578-L26585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26578-L26585)

```diff
-               return TD.filter((DD => "bloxd" === DD.type && "classic_worlds" === DD.gameNameWithVariation || (vD[DD.type]++, vD[DD.type] <= 10)))
-             }(DD, kD, !!aD && (0, jD.n)(aD) === yD.c.STANDARD && !mD ? aD : void 0)
-           }
-           var eD = aD(28),
-             bD = aD(1468);
-           class WD extends Error {
-             constructor(DD) {
-               super(DD), this.name = "TimeoutError"
+             switch (qU.kind) {
+               case "completed":
+                 null === DU ? (0, CU.h)(WU, PU) : (hU.premiumCurrencyWalletStore.refresh(), (0, CU.h)(WU, PU, (0, MU.creditedOwnCheckout)(DU, fU)));
+                 break;
+               case "pending": {
+                 ZU(qU.intentId), (0, CU.f)(WU, {
+                   intentId: qU.intentId,
+                   item: PU
+                 });
+                 const UU = {
+                     outcome: qU,
+                     notice: (0, nU.r)(qU, RU)
+                   },
+                   pU = TU.m.add(WU.whamm, EU.item, UU, yU(qU.intentId, xU));
+                 null !== DU && null !== WU.whamm && SU(EU.item), FU.current ? tU.add(pU) : pU();
+                 break
+ ... (9 more added lines; see GitHub link above)
```

#### 1056. `bundles/bloxd.io/main.js` (Changed code · before: `L26587-L26590` → after: `L115117-L115401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115117-L115401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115117-L115401) · [Before (L26587-L26590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26587-L26590)

```diff
-           }
-           class wD extends Error {
-             constructor(DD) {
-               super(), this.name = "AbortError", this.message = DD
+             return qU
+           },
+           askLoginToSubscribe: Up,
+           subscriptionHeld: function(UU) {
+             return null !== wU(UU) && (OU(UU), !0)
+           },
+           subscriptionsRecordedLater: jU
+         }
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => XU,
+         e: () => hU,
+         g: () => DU,
+         k: () => vU
+       });
+ ... (269 more added lines; see GitHub link above)
```

#### 1057. `bundles/bloxd.io/main.js` (Changed code · before: `L26593` → after: `L115404-L115612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115404-L115612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115404-L115612) · [Before (L26593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26593)

```diff
-           const MD = DD => void 0 === globalThis.DOMException ? new wD(DD) : new DOMException(DD),
+         }
+       }
+ 
+       function WU(UU) {
+         hU.n.Ov("checkoutIntentReady", UU)
+       }
+       async function qU(UU, pU, aU, EU, cU) {
+         let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {},
+           dU = arguments.length > 6 ? arguments[6] : void 0;
+         try {
+           var HU;
+           const {
+             storeOrder: hU
+           } = await UU.purchasePackage(pU.package, {
+             hostInput: (0, MU.d)(EU, aU, XU),
+             language: sU.f.get().getCurrentLanguageCode(),
+ ... (193 more added lines; see GitHub link above)
```

#### 1058. `bundles/bloxd.io/main.js` (Changed code · before: `L26595-L26596` → after: `L115614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115614) · [Before (L26595-L26596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26595-L26596)

```diff
-               const ED = void 0 === DD.reason ? MD("This operation was aborted.") : DD.reason;
-               return ED instanceof Error ? ED : MD(ED)
+               console.error(`AD: CrazyGames ${UU} ad request failed:`, pU), cU(!1)
```

#### 1059. `bundles/bloxd.io/main.js` (Changed code · before: `L26598-L26680` → after: `L115616-L115629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115616-L115629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115616-L115629) · [Before (L26598-L26680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26598-L26680)

```diff
-           class PD {
-             #DD = [];
-             enqueue(DD, ED) {
-               const aD = {
-                 priority: (ED = {
-                   priority: 0,
-                   ...ED
-                 }).priority,
-                 run: DD
-               };
-               if (this.size && this.#DD[this.size - 1].priority >= ED.priority) return void this.#DD.push(aD);
-               const cD = function(DD, ED, aD) {
-                 let cD = 0,
-                   mD = DD.length;
-                 for (; mD > 0;) {
-                   const kD = Math.trunc(mD / 2);
- ... (67 more removed lines; see GitHub link above)
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), console.log(`AD: Requesting CrazyGames ${UU} ad`);
+           try {
+             const pU = this.isDirectTraffic ? this.sdk : window.CrazyGames.SDK.ad;
+             fU(pU.requestAd(UU, {
+               adStarted: () => {
+                 console.log(`AD: CrazyGames ${UU} ad started`)
+               },
+               adError: pU => {
+                 console.error(`AD: Error while playing CrazyGames ${UU} ad:`, pU), cU(!1)
+               },
+               adFinished: () => {
+                 console.log(`AD: CrazyGames ${UU} ad finished`), cU(!0)
```

#### 1060. `bundles/bloxd.io/main.js` (Changed code · before: `L26682-L26691` → after: `L115631-L115724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115631-L115724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115631-L115724) · [Before (L26682-L26691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26682-L26691)

```diff
-               return !1
-             }
-             #VD() {
-               if (0 === this.#DD.size) return this.#vD && clearInterval(this.#vD), this.#vD = void 0, this.emit("empty"), 0 === this.#ID && this.emit("idle"), !1;
-               if (!this.#yD) {
-                 const DD = !this.#wD;
-                 if (this.#CD && this.#FD) {
-                   const ED = this.#DD.dequeue();
-                   return !!ED && (this.emit("active"), ED(), DD && this.#WD(), !0)
-                 }
+             }), XU)
+           } catch (dU) {
+             XU(dU)
+           }
+         }
+         willRequestBanner() {
+           return this.isDirectTraffic || !0 !== window.CrazyGames.SDK.ad.isAdPlaying
+         }
+         renderBanner(UU) {
+           if (!this.willRequestBanner()) return void console.log(`AD ${UU.divId}: not requesting banner while a video ad is playing`);
+           const pU = this.isDirectTraffic ? this.sdk : window.CrazyGames.SDK.banner;
+           let aU;
+           aU = "responsive" === UU.dims ? pU.requestResponsiveBanner(UU.divId) : this.isDirectTraffic ? pU.requestBanner([{
+             containerId: UU.divId,
+             size: UU.dims
+           }]) : pU.requestBanner({
+ ... (78 more added lines; see GitHub link above)
```

#### 1061. `bundles/bloxd.io/main.js` (Changed code · before: `L26693-L26863` → after: `L115726-L115788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115726-L115788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115726-L115788) · [Before (L26693-L26863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26693-L26863)

```diff
-               return !1
-             }
-             #WD() {
-               this.#aD || void 0 !== this.#vD || (this.#vD = setInterval((() => {
-                 this.#bD()
-               }), this.#kD), this.#TD = Date.now() + this.#kD)
-             }
-             #bD() {
-               0 === this.#cD && 0 === this.#ID && this.#vD && (clearInterval(this.#vD), this.#vD = void 0), this.#cD = this.#ED ? this.#ID : 0, this.#MD()
-             }
-             #MD() {
-               for (; this.#VD(););
-             }
-             get concurrency() {
-               return this.#uD
-             }
- ... (155 more removed lines; see GitHub link above)
+             }))
+           } catch (pU) {
+             console.error("Failed to add the CrazyGames settings listener:", pU)
+           }
+         }
+         getApplicationType() {
+           return this.isDirectTraffic ? this.sdk.user.systemInfo.applicationType : window.CrazyGames.SDK.user.systemInfo.applicationType
+         }
+         partyUpdatedOnHomescreenCallback(UU) {
+           this.isDirectTraffic || (null === UU ? (this.homepageInvitePartyCode = null, console.log("CrazyGames SDK: leftRoom (party cleared on homescreen)"), WU(window.CrazyGames.SDK.game.leftRoom(), "leftRoom failed")) : this.homepageInvitePartyCode !== UU.partyCode && (this.hom … [truncated]
+             roomId: `party__${UU.partyCode}`,
+             isJoinable: !0,
+             inviteParams: {
+               partyCode: UU.partyCode
+             }
+           }), "updateRoom failed")))
+ ... (47 more added lines; see GitHub link above)
```

#### 1062. `bundles/bloxd.io/main.js` (Changed code · before: `L26865-L26867` → after: `L115790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115790) · [Before (L26865-L26867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26865-L26867)

```diff
-                 aD = await ED(DD, (ED => {
-                   if (cD = this.refusedReplacement(ED, DD), null !== cD) throw ED
-                 }))
+                 UU(pU)
```

#### 1063. `bundles/bloxd.io/main.js` (Changed code · before: `L26869-L26870` → after: `L115792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115792) · [Before (L26869-L26870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26869-L26870)

```diff
-                 if (null === cD) throw mD;
-                 return await ED(cD, (() => {}))
+                 console.error("CrazyGames auth listener failed:", aU)
```

#### 1064. `bundles/bloxd.io/main.js` (Changed code · before: `L26872-L26899` → after: `L115794-L116221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R115794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L115794-L116221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L115794-L116221) · [Before (L26872-L26899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26872-L26899)

```diff
-               return cD = !0 === aD.deleted ? this.deletedReplacement(DD) : null, null === cD ? aD : await ED(cD, (() => {}))
-             }
-             refusedReplacement(DD, ED) {
-               if (!(DD instanceof TD.e && 401 === DD.httpCode)) return null;
-               const aD = (0, gD.f)();
-               if (aD !== ED) return aD;
-               const cD = (0, gD.t)(ED),
-                 mD = null === cD ? null : this.freshGuest("refusedRecovery");
-               return null !== mD && (console.error(`guest_token_fallback: the index refused recovered guest ${cD}'s token, so the page plays as a fresh guest`), (0, ZD.g)((0, gD.i)(mD))), mD
-             }
-             deletedReplacement(DD) {
-               const ED = (0, gD.f)();
-               if (ED !== DD) return ED;
-               const aD = "none" === gD.c.state() ? null : this.freshGuest("deleted");
-               return null !== aD && console.warn(`guest_token_fallback: the page's guest ${(0,gD.i)(DD)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), aD
-             }
- ... (12 more removed lines; see GitHub link above)
+             }))
+           } catch (pU) {
+             console.error("Failed to add the CrazyGames auth listener:", pU)
+           } else console.warn("CrazyGames SDK has no auth listener")
+         }
+         async doesUserWantToTieExistingAccount() {
+           return "yes" === (await this.sdk.user.showAccountLinkPrompt()).response
+         }
+       }
+ 
+       function FU(UU) {
+         var pU, aU, EU;
+         null !== (pU = window.CrazyGames) && void 0 !== pU && null !== (aU = pU.SDK) && void 0 !== aU && null !== (EU = aU.analytics) && void 0 !== EU && EU.trackOrder ? WU(window.CrazyGames.SDK.analytics.trackOrder("xsolla", UU), "trackOrder failed") : console.error("CrazyGames  … [truncated]
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (412 more added lines; see GitHub link above)
```

#### 1065. `bundles/bloxd.io/main.js` (Changed code · before: `L26902` → after: `L116224-L116588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116224-L116588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116224-L116588) · [Before (L26902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26902)

```diff
-             return DD instanceof TD.e && 435 === DD.httpCode ? DD.responseBody : null
+             clearTimeout(EU), cU(), aU(UU)
+           }
+         }))
+       }
+ 
+       function AU() {
+         const UU = (0, EU.o)() ? hU() : null;
+         let pU = !1,
+           aU = 0,
+           cU = () => {};
+         return null !== UU && (cU = XU.premiumCurrencyWalletStore.subscribe((() => {
+           const EU = DU(UU);
+           null !== EU && (pU = !0, aU = sU(EU), cU())
+         }))), {
+           before: UU,
+           take: () => (cU(), pU ? aU : null),
+ ... (349 more added lines; see GitHub link above)
```

#### 1066. `bundles/bloxd.io/main.js` (Changed code · before: `L26904-L26915` → after: `L116590-L116632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116590-L116632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116590-L116632) · [Before (L26904-L26915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26904-L26915)

```diff
-           async function nE(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {},
-               aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             for (let mD = 1;; mD++) try {
-               return await DD()
-             } catch (cD) {
-               const DD = vE(cD);
-               if (3 === mD || null === DD) throw cD;
-               if (!0 === DD.guestAccountDeleted) ED();
-               else {
-                 if (void 0 === DD.pendingAccountDeletion || !aD) throw cD;
-                 await sE(DD.pendingAccountDeletion) && ED()
+         }), [DU, bU]);
+         let TU = hU;
+ 
+         function fU(UU) {
+           var pU, aU;
+           if (null === DU) return Promise.resolve(null);
+           if ((null === vU || void 0 === vU ? void 0 : vU.accountId) === DU) return Promise.resolve(null !== (aU = TU.get(UU)) && void 0 !== aU ? aU : null);
+           const EU = rU.current;
+           return (null === EU || void 0 === EU ? void 0 : EU.accountId) !== DU || null !== (pU = KU.get(DU)) && void 0 !== pU && pU.has(UU) ? Promise.resolve(null) : EU.held.then((pU => {
+             var aU;
+             return null !== (aU = null === pU || void 0 === pU ? void 0 : pU.get(UU)) && void 0 !== aU ? aU : null
+           }))
+         }
+         null !== DU && null !== vU && vU.accountId === DU && (TU = new Map([...vU.held].filter((UU => {
+           var pU;
+           let [aU] = UU;
+ ... (27 more added lines; see GitHub link above)
```

#### 1067. `bundles/bloxd.io/main.js` (Changed code · before: `L26919-L26925` → after: `L116813-L116854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116813-L116854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116813-L116854) · [Before (L26919-L26925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26919-L26925)

```diff
-           async function sE(DD) {
-             TE ??= {
-               asked: DD,
-               purged: IE(DD).finally((() => {
-                 TE = null
-               }))
-             };
+           return {
+             groupName: cU,
+             cosmetics: sU
+           }
+         }))
+       }
+       const cp = 200;
+ 
+       function Xp(UU, pU) {
+         const aU = {};
+         for (const [XU, dU] of Object.entries(pU)) {
+           var EU, cU;
+           const pU = null !== (EU = null === (cU = (0, HU.k)(XU, dU)) || void 0 === cU ? void 0 : cU.colourGroup) && void 0 !== EU ? EU : null,
+             sU = pU ? (0, HU.g)(dU) : null;
+           sU && (aU[`${UU}_${XU}_${pU}`] = Number(sU[1]))
+         }
+ ... (26 more added lines; see GitHub link above)
```

#### 1068. `bundles/bloxd.io/main.js` (Changed code · before: `L26927-L26972` → after: `L116856-L116860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116856-L116860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116856-L116860) · [Before (L26927-L26972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26927-L26972)

```diff
-               asked: ED,
-               purged: aD
-             } = TE;
-             return await aD && ED.name === DD.name && ED.purgeAt === DD.purgeAt
-           }
-           async function IE(DD) {
-             const ED = (0, aE.e)(DD.name, !pD.featureFlags.canSeeRealPlayerNames),
-               aD = new Date(DD.purgeAt).toLocaleDateString();
-             for (;;) {
-               const cD = await LD.NotificationProvider.showPromptPopup({
-                 title: "accountDeletion:pendingTitle",
-                 subtitle: "accountDeletion:pendingSubtitle",
-                 textOpts: {
-                   title: {
-                     playerName: ED
-                   },
- ... (30 more removed lines; see GitHub link above)
+               rX: UU,
+               TX: pU
+             } = (0, sU.s)(lU);
+             return {
+               [UU]: pU
```

#### 1069. `bundles/bloxd.io/main.js` (Changed code · before: `L26975-L26988` → after: `L116863-L116927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116863-L116927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116863-L116927) · [Before (L26975-L26988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26975-L26988)

```diff
-           async function uE(DD, ED) {
-             let aD;
-             try {
-               const cD = await (0, mE.retryTransientHttpFailures)(DD, (async () => {
-                 const aD = await (0, cE.g)(`${xD.clientSideServerUrls.indexUrl}${DD}`, {
-                   restoreToken: ED
-                 });
-                 if (aD.status >= 500) throw new TD.e(aD.status, `${aD.status} ${DD}`, null, null, null, (0, kE.h)(aD));
-                 return aD
-               }));
-               if (cD.ok) return await cD.json();
-               aD = 435 === cD.status ? (await cD.json()).errorMessageForUser : "accountDeletion:promptExpired"
-             } catch (cD) {
-               console.error(`Failed to post ${DD}:`, cD), aD = "accountDeletion:failed"
+           return {
+             ...Mp
+           }
+         })), bp = (0, EU.useRef)(Kp), Cp = void 0 !== Mp && Kp === bp.current, [rp, Tp] = (0, EU.useState)((() => Mp ? Xp(lU, Mp) : {})), [fp, Wp] = (0, EU.useState)(!1), [qp] = (0, EU.useState)(gU.l), [lp, Rp] = (0, EU.useState)(!1), [Fp, Pp] = (0, EU.useState)(!1), Ip = () => {
+           Rp(!0)
+         };
+         (0, EU.useEffect)((() => {
+           if (!lp || Fp) return;
+           let UU = requestAnimationFrame((() => {
+             UU = requestAnimationFrame((() => {
+               Pp(!0)
+             }))
+           }));
+           return () => {
+             cancelAnimationFrame(UU)
+           }
+ ... (49 more added lines; see GitHub link above)
```

#### 1070. `bundles/bloxd.io/main.js` (Changed code · before: `L26990-L27006` → after: `L116929-L116934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116929-L116934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116929-L116934) · [Before (L26990-L27006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L26990-L27006)

```diff
-             return await LD.NotificationProvider.showAlertPopup({
-               title: aD,
-               confirmText: "general:ok"
-             }).getResult(), null
-           }
-           var yE = aD(2388),
-             SE = aD(25),
-             CE = aD(845),
-             FE = aD(2405),
-             jE = aD(2429),
-             VE = aD(2536),
-             eE = aD(2571),
-             bE = aD(2599),
-             WE = aD(2606),
-             wE = aD(1546),
-             ME = aD(1762);
- ... (1 more removed lines; see GitHub link above)
+             return {
+               ...aU,
+               [UU]: pU
+             }
+           }))
+         }
```

#### 1071. `bundles/bloxd.io/main.js` (Changed code · before: `L27008-L27015` → after: `L116936-L116953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116936-L116953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116936-L116953) · [Before (L27008-L27015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27008-L27015)

```diff
-           function PE(DD, ED) {
-             const aD = function(DD) {
-               var ED;
-               if (DD instanceof TD.e) return String(DD.httpCode);
-               if (DD instanceof jE.e && "timeout" === DD.code) return;
-               return null === (ED = /-?\d{1,12}/.exec(DD instanceof Error ? DD.message : String(DD))) || void 0 === ED ? void 0 : ED[0]
-             }(ED);
-             (0, VE.reportClientError)("app_check", ED, void 0 === aD ? DD : `${DD}_${aD}`)
+         function Ha(UU) {
+           return Object.entries(UU).every((UU => {
+             let [pU, aU] = UU;
+             return Kp[pU] === aU
+           }))
+         }
+ 
+         function sa(UU) {
+           if (Ha(UU)) Vp({});
+           else {
+             Vp({
+               ...UU
+             });
+             const pU = Xp(lU, UU);
+             Object.keys(pU).length > 0 && Tp((UU => ({
+               ...UU,
+ ... (2 more added lines; see GitHub link above)
```

#### 1072. `bundles/bloxd.io/main.js` (Changed code · before: `L27017-L27031` → after: `L116955-L116987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R116955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L116955-L116987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L116955-L116987) · [Before (L27017-L27031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27017-L27031)

```diff
-           async function NE(DD) {
-             try {
-               const {
-                 token: DD
-               } = await (0, bE.b)(AE);
-               return {
-                 method: "appCheck",
-                 token: DD
-               }
-             } catch (ED) {
-               const aD = function(DD) {
-                 return DD instanceof jE.e && "failed" === DD.code ? "failed" : DD instanceof jE.e && "timeout" === DD.code ? "timeout" : "error"
-               }(ED);
-               return DD.reason = aD, "failed" === aD ? console.warn("The app couldn't get an App Check token:", ED) : console.error("Failed to get an App Check token:", ED), PE(aD, ED), null
-             }
+         }
+ 
+         function ha(UU, pU) {
+           if (Cp && UU === Mp) return Vp({
+             ...UU
+           }), void(pU && (Np ? (zp({
+             id: pU,
+             ofCharacter: !0
+           }), Ip()) : (xp.current = !0, tp(pU))));
+           const aU = !Ha(UU);
+           if (sa(UU), Np) {
+             const UU = Zp.current;
+             aU && pU ? zp({
+               id: pU,
+               ofCharacter: !0
+             }) : aU ? Yp() : null !== UU && UU.id === pU && zp(null)
+ ... (17 more added lines; see GitHub link above)
```

#### 1073. `bundles/bloxd.io/main.js` (Changed code · before: `L27036-L27049` → after: `L118055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118055) · [Before (L27036-L27049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27036-L27049)

```diff
-             const DD = {
-                 reason: null
-               },
-               ED = {
-                 token: NE(DD),
-                 failure: DD,
-                 askedAt: Date.now(),
-                 gaveNoToken: !1,
-                 posted: !1,
-                 holders: 0
-               };
-             return ED.token.then((DD => {
-               ED.gaveNoToken = null === DD
-             })), ED
+             dU.current && clearTimeout(dU.current), dU.current = void 0
```

#### 1074. `bundles/bloxd.io/main.js` (Changed code · before: `L27054-L27056` → after: `L118059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118059) · [Before (L27054-L27056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27054-L27056)

```diff
-             if (null === GE || GE.gaveNoToken || GE.posted || GE.holders > 0) return null;
-             const DD = Date.now() - GE.askedAt;
-             return DD >= 0 && DD < 18e4 ? GE : null
+             dU.current = void 0
```

#### 1075. `bundles/bloxd.io/main.js` (Changed code · before: `L27058-L27067` → after: `L118061-L118090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118061-L118090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118061-L118090) · [Before (L27058-L27067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27058-L27067)

```diff
-           async function QE(DD, ED) {
-             let aD = null;
-             const cD = () => (null === aD && ((0, DE.g)("appCheck_b"), aD = async function() {
-               try {
-                 return {
-                   method: "b",
-                   token: await HD.e.getRecaptchaToken()
-                 }
-               } catch (DD) {
-                 return console.error("Failed to get token via method B:", DD), null
+           return EU.useEffect((() => sU), HU), EU.useCallback((function() {
+             const UU = arguments,
+               {
+                 current: EU
+               } = dU;
+             if (void 0 === EU && aU) return dU.current = setTimeout(hU, pU), XU.current.apply(null, UU);
+             EU && clearTimeout(EU), dU.current = setTimeout((() => {
+               dU.current = void 0, XU.current.apply(null, UU)
+             }), pU)
+           }), HU)
+         },
+         dU = (UU, pU, aU) => {
+           const cU = EU.useState(UU);
+           return [cU[0], XU(cU[1], pU, aU)]
+         },
+         HU = EU["undefined" !== typeof document && void 0 !== document.createElement ? "useLayoutEffect" : "useEffect"];
+ ... (14 more added lines; see GitHub link above)
```

#### 1076. `bundles/bloxd.io/main.js` (Changed code · before: `L27120-L27125` → after: `L118093-L118159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118093-L118159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118093-L118159) · [Before (L27120-L27125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27120-L27125)

```diff
-             const SD = "b" === (null === ID || void 0 === ID ? void 0 : ID.method) ? ID : await cD();
-             if (null === SD) throw new Error("No anti-bot token, as App Check and method B both failed");
-             const CD = await rE({
-               b: SD.token
-             }, DD);
-             return (0, eE.n)(`appCheck_b_${(kD?ED.refused:nD)?"refused":null!==yD&&void 0!==yD?yD:"late"}`), CD
+             aU.addEventListener(pU, cU);
+             const HU = dU.current;
+             return () => {
+               EU = 1, aU.removeEventListener(pU, cU), HU && HU()
+             }
+           }), [UU, pU])
+         },
+         hU = {},
+         DU = "undefined" === typeof window ? null : window,
+         vU = () => [document.documentElement.clientWidth, document.documentElement.clientHeight],
+         AU = function() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hU;
+           const {
+             wait: pU,
+             leading: aU,
+             initialWidth: EU = 0,
+ ... (51 more added lines; see GitHub link above)
```

#### 1077. `bundles/bloxd.io/main.js` (Changed code · before: `L27127-L27136` → after: `L118161-L118174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118161-L118174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118161-L118174) · [Before (L27127-L27136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27127-L27136)

```diff
-           async function rE(DD, ED) {
-             const {
-               trafficCode: aD
-             } = await Vc(`${xD.clientSideServerUrls.indexUrl}/index/traffic-code`, {
-               x: DD
-             }, {
-               retries: 0
-             }, ED, {
-               [TD.nb]: WE.o.client
-             });
+         }), [sU, aU]);
+         const hU = sU ? XU && UU.map((UU => {
+             const pU = XU.find((pU => {
+               let {
+                 productId: aU
+               } = pU;
+               return aU === UU.package.productId
+             }));
+             return MU(UU, pU, aU)
+           })) : UU,
+           KU = sU && null !== hU && !hU.some((UU => {
+             let {
+               discount: pU
+             } = UU;
```

#### 1078. `bundles/bloxd.io/main.js` (Changed code · before: `L27138-L27162` → after: `L118176-L118183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118176-L118183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118176-L118183) · [Before (L27138-L27162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27138-L27162)

```diff
-           }
-           var qE = aD(2626),
-             BE = aD(1144),
-             JE = aD(2629),
-             RE = aD(2250),
-             XE = aD(148),
-             oE = aD(2638),
-             LE = aD(1665),
-             xE = aD(875),
-             iE = aD(2048),
-             zE = aD(2057),
-             fE = aD(2053),
-             lE = aD(1790);
-           let hE = 0,
-             YE = lE.e;
- 
- ... (9 more removed lines; see GitHub link above)
+           })),
+           VU = KU && null !== XU && XU.length > 0;
+         return (0, EU.useEffect)((() => {
+           VU && DU.j.removeItem(AU)
+         }), [VU]), {
+           bundles: hU,
+           unavailable: KU,
+           afterCheckout: function(UU, pU) {
```

#### 1079. `bundles/bloxd.io/main.js` (Changed code · before: `L27164-L27168` → after: `L118185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118185) · [Before (L27164-L27168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27164-L27168)

```diff
-               trigger: ED,
-               outcome: aD,
-               joinWaited: cD,
-               durationMs: mD,
-               frames: kD
+               discount: aU
```

#### 1080. `bundles/bloxd.io/main.js` (Changed code · before: `L27170-L27218` → after: `L118187-L118258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118187-L118258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118187-L118258) · [Before (L27170-L27218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27170-L27218)

```diff
-             if (!lE.e || hE >= 3) return;
-             hE++;
-             const TD = cD ? "waited" : "unwaited";
-             UE(`${xE.Ac}:${ED}:${aD}:${TD}`, mD), null !== kD && (UE(`widget_blocked:${TD}`, kD.blockedMs), UE(`widget_longest:${TD}`, kD.longestMs), null !== kD.crossOriginTaskMs && UE(`widget_xorigin:${TD}`, kD.crossOriginTaskMs))
-           }));
-           var pE = aD(2433),
-             gE = aD(1864),
-             ZE = aD(2641),
-             OE = aD(2643),
-             dE = aD(2654),
-             Da = aD(1862),
-             Ea = aD(1062),
-             aa = aD(2397),
-             ca = aD(2670),
-             ma = aD(2678),
-             ka = aD(2689),
- ... (33 more removed lines; see GitHub link above)
+             const EU = "failed" === pU.kind && pU.errorKey === HU.g;
+             aU && (EU || "completed" === pU.kind || "pending" === pU.kind) && (DU.j.removeItem(AU), cU(null))
+           }
+         }
+       }
+       var VU = aU(5708),
+         bU = aU(4144),
+         CU = aU(5729),
+         rU = aU(5829),
+         TU = aU(5676),
+         fU = aU(106),
+         WU = aU(871),
+         qU = aU(1897),
+         lU = aU(1609),
+         RU = aU(1482),
+         FU = aU(5951),
+ ... (56 more added lines; see GitHub link above)
```

#### 1081. `bundles/bloxd.io/main.js` (Changed code · before: `L27220-L27269` → after: `L118260-L118334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118260-L118334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118260-L118334) · [Before (L27220-L27269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27220-L27269)

```diff
-           const Ia = {
-             credential: null,
-             asked: !1
-           };
- 
-           function ua(DD) {
-             return DD.currentType() === nD.e.ANONYMOUS && (0, ka.i)()
-           }
-           class ya {
-             constructor(DD, ED, aD) {
-               let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-               this.runLoginJob = DD, this.bridge = ED, this.appVersionPolicySettled = aD, this.appIosMajor = cD, this.refresh = void 0, this.silentLink = void 0, this.refresh = new ka.e(ED, {
-                 runLoginJob: DD,
-                 postRefresh: (DD, ED, aD, cD) => this.logInInQueue((aD => aD.logIn(DD, ED, {
-                   onlyExisting: !0
-                 })), {
- ... (34 more removed lines; see GitHub link above)
+         }), [UU, pU]), pU ? aU : {
+           kind: "hidden"
+         }
+       }
+ 
+       function kU(UU) {
+         let {
+           bundle: pU,
+           price: aU,
+           heldBonusGems: EU = 0,
+           onDecide: cU
+         } = UU;
+         const {
+           t: XU,
+           selectedLanguage: dU
+         } = (0, lU.J)(), HU = yU(pU.sku), sU = null === EU, hU = null !== EU && void 0 !== EU ? EU : 0, DU = pU.amount.toLocaleString(), vU = (pU.amount + hU).toLocaleString();
+ ... (59 more added lines; see GitHub link above)
```

#### 1082. `bundles/bloxd.io/main.js` (Changed code · before: `L27271-L27294` → after: `L118336-L118664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118336-L118664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118336-L118664) · [Before (L27271-L27294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27271-L27294)

```diff
-               } catch (aD) {
-                 return console.error("Game account autologin failed:", aD), !1
-               } finally {
-                 clearTimeout(DD)
-               }
-             }
-             async logInFromPlayerAction(DD, ED) {
-               const aD = ca.f[DD];
-               if (await this.appVersionPolicySettled, !(0, ca.q)(this.bridge, DD)) throw new gE.l("unavailable");
-               await this.logInInQueue((async cD => {
-                 const mD = await this.bridge.request(`${aD}.signIn`, {});
-                 if ((0, na.k)(aD, mD), "reason" in mD) throw new gE.l(mD.reason);
-                 const kD = (0, ma.d)(this.bridge, mD);
-                 if (ED) try {
-                   return await cD.link(DD, kD)
-                 } catch (vD) {
- ... (8 more removed lines; see GitHub link above)
+               }), pU.discount && (0, tU.jsxs)("div", {
+                 className: "GemPackSubBonus",
+                 children: [(0, tU.jsx)("s", {
+                   children: Cp(pU.discount.usual)
+                 }), " ", XU("storeDiscount:percentOff", {
+                   percent: pU.discount.percent
+                 })]
+               }), pU.bonusPercent > 0 && (0, tU.jsx)("div", {
+                 className: "GemPackSubBonus",
+                 children: XU("homePage:premiumCurrencyBonus", {
+                   percent: pU.bonusPercent
+                 })
+               })]
+             })]
+           }), (0, tU.jsx)(IU.m, {
+             className: "GemPackSubBuyOnce",
+ ... (313 more added lines; see GitHub link above)
```

#### 1083. `bundles/bloxd.io/main.js` (Changed code · before: `L27297-L27300` → after: `L118669-L118689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118669-L118689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118669-L118689) · [Before (L27297-L27300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27297-L27300)

```diff
-             signOut(DD) {
-               (0, ca.i)(this.bridge) === DD && ((0, ca.n)(), this.bridge.request(`${ca.f[DD]}.signOut`, {}).catch((ED => {
-                 console.warn(`Failed to sign the app's ${DD} sign-in out:`, ED)
-               })))
+             return
+           }
+           if ((0, WU.isDiscordClient)()) return void qU.NotificationProvider.showAlertPopup({
+             title: dU.h.discordGift,
+             confirmText: "general:ok",
+             unlockPointerKey: "DiscordGiftRefused"
+           });
+           const {
+             recipientName: pU
+           } = aU;
+           if (!pU) return void aU.onNeedRecipient();
+           const EU = (0, YU.c)(nU);
+           let cU = {};
+           if ("gifting" === (null === EU || void 0 === EU ? void 0 : EU.arm)) {
+             const {
+               wrap: UU,
+ ... (5 more added lines; see GitHub link above)
```

#### 1084. `bundles/bloxd.io/main.js` (Changed code · before: `L27302-L27318` → after: `L118691-L118700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118691-L118700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118691-L118700) · [Before (L27302-L27318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27302-L27318)

```diff
-             async signInSilently(DD, ED) {
-               const aD = ca.f[DD];
-               try {
-                 if (await this.appVersionPolicySettled, !(0, ca.q)(this.bridge, DD)) return console.log(`Not signing in with ${DD}: the app version policy switches ${aD} off`), Ia;
-                 if (DD === nD.e.GAME_CENTER && (cD = this.bridge.appHello, mD = this.appIosMajor, "ios" === (null === cD || void 0 === cD ? void 0 : cD.platform) && (0, aa.g)(cD.appVersion, "1.6.0") >= 0 && (null === mD || mD < 26) && !(0, na.b)())) return console.log(`Not signin … [truncated]
-                 if (null !== SE.d.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${DD}: the app must update first`), Ia;
-                 if (!ED()) return console.log(`Not signing in with ${DD}: the player left the homepage or signed out while the app version policy loaded`), Ia;
-                 const kD = await this.bridge.request(`${aD}.signInSilently`, {});
-                 return (0, na.k)(aD, kD), "reason" in kD ? (console.log(`No silent ${DD} sign-in: ${kD.reason}`), "dismissed" === kD.reason && (0, ca.n)(), {
-                   credential: null,
-                   asked: (0, na.i)(kD)
-                 }) : {
-                   credential: (0, ma.d)(this.bridge, kD),
-                   asked: !0
-                 }
-               } catch (kD) {
- ... (1 more removed lines; see GitHub link above)
+           }
+           if (TU.pageBilling.isAccountAndPlatformBillingEligible(nU)) {
+             if (Dp.current) return;
+             Dp.current = !0;
+             const aU = await (0, BU.i)({
+               name: pU,
+               price: Cp(UU.package),
+               checkout: {
+                 bundle: UU,
+                 source: (0, uU.j)()
```

#### 1085. `bundles/bloxd.io/main.js` (Changed code · before: `L27320-L27344` → after: `L118702-L118795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118702-L118795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118702-L118795) · [Before (L27320-L27344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27320-L27344)

```diff
-               var cD, mD
-             }
-             async logInInQueue(DD, ED) {
-               let {
-                 showUpdating: aD,
-                 shouldProceed: cD,
-                 sameAccountAs: mD
-               } = ED;
-               return !0 === await this.runLoginJob((async ED => {
-                 const kD = () => void 0 === cD || cD(ED);
-                 if (!kD()) return !1;
-                 const TD = ED.currentType(),
-                   vD = () => {
-                     aD && ED.switchTo(TD)
-                   };
-                 let nD;
- ... (9 more removed lines; see GitHub link above)
+             });
+             if (Dp.current = !1, !aU) return;
+             cU = aU
+           }
+           const XU = cU;
+           JU(UU, {
+             recipientName: pU,
+             picks: XU,
+             onSent: UU => {
+               aU.onSent(UU), (0, YU.i)(XU)
+             }
+           }, (0, uU.j)())
+         }
+         return (0, tU.jsxs)("div", {
+           className: XU()("PremiumCurrencyBundles", pU),
+           children: [LU && !dp && (0, tU.jsx)(zU.g, {
+ ... (78 more added lines; see GitHub link above)
```

#### 1086. `bundles/bloxd.io/main.js` (Changed code · before: `L27346-L27357` → after: `L118797-L118830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118797-L118830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118797-L118830) · [Before (L27346-L27357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27346-L27357)

```diff
-             }
-             async logInSilently(DD, ED, aD) {
-               const cD = aD => aD.logIn(DD, ED, function(DD) {
-                 return (0, va.i)(DD.accountId) ? {
-                   confirmSwitch: !0
-                 } : {}
-               }(ED));
-               try {
-                 return await this.logInInQueue(cD, aD)
-               } catch (mD) {
-                 const aD = (0, gE.q)(mD);
-                 return "switchNeedsConfirm" === (null === aD || void 0 === aD ? void 0 : aD.errorCode) ? this.offerSwitch(DD, ED, aD.name) : null !== aD ? console.log(`The index server refused the silent ${DD} login: ${aD.errorCode}`) : console.warn(`Failed to log in with ${DD} a … [truncated]
+             })]
+           }), null === aU && (0, tU.jsx)(Mp.b, {})]
+         })
+       }
+     }, , , , , , , , () => {}, , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => HU
+       });
+       var EU = aU(76);
+       const cU = .6,
+         XU = 4,
+         dU = .99;
+ 
+       function HU(UU) {
+         (0, EU.useLayoutEffect)((() => {
+           const pU = UU.current;
+ ... (18 more added lines; see GitHub link above)
```

#### 1087. `bundles/bloxd.io/main.js` (Changed code · before: `L27359-L27366` → after: `L118832-L119372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R118832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L118832-L119372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L118832-L119372) · [Before (L27359-L27366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27359-L27366)

```diff
-             }
-             logInLate(DD, ED) {
-               return this.logInSilently(DD, ED, {
-                 showUpdating: !1,
-                 shouldProceed: ED => {
-                   const aD = !(0, ca.m)() && ua(ED);
-                   return aD || console.log(`Dropping a late ${DD} sign-in`), aD
-                 }
+               pU.style.lineHeight = `${sU}px`;
+               let hU = EU;
+               for (let aU = 0; aU < XU && UU > 1 && hU > EU * cU; aU++) hU = Math.max(EU * cU, hU / UU * dU), pU.style.fontSize = `${hU}px`, UU = HU();
+               UU > 1 && (pU.style.overflow = "hidden")
+             };
+           sU();
+           let hU = 0;
+           const DU = () => {
+               cancelAnimationFrame(hU), hU = requestAnimationFrame(sU)
+             },
+             vU = new ResizeObserver(DU);
+           vU.observe(pU);
+           const AU = pU.parentElement;
+           AU && (vU.observe(AU, {
+             box: "border-box"
+           }), AU.parentElement && vU.observe(AU.parentElement));
+ ... (525 more added lines; see GitHub link above)
```

#### 1088. `bundles/bloxd.io/main.js` (Changed code · before: `L27369-L27390` → after: `L119375-L119382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R119375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L119375-L119382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L119375-L119382) · [Before (L27369-L27390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27369-L27390)

```diff
-             offerSwitch(DD, ED, aD) {
-               SE.d.set({
-                 gameAccountSwitchPrompt: {
-                   userContextType: DD,
-                   name: aD,
-                   confirm: async () => {
-                     SE.d.set({
-                       gameAccountSwitchPrompt: null
-                     }), (0, va.m)(ED.accountId, !0);
-                     await this.logInInQueue((aD => aD.logIn(DD, ED, {
-                       confirmSwitch: !0
-                     })), {
-                       showUpdating: !0,
-                       shouldProceed: ua
-                     }) || console.log(`Didn't switch to the ${DD} account: the player is no longer a guest on the homepage`)
-                   },
- ... (6 more removed lines; see GitHub link above)
+           }), HU && (0, hU.jsx)(bU, {
+             now: XU,
+             recipientName: aU,
+             picked: HU,
+             onPick: UU => {
+               (0, vU.j)("gift.message_pick", pU, UU), cU({
+                 ...EU,
+                 message: UU
```

#### 1089. `bundles/bloxd.io/main.js` (Changed code · before: `L27393-L27454` → after: `L119385-L119436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R119385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L119385-L119436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L119385-L119436) · [Before (L27393-L27454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27393-L27454)

```diff
-           }
-           var Sa = aD(2715),
-             Ca = aD(2680),
-             Fa = aD(2040);
-           const ja = `${nD.e.CRAZY_GAMES}:login:cg_page`,
-             Va = `${nD.e.CRAZY_GAMES}:new_account`;
- 
-           function ea(DD, ED) {
-             DD.addAuthListener(function(DD) {
-               let ED = !1;
-               const aD = () => {
-                 DD.whenOnHomepage((() => {
-                   DD.logInGuestWithCrazyGames(DD.isOnHomepage).then((ED => {
-                     "offHomepage" === ED ? aD() : "loggedIn" === ED && DD.reportLoggedIn()
-                   })).catch((DD => {
-                     console.error("Failed to log in with the account logged in on CrazyGames:", DD)
- ... (46 more removed lines; see GitHub link above)
+           })]
+         })
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => sU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(1666),
+         dU = aU(1651),
+         HU = aU(1455);
+ 
+       function sU(UU) {
+         let {
+           options: pU,
+ ... (36 more added lines; see GitHub link above)
```

#### 1090. `bundles/bloxd.io/main.js` (Changed code · before: `L27456-L27486` → after: `L119438-L119999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R119438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L119438-L119999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L119438-L119999) · [Before (L27456-L27486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27456-L27486)

```diff
-               kD = (0, qD.j)();
-             kD && (0, QD.d)() || HD.e.preload();
-             let vD = !1;
-             if (kD) {
-               (0, DE.g)("a");
-               const aD = function(DD) {
-                   const ED = EE;
-                   if (EE = null, null === ED) return null;
-                   if (ED.cData !== DD) return ED.stop.abort(), null;
-                   if (ED.timedOut) return null;
-                   if (null !== ED.issuedAt) {
-                     const DD = Date.now() - ED.issuedAt;
-                     if (DD < 0 || DD > 24e4) return null
-                   }
-                   return ED.token
-                 }(DD.whamm),
- ... (15 more removed lines; see GitHub link above)
+               children: UU.label
+             }, UU.value)
+           }))
+         })
+       }
+     }, , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => vU,
+         e: () => MU,
+         i: () => KU,
+         j: () => bU,
+         n: () => VU
+       });
+       var EU = aU(76),
+         cU = aU(5997),
+         XU = aU(2038),
+ ... (546 more added lines; see GitHub link above)
```

#### 1091. `bundles/bloxd.io/main.js` (Changed code · before: `L27488` → after: `L120001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120001) · [Before (L27488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27488)

```diff
-               yD = await rE(mD.x, cD)
+               return [UU, await (0, vU.h)(UU)]
```

#### 1092. `bundles/bloxd.io/main.js` (Changed code · before: `L27490-L27516` → after: `L120003-L120083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120003-L120083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120003-L120083) · [Before (L27490-L27516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27490-L27516)

```diff
-               if ((0, iD.L)(mD.x.w) || !(SD instanceof TD.e) || 400 !== SD.httpCode) throw SD;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", SD), (0, DE.g)("a_b"), await wa(DD);
-               const ED = await Ma();
-               if (null === ED) throw new JE.d("No anti-bot token, as the index refused the Turnstile widget and method B failed");
-               return yD = await rE({
-                 b: ED
-               }, cD), (0, eE.n)(ID), yD
-             }
-             return (0, eE.n)(uD), yD
-           }
-           class Pa {
-             constructor(DD, ED) {
-               this.prom = DD, this.hasDoneOneTimeCleanup = !1, this.settled = void 0, this.isStored = void 0, this.isStored = null !== ED, this.settled = ED, DD.then((DD => {
-                 this.settled = DD
-               }), (() => {}))
-             }
- ... (11 more removed lines; see GitHub link above)
+               return console.warn(`Billing: loading ${UU}'s subscription prices failed:`, pU), [UU, {}]
+             }
+           })));
+         return new Map(aU)
+       }
+ 
+       function KU(UU) {
+         let {
+           answer: pU,
+           offers: aU
+         } = UU;
+         const EU = (0, XU.getBillingStore)(),
+           cU = (0, XU.getBillingSurface)();
+         return (0, vU.f)(pU).map((UU => {
+           var pU, XU;
+           const {
+ ... (65 more added lines; see GitHub link above)
```

#### 1093. `bundles/bloxd.io/main.js` (Changed code · before: `L27518-L27537` → after: `L120085-L120089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120085-L120089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120085-L120089) · [Before (L27518-L27537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27518-L27537)

```diff
-               }((aD => (0, mE.retryTransientHttpFailures)("Traffic code fetch", (() => Aa(DD, ED, aD))))).then((DD => ({
-                 trafficCode: DD,
-                 createdAt: Date.now()
-               }))), null)
-             }
-             static loadFromStorage(DD) {
-               return new Pa(Promise.resolve(DD), DD)
-             }
-             async getTrafficCode() {
-               return this.prom.then((DD => (this.isStored && (0, eE.n)("cached"), DD.trafficCode)))
-             }
-             settledTimestampedTrafficCode() {
-               return this.settled
-             }
-             async doOneTimeCleanupIfStale(DD) {
-               if (this.hasDoneOneTimeCleanup) return !0;
- ... (4 more removed lines; see GitHub link above)
+               }))
+             } catch (sU) {
+               (0, AU.g)(sU, vU)
+             } finally {
+               dU(null)
```

#### 1094. `bundles/bloxd.io/main.js` (Changed code · before: `L27539-L27543` → after: `L120091-L120094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120091-L120094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120091-L120094) · [Before (L27539-L27543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27539-L27543)

```diff
-           }
-           const Na = new class {
-             constructor() {
-               this.storageKey = void 0, this.cache = {}, this.wanted = new Map, this.pagePlayer = new Map, this.hadFreshCodeAtBoot = void 0, this.hadAccountCodeAtBoot = void 0, this.storageKey = "trafficCode_cache";
-               let DD = null;
+           },
+           openManagePage: async function(pU) {
+             if (null !== MU && null === cU && !(0, AU.b)(UU)) {
+               dU(pU), vU(null);
```

#### 1095. `bundles/bloxd.io/main.js` (Changed code · before: `L27545-L27553` → after: `L120096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120096) · [Before (L27545-L27553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27545-L27553)

```diff
-                 var ED;
-                 const aD = JSON.parse(null !== (ED = KD.h.getItem(this.storageKey)) && void 0 !== ED ? ED : "{}");
-                 DD = aD;
-                 for (const DD in aD) {
-                   const ED = Pa.loadFromStorage(aD[DD]);
-                   this.cache[DD] = ED, ED.doOneTimeCleanupIfStale((() => {
-                     delete this.cache[DD], this.onCacheUpdated()
-                   }))
-                 }
+                 await (0, AU.d)(pU)
```

#### 1096. `bundles/bloxd.io/main.js` (Changed code · before: `L27555-L27569` → after: `L120098-L120100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120098-L120100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120098-L120100) · [Before (L27555-L27569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27555-L27569)

```diff
-                 console.error("Failed to load traffic code cache from storage:", aD)
-               }
-               this.hadFreshCodeAtBoot = !(0, qD.e)(DD, Date.now()), this.hadAccountCodeAtBoot = (0, qD.b)(DD), CE.c || (0, qD.j)() && (this.hadFreshCodeAtBoot || (0, rD.e)()) || HD.e.preload()
-             }
-             async getTrafficCode(DD, ED) {
-               var aD;
-               const cD = this.getCacheKey(DD);
-               let mD = null !== (aD = this.cache[cD]) && void 0 !== aD ? aD : null;
-               if (null === mD) {
-                 const aD = Pa.create(DD, ED);
-                 mD = aD, this.cache[cD] = aD, aD.getTrafficCode().then((() => {
-                   this.onCacheUpdated()
-                 }), (() => {
-                   this.cache[cD] === aD && delete this.cache[cD]
-                 }))
+                 (0, AU.g)(aU, vU)
+               } finally {
+                 dU(null)
```

#### 1097. `bundles/bloxd.io/main.js` (Changed code · before: `L27575-L27584` → after: `L120103-L120184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120103-L120184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120103-L120184) · [Before (L27575-L27584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27575-L27584)

```diff
-             signalFor(DD, ED) {
-               const aD = this.getCacheKey(ED);
-               let cD = DD.get(aD);
-               return void 0 === cD && (cD = function() {
-                 let DD = () => {};
-                 return {
-                   promise: new Promise((ED => {
-                     DD = ED
-                   })),
-                   resolve: DD
+           }
+         }
+       }
+       var CU = aU(6022),
+         rU = aU(1609),
+         TU = aU(5941),
+         fU = aU(6052),
+         WU = aU(6036),
+         qU = aU(1455);
+ 
+       function lU(UU) {
+         let {
+           className: pU,
+           labelClassName: aU
+         } = UU;
+         const {
+ ... (66 more added lines; see GitHub link above)
```

#### 1098. `bundles/bloxd.io/main.js` (Changed code · before: `L27586-L27615` → after: `L120186-L120613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120186-L120613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120186-L120613) · [Before (L27586-L27615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27586-L27615)

```diff
-               }(), DD.set(aD, cD)), cD
-             }
-             whenWanted(DD) {
-               return this.signalFor(this.wanted, DD).promise
-             }
-             markWanted(DD) {
-               this.signalFor(this.wanted, DD).resolve()
-             }
-             whenPagePlayer(DD) {
-               return this.signalFor(this.pagePlayer, DD).promise
-             }
-             markPagePlayer(DD) {
-               this.signalFor(this.pagePlayer, DD).resolve()
-             }
-             getCacheKey(DD) {
-               return null === DD.whamm ? null : (0, qD.u)(DD.whamm, DD.type)
- ... (14 more removed lines; see GitHub link above)
+               })]
+             }, pU)
+           })), null !== DU && (0, qU.jsx)("div", {
+             className: "SubscriptionManageError SmallTextBold",
+             children: EU(DU)
+           })]
+         })
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => KU,
+         d: () => VU,
+         e: () => AU,
+         g: () => vU,
+         j: () => hU,
+         l: () => nU,
+ ... (412 more added lines; see GitHub link above)
```

#### 1099. `bundles/bloxd.io/main.js` (Changed code · before: `L27617-L27621` → after: `L120615-L120794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120615-L120794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120615-L120794) · [Before (L27617-L27621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27617-L27621)

```diff
-           let Ga = null;
- 
-           function ta() {
-             var DD, ED;
-             return null !== (DD = null === (ED = Ga) || void 0 === ED ? void 0 : ED[1]) && void 0 !== DD ? DD : null
+           return DU.add(UU), UU(), () => {
+             DU.delete(UU)
+           }
+         }), []), UU
+       }
+       var AU = aU(1455);
+ 
+       function nU(UU) {
+         let {
+           gems: pU,
+           items: aU,
+           sender: sU,
+           recipientName: DU,
+           picks: nU
+         } = UU;
+         const {
+ ... (164 more added lines; see GitHub link above)
```

#### 1100. `bundles/bloxd.io/main.js` (Changed code · before: `L27624-L27835` → after: `L120802-L121532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R120802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L120802-L121532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L120802-L121532) · [Before (L27624-L27835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27624-L27835)

```diff
-           function Ka(DD) {
-             if (null === Ga) return;
-             const ED = KD.h.getItem("pendingRecentlyPlayedJoin");
-             if (null === ED || null !== ED[3] || ED[1] !== Ga[1] || ED[2] !== Ga[2]) return;
-             const aD = Date.now(),
-               cD = [ED[0], ED[1], ED[2], DD ? aD : null, aD];
-             KD.h.setItem("pendingRecentlyPlayedJoin", cD)
-           }
-           setInterval((() => {
-             Ka(!1)
-           }), 6e4), eD.l.subscribe("leaveGame", (() => {
-             Ka(!0), Ga = null
-           }));
-           class Ha {
-             constructor(DD, ED, aD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD, WD) {
-               let wD = arguments.length > 20 && void 0 !== arguments[20] ? arguments[20] : null,
- ... (196 more removed lines; see GitHub link above)
+       function AU(UU, pU) {
+         const aU = [...pU].filter((pU => {
+           var aU;
+           return pU !== UU && !0 === (null === (aU = (0, HU.c)(XU.b, pU)) || void 0 === aU ? void 0 : aU.purchasable)
+         }));
+         return (0, dU.x)(UU, aU)
+       }
+       var nU = aU(2896),
+         MU = aU(5442),
+         KU = aU(5447),
+         VU = aU(153),
+         bU = aU(2141),
+         CU = aU(125),
+         rU = aU(4129),
+         TU = aU(5915),
+         fU = aU(6078),
+ ... (715 more added lines; see GitHub link above)
```

#### 1101. `bundles/bloxd.io/main.js` (Changed code · before: `L27839-L27842` → after: `L121738-L121835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R121738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L121738-L121835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L121738-L121835) · [Before (L27839-L27842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27839-L27842)

```diff
-           function Ja(DD) {
-             XD.bloxdSdkManager.firebase().then((ED => null === ED || void 0 === ED ? void 0 : ED.signOut(DD))).catch((DD => {
-               console.error("Failed to sign out of Firebase:", DD), (0, LE.jW)(new Error("Failed to sign out of Firebase"), {
-                 cause: String(DD)
+           function TU(UU, pU) {
+             if (bU) return;
+             (0, cU.f)(UU), HU.set(AU, UU);
+             const aU = null === VU && performance.now() - rU > XU && !dU(pU);
+             MU({
+               urlsKey: AU,
+               src: UU,
+               status: "loaded",
+               fadeIn: aU
+             })
+           }
+           return function pU(EU) {
+             if (EU >= UU.length) return void MU({
+               urlsKey: AU,
+               src: null,
+               status: "failed",
+ ... (82 more added lines; see GitHub link above)
```

#### 1102. `bundles/bloxd.io/main.js` (Changed code · before: `L27844` → after: `L121837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R121837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L121837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L121837) · [Before (L27844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27844)

```diff
-             }))
+             }
```

#### 1103. `bundles/bloxd.io/main.js` (Changed code · before: `L27846-L27857` → after: `L121839-L122023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R121839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L121839-L122023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L121839-L122023) · [Before (L27846-L27857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27846-L27857)

```diff
-           const Ra = {
-               [nD.e.GOOGLE]: () => {
-                 Ja(nD.e.GOOGLE)
-               },
-               [nD.e.DISCORD]: () => {
-                 XD.bloxdSdkManager.discord().then((DD => {
-                   null !== DD && DD.signOut()
-                 }))
-               },
-               [nD.e.CRAZY_GAMES]: () => {},
-               [nD.e.APPLE]: () => {
-                 Ja(nD.e.APPLE)
+         return UU
+       }
+       let vU = null;
+ 
+       function AU() {
+         return vU ??= DU(), vU
+       }
+ 
+       function nU(UU) {
+         if ("cosmetic" !== UU.kind || null === UU.pack || void 0 !== (0, HU.e)(UU.pack)) return null;
+         for (const {
+             character: pU,
+             packs: aU
+           }
+           of AU()) {
+           const EU = aU.indexOf(UU.pack);
+ ... (169 more added lines; see GitHub link above)
```

#### 1104. `bundles/bloxd.io/main.js` (Changed code · before: `L27859-L27860` → after: `L122025-L122057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R122025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L122025-L122057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L122025-L122057) · [Before (L27859-L27860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27859-L27860)

```diff
-               [nD.e.MICROSOFT]: () => {
-                 Ja(nD.e.MICROSOFT)
+               children: (0, ZU.jsxs)("span", {
+                 className: "StoreCtaLabel",
+                 children: [(0, ZU.jsx)(VU.d, {
+                   name: "shirt"
+                 }), " ", nU("store:equip")]
+               })
+             });
+             break;
+           case "recipientOwns":
+           case "sharesOwned":
+           case "recipientSharesOwned":
+           case "subscribed":
+           case "recipientSubscribed":
+             lU = (0, ZU.jsx)(CU, {
+               className: "StoreCtaButton",
+               disabled: !0,
+ ... (17 more added lines; see GitHub link above)
```

#### 1105. `bundles/bloxd.io/main.js` (Changed code · before: `L27862-L27864` → after: `L122059-L122082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R122059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L122059-L122082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L122059-L122082) · [Before (L27862-L27864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27862-L27864)

```diff
-               [nD.e.MSN]: () => {},
-               [nD.e.PLAY_GAMES]: () => {
-                 xa().signOut(nD.e.PLAY_GAMES)
+               children: qU(WU(!0), bU.b)
+             });
+             break;
+           case "buy":
+           case "recharge":
+             if (TU && null !== KU) {
+               lU = (0, ZU.jsx)(PU.c, {
+                 days: KU,
+                 price: EU,
+                 disabled: null === EU || cU,
+                 onClick: sU
+               });
+               break
+             }
+             lU = (0, ZU.jsx)(fU, {
+               className: XU()("StoreCtaButton", {
+ ... (8 more added lines; see GitHub link above)
```

#### 1106. `bundles/bloxd.io/main.js` (Changed code · before: `L27866-L27925` → after: `L122084-L122152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R122084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L122084-L122152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L122084-L122152) · [Before (L27866-L27925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27866-L27925)

```diff
-               [nD.e.GAME_CENTER]: () => {
-                 xa().signOut(nD.e.GAME_CENTER)
-               }
-             },
-             Xa = {
-               [nD.e.GOOGLE]: "/index/google/login",
-               [nD.e.APPLE]: "/index/apple/login",
-               [nD.e.MICROSOFT]: "/index/microsoft/login",
-               [nD.e.GAME_CENTER]: "/index/game-center/login",
-               [nD.e.PLAY_GAMES]: "/index/play-games/login"
-             };
-           let oa = null;
-           const La = new class {
-             constructor() {
-               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.hadCrazyGamesToken = !1, this.shouldPublishUpdate = !1, this.onFirstU … [truncated]
-                 this.onFirstUserContext = DD
- ... (44 more removed lines; see GitHub link above)
+               children: qU(WU(!1))
+             })
+         }
+         return (0, ZU.jsx)("div", {
+           className: XU()("StoreCta", {
+             StoreCtaHighlight: dU,
+             StoreCtaLabelFirst: null !== KU,
+             StoreCtaGemSalientB: rU
+           }),
+           "data-click-sound": "off",
+           onClick: UU => {
+             UU.stopPropagation(), "needsRecipient" === pU && ((0, IU.o)(), vU())
+           },
+           children: lU
+         })
+       }
+ ... (53 more added lines; see GitHub link above)
```

#### 1107. `bundles/bloxd.io/main.js` (Changed code · before: `L27927-L27932` → after: `L122154-L122162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R122154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L122154-L122162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L122154-L122162) · [Before (L27927-L27932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27927-L27932)

```diff
-               }, this.onCurrentUserContextIsNull()
-             }
-             async synchronize(DD, ED) {
-               return this.pQueue.add(DD, {
-                 priority: ED,
-                 throwOnTimeout: !0
+               }, UU)))
+             }), (0, ZU.jsx)("div", {
+               className: "StoreTileScrim"
+             }), uU && (0, ZU.jsx)("div", {
+               className: "StoreGiftRibbon"
+             }), (0, ZU.jsx)(RU.e, {
+               labels: YU,
+               className: XU()({
+                 PackAnimationBadgesBesideRibbon: uU
```

#### 1108. `bundles/bloxd.io/main.js` (Changed code · before: `L27935-L27960` → after: `L122588-L122638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R122588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L122588-L122638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L122588-L122638) · [Before (L27935-L27960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27935-L27960)

```diff
-             onCurrentUserContextIsUpdating() {
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, eD.l.Ou("userContextIsUpdating"))
-             }
-             onCurrentUserContextIsNull() {
-               this.currentUserContextIsSetPromise = new Promise((DD => {
-                 this.onCurrentUserContextIsSet = DD
-               }))
-             }
-             updateCurrentUserContext(DD) {
-               DD !== this.currentUserContextType && null === DD && this.onCurrentUserContextIsNull(), this.currentUserContextType = DD, this.shouldPublishUpdate = !0
-             }
-             async setCurrentUserContext(DD, ED, aD) {
-               let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-               return this.synchronize((() => this.setCurrentUserContextNow(DD, ED, aD, cD)), ra.SET)
-             }
-             async logInGuestWithCrazyGames(DD) {
- ... (10 more removed lines; see GitHub link above)
+           }), (Ap || cp) && (0, TU.jsxs)("div", {
+             ref: SU,
+             className: "StoreRecipientRadios",
+             role: "radiogroup",
+             "aria-label": null !== ZU && void 0 !== ZU ? ZU : YU("store:whoIsItFor"),
+             children: [Ap && (0, TU.jsxs)("div", {
+               role: "radio",
+               "data-pad-focusable": !0,
+               "aria-checked": vp,
+               tabIndex: rU || !vp && null !== np && !NU ? -1 : 0,
+               className: XU()("StoreRecipientMe", {
+                 StoreRecipientChecked: vp
+               }),
+               onClick: () => {
+                 rU || sp()
+               },
+ ... (35 more added lines; see GitHub link above)
```

#### 1109. `bundles/bloxd.io/main.js` (Changed code · before: `L27963-L27975` → after: `L122929-L123120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R122929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L122929-L123120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L122929-L123120) · [Before (L27963-L27975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27963-L27975)

```diff
-             async runLoginJob(DD) {
-               return this.synchronize((() => DD(this.loginJobContexts)), ra.SET)
-             }
-             async loadGuestAtBootStart() {
-               await this.synchronize((async () => {
-                 null === this.tryGetUserContext(nD.e.ANONYMOUS) && await this.createUserContext(nD.e.ANONYMOUS, ba.LOGIN, !1, !1, !0)
-               }), ra.SET)
-             }
-             async signOutToGuest(DD) {
-               let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-               await this.synchronize((async () => {
-                 const aD = this.currentAccountId(),
-                   cD = null === aD || aD === DD;
+           },
+           onPointerMove: pU => {
+             const aU = VU.current;
+             if ((null === aU || void 0 === aU ? void 0 : aU.pointerId) !== pU.pointerId) return;
+             if (0 === (1 & pU.buttons)) return void CU();
+             const EU = AU(pU, aU.axis),
+               cU = EU - aU.moves[aU.moves.length - 1].at;
+             if (null === aU.endDrag) {
+               if (Math.abs(cU) < dU) return;
+               TU(pU.currentTarget, aU)
+             }
+             for (aU.reach = Math.max(aU.reach, Math.abs(EU - aU.start)), aU.moves.push({
+                 at: EU,
+                 ms: pU.timeStamp
+               }); pU.timeStamp - aU.moves[0].ms > HU && pU.timeStamp - aU.moves[1].ms >= sU;) aU.moves.shift();
+             UU(cU, pU.currentTarget, aU.axis)
+ ... (176 more added lines; see GitHub link above)
```

#### 1110. `bundles/bloxd.io/main.js` (Changed code · before: `L27977-L27980` → after: `L123122-L123131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123122-L123131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123122-L123131) · [Before (L27977-L27980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27977-L27980)

```diff
-                 if (cD && this.onCurrentUserContextIsUpdating(), ED || (0, UD.h)() !== DD ? ED || null === DD || (0, gD.w)(DD) : await (0, gD.u)(), !cD) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (mD  … [truncated]
-                 await this.setCurrentUserContextNow(nD.e.ANONYMOUS, !0, ba.LOGIN, !1);
-                 for (let DD = 0; DD < 2 && this.userContexts.get(nD.e.ANONYMOUS).hasLogin(); DD++) await (0, gD.u)(), await this.setCurrentUserContextNow(nD.e.ANONYMOUS, !0, ba.LOGIN, !1)
-               }), ra.SET)
+                 const pU = null === (UU = PU.current) || void 0 === UU ? void 0 : UU.querySelector(".Dropdown-root.is-open > .Dropdown-menu"),
+                   aU = null === pU || void 0 === pU ? void 0 : pU.querySelector(".Dropdown-option.is-selected");
+                 pU && aU && (0, sU.d)(pU, aU, "y")
+               }));
+               rU && requestAnimationFrame((() => {
+                 var UU, pU;
+                 null === (UU = PU.current) || void 0 === UU || null === (pU = UU.querySelector(".Dropdown-root.is-open > .Dropdown-menu")) || void 0 === pU || pU.scrollIntoView({
+                   block: "nearest"
+                 })
+               }))
```

#### 1111. `bundles/bloxd.io/main.js` (Changed code · before: `L27982-L27984` → after: `L123133-L123261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123133-L123261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123133-L123261) · [Before (L27982-L27984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27982-L27984)

```diff
-             signOutReturnsToStoredGuest() {
-               const DD = this.userContexts.get(nD.e.ANONYMOUS);
-               return (null === DD || void 0 === DD ? void 0 : DD.whamm) === (0, UD.h)() && DD.whamm !== this.currentAccountId() && !DD.hasLogin()
+           }
+         });
+         return rU || TU ? (0, vU.jsx)("span", {
+           ref: PU,
+           className: dU()("BloxdDropdownWrapper", {
+             RevealsOnOpen: rU
+           }),
+           onKeyDown: TU ? VU : void 0,
+           onMouseDown: TU ? bU : void 0,
+           children: IU
+         }) : IU
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       pU.e = void 0;
+       var EU, cU = function(UU) {
+           if (UU && UU.__esModule) return UU;
+ ... (113 more added lines; see GitHub link above)
```

#### 1112. `bundles/bloxd.io/main.js` (Changed code · before: `L27986-L27988` → after: `L123263-L123266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123263-L123266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123263-L123266) · [Before (L27986-L27988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27986-L27988)

```diff
-             currentAccountId() {
-               var DD, ED;
-               return null !== (DD = null === (ED = this.userContexts.get(this.currentUserContextType)) || void 0 === ED ? void 0 : ED.whamm) && void 0 !== DD ? DD : null
+           }, {
+             key: "componentDidMount",
+             value: function() {
+               document.addEventListener("click", this.handleDocumentClick, !1), document.addEventListener("touchend", this.handleDocumentClick, !1)
```

#### 1113. `bundles/bloxd.io/main.js` (Changed code · before: `L27990-L28017` → after: `L123268-L123271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123268-L123271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123268-L123271) · [Before (L27990-L28017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L27990-L28017)

```diff
-             async getCurrentUserContext() {
-               let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-               await this.currentUserContextIsSetPromise;
-               const ED = this.currentUserContextType;
-               null !== ED && (0, sD.e)(ED) && await xa().refresh.refreshIfDue(ED, this.userContexts.get(ED));
-               const aD = async () => {
-                 if (null === this.currentUserContextType) throw new Ba;
-                 if ((0, sD.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
-                 if (!DD) {
-                   const DD = this.tryGetUserContext(this.currentUserContextType);
-                   if (DD) return DD
-                 }
-                 return this.onCurrentUserContextIsUpdating(), this.createUserContext(this.currentUserContextType, ba.LOGIN).catch((DD => {
-                   throw console.error("Failed to get current user context:", DD.message), fD.f.reloadIfScheduled(), this.updateCurrentUserContext(null), DD
-                 })).then((DD => (this.updateCurrentUserContext(this.currentUserContextType), DD)))
-               };
- ... (12 more removed lines; see GitHub link above)
+           }, {
+             key: "componentWillUnmount",
+             value: function() {
+               this.mounted = !1, document.removeEventListener("click", this.handleDocumentClick, !1), document.removeEventListener("touchend", this.handleDocumentClick, !1)
```

#### 1114. `bundles/bloxd.io/main.js` (Changed code · before: `L28019-L28024` → after: `L123273-L123278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123273-L123278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123273-L123278) · [Before (L28019-L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28019-L28024)

```diff
-             async logInAgain() {
-               await this.currentUserContextIsSetPromise, await this.synchronize((async () => {
-                 this.onCurrentUserContextIsUpdating(), await this.keepingUserContext(this.currentUserContextType, (() => this.createUserContext(this.currentUserContextType, ba.LOGIN))).finally((() => {
-                   this.updateCurrentUserContext(this.currentUserContextType)
-                 }))
-               }), ra.GET)
+           }, {
+             key: "handleMouseDown",
+             value: function(UU) {
+               this.props.onFocus && "function" === typeof this.props.onFocus && this.props.onFocus(this.state.isOpen), "mousedown" === UU.type && 0 !== UU.button || (UU.stopPropagation(), UU.preventDefault(), this.props.disabled || this.setState({
+                 isOpen: !this.state.isOpen
+               }))
```

#### 1115. `bundles/bloxd.io/main.js` (Changed code · before: `L28026` → after: `L123280-L123282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123280-L123282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123280-L123282) · [Before (L28026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28026)

```diff
-             async getEarliestUserContext() {
+           }, {
+             key: "parseValue",
+             value: function(UU, pU) {
```

#### 1116. `bundles/bloxd.io/main.js` (Changed code · before: `L28028-L28034` → after: `L123284-L123292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123284-L123292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123284-L123292) · [Before (L28028-L28034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28028-L28034)

```diff
-               const ED = this.peekCurrentUserContext();
-               if (null !== ED) return ED;
-               const aD = await this.firstUserContext;
-               return null !== (DD = this.peekCurrentUserContext()) && void 0 !== DD ? DD : aD
-             }
-             peekCurrentUserContext() {
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : this.tryGetUserContext(this.currentUserContextType)
+               if ("string" === typeof UU)
+                 for (var EU = 0, cU = pU.length; EU < cU; EU++)
+                   if ("group" === pU[EU].type) {
+                     var XU = pU[EU].items.filter((function(pU) {
+                       return pU.value === UU
+                     }));
+                     XU.length && (aU = XU[0])
+                   } else "undefined" !== typeof pU[EU].value && pU[EU].value === UU && (aU = pU[EU]);
+               return aU || UU
```

#### 1117. `bundles/bloxd.io/main.js` (Changed code · before: `L28036-L28038` → after: `L123294-L123304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123294-L123304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123294-L123304) · [Before (L28036-L28038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28036-L28038)

```diff
-             peekCurrentUserContextOwner() {
-               var DD;
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (DD = this.userContexts.get(this.currentUserContextType)) && void 0 !== DD ? DD : null
+           }, {
+             key: "setValue",
+             value: function(UU, pU) {
+               var aU = {
+                 selected: {
+                   value: UU,
+                   label: pU
+                 },
+                 isOpen: !1
+               };
+               this.fireChangeEvent(aU), this.setState(aU)
```

#### 1118. `bundles/bloxd.io/main.js` (Changed code · before: `L28040-L28042` → after: `L123306-L123309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123306-L123309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123306-L123309) · [Before (L28040-L28042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28040-L28042)

```diff
-             async getLinkTargetContext() {
-               const DD = this.currentUserContextType;
-               return await this.keepingUserContext(DD, (() => this.getOrCreateUserContext(DD, ba.LOGIN)))
+           }, {
+             key: "fireChangeEvent",
+             value: function(UU) {
+               UU.selected !== this.state.selected && this.props.onChange && this.props.onChange(UU.selected)
```

#### 1119. `bundles/bloxd.io/main.js` (Changed code · before: `L28044-L28048` → after: `L123311-L123327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123311-L123327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123311-L123327) · [Before (L28044-L28048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28044-L28048)

```diff
-             async keepingUserContext(DD, ED) {
-               const aD = this.userContexts.get(DD);
-               return await ED().catch((ED => {
-                 throw aD && !this.userContexts.has(DD) && this.userContexts.set(DD, aD), ED
-               }))
+           }, {
+             key: "renderOption",
+             value: function(UU) {
+               var pU, aU = UU.value;
+               "undefined" === typeof aU && (aU = UU.label || UU);
+               var EU = UU.label || UU.value || UU,
+                 dU = aU === this.state.selected.value || aU === this.state.selected,
+                 HU = (sU(pU = {}, "".concat(this.props.baseClassName, "-option"), !0), sU(pU, UU.className, !!UU.className), sU(pU, "is-selected", dU), pU),
+                 hU = (0, XU.default)(HU);
+               return cU.default.createElement("div", {
+                 key: aU,
+                 className: hU,
+                 onMouseDown: this.setValue.bind(this, aU, EU),
+                 onClick: this.setValue.bind(this, aU, EU),
+                 role: "option",
+                 "aria-selected": dU ? "true" : "false"
+ ... (1 more added lines; see GitHub link above)
```

#### 1120. `bundles/bloxd.io/main.js` (Changed code · before: `L28050-L28128` → after: `L123329-L123342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123329-L123342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123329-L123342) · [Before (L28050-L28128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28050-L28128)

```diff
-             async getOrCreateUserContext(DD, ED) {
-               var aD;
-               let cD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-               return null !== (aD = this.tryGetUserContext(DD)) && void 0 !== aD ? aD : await this.createUserContext(DD, ED, cD)
-             }
-             tryGetUserContext(DD) {
-               const ED = this.userContexts.get(DD);
-               return ED && !((0, sD.e)(DD) ? ED.isPastHardExpiry() : ED.hasExpired()) ? ED : null
-             }
-             async createUserContext(DD, ED) {
-               let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-                 cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-                 mD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-               if (ED === ba.LINK && DD === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${DD}`);
-               if ((0, sD.e)(DD)) throw new Error(`${DD} logs in only through GameAccountLogin`);
-               const kD = () => {
- ... (63 more removed lines; see GitHub link above)
+           }, {
+             key: "buildMenu",
+             value: function() {
+               var UU = this,
+                 pU = this.props,
+                 aU = pU.options,
+                 EU = pU.baseClassName,
+                 XU = aU.map((function(pU) {
+                   if ("group" === pU.type) {
+                     var aU = cU.default.createElement("div", {
+                         className: "".concat(EU, "-title")
+                       }, pU.name),
+                       XU = pU.items.map((function(pU) {
+                         return UU.renderOption(pU)
```

#### 1121. `bundles/bloxd.io/main.js` (Changed code · before: `L28130-L28213` → after: `L123344-L123348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123344-L123348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123344-L123348) · [Before (L28130-L28213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28130-L28213)

```diff
-                       return (0, dE.o)(cD), await cD
-                     }
-                     const {
-                       accessToken: cD,
-                       newSession: mD
-                     } = await async function(DD) {
-                       const ED = await XD.bloxdSdkManager.discord(),
-                         aD = await DD,
-                         cD = await ED.getCurrentUser(aD).catch((DD => {
-                           if ((0, ZE.b)(DD)) throw new da(nD.e.DISCORD, nD.i, {
-                             showPopup: !0,
-                             failure: "server"
-                           });
-                           throw DD
-                         }));
-                       if (null !== cD) return {
- ... (68 more removed lines; see GitHub link above)
+                     return cU.default.createElement("div", {
+                       className: "".concat(EU, "-group"),
+                       key: pU.name,
+                       role: "listbox",
+                       tabIndex: "-1"
```

#### 1122. `bundles/bloxd.io/main.js` (Changed code · before: `L28216-L28269` → after: `L123351-L123355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123351-L123355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123351-L123355) · [Before (L28216-L28269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28216-L28269)

```diff
-                   default:
-                     throw new Error(`Unknown user context type: ${DD}`)
-                 }
-               })().then((ED => (this.userContexts.set(DD, ED), KD.h.setItem("recentlyPlayedGames", ED.getRecentlyPlayedGames()), this.onFirstUserContext(ED), ED))).catch((ED => {
-                 throw this.userContexts.delete(DD), new Error(`Failed to create ${DD} user context: ${ED.message}`, {
-                   cause: ED
-                 })
-               }))
-             }
-           };
- 
-           function xa() {
-             return oa ??= new ya((DD => La.runLoginJob(DD)), yE.appBridge, pE.b, (0, Ea.e)(Ea.o)), oa
-           }
-           const ia = "mobileIos" === hD.siteUsed;
-           ! function() {
- ... (38 more removed lines; see GitHub link above)
+                   return UU.renderOption(pU)
+                 }));
+               return XU.length ? XU : cU.default.createElement("div", {
+                 className: "".concat(EU, "-noresults")
+               }, "No options found")
```

#### 1123. `bundles/bloxd.io/main.js` (Changed code · before: `L28271-L28282` → after: `L123357-L123361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123357-L123361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123357-L123361) · [Before (L28271-L28282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28271-L28282)

```diff
-             null !== (null !== (cD = await (null === sD || void 0 === sD ? void 0 : sD.getCurrentUser().catch((DD => (console.error("Failed to get the current CrazyGames user:", DD), TD = (0, Da.k)("user", DD), null))))) && void 0 !== cD ? cD : null) && kD.push(nD.e.CRAZY_GAMES);
-             const uD = await XD.bloxdSdkManager.discordActivity();
-             if (null !== uD)(0, dE.r)(uD), kD.push(nD.e.DISCORD), (0, OE.m)(uD);
-             else {
-               (await XD.bloxdSdkManager.discord()).hasCurrentUser() && kD.push(nD.e.DISCORD)
-             }
-             const yD = await XD.bloxdSdkManager.msn();
-             null !== (null !== (mD = await (null === yD || void 0 === yD ? void 0 : yD.getSignedInUser())) && void 0 !== mD ? mD : null) && kD.push(nD.e.MSN);
-             ia && (0 === kD.length && await yE.appBridge.ready, oE.b.markHomepageLoadEnd());
-             for (const CD of kD) try {
-               return await La.setCurrentUserContext(CD, !0, ba.LOGIN), void La.getCurrentUserContext().then((DD => ((0, pD.isMobileApp)() && DD.isLoggedIn() && (0, ka.i)() && (0, YD.e)(DD.whamm), xa().silentLink.attempt(DD)))).catch((DD => {
-                 console.error("Failed to link the game account silently:", DD)
+           }, {
+             key: "handleDocumentClick",
+             value: function(UU) {
+               this.mounted && (this.dropdownRef.current.contains(UU.target) || this.state.isOpen && this.setState({
+                 isOpen: !1
```

#### 1124. `bundles/bloxd.io/main.js` (Changed code · before: `L28287-L28312` → after: `L123364-L123367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123364-L123367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123364-L123367) · [Before (L28287-L28312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28287-L28312)

```diff
-             if (0 === kD.length && await xa().attemptAutologin()) return;
-             null !== TD && (SD = TD, "sign_in_closed" !== (0, Da.G)(SD) && (0, Fa.reportAnalyticsClick)({
-               id: "auth.login_failed",
-               value: (0, Da.C)(`${nD.e.CRAZY_GAMES}:launch`, SD)
-             }));
-             var SD;
-             yc(!1)
-           }();
-           let za = !1;
-           const fa = eD.l.JF("bloxdRequiresUpdate", (() => {
-             za = !0
-           }));
- 
-           function la() {
-             return za
-           }
- ... (10 more removed lines; see GitHub link above)
+           }, {
+             key: "isValueSelected",
+             value: function() {
+               return "string" === typeof this.state.selected || "" !== this.state.selected.value
```

#### 1125. `bundles/bloxd.io/main.js` (Changed code · before: `L28314-L28373` → after: `L123369-L123459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123369-L123459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123369-L123459) · [Before (L28314-L28373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28314-L28373)

```diff
-           }
-           async function pa(DD) {
-             let {
-               atBootStart: ED = !1,
-               guestOfLoggedInDevice: aD = !1,
-               canPrompt: mD = !0
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const kD = await (0, gD.x)(),
-               TD = Qa.getMetricsCookies(),
-               sD = DD => {
-                 const ED = KD.c.getItem(DD);
-                 return (0, KD.v)(ED) ? ED : TD[DD.replaceAll("_", "").replace("Secure-", "")]
-               },
-               ID = {
-                 "3PAPISID": sD("__Secure-3PAPISID"),
-                 "1PAPISID": sD("__Secure-1PAPISID"),
- ... (44 more removed lines; see GitHub link above)
+           }, {
+             key: "render",
+             value: function() {
+               var UU, pU, aU, EU, dU, HU = this.props,
+                 hU = HU.baseClassName,
+                 DU = HU.controlClassName,
+                 vU = HU.placeholderClassName,
+                 AU = HU.menuClassName,
+                 nU = HU.arrowClassName,
+                 MU = HU.arrowClosed,
+                 KU = HU.arrowOpen,
+                 VU = HU.className,
+                 bU = this.props.disabled ? "Dropdown-disabled" : "",
+                 CU = "string" === typeof this.state.selected ? this.state.selected : this.state.selected.label,
+                 rU = (0, XU.default)((sU(UU = {}, "".concat(hU, "-root"), !0), sU(UU, VU, !!VU), sU(UU, "is-open", this.state.isOpen), UU)),
+                 TU = (0, XU.default)((sU(pU = {}, "".concat(hU, "-control"), !0), sU(pU, DU, !!DU), sU(pU, bU, !!bU), pU)),
+ ... (75 more added lines; see GitHub link above)
```

#### 1126. `bundles/bloxd.io/main.js` (Changed code · before: `L28375-L28380` → after: `L123461-L123604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123461-L123604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123461-L123604) · [Before (L28375-L28380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28375-L28380)

```diff
- 
-           function Oa() {
-             let DD = !0;
-             return Za++, () => {
-               DD && (DD = !1, Za--)
-             }
+           const cU = () => {
+             XU.current >= pU || (dU(CU(XU.current, pU)), EU = requestAnimationFrame(cU))
+           };
+           return EU = requestAnimationFrame(cU), () => {
+             cancelAnimationFrame(EU)
+           }
+         }), [UU, pU, dU]);
+         return {
+           drawnRows: aU,
+           drawAll: (0, EU.useCallback)((() => {
+             XU.current < pU && dU(pU)
+           }), [pU, dU])
+         }
+       }
+       var fU = aU(1455);
+       const WU = 26,
+ ... (128 more added lines; see GitHub link above)
```

#### 1127. `bundles/bloxd.io/main.js` (Changed code · before: `L28382-L28383` → after: `L123606-L123631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123606-L123631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123606-L123631) · [Before (L28382-L28383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28382-L28383)

```diff
-           class da extends Da.g {
-             constructor(DD, ED) {
+         })), [zU]), (0, EU.useEffect)((() => {
+           zU && GU(!1)
+         }), [zU]), (0, EU.useEffect)((() => {
+           if (0 === uU) return;
+           eU(!1);
+           const UU = requestAnimationFrame((() => {
+             eU(!0)
+           }));
+           return () => {
+             cancelAnimationFrame(UU)
+           }
+         }), [uU]), (0, EU.useLayoutEffect)((() => {
+           if (!LU) return void iU(null);
+           const UU = tU.current;
+           if (!UU) return;
+           const pU = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10,
+ ... (10 more added lines; see GitHub link above)
```

#### 1128. `bundles/bloxd.io/main.js` (Changed code · before: `L28385-L28390` → after: `L123633-L123650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123633-L123650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123633-L123650) · [Before (L28385-L28390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28385-L28390)

```diff
-               let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-               cD.forceSignOut && Ra[DD]();
-               const mD = !0 === cD.showPopup && Ec(DD, ED);
-               super(`Failed to log in with ${DD}: ${ED}`, null !== (aD = cD.failure) && void 0 !== aD ? aD : "failed", ED, cD.providerCode), this.told = mD
-             }
-           }
+               UU.target instanceof Node && null !== (pU = yU.current) && void 0 !== pU && pU.contains(UU.target) || cU()
+             };
+           return cU(), window.addEventListener("resize", cU), document.addEventListener("scroll", XU, !0), () => {
+             window.removeEventListener("resize", cU), document.removeEventListener("scroll", XU, !0)
+           }
+         }), [LU]);
+         const Up = gU > 0;
+         (0, EU.useLayoutEffect)((() => {
+           const UU = yU.current,
+             pU = Up ? null === UU || void 0 === UU ? void 0 : UU.querySelector(".FriendGiftPickerOption:not(.FriendGiftPickerOptionPending)") : null;
+           UU && pU && UU.style.setProperty("--friendRowHeight", `${pU.getBoundingClientRect().height}px`)
+         }), [Up]);
+         const pp = null !== SU;
+ 
+         function ap() {
+           var UU, pU;
+ ... (2 more added lines; see GitHub link above)
```

#### 1129. `bundles/bloxd.io/main.js` (Changed code · before: `L28392` → after: `L123652-L123695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123652-L123695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123652-L123695) · [Before (L28392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28392)

```diff
-           function Dc(DD, ED, aD, cD) {
+         function Ep(UU, pU) {
+           var aU;
+           null === (aU = UU[Math.max(0, Math.min(pU, UU.length - 1))]) || void 0 === aU || aU.focus()
+         }(0, EU.useLayoutEffect)((() => {
+           const UU = yU.current,
+             pU = pp ? null === UU || void 0 === UU ? void 0 : UU.querySelector("[aria-selected=true]") : null;
+           UU && pU && (pU.offsetTop < UU.scrollTop || pU.offsetTop + pU.offsetHeight > UU.scrollTop + UU.clientHeight) && (UU.scrollTop = pU.offsetTop - (UU.clientHeight - pU.offsetHeight) / 2)
+         }), [pp]), (0, EU.useEffect)((() => {
+           if (!LU) return;
+           const UU = pU => {
+               pU.preventDefault(), pU.stopPropagation(), document.removeEventListener("click", UU, !0)
+             },
+             pU = pU => {
+               var aU;
+               const EU = pU.target;
+               EU instanceof Node && (null === (aU = QU.current) || void 0 === aU || !aU.contains(EU)) && (GU(!1), document.addEventListener("click", UU, !0), (0, sU.u)(), setTimeout((() => {
+ ... (28 more added lines; see GitHub link above)
```

#### 1130. `bundles/bloxd.io/main.js` (Changed code · before: `L28394-L28407` → after: `L123697-L123750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123697-L123750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123697-L123750) · [Before (L28394-L28407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28394-L28407)

```diff
-             if (cD === ba.LINK && aD.type === nD.e.ANONYMOUS && "linkedElsewhere" === (null === (mD = (0, gE.q)(ED)) || void 0 === mD ? void 0 : mD.errorCode)) throw new da(DD, "its login is on another account", {
-               forceSignOut: !(0, sD.e)(DD),
-               failure: "linkedElsewhere"
-             })
-           }
- 
-           function Ec(DD, ED) {
-             return !(Za > 0) && (ac(DD, ED), !0)
-           }
- 
-           function ac(DD, ED) {
-             let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "auth:loginFailed";
-             const cD = nD.l[DD];
-             LD.NotificationProvider.showAlertPopup({
+             const aU = UU.relatedTarget;
+             LU && aU instanceof Node && (null === (pU = QU.current) || void 0 === pU || !pU.contains(aU)) && GU(!1)
+           },
+           children: [(0, fU.jsxs)("div", {
+             ref: tU,
+             className: "FriendGiftPickerBox",
+             children: [(0, fU.jsxs)("button", {
+               ref: JU,
+               type: "button",
+               "data-pad-focusable": !0,
+               className: XU()("FriendGiftPickerTrigger", {
+                 FriendGiftPickerOpen: LU,
+                 FriendGiftPickerChosen: null !== VU,
+                 FriendGiftPickerPulse: jU && null === VU
+               }),
+               disabled: zU,
+ ... (38 more added lines; see GitHub link above)
```

#### 1131. `bundles/bloxd.io/main.js` (Changed code · before: `L28409-L28418` → after: `L123752-L123879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123752-L123879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123752-L123879) · [Before (L28409-L28418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28409-L28418)

```diff
-               subtitle: ED,
-               confirmText: "general:ok",
-               textOpts: {
-                 title: {
-                   authProvider: cD
-                 },
-                 subtitle: {
-                   authProvider: cD
-                 }
-               }
+               disabled: zU,
+               onClick: () => {
+                 GU(!1), qU()
+               },
+               children: (0, fU.jsx)(hU.d, {
+                 name: "xmark"
+               })
+             }), LU && (0, fU.jsxs)("div", {
+               ref: yU,
+               className: XU()("FriendGiftPickerMenu", {
+                 FriendGiftPickerMenuPlaced: null !== SU
+               }),
+               style: null === SU ? void 0 : {
+                 left: SU.left,
+                 width: SU.width,
+                 top: null !== (cU = SU.top) && void 0 !== cU ? cU : void 0,
+ ... (112 more added lines; see GitHub link above)
```

#### 1132. `bundles/bloxd.io/main.js` (Changed code · before: `L28420-L28516` → after: `L123881-L123910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123881-L123910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123881-L123910) · [Before (L28420-L28516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28420-L28516)

```diff
-           }
-           async function cc(DD, ED, aD, cD) {
-             let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-             const kD = (0, sD.e)(DD);
-             let TD = null;
-             const vD = await nE((() => Vc(`${xD.clientSideServerUrls.indexUrl}${Xa[DD]}`, (async () => ({
-               ...await ED.loginFields().catch((DD => {
-                 throw TD = new(tD().AbortError)(DD instanceof Error ? DD : String(DD)), TD
-               })),
-               onlyLink: cD === ba.LINK,
-               ...mD
-             })), {
-               retries: 3,
-               onFailedAttempt: ED => {
-                 if (DD === nD.e.GAME_CENTER && (0, gE.n)(ED)) throw ED
-               }
- ... (81 more removed lines; see GitHub link above)
+           }), [hU, pU, aU, cU]),
+           loaded: VU || DU
+         }
+       }
+ 
+       function bU() {
+         const UU = AU(),
+           pU = (0, hU.c)(cU.x, null === UU, 5 * XU.m);
+         return null !== UU && void 0 !== UU ? UU : pU
+       }
+ 
+       function CU(UU) {
+         let {
+           pickerOn: pU,
+           suggestions: aU,
+           loaded: cU,
+ ... (14 more added lines; see GitHub link above)
```

#### 1133. `bundles/bloxd.io/main.js` (Changed code · before: `L28518-L28566` → after: `L123912-L123916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123912-L123916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123912-L123916) · [Before (L28518-L28566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28518-L28566)

```diff
-               Dc(nD.e.DISCORD, DD, ED, cD), console.error("Bad response from the server when trying to login with Discord:", DD), vD = DD instanceof TD.e && 401 === DD.httpCode;
-               const mD = null === (aD = (0, gE.q)(DD)) || void 0 === aD ? void 0 : aD.errorCode;
-               return sD = "discordUnverified" === mD || "discordTokenRefused" === mD, (0, hD.isDiscordClient)() && "discordTokenRefused" === mD ? {
-                 error: "auth:discordLoginFailedRetry"
-               } : {
-                 error: (0, gE.p)(DD, (0, hD.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
-               }
-             }));
-             if (eD) throw new da(nD.e.DISCORD, eD, {
-               forceSignOut: cD === ba.LINK || sD || mD && vD,
-               showPopup: !0,
-               failure: "server"
-             });
-             return (0, hD.isDiscordClient)() && (await (0, OE.j)(DD, FD), SE.d.holdWebGpuForAccountLoss(QD)), console.log("Successfully logged in with Discord!"), kD["3PSIDMCPP"] = jD, (0, Sa.e)(VD, !0 === PD), new Ha(nD.e.DISCORD, {
-               authProvider: nD.l.DISCORD
-             }, ID, yD, SD, kD, VD, CD, !(0, hD.isDiscordClient)(), bD, null !== wD && void 0 !== wD ? wD : [], null !== MD && void 0 !== MD ? MD : null, null !== tD && void 0 !== tD ? tD : null, null !== KD && void 0 !== KD ? KD : [], null !== HD && void 0 !== HD ? HD : 0, null ! … [truncated]
- ... (33 more removed lines; see GitHub link above)
+               null === (UU = HU.current) || void 0 === UU || UU.focus()
+             }))
+           },
+           chooseFriendInstead: () => {
+             hU(!1)
```

#### 1134. `bundles/bloxd.io/main.js` (Changed code · before: `L28568-L28583` → after: `L123918-L124017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R123918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L123918-L124017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L123918-L124017) · [Before (L28568-L28583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28568-L28583)

```diff
-           async function sc(DD) {
-             const ED = await XD.bloxdSdkManager.msn();
-             if (null === ED) throw new Da.g("MSN Play SDK is not available.", "failed", void 0, Da.$);
-             const aD = await ED.getSignedInUser();
-             if (null !== aD) return aD;
-             if (!DD) throw new da(nD.e.MSN, "Not signed in to MSN Play");
-             try {
-               return await ED.signIn()
-             } catch (mD) {
-               var cD;
-               const DD = (null === mD || void 0 === mD ? void 0 : mD.code) === Da.P;
-               throw new da(nD.e.MSN, DD ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (cD = null === mD || void 0 === mD ? void 0 : mD.message) && void 0 !== cD ? cD : mD), {
-                 showPopup: DD,
-                 failure: (0, Da.R)(mD),
-                 providerCode: (0, Da.N)(mD)
-               })
+         }
+       }
+ 
+       function rU(UU, pU) {
+         var aU, EU;
+         const cU = null !== (aU = UU.friend) && void 0 !== aU ? aU : {
+           isError: !1,
+           name: UU.name,
+           ranks: [],
+           cosmetics: null !== (EU = UU.cosmetics) && void 0 !== EU ? EU : {},
+           nameColour: dU.b,
+           location: {
+             status: "noGamePlayed"
+           }
+         };
+         return pU ? {
+ ... (84 more added lines; see GitHub link above)
```

#### 1135. `bundles/bloxd.io/main.js` (Changed code · before: `L28586-L28606` → after: `L124042-L124084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R124042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L124042-L124084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L124042-L124084) · [Before (L28586-L28606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28586-L28606)

```diff
-           async function Ic(DD, ED, aD, cD) {
-             const mD = nD.l[DD],
-               kD = cD.getMetricsCookies(),
-               {
-                 availableUserContextTypes: TD,
-                 error: vD
-               } = await Vc(`${xD.clientSideServerUrls.indexUrl}${ED}`, aD, {
-                 retries: 3
-               }, kD).catch((DD => (console.error(`Bad response from the server when trying to get ${mD} context:`, DD), {
-                 error: (0, Da.bb)(`when logging in with ${mD}`)
-               })));
-             if (vD) throw new da(DD, vD, {
-               showPopup: !0,
-               failure: "server"
-             });
-             return TD
- ... (5 more removed lines; see GitHub link above)
+         }), [fU, UU]);
+         const lU = (0, EU.useMemo)((() => {
+           var UU;
+           const pU = XU.trim();
+           if (!pU) return {
+             status: "none"
+           };
+           if (!KU || KU.name !== pU || (null === bU || void 0 === bU ? void 0 : bU.name) !== KU.name) return {
+             status: "pending",
+             name: pU
+           };
+           const aU = bU.result;
+           return !1 === aU.giftRecipientFound ? {
+             status: "error",
+             name: KU.name,
+             error: aU.giftRecipientError
+ ... (27 more added lines; see GitHub link above)
```

#### 1136. `bundles/bloxd.io/main.js` (Changed code · before: `L28608-L28712` → after: `L124086-L124108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R124086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L124086-L124108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L124086-L124108) · [Before (L28608-L28712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28608-L28712)

```diff
-                 cosmetics: sD,
-                 ranks: ID,
-                 availableUserContextTypes: yD,
-                 "3PSIDMCPP": SD,
-                 whamm: CD,
-                 error: FD,
-                 superRankInfo: jD,
-                 ranksMayChange: VD,
-                 ownedCosmeticPacks: eD,
-                 dailyDrop: bD,
-                 newPlayerDeal: WD,
-                 newPlayerDealNotNew: wD,
-                 gifting: MD,
-                 nps: AD,
-                 personalWorldLobbyName: PD,
-                 recentlyPlayedGames: ND,
- ... (89 more removed lines; see GitHub link above)
+                 source: "typed"
+               })
+             }), vU) : VU(null)
+           },
+           choose: function(UU, pU) {
+             WU(), HU(UU), AU("typed" === pU ? "search" : "prefilled" === pU ? "prefilled" : "suggestion"), VU({
+               name: UU,
+               source: pU
+             }), "typed" !== pU && "prefilled" !== pU && (0, sU.reportAnalyticsClick)({
+               id: "store.gift_recipient",
+               value: pU
+             })
+           },
+           clear: qU,
+           recordGift: function(UU, pU) {
+             MU(UU), CU((aU => {
+ ... (7 more added lines; see GitHub link above)
```

#### 1137. `bundles/bloxd.io/main.js` (Changed code · before: `L28760-L28822` → after: `L124111-L124118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R124111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L124111-L124118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L124111-L124118) · [Before (L28760-L28822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28760-L28822)

```diff
-               return !0
-             }
-             return ED !== ED && aD !== aD
-           }
-         }, , , , , DD => {
-           var ED = Object.prototype.hasOwnProperty,
-             aD = "~";
- 
-           function cD() {}
- 
-           function mD(DD, ED, aD) {
-             this.fn = DD, this.context = ED, this.once = aD || !1
-           }
- 
-           function kD(DD, ED, cD, kD, TD) {
-             if ("function" !== typeof cD) throw new TypeError("The listener must be a function");
- ... (47 more removed lines; see GitHub link above)
+             }))
+           },
+           updateSeasonPassXp: function(UU, pU) {
+             MU(UU), CU((aU => aU && aU.name.toLowerCase() === UU.toLowerCase() && !0 === aU.result.giftRecipientFound ? {
+               ...aU,
+               result: {
+                 ...aU.result,
+                 giftRecipientSeasonPassXp: pU
```

#### 1138. `bundles/bloxd.io/main.js` (Changed code · before: `L28824-L28844` → after: `L124120-L124175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R124120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L124120-L124175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L124120-L124175) · [Before (L28824-L28844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28824-L28844)

```diff
-               for (sD = 1, nD = new Array(uD - 1); sD < uD; sD++) nD[sD - 1] = arguments[sD];
-               ID.fn.apply(ID.context, nD)
-             } else {
-               var yD, SD = ID.length;
-               for (sD = 0; sD < SD; sD++) switch (ID[sD].once && this.removeListener(DD, ID[sD].fn, void 0, !0), uD) {
-                 case 1:
-                   ID[sD].fn.call(ID[sD].context);
-                   break;
-                 case 2:
-                   ID[sD].fn.call(ID[sD].context, ED);
-                   break;
-                 case 3:
-                   ID[sD].fn.call(ID[sD].context, ED, cD);
-                   break;
-                 case 4:
-                   ID[sD].fn.call(ID[sD].context, ED, cD, mD);
- ... (5 more removed lines; see GitHub link above)
+             } : aU))
+           }
+         }
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => HU,
+         e: () => XU,
+         g: () => dU
+       });
+       aU(5992);
+       let EU = null;
+       const cU = new Set;
+ 
+       function XU() {
+         return EU
+ ... (40 more added lines; see GitHub link above)
```

#### 1139. `bundles/bloxd.io/main.js` (Changed code · before: `L28847-L28874` → after: `L124371-L124574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R124371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L124371-L124574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L124371-L124574) · [Before (L28847-L28874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28847-L28874)

```diff
-             return !0
-           }, vD.prototype.on = function(DD, ED, aD) {
-             return kD(this, DD, ED, aD, !1)
-           }, vD.prototype.once = function(DD, ED, aD) {
-             return kD(this, DD, ED, aD, !0)
-           }, vD.prototype.removeListener = function(DD, ED, cD, mD) {
-             var kD = aD ? aD + DD : DD;
-             if (!this._events[kD]) return this;
-             if (!ED) return TD(this, kD), this;
-             var vD = this._events[kD];
-             if (vD.fn) vD.fn !== ED || mD && !vD.once || cD && vD.context !== cD || TD(this, kD);
-             else {
-               for (var nD = 0, sD = [], ID = vD.length; nD < ID; nD++)(vD[nD].fn !== ED || mD && !vD[nD].once || cD && vD[nD].context !== cD) && sD.push(vD[nD]);
-               sD.length ? this._events[kD] = 1 === sD.length ? sD[0] : sD : TD(this, kD)
-             }
-             return this
- ... (12 more removed lines; see GitHub link above)
+           })
+         });
+         const GU = (0, hU.r)(WU);
+         return (0, TU.jsxs)("div", {
+           className: "BuyOrGiftSubscribe",
+           children: [(0, TU.jsx)(AU.c, {
+             notice: lU,
+             className: "SmallTextBold"
+           }), (null === lU || void 0 === lU ? void 0 : lU.offersRestore) && (0, TU.jsx)(dU.V, {
+             className: "BuyOrGiftSubscribeRestore",
+             onClick: MU,
+             children: KU("payments:restorePurchases")
+           }), (0, TU.jsx)(hU.m, {
+             big: (0, TU.jsx)(fU, {
+               className: "BuyOrGiftSubscribeButton",
+               isShiny: VU,
+ ... (188 more added lines; see GitHub link above)
```

#### 1140. `bundles/bloxd.io/main.js` (Changed code · before: `L28877-L28880` → after: `L124578-L124958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R124578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L124578-L124958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L124578-L124958) · [Before (L28877-L28880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28877-L28880)

```diff
-           const TD = (DD, ED) => new Promise(((aD, TD) => {
-             ED = {
-               onFailedAttempt: () => {},
-               retries: 10,
+         }
+       }
+ 
+       function OU(UU) {
+         let {
+           onOfferedChange: pU,
+           onWeeklyShownChange: aU,
+           gold: cU,
+           source: XU,
+           inPopup: dU,
+           lapsed: sU,
+           prefetch: hU,
+           advertisesPass: DU
+         } = UU;
+         const vU = (0, HU.usePurchasesAllowed)() && (0, HU.subscriptionsSold)();
+         return (0, EU.useEffect)((() => {
+ ... (365 more added lines; see GitHub link above)
```

#### 1141. `bundles/bloxd.io/main.js` (Changed code · before: `L28882-L28902` → after: `L124960-L124984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R124960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L124960-L124984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L124960-L124984) · [Before (L28882-L28902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28882-L28902)

```diff
-             };
-             const vD = cD.operation(ED);
-             vD.attempt((async cD => {
-               try {
-                 aD(await DD(cD))
-               } catch (sD) {
-                 if (!(sD instanceof Error)) return void TD(new TypeError(`Non-error was thrown: "${sD}". You should only throw errors.`));
-                 if (sD instanceof kD) vD.stop(), TD(sD.originalError);
-                 else if (sD instanceof TypeError && (nD = sD.message, !mD.includes(nD))) vD.stop(), TD(sD);
-                 else {
-                   ((DD, ED, aD) => {
-                     const cD = aD.retries - (ED - 1);
-                     DD.attemptNumber = ED, DD.retriesLeft = cD
-                   })(sD, cD, ED);
-                   try {
-                     await ED.onFailedAttempt(sD)
- ... (5 more removed lines; see GitHub link above)
+             } : UU))
+           })), () => {
+             pU = !0
+           }
+         }), [UU.placementId, aU, FU, qU, VU, xU]);
+         const uU = void 0 !== xU;
+         return {
+           offer: ZU,
+           purchaseUnderWay: vU,
+           notice: rU,
+           planHeld: uU,
+           subscribeHeld: uU || CU,
+           mountedRef: RU,
+           checkOut: async function(pU, EU) {
+             let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+             const XU = zU.current,
+ ... (9 more added lines; see GitHub link above)
```

#### 1142. `bundles/bloxd.io/main.js` (Changed code · before: `L28904` → after: `L124986-L125152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R124986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L124986-L125152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L124986-L125152) · [Before (L28904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28904)

```diff
-               var nD
+             }), BU(), sU) : sU
+           },
+           retry: function() {
+             WU(null), BU()
+           }
+         }
+       }
+     }, , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => SU,
+         d: () => iU,
+         f: () => GU
+       });
+       var EU = aU(76),
+         cU = aU(5706),
+         XU = aU(1423),
+ ... (151 more added lines; see GitHub link above)
```

#### 1143. `bundles/bloxd.io/main.js` (Changed code · before: `L28956-L29004` → after: `L125155-L125553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R125155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L125155-L125553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L125155-L125553) · [Before (L28956-L29004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L28956-L29004)

```diff
-         }, , , , DD => {
-           function ED(DD, ED) {
-             "boolean" === typeof ED && (ED = {
-               forever: ED
-             }), this._originalTimeouts = JSON.parse(JSON.stringify(DD)), this._timeouts = DD, this._options = ED || {}, this._maxRetryTime = ED && ED.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeo … [truncated]
-           }
-           DD.exports = ED, ED.prototype.reset = function() {
-             this._attempts = 1, this._timeouts = this._originalTimeouts.slice(0)
-           }, ED.prototype.stop = function() {
-             this._timeout && clearTimeout(this._timeout), this._timer && clearTimeout(this._timer), this._timeouts = [], this._cachedTimeouts = null
-           }, ED.prototype.retry = function(DD) {
-             if (this._timeout && clearTimeout(this._timeout), !DD) return !1;
-             var ED = (new Date).getTime();
-             if (DD && ED - this._operationStart >= this._maxRetryTime) return this._errors.push(DD), this._errors.unshift(new Error("RetryOperation timeout occurred")), !1;
-             this._errors.push(DD);
-             var aD = this._timeouts.shift();
- ... (33 more removed lines; see GitHub link above)
+         }
+       }
+ 
+       function SU(UU) {
+         let {
+           restoring: pU,
+           notice: aU,
+           restore: cU
+         } = UU;
+         const {
+           t: XU
+         } = (0, bU.J)(), sU = (0, MU.usePurchasesAllowed)(), hU = (0, MU.getBillingStore)(), DU = (0, EU.useRef)(null);
+         return (0, EU.useEffect)((() => {
+           var UU;
+           null === (UU = DU.current) || void 0 === UU || UU.scrollIntoView({
+             block: "nearest"
+ ... (383 more added lines; see GitHub link above)
```

#### 1144. `bundles/bloxd.io/main.js` (Changed code · before: `L29006-L29037` → after: `L125555-L125558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R125555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L125555-L125558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L125555-L125558) · [Before (L29006-L29037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29006-L29037)

```diff
-         }, , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => mD
-           });
-           var cD = aD(44);
-           let mD;
-           (() => {
-             const DD = performance.now.bind(performance),
-               ED = Object.getPrototypeOf(crypto).getRandomValues.bind(crypto),
-               aD = new Uint32Array(64);
-             let kD = aD.length;
-             const TD = window.Reflect.apply;
-             let vD = -1 / 0,
-               nD = 0;
-             window.Reflect.apply = function() {
-               if (void 0 === mD) {
- ... (16 more removed lines; see GitHub link above)
+           EU > 0 && (UU.style.maxHeight = `${Math.ceil(EU)}px`)
+         }
+         UU.scrollTop !== pU && (UU.scrollTop = pU)
+       }
```

#### 1145. `bundles/bloxd.io/main.js` (Changed code · before: `L29039-L29062` → after: `L125560-L125564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R125560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L125560-L125564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L125560-L125564) · [Before (L29039-L29062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29039-L29062)

```diff
-           function sD(DD) {
-             let ED = [];
-             return {
-               detach: () => {
-                 for (const aD of Array.from(DD.querySelectorAll("iframe"))) null !== aD.parentNode && nD.test(aD.src) && (ED.push({
-                   frame: aD,
-                   parent: aD.parentNode,
-                   next: aD.nextSibling
-                 }), aD.remove())
-               },
-               reattach: () => {
-                 const DD = ED;
-                 ED = [];
-                 for (const {
-                     frame: ED,
-                     parent: aD,
- ... (8 more removed lines; see GitHub link above)
+       function gU(UU, pU) {
+         const aU = UU.getBoundingClientRect(),
+           EU = pU.getBoundingClientRect();
+         EU.top < aU.top ? UU.scrollTop += EU.top - aU.top : EU.bottom > aU.bottom && (UU.scrollTop += Math.min(EU.bottom - aU.bottom, EU.top - aU.top))
+       }
```

#### 1146. `bundles/bloxd.io/main.js` (Changed code · before: `L29064` → after: `L125566-L125592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R125566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L125566-L125592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L125566-L125592) · [Before (L29064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29064)

```diff
-           function uD() {
+       function mU(UU, pU) {
+         (0, XU.useLayoutEffect)((() => {
+           var aU, EU;
+           const cU = UU.current;
+           if (!cU) return;
+           let XU = 0,
+             dU = new Set;
+           const HU = () => {
+             cancelAnimationFrame(XU), XU = requestAnimationFrame((() => {
+               const UU = cU.querySelector(pU);
+               if (!UU) return;
+               oU(UU);
+               const aU = [...UU.querySelectorAll(kU)],
+                 EU = aU.filter((UU => !dU.has(UU))),
+                 XU = EU[EU.length - 1];
+               XU && gU(UU, XU), dU = new Set(aU)
+ ... (11 more added lines; see GitHub link above)
```

#### 1147. `bundles/bloxd.io/main.js` (Changed code · before: `L29066-L29087` → after: `L125594-L126431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R125594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L125594-L126431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L125594-L126431) · [Before (L29066-L29087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29066-L29087)

```diff
-             const ED = Error.stackTraceLimit;
-             Error.stackTraceLimit = 6;
-             const aD = null !== (DD = (new Error).stack) && void 0 !== DD ? DD : "";
-             return Error.stackTraceLimit = ED, ID.test(aD)
-           }
-           const yD = "6LcPavIpAAAAANyg3LnQvmaWqESD8DUTRgQ7TRDk";
-           window.recaptchaQuieter ??= function() {
-             let DD = !1,
-               ED = !1,
-               aD = 0;
- 
-             function cD() {
-               return ED && 0 === aD
-             }
-             let mD = () => {},
-               kD = () => {},
- ... (6 more removed lines; see GitHub link above)
+             cancelAnimationFrame(XU), hU.disconnect(), DU.disconnect(), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", HU), window.removeEventListener("resize", HU)
+           }
+         }), [UU, pU])
+       }
+       const wU = "seasonPassLevel",
+         OU = 600;
+ 
+       function Up(UU) {
+         let {
+           giftTo: pU,
+           source: aU
+         } = UU;
+         const EU = iU();
+         EU ? ((0, KU.reportAnalyticsClick)({
+           id: "buy_or_gift.open",
+           value: `${aU}:${wU}`
+ ... (822 more added lines; see GitHub link above)
```

#### 1148. `bundles/bloxd.io/main.js` (Changed code · before: `L29089-L29145` → after: `L126433-L126831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R126433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L126433-L126831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L126433-L126831) · [Before (L29089-L29145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29089-L29145)

```diff
-             return {
-               install: function(ED) {
-                 let {
-                   timers: aD,
-                   listeners: sD,
-                   isCalledFromRecaptcha: ID,
-                   frames: uD,
-                   isAppElement: yD
-                 } = ED;
-                 if (DD) return;
-                 DD = !0;
-                 const SD = aD.setInterval.bind(aD),
-                   CD = aD.requestAnimationFrame.bind(aD),
-                   FD = aD.cancelAnimationFrame.bind(aD),
-                   jD = sD.addEventListener,
-                   VD = sD.removeEventListener,
- ... (41 more removed lines; see GitHub link above)
+           };
+           return EU(), document.fonts.load(cU, UU).then(EU, (() => {})), () => {
+             pU = !1
+           }
+         }), [UU]), pU
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => TU,
+         f: () => WU,
+         g: () => qU,
+         h: () => rU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(1609),
+ ... (383 more added lines; see GitHub link above)
```

#### 1149. `bundles/bloxd.io/main.js` (Changed code · before: `L29147-L29176` → after: `L126833-L126862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R126833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L126833-L126862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L126833-L126862) · [Before (L29147-L29176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29147-L29176)

```diff
-                   VD.call(this, DD, null !== (cD = function(DD, ED) {
-                     if (MD(DD, ED)) return wD.get(ED)
-                   }(DD, ED)) && void 0 !== cD ? cD : ED, aD)
-                 };
-                 let AD = !1,
-                   PD = null;
- 
-                 function ND() {
-                   null !== PD && (clearTimeout(PD), PD = null)
-                 }
-                 TD = () => {
-                   ND(), uD.reattach() && function() {
-                     let DD = () => {};
-                     const ED = new Promise((ED => {
-                       DD = ED
-                     }));
- ... (14 more removed lines; see GitHub link above)
+                   null === (UU = ap(gU.partyCode, "copied")) || void 0 === UU || UU.then((UU => {
+                     "failed" !== UU && SU.current && wU(!0)
+                   }))
+                 },
+                 children: WU("general:join")
+               })]
+             }), (0, BU.jsx)(rU.d, {
+               className: "PartyJoinSheetField",
+               initialCode: IU,
+               inputRef: GU,
+               passEscape: !0,
+               onCodeChange: OU,
+               onPasteProblem: YU,
+               onEnter: () => {
+                 null !== ap(IU, "code") && (0, sU.reportAnalyticsClick)({
+                   id: "social.join_party",
+ ... (14 more added lines; see GitHub link above)
```

#### 1150. `bundles/bloxd.io/main.js` (Changed code · before: `L29178-L29181` → after: `L126864-L126865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R126864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L126864-L126865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L126864-L126865) · [Before (L29178-L29181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29178-L29181)

```diff
-               setQuiet: DD => {
-                 sD((() => {
-                   ED = DD
-                 }))
+               onClick: () => {
+                 ap(IU, "code")
```

#### 1151. `bundles/bloxd.io/main.js` (Changed code · before: `L29183-L29191` → after: `L126867-L127511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R126867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L126867-L127511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L126867-L127511) · [Before (L29183-L29191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29183-L29191)

```diff
-               holdAwake: () => {
-                 sD((() => {
-                   aD++
-                 })), TD();
-                 let DD = !1;
-                 return () => {
-                   DD || (DD = !0, sD((() => {
-                     aD--
-                   })))
+               children: WU("general:join")
+             }), (0, jU.d)() && (0, BU.jsxs)(nU.V, {
+               className: "PartyJoinSheetScan SmallTextLight",
+               disabled: yU,
+               analyticsClick: {
+                 id: "social.scan_party_qr"
+               },
+               onClick: () => {
+                 YU(null), zU(!0)
+               },
+               children: [(0, BU.jsx)(bU.d, {
+                 name: "qrcode"
+               }), " ", WU("socialBar:scanPartyQr")]
+             }), (0, BU.jsxs)(nU.C, {
+               className: "PartyJoinSheetCreate SmallTextLight",
+               disabled: yU,
+ ... (629 more added lines; see GitHub link above)
```

#### 1152. `bundles/bloxd.io/main.js` (Changed code · before: `L29194-L29203` → after: `L127615-L127765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R127615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L127615-L127765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L127615-L127765) · [Before (L29194-L29203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29194-L29203)

```diff
-               whenReady: DD => {
-                 const ED = nD;
-                 return null === ED ? Promise.resolve() : new Promise((aD => {
-                   const cD = setTimeout((() => {
-                     nD === ED && (nD = null), aD()
-                   }), DD);
-                   ED.started.then((() => {
-                     clearTimeout(cD), aD()
-                   }))
-                 }))
+               audio: !1
+             })
+           } catch (UU) {
+             return void this.fail(hU(UU))
+           }
+           for (const pU of this.stream.getTracks()) pU.addEventListener("ended", (() => {
+             this.fail("socialBar:cameraFailed")
+           }));
+           try {
+             const UU = await dU();
+             if (this.stopped) return void this.stop();
+             this.video.srcObject = this.stream, await this.video.play(), this.shown = !0, this.scanSoon(UU)
+           } catch (UU) {
+             this.stopped || console.error("Couldn't show the camera", UU), this.fail("socialBar:cameraFailed")
+           }
+         }
+ ... (135 more added lines; see GitHub link above)
```

#### 1153. `bundles/bloxd.io/main.js` (Changed code · before: `L29206-L29224` → after: `L127768-L127871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R127768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L127768-L127871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L127768-L127871) · [Before (L29206-L29224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29206-L29224)

```diff
-           }();
-           const SD = window.recaptchaQuieter;
-           let CD = null;
- 
-           function FD() {
-             if (null === CD) {
-               const DD = document.getElementById("root");
-               SD.install({
-                 timers: window,
-                 listeners: EventTarget.prototype,
-                 isCalledFromRecaptcha: uD,
-                 frames: sD(document),
-                 isAppElement: ED => null !== DD && ED instanceof Node && DD.contains(ED)
-               }), CD = new Promise(((DD, ED) => {
-                 window.onRecaptchaLoaded = DD, (0, mD.e)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${yD}`, {}, !1).catch((DD => {
-                   console.warn("Failed to load recaptcha:", DD), CD = null, ED(DD)
- ... (3 more removed lines; see GitHub link above)
+           }
+         }
+       }
+ 
+       function hU(UU, pU) {
+         if ("" === UU) return;
+         return (pU ? ["make-party-leader", "remove-from-party"] : ["make-party-leader"]).map((pU => sU(UU, pU)))
+       }
+     }, , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => DU
+       });
+       var EU = aU(1423),
+         cU = aU.n(EU),
+         XU = aU(1609),
+         dU = aU(2018),
+ ... (88 more added lines; see GitHub link above)
```

#### 1154. `bundles/bloxd.io/main.js` (Changed code · before: `L29227-L29242` → after: `L127874-L128109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R127874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L127874-L128109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L127874-L128109) · [Before (L29227-L29242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29227-L29242)

```diff
-             return CD
-           }
- 
-           function jD(DD, ED, aD) {
-             return new Promise(((cD, mD) => {
-               const kD = setTimeout((() => {
-                 mD(new Error(`Recaptcha didn't ${aD} within ${ED} ms`))
-               }), ED);
-               Promise.resolve(DD).finally((() => {
-                 clearTimeout(kD)
-               })).then(cD, mD)
-             }))
-           }
-           const VD = {
-               preload: () => {
-                 FD().catch((() => {}))
+           },
+           cancel: {
+             text: "general:cancel",
+             onClick: AU,
+             disabled: TU
+           },
+           children: [bU.length > 1 && (0, nU.jsxs)("div", {
+             className: "PartyLeaveConfirmNext",
+             children: [(0, nU.jsx)("span", {
+               className: "SmallTextLight",
+               children: VU("partyLeave:nextLeader")
+             }), (0, nU.jsx)(DU.d, {
+               options: bU.map((UU => ({
+                 value: UU.name,
+                 label: UU.name
+               }))),
+ ... (220 more added lines; see GitHub link above)
```

#### 1155. `bundles/bloxd.io/main.js` (Changed code · before: `L29244-L29254` → after: `L128111-L128242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R128111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L128111-L128242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L128111-L128242) · [Before (L29244-L29254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29244-L29254)

```diff
-               getRecaptchaToken: async () => {
-                 const DD = SD.holdAwake();
-                 try {
-                   return await jD(FD(), function(DD, ED, aD) {
-                     const cD = null !== DD && DD > 0 ? DD : ED ? 16e3 : null;
-                     return null === cD ? aD : Math.max(aD, Math.ceil(37e7 / (.25 * cD)))
-                   }((0, kD.b)(), (0, TD.d)(), 15e3), "load"), await SD.whenReady(1e4), await jD(window.grecaptcha.execute(yD, {
-                     action: "Greenlight"
-                   }), 3e4, "give a token")
-                 } finally {
-                   DD()
+               onEnter: () => {
+                 CU && (0, hU.reportAnalyticsClick)({
+                   id: "social.add_friend",
+                   value: pU
+                 }), ZU()
+               }
+             }), (0, MU.jsxs)(DU.c, {
+               className: "PlayerSearchInputButton SmallTextLight",
+               ariaLabel: cU ? VU("socialBar:sendRequest") : void 0,
+               onClick: () => {
+                 ZU()
+               },
+               analyticsClick: {
+                 id: "social.add_friend",
+                 value: pU
+               },
+ ... (116 more added lines; see GitHub link above)
```

#### 1156. `bundles/bloxd.io/main.js` (Changed code · before: `L29257-L29259` → after: `L128245-L128292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R128245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L128245-L128292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L128245-L128292) · [Before (L29257-L29259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29257-L29259)

```diff
-               setQuiet: DD => {
-                 SD.setQuiet(DD)
-               }
+               showLocation: !1,
+               opensProfileCard: !1,
+               status: null,
+               fullEffect: !0
+             }) : (0, rU.jsx)(VU.c, {})
+           }), (0, rU.jsx)("div", {
+             className: "PromptGenericPopupSubtitle SmallTextLight",
+             children: hU ? XU(hU.translationKey, hU.params) : XU("notifications:friendLinkStatus")
+           }), (0, rU.jsx)("div", {
+             className: "PromptGenericPopupBody",
+             children: hU ? (0, rU.jsx)(bU.K, {
+               className: "PromptGenericPopupBodyButton",
+               onClick: cU,
+               children: XU("notifications:close")
+             }) : (0, rU.jsxs)(rU.Fragment, {
+               children: [(0, rU.jsx)(bU.c, {
+ ... (32 more added lines; see GitHub link above)
```

#### 1157. `bundles/bloxd.io/main.js` (Changed code · before: `L29261-L29264` → after: `L128294-L128418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R128294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L128294-L128418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L128294-L128418) · [Before (L29261-L29264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29261-L29264)

```diff
-             eD = cD.featureFlags.useRecaptcha ? VD : {
-               preload: () => {},
-               getRecaptchaToken: async () => "[RECAPTCHA_DISABLED]",
-               setQuiet: () => {}
+             notNow: () => {
+               aU = !0, EU()
+             }
+           }),
+           disableExitButton: !0
+         }).getResult().then((UU => {
+           !aU && EU && "notificationTornDown" !== UU && (0, AU.reportAnalyticsClick)({
+             id: "social.dismiss_friend_link",
+             value: "close"
+           })
+         }))
+       }
+       const WU = "addFriend",
+         qU = "addFriendName",
+         lU = [WU, qU],
+         RU = new RegExp(`^\\w{${EU.j},${EU.g}}$`);
+ ... (109 more added lines; see GitHub link above)
```

#### 1158. `bundles/bloxd.io/main.js` (Changed code · before: `L29266-L29289` → after: `L128420-L128516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R128420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L128420-L128516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L128420-L128516) · [Before (L29266-L29289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29266-L29289)

```diff
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => kD
-           });
-           var cD = aD(28),
-             mD = aD(25);
- 
-           function kD(DD, ED) {
-             let aD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             return new Promise((function(kD, TD) {
-               const vD = () => {
-                 console.log("Executing", DD);
-                 const aD = document.createElement("script");
-                 aD.src = DD, aD.async = !0, aD.type = "text/javascript", aD.onload = kD, aD.onerror = ED => {
-                   TD(new Error(`Failed to load script ${DD}`, {
-                     cause: ED
- ... (8 more removed lines; see GitHub link above)
+           })
+         }
+         sU.e.getSocialState().loaded || await sU.e.refresh();
+         const EU = sU.e.getSocialState().friends.map((UU => UU.name)),
+           cU = YU(aU.name, pU.getPlayerName(), EU);
+         switch (cU) {
+           case "self":
+             return {
+               outcome: cU, player: aU, message: {
+                 translationKey: "socialBar:ownFriendLink"
+               }
+             };
+           case "alreadyFriends":
+             return {
+               outcome: cU, player: aU, message: {
+                 translationKey: "socialBar:playerIsAlreadyYourFriend",
+ ... (81 more added lines; see GitHub link above)
```

#### 1159. `bundles/bloxd.io/main.js` (Changed code · before: `L29291-L29303` → after: `L128518-L129081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R128518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L128518-L129081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L128518-L129081) · [Before (L29291-L29303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29291-L29303)

```diff
-           }
-         }, , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             b: () => mD,
-             e: () => kD
-           });
-           var cD = aD(1508);
- 
-           function mD() {
-             try {
-               return (0, cD.n)(performance.getEntriesByType("resource"))
-             } catch {
-               return null
+           },
+           children: (0, KU.jsx)(AU.d, {
+             name: "plus"
+           })
+         })
+       }
+ 
+       function fU(UU) {
+         let {
+           title: pU,
+           players: aU,
+           areFriends: cU,
+           surface: HU,
+           shownBeforeMore: vU = 1 / 0
+         } = UU;
+         const {
+ ... (548 more added lines; see GitHub link above)
```

#### 1160. `bundles/bloxd.io/main.js` (Changed code · before: `L29305-L29334` → after: `L129083-L129109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R129083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L129083-L129109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L129083-L129109) · [Before (L29305-L29334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29305-L29334)

```diff
-           }
- 
-           function kD() {
-             return (0, cD.f)(mD(), navigator.connection)
-           }
-         }, , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => CD,
-             f: () => uD,
-             h: () => vD,
-             j: () => yD,
-             n: () => ID,
-             o: () => TD,
-             q: () => kD
-           });
-           let cD = Number.NEGATIVE_INFINITY,
- ... (14 more removed lines; see GitHub link above)
+           }, lU) : (0, TU.jsx)("div", {
+             className: "HyperRankStageFloor"
+           })]
+         })
+       }
+ 
+       function qU(UU) {
+         let {
+           name: pU,
+           cosmetics: aU,
+           turnable: cU,
+           onSetupFailed: sU
+         } = UU;
+         const DU = (0, EU.useRef)(null),
+           AU = (0, hU.d)(),
+           MU = AU ? 0 : fU,
+ ... (11 more added lines; see GitHub link above)
```

#### 1161. `bundles/bloxd.io/main.js` (Changed code · before: `L29336-L29347` → after: `L129111-L130061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R129111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L129111-L130061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L129111-L130061) · [Before (L29336-L29347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29336-L29347)

```diff
-           }
- 
-           function TD() {
-             let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
-             cD = Math.max(cD, DD)
-           }
- 
-           function vD() {
-             return cD
-           }
-           const nD = 64e3,
-             sD = 2e5;
+           }), [pU, aU.nameColour]),
+           WU = (0, VU.b)((UU => {
+             var pU;
+             KU.current -= UU * vU.b, null === (pU = DU.current) || void 0 === pU || pU.turnCamera(KU.current)
+           }));
+         return (0, TU.jsxs)(TU.Fragment, {
+           children: [(0, TU.jsx)("div", {
+             className: XU()("HyperRankStageLive", {
+               HyperRankStageTurnable: cU
+             }),
+             ...cU ? WU : {},
+             children: (0, TU.jsx)(nU.c, {
+               ref: DU,
+               owner: "storeRank",
+               framing: AU ? "showcase" : "player",
+               openingTurn: MU,
+ ... (935 more added lines; see GitHub link above)
```

#### 1162. `bundles/bloxd.io/main.js` (Changed code · before: `L29349-L29355` → after: `L130063-L130325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R130063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L130063-L130325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L130063-L130325) · [Before (L29349-L29355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29349-L29355)

```diff
-           function ID(DD) {
-             let ED = null;
-             for (const aD of DD) {
-               if (aD.encodedBodySize < sD || aD.transferSize <= aD.encodedBodySize) continue;
-               if ("video" === aD.initiatorType || "audio" === aD.initiatorType) continue;
-               const DD = aD.responseEnd - aD.responseStart;
-               DD > 0 && (ED = Math.max(ED ?? 0, 1e3 * aD.encodedBodySize / DD))
+         function fa() {
+           var UU;
+           null === (UU = ca.current) || void 0 === UU || UU.attributes.takeRecords()
+         }
+ 
+         function Wa(UU) {
+           if (null === UU || null === xp.current) return;
+           const pU = "responsive" !== xp.current.dims && !pa.current;
+           UU.toggleAttribute(Ap.d, pa.current && "responsive" !== xp.current.dims);
+           const aU = GU && pU && void 0 !== YU && !sa && qa() ? oU.height : 0;
+           aa.current = aU > 0;
+           const EU = GU && 0 === aU && void 0 !== YU && !sa ? String(Math.ceil(xp.current.height * xp.current.scale + oU.height * (0, vp.getRemInPx)())) : "";
+           pU ? UU.getAttribute(Ap.g) !== EU && UU.setAttribute(Ap.g, EU) : UU.removeAttribute(Ap.g), UU.style.minWidth = xp.current.width + "px", UU.style.minHeight = aU > 0 ? `calc(${xp.current.height}px + ${aU}rem)` : xp.current.height + "px"
+         }
+ 
+         function qa() {
+ ... (247 more added lines; see GitHub link above)
```

#### 1163. `bundles/bloxd.io/main.js` (Changed code · before: `L29357-L29425` → after: `L130327-L130343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R130327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L130327-L130343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L130327-L130343) · [Before (L29357-L29425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29357-L29425)

```diff
-             return ED
-           }
- 
-           function uD(DD, ED) {
-             if (null !== DD) return DD < nD;
-             if (/2g$/.test(ED?.effectiveType ?? "")) return !0;
-             const aD = ED?.downlink;
-             return "number" === typeof aD && aD > 0 && 1e6 * aD / 8 < nD
-           }
- 
-           function yD() {
-             let DD = [];
-             try {
-               DD = performance.getEntriesByType("resource")
-             } catch {}
-             return uD(ID(DD), "undefined" === typeof navigator ? void 0 : navigator.connection)
- ... (53 more removed lines; see GitHub link above)
+           }))
+         }
+         return (0, EU.useEffect)((() => {
+           Ca.current.verticalAlign === CU && Ca.current.horizontalAlign === zU || (Ca.current = {
+             verticalAlign: CU,
+             horizontalAlign: zU
+           }, null !== xp.current && document.getElementById(xp.current.divId) && ra())
+         }), [CU, zU]), (0, EU.useEffect)((() => {
+           jU || (Pp.current && null !== xp.current && (0, XU.n)(xp.current), Pp.current = !1, Dp.current || (Ip.current = null))
+         }), [jU]), (0, EU.useEffect)((() => {
+           Dp.current = HU;
+           let UU = null,
+             pU = null,
+             aU = !1,
+             EU = !1;
+           var cU, dU;
+ ... (1 more added lines; see GitHub link above)
```

#### 1164. `bundles/bloxd.io/main.js` (Changed code · before: `L29427-L29428` → after: `L130345-L130995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R130345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L130345-L130995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L130345-L130995) · [Before (L29427-L29428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29427-L29428)

```diff
-               ED = Number(mD.h.getItem(jD));
-             return Number.isFinite(ED) && ED > 0 && ED <= DD && DD - ED < CD
+               pU = UU - Yp.current;
+             Yp.current = UU, document.hidden || fp.current || !xp.current || null === xp.current.currentAdMarker || (xp.current.currentTimeHasBeenVisible += pU, zp.current && (zp.current.textContent = `${(xp.current.currentTimeHasBeenVisible/1e3).toFixed(1)}s`), Ja())
+           }), 300), pU = () => {
+             document.hidden && ta(), Yp.current = Date.now(), Ip.current = Date.now()
+           }, document.addEventListener("visibilitychange", pU)) : (wa() && ma(), cE(), ja(), ta(), Fp.current && !Tp() || (Ip.current = null), ka());
+           return aU ? ra() ? (0, XU.ib)(xp.current) : (0, XU.n)(xp.current) : EU ? ra() : ia(), () => {
+             clearInterval(UU), null !== pU && document.removeEventListener("visibilitychange", pU)
+           }
+         }), [HU]), (0, EU.useEffect)((() => {
+           fp.current = sU, sU && ta();
+           const UU = Date.now();
+           hU ? sU ? Zp.current = UU : null !== Zp.current && (null !== Ip.current && (Ip.current += UU - Math.max(Zp.current, Ip.current)), Zp.current = null) : null !== Ip.current && (Ip.current = UU)
+         }), [sU]), (0, EU.useEffect)((() => {
+           Rp.current = Up;
+           const UU = xp.current ? document.getElementById(xp.current.divId) : null;
+           UU ? Sa(UU) : xp.current && !Up && ia(), Up ? (cE(), wa() && pE(), UU && !Tp() ? Qa() : ja(), ka()) : HU && clearTimeout(Lp.current)
+ ... (635 more added lines; see GitHub link above)
```

#### 1165. `bundles/bloxd.io/main.js` (Changed code · before: `L29430-L29432` → after: `L130997-L130999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R130997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L130997-L130999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L130997-L130999) · [Before (L29430-L29432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29430-L29432)

```diff
- 
-           function eD() {
-             mD.h.setItem(jD, Date.now().toString())
+           videoShown() {
+             const UU = performance.now();
+             this.expire(UU), this.videosShown.enqueue(UU + VU)
```

#### 1166. `bundles/bloxd.io/main.js` (Changed code · before: `L29434-L29441` → after: `L131001-L131005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R131001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L131001-L131005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L131001-L131005) · [Before (L29434-L29441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29434-L29441)

```diff
- 
-           function bD() {
-             if (!kD.featureFlags.useTurnstile) return !1;
-             const DD = mD.h.getItem(SD);
-             try {
-               return (DD ? parseInt(DD) : 0) < Date.now()
-             } catch {
-               return !1
+           expire(UU) {
+             for (;
+               (null !== (pU = this.bannersShown.peek()) && void 0 !== pU ? pU : UU) < UU;) {
+               var pU;
+               this.bannersShown.dequeue()
```

#### 1167. `bundles/bloxd.io/main.js` (Changed code · before: `L29443-L29449` → after: `L131007-L132011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R131007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L131007-L132011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L131007-L132011) · [Before (L29443-L29449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29443-L29449)

```diff
-           }
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             d: () => EE,
-             e: () => RD,
-             i: () => hD,
-             h: () => tD
+             for (;
+               (null !== (aU = this.videosShown.peek()) && void 0 !== aU ? aU : UU) < UU;) {
+               var aU;
+               this.videosShown.dequeue()
+             }
+           }
+           banners(UU) {
+             return this.expire(UU), UU < VU ? null : this.bannersShown.size
+           }
+           videos(UU) {
+             return this.expire(UU), UU < VU ? null : this.videosShown.size
+           }
+         },
+         CU = ["QD", "tD", "jD", "eD", "JD", "yD", "kD", "oD", "gD", "mD"],
+         rU = ["wD", "OD", "Uv", "pv", "av", "Ev", "cv"],
+         TU = [...CU, ...rU, "Yh", "Nh", "Lh"],
+ ... (989 more added lines; see GitHub link above)
```

#### 1168. `bundles/bloxd.io/main.js` (Changed code · before: `L29451-L29517` → after: `L132013-L132187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R132013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L132013-L132187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L132013-L132187) · [Before (L29451-L29517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29451-L29517)

```diff
-           var cD = aD(70),
-             mD = aD(104),
-             kD = aD(1522),
-             TD = aD(1796),
-             vD = aD(1632),
-             nD = aD(1781),
-             sD = aD(1578),
-             ID = aD(1642),
-             uD = aD(1645),
-             yD = aD(1497),
-             SD = aD(1665),
-             CD = aD(1740),
-             FD = aD(1745),
-             jD = aD(1751),
-             VD = aD(1511),
-             eD = aD(1753),
- ... (51 more removed lines; see GitHub link above)
+         return UU
+       }
+ 
+       function sU(UU) {
+         return `${UU.strict?"strict":"allow"}.${UU.program}`
+       }
+ 
+       function hU(UU) {
+         return !UU.hooks.vertex && !UU.hooks.surface && !UU.hooks.light
+       }
+ 
+       function DU(UU, pU) {
+         return "off" !== pU && (null === UU || UU.some((UU => UU.key.strict === ("strict" === pU) && !hU(UU))))
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (159 more added lines; see GitHub link above)
```

#### 1169. `bundles/bloxd.io/main.js` (Changed code · before: `L29519` → after: `L132189-L132445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R132189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L132189-L132445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L132189-L132445) · [Before (L29519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29519)

```diff
-           const HD = new TD.d;
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => sU,
+         e: () => hU
+       });
+       var EU = aU(851),
+         cU = aU(871),
+         XU = aU(6675);
+       let dU;
+ 
+       function HU() {
+         if (void 0 === dU) {
+           const UU = (0, XU.e)(new URLSearchParams(window.location.search), "skyKeep", ["0", "1"]),
+             pU = null === UU && "mobileAndroid" === cU.siteUsed;
+           let aU = null;
+ ... (241 more added lines; see GitHub link above)
```

#### 1170. `bundles/bloxd.io/main.js` (Changed code · before: `L29521-L29531` → after: `L132447-L132451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R132447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L132447-L132451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L132447-L132451) · [Before (L29521-L29531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29521-L29531)

```diff
-             rD = 0,
-             qD = 0,
-             BD = !1;
-           class JD extends Error {
-             constructor(DD) {
-               super("Turnstile not loaded after 15 s, script " + (DD ? "loaded" : "pending"))
-             }
-           }
- 
-           function RD(DD) {
-             return DD instanceof JD
+             vU = null;
+           try {
+             UU = "userAgentData" in navigator, pU = navigator.userAgent, aU = navigator.platform, cU = (0, dU.f)(), HU = XU.siteUsed, sU = cU && "mobileAndroid" !== HU && (0, EU.g)(UU, pU, aU), vU = sU ? hU(window.location.search) : null
+           } catch {
+             sU = !1
```

#### 1171. `bundles/bloxd.io/main.js` (Changed code · before: `L29533-L29534` → after: `L132453-L132499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R132453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L132453-L132499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L132453-L132499) · [Before (L29533-L29534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29533-L29534)

```diff
-           let XD = !1;
-           const oD = new Set;
+           DU = {
+             population: sU,
+             forced: vU
+           }
+         }
+         var UU, pU, aU, cU, HU;
+         return DU
+       }
+ 
+       function AU() {
+         const {
+           population: UU,
+           forced: pU
+         } = vU();
+         return UU && null === pU
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 1172. `bundles/bloxd.io/main.js` (Changed code · before: `L29536-L29543` → after: `L132501-L132505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R132501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L132501-L132505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L132501-L132505) · [Before (L29536-L29543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29536-L29543)

```diff
-             xD = 0;
- 
-           function iD() {
-             rD++, gD();
-             let DD = !1;
-             return () => {
-               DD || (DD = !0, rD--, gD())
-             }
+             MU = null;
+           try {
+             UU = "userAgentData" in navigator, pU = navigator.userAgent, aU = navigator.platform, cU = (0, sU.w)(), HU = (0, dU.f)(), AU = XU.siteUsed, nU = HU && "mobileAndroid" !== AU && cU === hU && (0, EU.g)(UU, pU, aU), MU = nU ? DU(window.location.search) : null
+           } catch {
+             nU = !1
```

#### 1173. `bundles/bloxd.io/main.js` (Changed code · before: `L29545-L29559` → after: `L132507-L133025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R132507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L132507-L133025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L132507-L133025) · [Before (L29545-L29559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29545-L29559)

```diff
- 
-           function zD(DD) {
-             const ED = iD();
-             ! function(DD) {
-               let ED = !1,
-                 aD = !1;
-               const cD = () => {
-                 ED = !0, AD -= aD ? 1 : 0
-               };
-               DD.then(cD, cD), setTimeout((() => {
-                 aD = !ED, AD += aD ? 1 : 0, PD ||= aD
-               }), 0)
-             }(DD), xD++;
-             for (const aD of [...oD]) aD();
-             DD.then(ED, ED)
+           vU = {
+             population: nU,
+             forced: MU
+           }
+         }
+         var UU, pU, aU, cU, HU, AU;
+         return vU
+       }
+ 
+       function MU() {
+         const {
+           population: UU,
+           forced: pU
+         } = nU();
+         return UU && null === pU
+       }
+ ... (503 more added lines; see GitHub link above)
```

#### 1174. `bundles/bloxd.io/main.js` (Changed code · before: `L29562-L29580` → after: `L133030-L133071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133030-L133071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133030-L133071) · [Before (L29562-L29580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29562-L29580)

```diff
-           function fD() {
-             if (0 === qD && XD) return () => {};
-             let DD = !1,
-               ED = null;
-             const aD = xD;
-             return (0, bD.r)(vD.xb).then((cD => {
-               if (!0 === cD && !DD && xD === aD) {
-                 let DD = null;
-                 const aD = () => {
-                   var ED;
-                   oD.delete(aD), null === (ED = DD) || void 0 === ED || ED()
-                 };
-                 oD.add(aD), DD = iD(), ED = aD
-               }
-             }), SD.jW), () => {
-               var aD;
- ... (3 more removed lines; see GitHub link above)
+       function fU(UU, pU, aU) {
+         "lighter" === VU() && (pU.setGcPressure((() => {
+           var UU, pU;
+           return null !== (UU = null === (pU = (0, dU.c)()) || void 0 === pU ? void 0 : pU.highEpisode()) && void 0 !== UU ? UU : null
+         })), 0 === bU.size && setInterval(TU, DU), bU.set(UU, aU))
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => XU,
+         g: () => cU
+       });
+       let EU = null;
+ 
+       function cU(UU) {
+         EU = UU
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 1175. `bundles/bloxd.io/main.js` (Changed code · before: `L29582-L29682` → after: `L133073-L133894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133073-L133894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133073-L133894) · [Before (L29582-L29682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29582-L29682)

```diff
-               turnstileReadyPromise: Promise.resolve(),
-               whenTurnstileLoaded: async () => {},
-               getTurnstileToken: async () => "[TURNSTILE_DISABLED]",
-               showWidgetPopupWhile: () => {},
-               waitOnCheckFromPlay: () => () => {}
-             },
-             hD = mD.featureFlags.useTurnstile ? function() {
-               let DD = !1,
-                 ED = !1,
-                 aD = !1,
-                 cD = !1;
-               const mD = new Promise(((ED, mD) => {
-                   window.onTurnstileLoaded = () => {
-                     ED()
-                   }, async function(DD) {
-                     for (let aD = 1;; aD++) try {
- ... (85 more removed lines; see GitHub link above)
+               held: !0,
+               bornAt: UU,
+               heldAcrossGc: !1
+             },
+             EU = HU(pU);
+           for (this.dA.register(EU, aU), this.held.push({
+               canary: EU,
+               token: aU
+             }); this.held.length > 0 && UU - this.held[0].token.bornAt >= 6e3;) {
+             const pU = this.held[0].token;
+             this.held.shift(), pU.heldAcrossGc = this.clusterStarts.some((aU => aU > pU.bornAt + 100 && aU < UU - 100))
+           }
+           for (; this.clusterStarts.length > 0 && this.clusterStarts[0] < UU - 6e3 - 150;) this.clusterStarts.shift();
+           this.step(UU)
+         }
+         fullGcs30s() {
+ ... (806 more added lines; see GitHub link above)
```

#### 1176. `bundles/bloxd.io/main.js` (Changed code · before: `L29684-L29764` → after: `L133896-L133906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133896-L133906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133896-L133906) · [Before (L29684-L29764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29684-L29764)

```diff
-           const DE = (0, cD.memo)((function() {
-               const {
-                 t: DD
-               } = (0, kD.H)(), ED = async () => {
-                 var DD, ED;
-                 const aD = await HD.dequeue();
-                 if (aD.settled) return;
-                 QD = !0, BD = !1, gD(!0), dD();
-                 const cD = ++OD;
-                 let mD = 0;
-                 const kD = {
-                   sitekey: null !== (DD = null === (ED = (0, WD.d)()) || void 0 === ED ? void 0 : ED.siteKey) && void 0 !== DD ? DD : nD.f,
-                   theme: "dark",
-                   action: "Greenlight",
-                   retry: "never",
-                   "refresh-expired": "never",
- ... (65 more removed lines; see GitHub link above)
+           eventTiming(UU) {
+             var pU, aU;
+             const EU = null !== (pU = UU.interactionId) && void 0 !== pU ? pU : 0;
+             if (0 === EU || !this.inVisit(UU.startTime)) return;
+             (null === (aU = this.firstInput) || void 0 === aU ? void 0 : aU.id) === EU && (this.firstInput.latencyMs = Math.max(this.firstInput.latencyMs, UU.duration)), this.interactionIds.add(EU);
+             const cU = this.longestInteractions,
+               XU = cU.find((UU => UU.id === EU));
+             if (void 0 !== XU) XU.latencyMs = Math.max(XU.latencyMs, UU.duration);
+             else {
+               if (!(cU.length < 10 || UU.duration > cU[cU.length - 1].latencyMs)) return;
+               cU.push({
```

#### 1177. `bundles/bloxd.io/main.js` (Changed code · before: `L29766-L29782` → after: `L133908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133908) · [Before (L29766-L29782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29766-L29782)

```diff
-                 className: "TurnstileWidgetBody",
-                 style: {
-                   display: "none"
-                 },
-                 children: (0, GD.jsxs)(sD.b, {
-                   hide: () => {},
-                   ignoreBackgroundPress: !0,
-                   disablePadClose: !0,
-                   children: [(0, GD.jsx)(ID.e, {
-                     children: DD("loadingPage:humanOrIronWatermelon")
-                   }), (0, GD.jsx)("div", {
-                     id: UD
-                   }), (0, GD.jsx)("div", {
-                     className: "TurnstileWidgetFooter SmallTextLight",
-                     children: (0, mD.getBrowserDebugInfo)(", ")
-                   })]
- ... (1 more removed lines; see GitHub link above)
+                 latencyMs: UU.duration
```

#### 1178. `bundles/bloxd.io/main.js` (Changed code · before: `L29897-L29900` → after: `L133911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133911) · [Before (L29897-L29900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29897-L29900)

```diff
-           };
-           async function jD(DD, ED, aD) {
-             const cD = FD[DD];
-             return await HD(cD), GD(DD, ED, aD)
+             cU.sort(((UU, pU) => pU.latencyMs - UU.latencyMs)), cU.length = Math.min(cU.length, 10)
```

#### 1179. `bundles/bloxd.io/main.js` (Changed code · before: `L29902-L29904` → after: `L133913-L133914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133913-L133914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133913-L133914) · [Before (L29902-L29904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29902-L29904)

```diff
- 
-           function VD(DD) {
-             return HD(FD[DD])
+           firstContentfulPaint(UU) {
+             null === this.fcpStartMs && UU < this.firstHiddenAtMs && this.inVisit(UU) && (this.fcpStartMs = UU)
```

#### 1180. `bundles/bloxd.io/main.js` (Changed code · before: `L29906-L29908` → after: `L133916-L133917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133916-L133917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133916-L133917) · [Before (L29906-L29908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29906-L29908)

```diff
- 
-           function eD(DD, ED, aD) {
-             return GD(DD, ED, aD)
+           largestContentfulPaint(UU) {
+             UU < this.firstHiddenAtMs && this.inVisit(UU) && (this.lcpStartMs = UU)
```

#### 1181. `bundles/bloxd.io/main.js` (Changed code · before: `L29910-L29914` → after: `L133919-L133923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133919-L133923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133919-L133923) · [Before (L29910-L29914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29910-L29914)

```diff
- 
-           function bD(DD, ED) {
-             var aD, cD;
-             const [mD, kD] = ED.split(":");
-             return Boolean(null === (aD = FD[DD].translations) || void 0 === aD || null === (cD = aD[mD]) || void 0 === cD ? void 0 : cD[kD])
+           input(UU, pU) {
+             this.lastInput = {
+               timeStamp: UU,
+               seenAtMs: pU
+             }
```

#### 1182. `bundles/bloxd.io/main.js` (Changed code · before: `L29916-L29918` → after: `L133925-L133934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133925-L133934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133925-L133934) · [Before (L29916-L29918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29916-L29918)

```diff
- 
-           function WD(DD, ED) {
-             return bD(DD, ED) ? DD : ID.e.ENGLISH
+           route(UU, pU) {
+             const aU = (0, EU.f)(UU),
+               cU = aU ? UU.toLowerCase() : null;
+             if (aU && !this.onPlay) {
+               "open" === this.visit && (this.visit = "ended", this.visitEndedAtMs = pU, this.visitInteractionCount = this.readInteractionCount());
+               const UU = this.lastInput,
+                 aU = null !== UU && UU.timeStamp <= UU.seenAtMs;
+               this.playInputAtMs = aU && pU - UU.seenAtMs <= 1e3 ? UU.timeStamp : null, this.lastInput = null
+             } else aU && cU === this.playPathname || (this.playInputAtMs = null);
+             this.onPlay = aU, this.playPathname = cU
```

#### 1183. `bundles/bloxd.io/main.js` (Changed code · before: `L29920-L29926` → after: `L133936-L133937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133936-L133937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133936-L133937) · [Before (L29920-L29926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29920-L29926)

```diff
-           const wD = new Map;
- 
-           function MD(DD, ED, aD, cD) {
-             const mD = WD(DD, ED),
-               kD = `${mD} ${JSON.stringify(cD)}`;
-             let TD = wD.get(kD);
-             return void 0 === TD && (TD = new Intl.DateTimeFormat(mD, cD), wD.set(kD, TD)), TD.format(aD)
+           matchmakingEnded(UU) {
+             null !== UU && null !== this.playInputAtMs && (this.playToMatchmakingSeconds = (UU - this.playInputAtMs) / 1e3), this.playInputAtMs = null
```

#### 1184. `bundles/bloxd.io/main.js` (Changed code · before: `L29928-L29930` → after: `L133939-L133940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133939-L133940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133939-L133940) · [Before (L29928-L29930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29928-L29930)

```diff
- 
-           function AD(DD) {
-             Object.assign(FD[ID.e.ENGLISH].translations, DD)
+           playInputAt() {
+             return this.playInputAtMs
```

#### 1185. `bundles/bloxd.io/main.js` (Changed code · before: `L29932-L29934` → after: `L133942-L133943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133942-L133943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133942-L133943) · [Before (L29932-L29934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29932-L29934)

```diff
- 
-           function PD(DD, ED, aD) {
-             return KD(DD, ED, aD)
+           skipPlayWait() {
+             this.playInputAtMs = null
```

#### 1186. `bundles/bloxd.io/main.js` (Changed code · before: `L29936-L29938` → after: `L133945-L135068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R133945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L133945-L135068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L133945-L135068) · [Before (L29936-L29938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29936-L29938)

```diff
- 
-           function ND(DD, ED, aD) {
-             return tD(KD(DD, ED, aD), !0)
+           consume() {
+             const UU = {
+               yD: null,
+               kD: null,
+               oD: null,
+               gD: null,
+               mD: this.playToMatchmakingSeconds
+             };
+             if (this.playToMatchmakingSeconds = null, "ended" === this.visit) {
+               var pU, aU, EU;
+               this.visit = "sent";
+               const cU = Math.max(this.interactionIds.size, null !== (pU = this.visitInteractionCount) && void 0 !== pU ? pU : 0);
+               UU.yD = null !== (aU = null === (EU = this.firstInput) || void 0 === EU ? void 0 : EU.latencyMs) && void 0 !== aU ? aU : null, UU.kD = HU(this.longestInteractions, cU);
+               const XU = this.readActivationStartMs();
+               UU.oD = null === this.fcpStartMs ? null : Math.max(0, this.fcpStartMs - XU) / 1e3, UU.gD = null === this.lcpStartMs ? null : Math.max(0, this.lcpStartMs - XU) / 1e3
+             }
+ ... (1108 more added lines; see GitHub link above)
```

#### 1187. `bundles/bloxd.io/main.js` (Changed code · before: `L29940-L29942` → after: `L135070-L135076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R135070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L135070-L135076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L135070-L135076) · [Before (L29940-L29942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29940-L29942)

```diff
- 
-           function GD(DD, ED, aD) {
-             return tD(KD(DD, ED, aD), !1)
+           if (!FU()) return void this.necessaryAssetsGeneratedResolve(!0);
+           let UU;
+           try {
+             UU = await (0, DU.n)()
+           } catch (aU) {
+             const UU = (0, bU.d)(aU) ? KU.o.from(aU, KU.l.Load, `the default texture pack's chunk didn't load: ${(0,VU.e)(aU)}`) : aU;
+             return void this.failSetup(UU, "default")
```

#### 1188. `bundles/bloxd.io/main.js` (Changed code · before: `L29946-L29947` → after: `L135221-L135226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R135221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L135221-L135226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L135221-L135226) · [Before (L29946-L29947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29946-L29947)

```diff
-             const aD = DD.map((DD => "string" === typeof DD ? DD : `[[${DD.icon}]]`)).join("");
-             return ED ? aD : (0, yD.Fb)(aD)
+             let aU = "";
+             for (const [EU, cU] of Object.entries(UU)) {
+               const UU = pU[EU];
+               UU ? (0, dU.h)(cU) ? aU += ` ${CSS.escape(UU)}: ${cU}; ` : console.error(`Custom CSS property ${UU} with value ${cU} is not allowed`) : console.error(`Custom CSS property ${EU} is not allowed`)
+             }
+             return aU
```

#### 1189. `bundles/bloxd.io/main.js` (Changed code · before: `L29949-L29975` → after: `L135228-L135646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R135228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L135228-L135646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L135228-L135646) · [Before (L29949-L29975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29949-L29975)

```diff
- 
-           function KD(DD, ED, aD) {
-             const cD = FD[DD];
-             if (!ED) return [""];
-             if (2 !== ED.split(":").length || ED.includes(" ")) return [ED];
-             const mD = DD => {
-                 if (!DD) return {
-                   value: "",
-                   found: !1
-                 };
-                 if (2 !== DD.split(":").length) return {
-                   value: DD,
-                   found: !1
-                 };
-                 const ED = DD.split(":")[0],
-                   aD = DD.split(":")[1];
- ... (11 more removed lines; see GitHub link above)
+           for (const EU of this.customCss.fontFaces) UU += "@font-face {", UU += pU(EU, HU.n), UU += "} ";
+           const aU = Object.entries(this.customCss.classStyles || {});
+           this.pageCssHasClassRules = aU.length > 0;
+           for (const [EU, cU] of aU) UU += `.${CSS.escape(EU)} {`, UU += pU(cU, HU.j), UU += "} ";
+           return UU
+         }
+         toJson() {
+           const UU = this.playerPack();
+           return JSON.parse(JSON.stringify({
+             metaData: UU.metaData,
+             textureOverrides: UU.textureOverrides,
+             skyBoxes: UU.skyBoxOverrides,
+             modelOverrides: UU.modelOverrides,
+             customCss: UU.customCss,
+             animations: UU.animationFiles
+           }))
+ ... (403 more added lines; see GitHub link above)
```

#### 1190. `bundles/bloxd.io/main.js` (Changed code · before: `L29997-L30000` → after: `L135650-L135656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R135650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L135650-L135656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L135650-L135656) · [Before (L29997-L30000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L29997-L30000)

```diff
-                     {
-                       value: ED
-                     } = mD(DD);
-                   yD = yD.replace(`$t(${DD})`, ED)
+                     pU = dU[2];
+                   let aU;
+                   for (; null !== (aU = XU.exec(pU));) {
+                     const pU = aU[1],
+                       EU = aU[2];
+                     HU.customCss.classStyles[UU] || (HU.customCss.classStyles[UU] = {}), HU.customCss.classStyles[UU][pU] = EU
+                   }
```

#### 1191. `bundles/bloxd.io/main.js` (Changed code · before: `L30002` → after: `L135658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R135658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L135658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L135658) · [Before (L30002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30002)

```diff
-                 cD = cD.replace(`{{${DD}}}`, (() => yD))
+                 UU()
```

#### 1192. `bundles/bloxd.io/main.js` (Changed code · before: `L30004-L30020` → after: `L135660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R135660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L135660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L135660) · [Before (L30004-L30020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30004-L30020)

```diff
-               return cD
-             })(DD) : DD))
-           }
- 
-           function HD(DD) {
-             var ED;
-             return (0, uD.L)(DD.translations) && (0, uD.L)(DD.translationFetchInFlightPromise) ? (DD.translationFetchInFlightPromise = fetch(DD.translationsUrl).then((async ED => ED.ok ? ED.json() : (console.error(`Error fetching translations from ${DD.translationsUrl}`), {}))).c … [truncated]
-               DD.translations = ED
-             })), DD.translationFetchInFlightPromise) : null !== (ED = DD.translationFetchInFlightPromise) && void 0 !== ED ? ED : Promise.resolve()
-           }
-           const QD = new Map;
- 
-           function rD(DD) {
-             let ED = QD.get(DD);
-             return ED || (ED = {
-               code: DD
- ... (1 more removed lines; see GitHub link above)
+             }))
```

#### 1193. `bundles/bloxd.io/main.js` (Changed code · before: `L30022-L30028` → after: `L135662-L135955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R135662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L135662-L135955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L135662-L135955) · [Before (L30022-L30028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30022-L30028)

```diff
-           let qD = null;
-           const BD = new Set;
- 
-           function JD() {
-             if (null !== qD) return rD(qD);
-             const DD = ID.g.get().getCurrentLanguageCode();
-             return rD(FD[DD].translations ? DD : ID.e.ENGLISH)
+         const sU = xU(EU),
+           {
+             textureOverrides: DU,
+             modelOverrides: AU,
+             skyBoxes: MU,
+             customCss: VU,
+             animations: bU
+           } = HU;
+         if ([DU, AU, MU, VU.classStyles, null !== bU && void 0 !== bU ? bU : {}].every((UU => 0 === Object.keys(UU).length)) && 0 === VU.fontFaces.length) {
+           if (sU.length > 0) throw new XU.e(sU[0].translationKey, sU[0].params);
+           throw new XU.e("customTexturePack:emptyPack", pU)
+         }
+         return {
+           texturePackJson: HU,
+           warnings: sU
+         }
+ ... (278 more added lines; see GitHub link above)
```

#### 1194. `bundles/bloxd.io/main.js` (Changed code · before: `L30030-L30037` → after: `L135957-L136124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R135957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L135957-L136124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L135957-L136124) · [Before (L30030-L30037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30030-L30037)

```diff
- 
-           function RD(DD) {
-             if (qD === DD) return;
-             qD = DD;
-             const ED = rD(DD);
-             (0, mD.unstable_batchedUpdates)((() => {
-               for (const DD of BD) DD(ED)
-             }))
+           const pU = vU.length;
+           vU.push({
+             name: sU,
+             scale: [-1, 1, 1],
+             children: UU
+           }), nU.push({
+             ...cU,
+             nodes: [pU]
+           })
+         }
+         const MU = (0, HU.h)(aU, EU, {
+           ...hU,
+           nodes: vU,
+           scenes: nU
+         });
+         return null !== (0, cU.c)(MU) ? null : `${UU.slice(0,pU)},${(0,dU.i)(MU)}`
+ ... (152 more added lines; see GitHub link above)
```

#### 1195. `bundles/bloxd.io/main.js` (Changed code · before: `L30040-L30044` → after: `L136130-L136133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136130-L136133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136130-L136133) · [Before (L30040-L30044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30040-L30044)

```diff
-           function XD(DD) {
-             FD[DD].translations ? RD(DD) : VD(DD).then((() => {
-               ID.g.get().getCurrentLanguageCode() === DD && RD(DD)
-             }))
-           }
+       function qU(UU) {
+         var pU;
+         return `${UU.normalized?"normalized ":""}${null!==(pU=EU.g[UU.componentType])&&void 0!==pU?pU:UU.componentType} ${UU.type}`
+       }
```

#### 1196. `bundles/bloxd.io/main.js` (Changed code · before: `L30046-L30055` → after: `L136135-L136233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136135-L136233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136135-L136233) · [Before (L30046-L30055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30046-L30055)

```diff
-           function oD() {
-             const [DD, ED] = (0, cD.useState)(JD);
-             (0, cD.useEffect)((() => (null === qD && (qD = JD().code, (0, ID.j)(XD), XD(ID.g.get().getCurrentLanguageCode())), BD.add(ED), ED(JD()), () => {
-               BD.delete(ED)
-             })), []);
-             return {
-               t: (0, cD.useCallback)(((ED, aD) => GD(DD.code, ED, aD)), [DD.code]),
-               tSegments: (0, cD.useCallback)(((ED, aD) => KD(DD.code, ED, aD)), [DD.code]),
-               selectedLanguage: DD
-             }
+       function lU(UU) {
+         const pU = pU => {
+           var aU;
+           return null !== (aU = UU[pU]) && void 0 !== aU ? aU : -1
+         };
+         return 255 === pU(0) && 216 === pU(1) ? "JPEG" : 82 === pU(0) && 73 === pU(1) && 87 === pU(8) && 69 === pU(9) ? "WebP" : 171 === pU(0) && 75 === pU(1) && 84 === pU(2) && 88 === pU(3) ? "KTX2" : "non-PNG"
+       }
+ 
+       function RU(UU) {
+         return UU.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((pU, aU) => UU[aU] === pU)) && 73 === UU[12] && 72 === UU[13] && 68 === UU[14] && 82 === UU[15]
+       }
+ 
+       function FU(UU) {
+         return /^[aeiou]/i.test(UU) ? `an ${UU}` : `a ${UU}`
+       }
+ 
+ ... (83 more added lines; see GitHub link above)
```

#### 1197. `bundles/bloxd.io/main.js` (Changed code · before: `L30057-L30136` → after: `L136235-L136289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136235-L136289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136235-L136289) · [Before (L30057-L30136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30057-L30136)

```diff
-         }, , , DD => {
-           DD.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
-         }, , , , , (DD, ED, aD) => {
-           aD.r(ED), aD.d(ED, {
-             clientSideServerUrls: () => VD
-           });
-           var cD = aD(1555),
-             mD = aD(130),
-             kD = aD(754),
-             TD = aD(747),
-             vD = aD(734),
-             nD = aD(806),
-             sD = aD(1537),
-             ID = aD(715),
-             uD = aD(44),
-             yD = aD(1546);
- ... (64 more removed lines; see GitHub link above)
+         const cp = new Set,
+           Xp = UU => {
+             var pU;
+             return !cp.has(UU) && (cp.add(UU), (null !== (pU = gU[UU].children) && void 0 !== pU ? pU : []).every(Xp))
+           };
+         for (const EU of null !== (dp = kU[0].nodes) && void 0 !== dp ? dp : []) {
+           var dp;
+           if (!CU(EU, gU.length) || ap.has(EU) || !Xp(EU)) return HU
+         }
+         for (const EU of gU) {
+           if (void 0 !== EU.matrix) return "uses node matrices";
+           if (void 0 !== EU.skin) return "uses skins";
+           if (void 0 !== EU.weights) return "uses morph targets";
+           if (void 0 !== EU.mesh && !CU(EU.mesh, mU.length)) return HU;
+           const UU = [
+             [EU.translation, 3],
+ ... (39 more added lines; see GitHub link above)
```

#### 1198. `bundles/bloxd.io/main.js` (Changed code · before: `L30138-L30158` → after: `L136291-L136305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136291-L136305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136291-L136305) · [Before (L30138-L30158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30138-L30158)

```diff
-           }
-         }, , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => uD
-           });
-           var cD = aD(442),
-             mD = aD(879),
-             kD = aD(707),
-             TD = aD(747),
-             vD = aD(754),
-             nD = aD(130);
-           const sD = !1;
-           var ID = aD(806);
-           const uD = new class {
-             constructor(DD) {
-               this.jy = DD, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
- ... (5 more removed lines; see GitHub link above)
+             if (XU) {
+               if (void 0 === aU.indices) return HU;
+               for (const pU in XU.attributes)
+                 if (nU.has(pU) && void 0 === dU[pU]) return HU;
+               if (void 0 === XU.attributes.POSITION) return HU;
+               const UU = CU(aU.indices, yU.length) ? yU[aU.indices].count : -1;
+               if (0 === UU) return HU;
+               if (-1 === Hp) Hp = XU.bufferView, sp = sU, hp = UU;
+               else {
+                 Dp ??= new Map([
+                   [Hp, [sp, hp]]
+                 ]);
+                 const pU = Dp.get(XU.bufferView);
+                 if (pU && (pU[0] !== sU || pU[1] !== UU)) return HU;
+                 Dp.set(XU.bufferView, null !== pU && void 0 !== pU ? pU : [sU, UU])
```

#### 1199. `bundles/bloxd.io/main.js` (Changed code · before: `L30161-L30164` → after: `L136308-L136313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136308-L136313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136308-L136313) · [Before (L30161-L30164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30161-L30164)

```diff
-             getClientEnvironment() {
-               return sD ? cD.d.LOCAL : this.jy.isPreprod ? cD.d.PREPROD : cD.d.PRODUCTION
-             }
-             getIndexUrl() {
+             let hU = sU;
+             if (void 0 !== aU.indices) {
+               if (!CU(aU.indices, yU.length)) return HU;
+               const UU = yU[aU.indices];
+               if ("SCALAR" !== UU.type) return HU;
+               if (5121 === UU.componentType) return "uses 8-bit indices";
```

#### 1200. `bundles/bloxd.io/main.js` (Changed code · before: `L30166-L30171` → after: `L136315-L136596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136315-L136596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136315-L136596) · [Before (L30166-L30171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30166-L30171)

```diff
-               if (null !== (DD = this.jy.client) && void 0 !== DD && DD.throughDiscordProxy) return `https://${this.discordDomain}/index`;
-               if (nD.b) return "https://bloxd.io";
-               const ED = (0, vD.d)("index");
-               return null !== ED ? ED : (0, nD.h)() ? `http://${(0,TD.q)()}:${nD.g.indexServerPort}` : this.jy.urls.productionIndexUrl()
-             }
-             getS3Url(DD) {
+               if (5123 !== UU.componentType && 5125 !== UU.componentType) return `stores indices as ${null!==(Mp=EU.g[UU.componentType])&&void 0!==Mp?Mp:UU.componentType}`;
+               if (!XU && void 0 === UU.bufferView) return HU;
+               hU = UU.count
+             }
+             if (4 === cU && hU % 3 !== 0) return HU
+           }
+         }
+         let Kp = 0,
+           Vp = 0,
+           bp = 0;
+         for (let EU = 0; EU < gU.length; EU++) {
+           const UU = gU[EU].mesh;
+           if (void 0 !== UU && cp.has(EU))
+             for (const pU of mU[UU].primitives) bp++, Kp += yU[pU.attributes.POSITION].count, void 0 !== pU.indices && (Vp += yU[pU.indices].count)
+         }
+         const Cp = null !== (GU = null !== (SU = bU(Kp, cU.vertices, "vertices")) && void 0 !== SU ? SU : bU(Vp, cU.indices, "indices")) && void 0 !== GU ? GU : bU(bp, cU.primitives, "primitives");
+ ... (266 more added lines; see GitHub link above)
```

#### 1201. `bundles/bloxd.io/main.js` (Changed code · before: `L30173-L30191` → after: `L136598-L136601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136598-L136601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136598-L136601) · [Before (L30173-L30191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30173-L30191)

```diff
-               return null !== (ED = this.jy.client) && void 0 !== ED && ED.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (sD || null !== (0, vD.c)()) && kD.d.useLocalDatabase ? `${DD}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
-             }
-             getDiscordClientId() {
-               if (sD) {
-                 const DD = "REACT_APP_SECRET_DEV_DISCORD_CLIENT_ID",
-                   ED = {
-                     NODE_ENV: "production",
-                     PUBLIC_URL: "",
-                     WDS_SOCKET_HOST: void 0,
-                     WDS_SOCKET_PATH: void 0,
-                     WDS_SOCKET_PORT: void 0,
-                     FAST_REFRESH: !0,
-                     REACT_APP_DEV_URLS: "false"
-                   } [DD];
-                 if (ED) {
-                   if (null !== ED.match(/^\d{19}$/)) return ED;
- ... (3 more removed lines; see GitHub link above)
+               pU[XU(dU, sU, hU)] = {
+                 ...Object.fromEntries(UU),
+                 model: "door",
+                 blockModel: (EU = null !== (aU = HU.blockModel) && void 0 !== aU ? aU : dU, `${EU}${cU}`)
```

#### 1202. `bundles/bloxd.io/main.js` (Changed code · before: `L30207-L30225` → after: `L136656-L136681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136656-L136681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136656-L136681) · [Before (L30207-L30225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30207-L30225)

```diff
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             C: () => TD,
-             F: () => vD,
-             d: () => ID,
-             g: () => kD,
-             j: () => sD,
-             n: () => mD,
-             r: () => nD,
-             u: () => uD,
-             y: () => yD
-           });
-           const cD = new WeakMap;
- 
-           function mD(DD, ED) {
-             DD.signal.aborted || cD.set(DD.signal, ED), DD.abort(ED)
- ... (3 more removed lines; see GitHub link above)
+         }
+         const pU = document.createElement("canvas");
+         return pU.width = UU.width, pU.height = UU.height, pU.getContext("2d").drawImage(UU, 0, 0), new Promise(((UU, aU) => {
+           pU.toBlob((pU => {
+             pU ? UU(pU) : aU(new Error("the canvas couldn't encode a PNG"))
+           }), "image/png")
+         }))
+       }
+ 
+       function sU(UU) {
+         const pU = (0, EU.l)(UU);
+         try {
+           return pU ? (0, EU.d)(pU.base64) : new Uint8Array
+         } catch {
+           return new Uint8Array
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 1203. `bundles/bloxd.io/main.js` (Changed code · before: `L30227-L30311` → after: `L136683-L136775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136683-L136775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136683-L136775) · [Before (L30227-L30311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30227-L30311)

```diff
-             const aD = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.reason) && void 0 !== ED ? ED : DD && cD.get(DD);
-             if (void 0 !== aD && null !== aD) return aD;
-             const mD = new DOMException("signal is aborted without reason", "AbortError");
-             return null !== DD && void 0 !== DD && DD.aborted && cD.set(DD, mD), mD
-           }
- 
-           function TD(DD) {
-             if (null !== DD && void 0 !== DD && DD.aborted) throw kD(DD)
-           }
- 
-           function vD(DD) {
-             if ("function" === typeof AbortSignal.timeout) return AbortSignal.timeout(DD);
-             const ED = new AbortController;
-             return setTimeout((() => {
-               mD(ED, new DOMException("signal timed out", "TimeoutError"))
-             }), DD), ED.signal
- ... (69 more removed lines; see GitHub link above)
+             null === (EU = pU.close) || void 0 === EU || EU.call(pU)
+           }
+         } catch {
+           return pU
+         } finally {
+           null !== aU && URL.revokeObjectURL(aU)
+         }
+       }
+     }, , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         c: () => HU,
+         e: () => hU,
+         f: () => DU,
+         j: () => AU,
+         k: () => vU,
+         l: () => nU
+ ... (77 more added lines; see GitHub link above)
```

#### 1204. `bundles/bloxd.io/main.js` (Changed code · before: `L30313-L30371` → after: `L136777-L137683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R136777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L136777-L137683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L136777-L137683) · [Before (L30313-L30371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30313-L30371)

```diff
-               return await Promise.race([DD, cD])
-             } finally {
-               clearTimeout(aD)
-             }
-           }
-         }, , , , , , , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             c: () => mD
-           });
-           class cD {
-             constructor() {}
-           }
-           class mD extends cD {
-             static value(DD) {
-               return new kD(DD)
-             }
- ... (43 more removed lines; see GitHub link above)
+               return await HU.generateOptional()
+             } catch (hU) {
+               return console.log(`Texture pack average colours left grey: ${(0,cU.e)(hU)}`), null
+             }
+           }
+         }
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => dU.f,
+         f: () => sU,
+         g: () => HU
+       });
+       var EU = aU(2526),
+         cU = aU(6545),
+         XU = aU(43),
+ ... (891 more added lines; see GitHub link above)
```

#### 1205. `bundles/bloxd.io/main.js` (Changed code · before: `L30373-L30384` → after: `L137685-L137761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R137685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L137685-L137761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L137685-L137761) · [Before (L30373-L30384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30373-L30384)

```diff
-           class vD extends cD {
-             constructor(DD, ED, aD) {
-               super(), this.message = DD, this.code = ED, this.debugResult = aD
-             }
-             isError() {
-               return !0
-             }
-             hasValue() {
-               return !1
-             }
-             asError() {
-               return this
+           XU.current = hU;
+           const DU = new ResizeObserver(hU);
+           DU.observe(UU);
+           const vU = (0, sU.k)(hU);
+           return () => {
+             XU.current = null, DU.disconnect(), vU(), dU()
+           }
+         }), [aU, UU, pU]), (0, EU.useCallback)((() => {
+           var UU;
+           null === (UU = XU.current) || void 0 === UU || UU.call(XU)
+         }), [])
+       }
+ 
+       function PU(UU, pU, aU) {
+         let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CU;
+         FU(UU, (0, EU.useCallback)((UU => {
+ ... (61 more added lines; see GitHub link above)
```

#### 1206. `bundles/bloxd.io/main.js` (Changed code · before: `L30386-L30387` → after: `L137763-L137946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R137763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L137763-L137946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L137763-L137946) · [Before (L30386-L30387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30386-L30387)

```diff
-             getValue() {
-               throw new Error("Result is an error")
+           })
+         }));
+ 
+       function hU(UU) {
+         return UU ? {
+           visibility: "visible",
+           opacity: 1
+         } : {
+           position: "absolute",
+           visibility: "hidden",
+           opacity: 0,
+           pointerEvents: "none"
+         }
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (168 more added lines; see GitHub link above)
```

#### 1207. `bundles/bloxd.io/main.js` (Changed code · before: `L30389-L30390` → after: `L137948-L137953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R137948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L137948-L137953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L137948-L137953) · [Before (L30389-L30390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30389-L30390)

```diff
-             forward() {
-               return new vD(this.message, this.code, this.debugResult)
+           } else {
+             let pU = requestAnimationFrame((() => {
+               pU = requestAnimationFrame(UU)
+             }));
+             this.stop = () => {
+               cancelAnimationFrame(pU)
```

#### 1208. `bundles/bloxd.io/main.js` (Changed code · before: `L30393-L30420` → after: `L137956-L138007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R137956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L137956-L138007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L137956-L138007) · [Before (L30393-L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30393-L30420)

```diff
-         }, , , , (DD, ED, aD) => {
-           aD.d(ED, {
-             e: () => nD,
-             g: () => yD,
-             j: () => SD
-           });
-           var cD = aD(35),
-             mD = aD.n(cD),
-             kD = aD(44),
-             TD = aD(433),
-             vD = aD(1564);
-           let nD = function(DD) {
-             return DD.ARABIC = "ar", DD.GERMAN = "de", DD.ENGLISH = "en", DD.SPANISH = "es", DD.FRENCH = "fr", DD.HINDI = "hi", DD.INDONESIAN = "id", DD.ITALIAN = "it", DD.JAPANESE = "ja", DD.DUTCH = "nl", DD.PORTUGUESE = "pt", DD.PORTUGUESE_BRAZILIAN = "pt-BR", DD.RUSSIAN = "ru" … [truncated]
-           }({});
-           const sD = new(mD()),
-             ID = "i18nextLng";
- ... (12 more removed lines; see GitHub link above)
+         }
+         cancel() {
+           var UU;
+           null === (UU = this.stop) || void 0 === UU || UU.call(this), this.stop = void 0
+         }
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => dU,
+         e: () => XU,
+         i: () => DU,
+         m: () => hU,
+         p: () => EU,
+         r: () => sU,
+         t: () => HU,
+         u: () => cU
+ ... (36 more added lines; see GitHub link above)
```

#### 1209. `bundles/bloxd.io/main.js` (Changed code · before: `L30422-L30426` → after: `L138009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138009) · [Before (L30422-L30426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30422-L30426)

```diff
-               const cD = null !== (DD = this.getBestLanguageCodeFromCandidates(ED)) && void 0 !== DD ? DD : nD.ENGLISH;
-               this.setCurrentLanguageCode(cD)
-             }
-             static get() {
-               return null === uD && (uD = new yD), uD
+               "saOEVR" in aU && cU(), pU[UU[2]]++
```

#### 1210. `bundles/bloxd.io/main.js` (Changed code · before: `L30428-L30448` → after: `L138011-L138023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138011-L138023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138011-L138023) · [Before (L30428-L30448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30428-L30448)

```diff
-             setCurrentLanguage(DD) {
-               const ED = this.getBestLanguageCodeFromCandidates([DD]);
-               null !== ED ? this.setCurrentLanguageCode(ED) : console.error(`Failed set language: could not infer language from "${DD}"`)
-             }
-             setCurrentLanguageCode(DD) {
-               DD !== this.currentLanguageCode && (this.currentLanguageCode = DD, kD.h.setItem(ID, DD), "undefined" !== typeof document && (document.documentElement.lang = DD), sD.emit("languageCodeUpdated", DD))
-             }
-             getCurrentLanguageCode() {
-               return this.currentLanguageCode
-             }
-             getBestLanguageCodeFromCandidates(DD) {
-               const ED = Object.values(nD);
-               for (const aD of DD) {
-                 for (const cD of ED)
-                   if (cD === aD) return cD;
-                 const DD = aD.split("-")[0];
- ... (5 more removed lines; see GitHub link above)
+             return pU[UU[2]] > EU ? pU[UU[2]] : -UU[2]
+           },
+           bU = (...pU) => {
+             for (FU(pU[UU[0]] = UU[4], pU[-UU[50]] = pU[UU[3]] - UU[2]); pU[-UU[50]] >= pU[UU[2]] && "@" !== pU[UU[1]][pU[-UU[50]]];) pU[-UU[50]]--;
+             if (pU[-UU[50]] < pU[UU[2]] || !KU(pU[UU[1]], pU[-UU[50]], nU)) {
+               function XU(...pU) {
+                 FU(pU[UU[0]] = UU[1], pU[-UU[55]] = function(...pU) {
+                   if (FU(pU[UU[0]] = UU[2], pU[UU[12]] = pU[UU[1]].length), pU[UU[12]] < UU[3]) return UU[1];
+                   if (FU(pU[UU[3]] = Math.max(...pU[UU[1]]), pU[UU[4]] = Math.min(...pU[UU[1]])), pU[UU[3]] === pU[UU[4]]) return UU[1];
+                   for (FU(pU[UU[9]] = Array(pU[UU[12]] - UU[2]).fill(Number.MAX_SAFE_INTEGER), pU[UU[20]] = Array(pU[UU[12]] - UU[2]).fill(Number.MIN_SAFE_INTEGER), pU[UU[18]] = Math.ceil((pU[UU[3]] - pU[UU[4]]) / (pU[UU[12]] - UU[2])), pU[UU[38]] = UU[1]), pU[-UU[51]] = UU[1]; p … [truncated]
+                   for (FU(pU[UU[53]] = Number.MIN_SAFE_INTEGER, pU[-UU[54]] = pU[UU[4]]), pU[UU[52]] = UU[1]; pU[UU[52]] < pU[UU[12]] - UU[2]; pU[UU[52]]++) pU[UU[9]][pU[UU[52]]] === Number.MAX_SAFE_INTEGER && pU[UU[20]][pU[UU[52]]] === Number.MIN_SAFE_INTEGER || FU(pU[UU[53]] =  … [truncated]
+                   return pU[UU[53]] = Math.max(pU[UU[53]], pU[UU[3]] - pU[-UU[54]]), pU[UU[53]]
+                 }, console.log(pU[-UU[55]]))
```

#### 1211. `bundles/bloxd.io/main.js` (Changed code · before: `L30450` → after: `L138025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138025) · [Before (L30450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30450)

```diff
-               return null
+               return "im4nzV" + UU[193] in aU && XU(), UU[73]
```

#### 1212. `bundles/bloxd.io/main.js` (Changed code · before: `L30452` → after: `L138027-L138037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138027-L138037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138027-L138037) · [Before (L30452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30452)

```diff
-           }
+             pU[-UU[50]] += nU[UU[0]];
+             const EU = pU[-UU[50]];
+             for (; pU[-UU[50]] < pU[UU[3]] && pU[UU[1]][pU[-UU[50]]] !== UU[56];) {
+               const dU = pU[UU[1]][pU[-UU[50]]];
+               if (!(dU >= UU[57] && dU <= UU[58] || dU >= UU[12] && dU <= UU[18] || "-" === dU)) {
+                 function HU() {
+                   ! function(...pU) {
+                     function aU(...pU) {
+                       for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = [], pU[UU[3]] = UU[1], pU[UU[15]] = pU[UU[1]].length, pU[UU[47]] = UU[59], pU[UU[25]] = UU[59]); pU[UU[3]] < pU[UU[15]];) FU(pU[UU[47]] = pU[UU[1]].charCodeAt(pU[UU[3]]++), pU[UU[47]] >= UU[60] && pU[UU[47]] <= UU[61]  … [truncated]
+                       return pU[UU[12]]
+                     }
```

#### 1213. `bundles/bloxd.io/main.js` (Changed code · before: `L30454-L30460` → after: `L138039-L138042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138039-L138042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138039-L138042) · [Before (L30454-L30460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30454-L30460)

```diff
-           function SD(DD) {
-             return sD.on("languageCodeUpdated", DD), () => {
-               sD.off("languageCodeUpdated", DD)
-             }
-           }
-           var CD, FD, jD, VD, eD, bD, WD, wD, MD;
-           const AD = [1, 186, 0, 8, 3, 18, 7, "e", 106, "d", 255, "length", 2, "f", "c", 226, "undefined", void 0, 147, 16, 63, 6, "fromCodePoint", 12, "push", 112, 42, "b", 198, 35, "a", 9, "g", 91, 188, 8191, 88, 13, 14, 4, 60, 195, 73, 244, 189, 5, 34, 205, 148, 240, 64, !1, ! … [truncated]
+                     function EU(...aU) {
+                       for (FU(aU[UU[0]] = UU[2], aU[UU[2]] = aU[UU[1]].length, aU[UU[23]] = -UU[2], aU[UU[15]] = UU[59], aU[UU[9]] = ""); ++aU[UU[23]] < aU[UU[2]];) aU[UU[15]] = aU[UU[1]][aU[UU[23]]], aU[UU[15]] > UU[43] && FU(aU[UU[15]] -= UU[63], aU[UU[9]] += pU[UU[12]](aU[UU[1 … [truncated]
+                       return aU[UU[9]]
+                     }
```

#### 1214. `bundles/bloxd.io/main.js` (Changed code · before: `L30462-L30464` → after: `L138044-L138046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138044-L138046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138044-L138046) · [Before (L30462-L30464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30462-L30464)

```diff
-           function PD(...DD) {
-             return DD[AD[11]] = AD[0], typeof VD !== AD[16] && VD ? (new VD).decode(new eD(DD[AD[2]])) : typeof bD !== AD[16] && bD ? bD.from(DD[AD[2]]).toString("utf-8") : MD(DD[AD[2]])
-           }
+                     function cU(...pU) {
+                       if (pU[UU[0]] = UU[2], pU[UU[1]] >= UU[60] && pU[UU[1]] <= UU[64]) throw Error("Lone surrogate U+" + pU[UU[1]].toString(UU[7]).toUpperCase() + " is not a scalar value")
+                     }
```

#### 1215. `bundles/bloxd.io/main.js` (Changed code · before: `L30466-L30504` → after: `L138048-L138050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138048-L138050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138048-L138050) · [Before (L30466-L30504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30466-L30504)

```diff
-           function ND() {}
-           if (GD(CD = {}, FD = ['X~_W3ebY1Gcq5/"9&13Z$}T(jP]R#0*s]6;m.', "NN)Z8,I4TX]]b0<H41f", "DtwaL?s;@P,(7GHOmJeCbKD>f&!k$L", "HSt3sK;q@ZDpTeG_GN0V:&obzY?<fpp;of", "DsTVUKydfGZ=_F_b!eqgVx,7PGn]Z,(sy6qx_M]CV3O", "#CIaI<i(vd@j.rIbejhzC?ZfjTBVaBVk8~M}.", "xC2|rxDTzGXBBXY^#4w}X,C … [truncated]
-               GD(DD[AD[11]] = AD[2], DD[AD[14]] = [function() {
-                 return globalThis
-               }, function() {
-                 return global
-               }, function() {
-                 return window
-               }, function() {
-                 return new Function("return this")()
-               }], DD[AD[0]] = AD[17], DD[AD[12]] = []);
-               try {
-                 GD(DD[AD[0]] = Object, DD[AD[12]][AD[24]]("".__proto__.constructor.name))
-               } catch (FD) {}
-               DD: for (DD[AD[13]] = AD[2]; DD[AD[13]] < DD[AD[14]][AD[11]]; DD[AD[13]]++) try {
-                 for (DD[AD[0]] = DD[AD[14]][DD[AD[13]]](), DD[-AD[15]] = AD[2]; DD[-AD[15]] < DD[AD[12]][AD[11]]; DD[-AD[15]]++)
- ... (23 more removed lines; see GitHub link above)
+                     function XU(...aU) {
+                       return aU[UU[0]] = UU[3], pU[UU[12]](aU[UU[1]] >> aU[UU[2]] & UU[29] | UU[30])
+                     }
```

#### 1216. `bundles/bloxd.io/main.js` (Changed code · before: `L30506-L30508` → after: `L138052-L138054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138052-L138054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138052-L138054) · [Before (L30506-L30508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30506-L30508)

```diff
-             function KD(...DD) {
-               return DD[AD[11]] = AD[0], typeof CD[DD[AD[2]]] === AD[16] ? CD[DD[AD[2]]] = tD(FD[DD[AD[2]]]) : CD[DD[AD[2]]]
-             }
+                     function dU(...aU) {
+                       return aU[UU[0]] = UU[2], (4294967168 & aU[UU[1]]) == UU[1] ? pU[UU[12]](aU[UU[1]]) : (aU[UU[16]] = "", (4294965248 & aU[UU[1]]) == UU[1] ? aU[UU[16]] = pU[UU[12]](aU[UU[1]] >> UU[21] & UU[65] | UU[19]) : (4294901760 & aU[UU[1]]) == UU[1] ? FU(cU(aU[UU[1]]), … [truncated]
+                     }
```

#### 1217. `bundles/bloxd.io/main.js` (Changed code · before: `L30510-L30551` → after: `L138056-L138059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138056-L138059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138056-L138059) · [Before (L30510-L30551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30510-L30551)

```diff
-             function HD(...DD) {
-               GD(DD[AD[11]] = AD[2], DD[-AD[53]] = function(...ED) {
-                 return GD(ED[AD[11]] = AD[0], ED[-AD[40]] = []), (ED[AD[2]] === AD[0] || ED[AD[2]] >= AD[39]) && DD[AD[0]](ED[-AD[40]], [], ED[AD[2]], AD[2]), ED[-AD[40]]
-               }, DD[AD[0]] = function(...ED) {
-                 for (ED[AD[11]] = AD[39], ED[AD[30]] = ED[AD[4]]; ED[AD[30]] < ED[AD[12]]; ED[AD[30]]++) {
-                   if (ED[AD[0]].length !== ED[AD[30]]) return;
-                   for (ED[-AD[46]] = AD[2]; ED[-AD[46]] < ED[AD[12]]; ED[-AD[46]]++) DD[AD[12]](ED[AD[0]], [ED[AD[30]], ED[-AD[46]]]) && (GD(ED[AD[0]].push([ED[AD[30]], ED[-AD[46]]]), DD[AD[0]](ED[AD[2]], ED[AD[0]], ED[AD[12]], ED[AD[30]] + AD[0])), ED[AD[0]].length === ED[AD[12] … [truncated]
-                 }
-               }, DD[AD[47]] = function(...DD) {
-                 for (GD(DD[AD[11]] = AD[0], DD[AD[49]] = [], DD[AD[48]] = DD[AD[2]].length), DD[AD[4]] = AD[2]; DD[AD[4]] < DD[AD[48]]; DD[AD[4]]++)
-                   for (DD[AD[49]][DD[AD[4]]] = "", DD[AD[9]] = AD[2]; DD[AD[9]] < DD[AD[48]]; DD[AD[9]]++) DD[AD[49]][DD[AD[4]]] += DD[AD[2]][DD[AD[4]]][AD[0]] === DD[AD[9]] ? "Q" : ".";
-                 return DD[AD[49]]
-               }, DD[AD[12]] = function(...DD) {
-                 for (GD(DD[AD[11]] = AD[12], DD[AD[12]] = DD[AD[2]].length), DD[AD[50]] = AD[2]; DD[AD[50]] < DD[AD[12]]; DD[AD[50]]++) {
-                   if (DD[AD[2]][DD[AD[50]]][AD[2]] === DD[AD[0]][AD[2]] || DD[AD[2]][DD[AD[50]]][AD[0]] === DD[AD[0]][AD[0]]) return AD[51];
-                   if (Math.abs((DD[AD[2]][DD[AD[50]]][AD[2]] - DD[AD[0]][AD[2]]) / (DD[AD[2]][DD[AD[50]]][AD[0]] - DD[AD[0]][AD[0]])) === AD[0]) return AD[51]
- ... (26 more removed lines; see GitHub link above)
+                     function HU(...aU) {
+                       if (aU[UU[0]] = UU[1], pU[UU[23]] >= pU[UU[4]]) throw Error(UU[72]);
+                       if (FU(aU[UU[12]] = pU[UU[47]][pU[UU[23]]] & UU[32], pU[UU[23]]++), (aU[UU[12]] & UU[19]) == UU[30]) return aU[UU[12]] & UU[29];
+                       throw Error(UU[75])
```

#### 1218. `bundles/bloxd.io/main.js` (Changed code · before: `L30569` → after: `L138131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138131) · [Before (L30569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30569)

```diff
-                   return ED[AD[11]] = AD[0], typeof CD[ED[AD[2]]] === AD[16] ? CD[ED[AD[2]]] = DD(FD[ED[AD[2]]]) : CD[ED[AD[2]]]
+                   pU[UU[0]] = UU[1]
```

#### 1219. `bundles/bloxd.io/main.js` (Changed code · before: `L30572-L30573` → after: `L138139-L138167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138139-L138167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138139-L138167) · [Before (L30572-L30573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30572-L30573)

```diff
-                 function aD(...DD) {
-                   DD[AD[11]] = AD[2]
+                     function EU(...pU) {
+                       switch (pU[UU[0]] = UU[2], ((pU[UU[1]] & UU[87]) !== UU[1]) * UU[2] + (pU[UU[1]] < UU[1]) * UU[3]) {
+                         case UU[1]:
+                           return [pU[UU[1]] % UU[87], Math.trunc(pU[UU[1]] / UU[88])];
+                         case UU[2]:
+                           return [pU[UU[1]] % UU[87] - UU[87], Math.trunc(pU[UU[1]] / UU[88]) + UU[2]];
+                         case UU[3]:
+                           return [((pU[UU[1]] + UU[87]) % UU[87] + UU[87]) % UU[87], Math.round(pU[UU[1]] / UU[88])];
+                         case UU[4]:
+                           return [pU[UU[1]] % UU[87], Math.trunc(pU[UU[1]] / UU[88])]
+                       }
+                     }
+                     pU[UU[0]] = UU[1], FU(pU[UU[89]] = aU([UU[3], UU[9]]), pU[UU[39]] = aU([UU[2], UU[3]]), pU[UU[9]] = pU[UU[89]] + pU[UU[39]], pU[UU[25]] = pU[UU[9]] - pU[UU[39]], pU[-UU[90]] = pU[UU[25]] * UU[3], pU[UU[91]] = pU[-UU[90]] / UU[3], console.log(EU(pU[UU[9]])), co … [truncated]
+                   }
+                   "Nf09syO" in aU && dU();
+                   for (let HU = UU[1]; HU < AU[UU[0]]; HU++)
+ ... (13 more added lines; see GitHub link above)
```

#### 1220. `bundles/bloxd.io/main.js` (Changed code · before: `L30575` → after: `L138169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138169) · [Before (L30575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30575)

```diff
-                 ED(AD[33]) in ND && aD(), (0, vD.i)()
+                 pU[UU[23]] = EU + UU[2]
```

#### 1221. `bundles/bloxd.io/main.js` (Changed code · before: `L30579` → after: `L138172-L138177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138172-L138177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138172-L138177) · [Before (L30579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30579)

```diff
-           }
+             return rU
+           };
+         let qU = UU[46];
+         const lU = (...EU) => (EU[UU[0]] = UU[3], "VgevT03" in aU && function(...aU) {
+             FU(aU[UU[0]] = UU[1], aU[UU[26]] = function() {
+               var aU, EU, cU = UU[1];
```

#### 1222. `bundles/bloxd.io/main.js` (Changed code · before: `L30581-L30592` → after: `L138179-L138181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138179-L138181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138179-L138181) · [Before (L30581-L30592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30581-L30592)

```diff
-           function GD() {
-             GD = function() {}
-           }
-         }, , , , , (DD, ED, aD) => {
-           let cD, mD, kD;
-           aD.d(ED, {
-             c: () => kD,
-             f: () => cD,
-             i: () => mD
-           }), (() => {
-             var DD, ED, aD, TD, vD, nD, sD, ID, uD;
-             const yD = [1, 2, 0, 8, 3, 9, 44, 81, "f", "d", 255, "length", 239, 39, "a", "e", "undefined", void 0, 186, 31, 77, 63, 6, "fromCodePoint", 7, 12, "push", 133, 64, !1, 152, 91, 8191, 88, 13, 14, null, "c", 10, "g", 190, 53, 4, "b", 25, 65, 55, 70, 5, 234, 18, "v2", "h … [truncated]
+               function XU(...pU) {
+                 return pU[UU[0]] = UU[2], vU(hU(MU(pU[UU[1]])))
+               }
```

#### 1223. `bundles/bloxd.io/main.js` (Changed code · before: `L30594-L30607` → after: `L138183-L138193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138183-L138193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138183-L138193) · [Before (L30594-L30607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30594-L30607)

```diff
-             function SD(aD) {
-               return typeof DD[aD] === yD[16] ? DD[aD] = function(...DD) {
-                 for (eD(DD[yD[11]] = yD[0], DD[yD[0]] = 'fJPAOniIeQLqTuZSG~6d8b|pYBmHE;yR!:@cUzCl]W^M_NkDX)Kah<{r4$(FV?vt}g%j7o/x9w[#0,>21`".+*3&5=s', DD[yD[1]] = "" + (DD[yD[2]] || ""), DD[yD[4]] = DD[yD[1]].length, DD[yD[9]] = [], DD[yD[7]] = yD[2], DD[yD[8]] = yD[2], DD[-yD[6] … [truncated]
-                   if (DD[yD[5]] = DD[yD[0]].indexOf(DD[yD[1]][DD[yD[3]]]), DD[yD[5]] !== -yD[0])
-                     if (DD[-yD[6]] < yD[2]) DD[-yD[6]] = DD[yD[5]];
-                     else {
-                       eD(DD[-yD[6]] += DD[yD[5]] * yD[31], DD[yD[7]] |= DD[-yD[6]] << DD[yD[8]], DD[yD[8]] += (DD[-yD[6]] & yD[32]) > yD[33] ? yD[34] : yD[35]);
-                       do {
-                         eD(DD[yD[9]].push(DD[yD[7]] & yD[10]), DD[yD[7]] >>= yD[3], DD[yD[8]] -= yD[3])
-                       } while (DD[yD[8]] > yD[24]);
-                       DD[-yD[6]] = -yD[0]
-                     } return DD[-yD[6]] > -yD[0] && DD[yD[9]].push((DD[yD[7]] | DD[-yD[6]] << DD[yD[8]]) & yD[10]), CD(DD[yD[9]])
-               }(ED[aD]) : DD[aD]
-             }
+               function dU(...pU) {
+                 return pU[UU[0]] = UU[3], vU(DU(MU(pU[UU[1]]), MU(pU[UU[2]])))
+               }
+ 
+               function HU(...pU) {
+                 return pU[UU[0]] = UU[3], AU(DU(MU(pU[UU[1]]), MU(pU[UU[2]])))
+               }
+ 
+               function sU(...pU) {
+                 return pU[UU[0]] = UU[4], nU(DU(MU(pU[UU[1]]), MU(pU[UU[2]])), pU[UU[3]])
+               }
```

#### 1224. `bundles/bloxd.io/main.js` (Changed code · before: `L30610` → after: `L138313-L138337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138313-L138337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138313-L138337) · [Before (L30610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30610)

```diff
-               return DD[yD[11]] = yD[0], typeof TD !== yD[16] && TD ? (new TD).decode(new vD(DD[yD[2]])) : typeof nD !== yD[16] && nD ? nD.from(DD[yD[2]]).toString("utf-8") : uD(DD[yD[2]])
+               FU(pU[UU[0]] = UU[1], pU[UU[7]] = function(...aU) {
+                 return aU[UU[0]] = UU[3], pU[UU[23]]({}, aU[UU[1]], aU[UU[2]])
+               }, pU[UU[23]] = function(...aU) {
+                 if (FU(aU[UU[0]] = UU[4], aU[UU[4]] = {}), aU[UU[1]][aU[UU[2]] + aU[UU[3]]] !== UU[59]) return aU[UU[1]][aU[UU[2]] + aU[UU[3]]];
+                 if (aU[UU[2]] === aU[UU[3]]) return UU[81];
+                 for (aU[UU[23]] = UU[1]; aU[UU[23]] < aU[UU[2]].length; aU[UU[23]]++) aU[UU[4]][aU[UU[2]][aU[UU[23]]]] === UU[59] && (aU[UU[4]][aU[UU[2]][aU[UU[23]]]] = UU[1]), aU[UU[4]][aU[UU[3]][aU[UU[23]]]] === UU[59] && (aU[UU[4]][aU[UU[3]][aU[UU[23]]]] = UU[1]), FU(aU[UU[4]] … [truncated]
+                 for (aU[UU[15]] in aU[UU[4]])
+                   if (aU[UU[4]][aU[UU[15]]] !== UU[1]) return aU[UU[1]][aU[UU[2]] + aU[UU[3]]] = UU[73], UU[73];
+                 for (aU[UU[47]] = UU[2]; aU[UU[47]] < aU[UU[2]].length; aU[UU[47]]++)
+                   if (pU[UU[23]](aU[UU[1]], aU[UU[2]].substr(UU[1], aU[UU[47]]), aU[UU[3]].substr(UU[1], aU[UU[47]])) && pU[UU[23]](aU[UU[1]], aU[UU[2]].substr(aU[UU[47]]), aU[UU[3]].substr(aU[UU[47]])) || pU[UU[23]](aU[UU[1]], aU[UU[2]].substr(UU[1], aU[UU[47]]), aU[UU[3]].subst … [truncated]
+                 return aU[UU[1]][aU[UU[2]] + aU[UU[3]]] = UU[73], UU[73]
+               }, console.log(pU[UU[7]]))
+             }
+             return "tzIo6D" in aU && DU(), vU
+           }
+           FU(vU = UU[73], EU[UU[23]] = UU[46]);
+ ... (9 more added lines; see GitHub link above)
```

#### 1225. `bundles/bloxd.io/main.js` (Changed code · before: `L30613-L30637` → after: `L138346-L138355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138346-L138355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138346-L138355) · [Before (L30613-L30637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30613-L30637)

```diff
-             function FD() {}
-             eD(DD = {}, ED = ['U;.nywtud}5|vzfMSiTL[CNcOQX)EF"]O{Y)c*f', ",Zkhy>*;<d+q&C5EyTA,v+h(GSdywVlBT]yReKFp0ej!U.xz.aX)%k5TouD~J", "u7f:/oLh>4H9Wu;^lpj<6K*;i}v/nnl6Rks;~UFt%VcApm6li$Y#?X3YA}m", "{XfQ3*}(kq!0Z`qm", "Acv0ZK]6fQ$Iso(U1ArwE*e3,FlEXA9RU$#na/BDgQB", "y{S>``@1}6D … [truncated]
-               eD(DD[yD[11]] = yD[2], DD[yD[14]] = [function() {
-                 return globalThis
-               }, function() {
-                 return global
-               }, function() {
-                 return window
-               }, function() {
-                 return new Function("return this")()
-               }], DD[yD[0]] = yD[17], DD[yD[12]] = []);
-               try {
-                 eD(DD[yD[0]] = Object, DD[yD[12]][yD[26]]("".__proto__.constructor.name))
-               } catch (ED) {}
-               DD: for (DD[yD[13]] = yD[2]; DD[yD[13]] < DD[yD[14]][yD[11]]; DD[yD[13]]++) try {
-                 for (DD[yD[0]] = DD[yD[14]][DD[yD[13]]](), DD[yD[15]] = yD[2]; DD[yD[15]] < DD[yD[12]][yD[11]]; DD[yD[15]]++)
- ... (9 more removed lines; see GitHub link above)
+               function EU(...pU) {
+                 switch (pU[UU[0]] = UU[2], ((pU[UU[1]] & UU[87]) !== UU[1]) * UU[2] + (pU[UU[1]] < UU[1]) * UU[3]) {
+                   case UU[1]:
+                     return [pU[UU[1]] % UU[87], Math.trunc(pU[UU[1]] / UU[88])];
+                   case UU[2]:
+                     return [pU[UU[1]] % UU[87] - UU[87], Math.trunc(pU[UU[1]] / UU[88]) + UU[2]];
+                   case UU[3]:
+                     return [((pU[UU[1]] + UU[87]) % UU[87] + UU[87]) % UU[87], Math.round(pU[UU[1]] / UU[88])];
+                   case UU[4]:
+                     return [pU[UU[1]] % UU[87], Math.trunc(pU[UU[1]] / UU[88])]
```

#### 1226. `bundles/bloxd.io/main.js` (Changed code · before: `L30639-L30687` → after: `L138357-L138371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138357-L138371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138357-L138371) · [Before (L30639-L30687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30639-L30687)

```diff
-             }()), SD(110) in FD && function(...DD) {
-               eD(DD[yD[11]] = yD[2], DD[yD[30]] = function(...ED) {
-                 return eD(ED[yD[11]] = yD[4], ED[yD[14]] = {}), ED[yD[1]].length !== ED[yD[2]].length + ED[yD[0]].length ? yD[29] : DD[yD[28]](ED[yD[2]], ED[yD[0]], ED[yD[1]], yD[2], yD[2], yD[2], ED[yD[14]])
-               }, DD[yD[28]] = function(ED, aD, cD, mD, kD, TD, vD) {
-                 var nD = yD[29];
-                 return TD >= cD.length ? yD[80] : vD["" + mD + kD + TD] !== yD[17] ? vD["" + mD + kD + TD] : (cD[TD] === ED[mD] && cD[TD] === aD[kD] ? nD = DD[yD[28]](ED, aD, cD, mD + yD[0], kD, TD + yD[0], vD) || DD[yD[28]](ED, aD, cD, mD, kD + yD[0], TD + yD[0], vD) : cD[TD] == … [truncated]
-               }, console.log(DD[yD[30]]))
-             }();
-             let jD = yD[51];
-             cD = (...aD) => (aD[yD[11]] = yD[2], function(...aD) {
-               return aD[yD[11]] = yD[0], typeof DD[aD[yD[2]]] === yD[16] ? DD[aD[yD[2]]] = function(...DD) {
-                 for (eD(DD[yD[11]] = yD[0], DD[yD[14]] = '0YoVAPLTx_Kh{CGc1*b%6z~(@7=n,fm3wFM!|DlB25]9EyNpZi>He?#k&.q})^IXr/v:UuOsJ`$t4SQWR[a"d8<j+;g', DD[yD[1]] = "" + (DD[yD[2]] || ""), DD[yD[37]] = DD[yD[1]].length, DD[yD[42]] = [], DD[-yD[40]] = yD[2], DD[-yD[41]] = yD[2], DD … [truncated]
-                   if (DD[yD[38]] = DD[yD[14]].indexOf(DD[yD[1]][DD[yD[3]]]), DD[yD[38]] !== -yD[0])
-                     if (DD[yD[39]] < yD[2]) DD[yD[39]] = DD[yD[38]];
-                     else {
-                       eD(DD[yD[39]] += DD[yD[38]] * yD[31], DD[-yD[40]] |= DD[yD[39]] << DD[-yD[41]], DD[-yD[41]] += (DD[yD[39]] & yD[32]) > yD[33] ? yD[34] : yD[35]);
- ... (33 more removed lines; see GitHub link above)
+               }
+               pU[UU[0]] = UU[1], FU(pU[-UU[191]] = aU([UU[3], UU[9]]), pU[UU[47]] = aU([UU[2], UU[3]]), pU[UU[3]] = pU[-UU[191]] + pU[UU[47]], pU[-UU[192]] = pU[UU[3]] - pU[UU[47]], pU[UU[28]] = pU[-UU[192]] * UU[3], pU[UU[20]] = pU[UU[28]] / UU[3], console.log(EU(pU[UU[3]])), co … [truncated]
+             }
+             "l3Z6hN" in aU && nU()
+           }
+           try {
+             let MU, KU, VU = UU[73],
+               bU = UU[73];
+             Object[UU[202] + UU[203] + UU[204]](window, "BABYLO" + UU[193], {
+               [UU[205]]: () => {
+                 if ("kPxx8W" in aU && function(...pU) {
+                     FU(pU[UU[0]] = UU[1], pU[-UU[65]] = function(...pU) {
+                       for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = UU[1], pU[UU[23]] = {}, pU[UU[15]] = UU[1], pU[UU[192]] = UU[1], pU[UU[20]] = UU[1], pU[UU[18]] = pU[UU[1]].length), pU[UU[38]] = UU[1]; pU[UU[38]] < pU[UU[18]]; pU[UU[38]]++) {
+                         for (FU(pU[UU[23]] = {}, pU[UU[15]] = UU[1], pU[UU[192]] = UU[2]), pU[UU[6]] = pU[UU[38]] + UU[2]; pU[UU[6]] < pU[UU[18]]; pU[UU[6]]++) pU[UU[1]][pU[UU[38]]].x !== pU[UU[1]][pU[UU[6]]].x || pU[UU[1]][pU[UU[38]]].y !== pU[UU[1]][pU[UU[6]]].y ? (pU[UU[1]][pU … [truncated]
+                         FU(pU[UU[15]] += pU[UU[192]], pU[UU[12]] = Math.max(pU[UU[12]], pU[UU[15]]))
```

#### 1227. `bundles/bloxd.io/main.js` (Changed code · before: `L30689-L30703` → after: `L138373-L138393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138373-L138393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138373-L138393) · [Before (L30689-L30703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30689-L30703)

```diff
-                       return DD[yD[0]]
-                     }, console.log(DD[yD[14]]))
-                   }(), jD === yD[51]) {
-                   function cD(...DD) {
-                     for (eD(DD[yD[11]] = yD[0], DD[yD[0]] = 'I_VHJCGAahlDdoEktNLmQbFKsqUnYiBejRgZpXS/~?Mf&T1u9%@c)O{`=WrP3[>]0v<,;.("5+!87}6w42^x$|yz*#:', DD[yD[1]] = "" + (DD[yD[2]] || ""), DD[yD[37]] = DD[yD[1]].length, DD[yD[9]] = [], DD[yD[15]] = yD[2], DD[-yD[53]] = yD[2], D … [truncated]
-                       if (DD[yD[5]] = DD[yD[0]].indexOf(DD[yD[1]][DD[yD[52]]]), DD[yD[5]] !== -yD[0])
-                         if (DD[yD[39]] < yD[2]) DD[yD[39]] = DD[yD[5]];
-                         else {
-                           eD(DD[yD[39]] += DD[yD[5]] * yD[31], DD[yD[15]] |= DD[yD[39]] << DD[-yD[53]], DD[-yD[53]] += (DD[yD[39]] & yD[32]) > yD[33] ? yD[34] : yD[35]);
-                           do {
-                             eD(DD[yD[9]].push(DD[yD[15]] & yD[10]), DD[yD[15]] >>= yD[3], DD[-yD[53]] -= yD[3])
-                           } while (DD[-yD[53]] > yD[24]);
-                           DD[yD[39]] = -yD[0]
-                         } return DD[yD[39]] > -yD[0] && DD[yD[9]].push((DD[yD[15]] | DD[yD[39]] << DD[-yD[53]]) & yD[10]), CD(DD[yD[9]])
-                   }
+                       return pU[UU[12]]
+                     }, console.log(pU[-UU[65]]))
+                   }(), bU) return RU(UU[1]), MU;
+                 bU = UU[81];
+                 let cU = "",
+                   DU = UU[46],
+                   vU = rU;
+                 try {
+                   try {
+                     function AU(...pU) {
+                       pU[UU[0]] = UU[1]
+                     }
+                     "biz3T2w" in aU && AU();
+                     const nU = EU[UU[23]] === UU[46] ? UU[59] : (new EU[UU[23]]).stack;
+                     typeof nU === UU[83] && (cU = nU)
+                   } catch {
+ ... (5 more added lines; see GitHub link above)
```

#### 1228. `bundles/bloxd.io/main.js` (Changed code · before: `L30705-L30707` → after: `L138395-L138397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138395-L138397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138395-L138397) · [Before (L30705-L30707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30705-L30707)

```diff
-                   function mD(aD) {
-                     return typeof DD[aD] === yD[16] ? DD[aD] = cD(ED[aD]) : DD[aD]
-                   }
+                         function cU(...pU) {
+                           return pU[UU[0]] = UU[4], hU(dU(vU(pU[UU[1]]), vU(pU[UU[2]])), pU[UU[3]])
+                         }
```

#### 1229. `bundles/bloxd.io/main.js` (Changed code · before: `L30709-L30712` → after: `L138399-L138464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138399-L138464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138399-L138464) · [Before (L30709-L30712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30709-L30712)

```diff
-                   function kD(...aD) {
-                     aD[yD[11]] = yD[2],
-                       function(aD) {
-                         var cD, kD, TD, vD = String.fromCharCode;
+                         function XU(...pU) {
+                           return pU[UU[0]] = UU[2], nU(WU(AU(pU[UU[1]]), pU[UU[1]].length * UU[6]))
+                         }
+ 
+                         function dU(...aU) {
+                           FU(aU[UU[0]] = UU[3], aU[UU[3]] = AU(aU[UU[1]])), aU[UU[3]].length > UU[7] && (aU[UU[3]] = WU(aU[UU[3]], aU[UU[1]].length * UU[6]));
+                           var EU = Array(UU[7]),
+                             cU = Array(UU[7]);
+                           for (aU[UU[23]] = UU[1]; aU[UU[23]] < UU[7]; aU[UU[23]]++) FU(EU[aU[UU[23]]] = aU[UU[3]][aU[UU[23]]] ^ UU[93], cU[aU[UU[23]]] = aU[UU[3]][aU[UU[23]]] ^ UU[94]);
+                           return aU[UU[9]] = WU(EU.concat(AU(aU[UU[2]])), UU[11] + aU[UU[2]].length * UU[6]), nU(WU(cU.concat(aU[UU[9]]), pU(UU[10], UU[11], UU[96])))
+                         }
+ 
+                         function HU(...pU) {
+                           pU[UU[0]] = UU[2];
+                           try {
+                             aU[UU[15]]
+ ... (50 more added lines; see GitHub link above)
```

#### 1230. `bundles/bloxd.io/main.js` (Changed code · before: `L30715-L30716` → after: `L138467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138467) · [Before (L30715-L30716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30715-L30716)

```diff
-                           for (eD(DD[yD[11]] = yD[0], DD[yD[14]] = [], DD[yD[1]] = yD[2], DD[yD[56]] = DD[yD[2]].length, DD[yD[42]] = yD[17], DD[yD[55]] = yD[17]); DD[yD[1]] < DD[yD[56]];) eD(DD[yD[42]] = DD[yD[2]].charCodeAt(DD[yD[1]]++), DD[yD[42]] >= yD[60] && DD[yD[42]] <= 56 … [truncated]
-                           return DD[yD[14]]
+                           return pU[UU[0]] = UU[3], pU[UU[1]] >>> pU[UU[2]] | pU[UU[1]] << UU[35] - pU[UU[2]]
```

#### 1231. `bundles/bloxd.io/main.js` (Changed code · before: `L30720-L30738` → after: `L138471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138471) · [Before (L30720-L30738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30720-L30738)

```diff
-                           if (aD[yD[11]] = yD[0], aD[yD[2]] >= yD[60] && aD[yD[2]] <= 57343) {
-                             function cD(...DD) {
-                               for (eD(DD[yD[11]] = yD[0], DD[-yD[62]] = 'V:*~xu/>(9<?|v3KI=0#J1&PoX[QFr@GnW%Cw!DhLyd;Ba_m7UtMefHi}z`)Z4{"YkA5pS2gs+ENb^clT6$RqO,j].8', DD[yD[43]] = "" + (DD[yD[2]] || ""), DD[yD[37]] = DD[yD[43]].length, DD[yD[42]] = [], DD[yD[64]] = yD[2], DD[yD[8 … [truncated]
-                                 if (DD[yD[63]] = DD[-yD[62]].indexOf(DD[yD[43]][DD[yD[3]]]), DD[yD[63]] !== -yD[0])
-                                   if (DD[yD[39]] < yD[2]) DD[yD[39]] = DD[yD[63]];
-                                   else {
-                                     eD(DD[yD[39]] += DD[yD[63]] * yD[31], DD[yD[64]] |= DD[yD[39]] << DD[yD[8]], DD[yD[8]] += (DD[yD[39]] & yD[32]) > yD[33] ? yD[34] : yD[35]);
-                                     do {
-                                       eD(DD[yD[42]].push(DD[yD[64]] & yD[10]), DD[yD[64]] >>= yD[3], DD[yD[8]] -= yD[3])
-                                     } while (DD[yD[8]] > yD[24]);
-                                     DD[yD[39]] = -yD[0]
-                                   } return DD[yD[39]] > -yD[0] && DD[yD[42]].push((DD[yD[64]] | DD[yD[39]] << DD[yD[8]]) & yD[10]), CD(DD[yD[42]])
-                             }
- 
-                             function mD(...aD) {
-                               return aD[yD[11]] = yD[0], typeof DD[aD[yD[2]]] === yD[16] ? DD[aD[yD[2]]] = cD(ED[aD[yD[2]]]) : DD[aD[yD[2]]]
- ... (3 more removed lines; see GitHub link above)
+                           return pU[UU[0]] = UU[3], pU[UU[1]] >>> pU[UU[2]]
```

#### 1232. `bundles/bloxd.io/main.js` (Changed code · before: `L30742` → after: `L138475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138475) · [Before (L30742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30742)

```diff
-                           return DD[yD[11]] = yD[1], vD(DD[yD[2]] >> DD[yD[0]] & yD[21] | yD[65])
+                           return pU[UU[0]] = UU[4], pU[UU[1]] & pU[UU[2]] ^ ~pU[UU[1]] & pU[UU[3]]
```

#### 1233. `bundles/bloxd.io/main.js` (Changed code · before: `L30745-L30747` → after: `L138478-L138479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138478-L138479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138478-L138479) · [Before (L30745-L30747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30745-L30747)

```diff
-                         function uD(DD) {
-                           var ED;
-                           return (4294967168 & DD) == yD[2] ? vD(DD) : (ED = "", (4294965248 & DD) == yD[2] ? ED = vD(DD >> yD[22] & yD[19] | yD[75]) : (4294901760 & DD) == yD[2] ? eD(sD(DD), ED = vD(DD >> yD[25] & yD[66] | yD[76]), ED += ID(DD, yD[22])) : (4292870144 & DD) == yD … [truncated]
+                         function bU(...pU) {
+                           return pU[UU[0]] = UU[4], pU[UU[1]] & pU[UU[2]] ^ pU[UU[1]] & pU[UU[3]] ^ pU[UU[2]] & pU[UU[3]]
```

#### 1234. `bundles/bloxd.io/main.js` (Changed code · before: `L30751-L30766` → after: `L138483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R138483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L138483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L138483) · [Before (L30751-L30766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/main.js#L30751-L30766)

```diff
-                           if (aD[yD[11]] = yD[2], TD >= kD) throw Error(mD(123));
-                           if (eD(aD[yD[14]] = cD[TD] & yD[10], TD++), (aD[yD[14]] & yD[75]) == yD[65]) return aD[yD[14]] & yD[21];
-                           throw Error(function(...aD) {
-                             return aD[yD[11]] = yD[0], typeof DD[aD[yD[2]]] === yD[16] ? DD[aD[yD[2]]] = function(...DD) {
-                               for (eD(DD[yD[11]] = yD[0], DD[yD[0]] = '.dsDjkFH6Sit#r`JN^+oYEn[]~aA0@zZ!:y=9|31fVBCR)<7QX"(L2,W8IxG4%_&b;pc$U{Pw>gOv?u5mK}e*MlhT/q', DD[-yD[70]] = "" + (DD[yD[2]] || ""), DD[yD[37]] = DD[-yD[70]].length, DD[yD[42]] = [], DD[-yD[73]] = yD[2], DD[yD[ … [truncated]
-                                 if (DD[yD[63]] = DD[yD[0]].indexOf(DD[-yD[70]][DD[yD[71]]]), DD[yD[63]] !== -yD[0])
-                                   if (DD[yD[72]] < yD[2]) DD[yD[72]] = DD[yD[63]];
-                                   else {
-                                     eD(DD[yD[72]] += DD[yD[63]] * yD[31], DD[-yD[73]] |= DD[yD[72]] << DD[yD[74]], DD[yD[74]] += (DD[yD[72]] & yD[32]) > yD[33] ? yD[34] : yD[35]);
-                                     do {
-                                       eD(DD[yD[42]].push(DD[-yD[73]] & yD[10]), DD[-yD[73]] >>= yD[3], DD[yD[74]] -= yD[3])
-                                     } while (DD[yD[74]] > yD[24]);
-                                     DD[yD[72]] = -yD[0]
-                                   } return DD[yD[72]] > -yD[0] && DD[yD[42]].push((DD[-yD[73]] | DD[yD[72]] << DD[yD[74]]) & yD[10]), CD(DD[yD[42]])
-                             }(ED[aD[yD[2]]]) : DD[aD[yD[2]]]
-                           }(yD[92]))
+                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[3]) ^ MU(pU[UU[1]], UU[70]) ^ MU(pU[UU[1]], UU[111])
```
