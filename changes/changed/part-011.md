# Changed — Bundle Modifications Report (Part 011 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `11 / 97` (**341** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 17. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L122-L124` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L653-L654) · [Before (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L122-L124)

```diff
-         view: QZ,
-         group: aZ,
-         lobbyOutfits: NZ
+         name: bh,
+         color: Bh
```

#### 18. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L126-L133` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L656-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L656-L659) · [Before (L126-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L126-L133)

```diff
-       const {
-         t: CZ
-       } = (0, GZ.J)(), hZ = (0, pZ.d)("players", gZ.b), oZ = NZ ? hZ : gZ.b, {
-         columns: nZ
-       } = QZ.report, JZ = !QZ.report.teams;
-       return (0, KZ.jsxs)("table", {
-         className: sZ()("PostMatchTable", {
-           Won: aZ.won
+       const xh = bh === Tb;
+       return (0, Fh.jsx)("span", {
+         className: th()("RankedTierName", {
+           RankedTierNameTop: xh
```

#### 19. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L135-L136` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L661-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L661-L662) · [Before (L135-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L135-L136)

```diff
-         style: {
-           "--teamColour": null !== (fZ = aZ.colour) && void 0 !== fZ ? fZ : void 0
+         style: xh ? void 0 : {
+           color: (0, Ah.f)(Bh)
```

#### 20. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L138-L148` → after: `L664-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L664-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L664-L696) · [Before (L138-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L138-L148)

```diff
-         children: [(0, KZ.jsx)("thead", {
-           children: (0, KZ.jsxs)("tr", {
-             children: [(0, KZ.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [JZ && CZ("postMatch:player"), !JZ && (0, KZ.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, KZ.jsx)(vZ, {
-                   report: QZ.report,
-                   group: aZ
-                 }), aZ.won && (0, KZ.jsx)(yZ.d, {
-                   name: "trophy"
+         children: bh
+       })
+     }
+     var Kb = Bh(1804),
+       mb = Bh(1569);
+ 
+     function wb(hh) {
+       let {
+         min: bh,
+         max: Bh
+       } = hh;
+       return Bh === 1 / 0 ? `${bh}+` : `${bh}\u2013${Bh-1}`
+     }
+ 
+     function lb() {
+       const {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L155-L186` → after: `L699-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L699-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L699-L726) · [Before (L155-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L155-L186)

```diff
-             }, ZZ.key)))]
-           })
-         }), (0, KZ.jsx)("tbody", {
-           children: aZ.rows.map((ZZ => {
-             const fZ = (0, gZ.n)(ZZ, oZ.byId);
-             return (0, KZ.jsxs)("tr", {
-               className: sZ()({
-                 IsLocal: ZZ.isLocal,
-                 Won: ZZ.won,
-                 Left: !0 === ZZ.left
-               }),
-               children: [(0, KZ.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, KZ.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [JZ && (0, KZ.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+             }), (0, Fh.jsx)("tbody", {
+               children: jh().reverse().map((hh => (0, Fh.jsxs)("tr", {
+                 children: [(0, Fh.jsx)("th", {
+                   scope: "row",
+                   children: (0, Fh.jsxs)("div", {
+                     className: "RankGuideRank",
+                     children: [(0, Fh.jsx)(Hb, {
+                       icon: hh.icon
+                     }), (0, Fh.jsx)(Xb, {
+                       name: hh.name,
+                       color: hh.color
+                     })]
+                   })
+                 }), (0, Fh.jsxs)("td", {
+                   children: [(0, Fh.jsx)("div", {
+                     className: "RankGuideRange",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L188-L196` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L728-L731) · [Before (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L188-L196)

```diff
-                 })
-               }), nZ.map((fZ => {
-                 var QZ;
-                 return (0, KZ.jsx)("td", {
-                   children: null !== (QZ = ZZ.stats[fZ.key]) && void 0 !== QZ ? QZ : 0
-                 }, fZ.key)
-               }))]
-             }, ZZ.index)
-           }))
+                 })]
+               }, hh.name)))
+             })]
+           })
```

#### 23. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L200-L208` → after: `L735-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L735-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L735-L747) · [Before (L200-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L200-L208)

```diff
-   },
-   10635: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => rZ
-     });
-     var aZ = QZ(1829),
-       sZ = QZ(2820),
-       GZ = QZ(2593),
-       pZ = QZ(1395);
+     let Cb = !1;
+ 
+     function ib() {
+       if (Cb) return;
+       Cb = !0;
+       Kb.NotificationProvider.showCustomPopup({
+         body: (0, Fh.jsx)(lb, {}),
+         middleScreenPopupClassName: "RankGuidePopup"
+       }).getResult().then((() => {
+         Cb = !1
+       }))
+     }
+     const Yb = Dh();
```

#### 24. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L211-L224` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L750-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L750-L756) · [Before (L211-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L211-L224)

```diff
-       let {
-         column: fZ
-       } = ZZ;
-       const QZ = fZ.icon;
-       return void 0 === QZ ? null : "item" in QZ ? (0, pZ.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, pZ.jsx)(sZ.d, {
-           itemName: QZ.item,
-           amount: 0
-         })
-       }) : (0, pZ.jsx)(aZ.d, {
-         className: "PostMatchStatIcon",
-         name: QZ.icon
-       })
+       return `rankedStandingLines:${hh}`
+     }
+ 
+     function Lb(hh, bh) {
+       try {
+         localStorage.setItem(Qb(hh), String(bh))
+       } catch {}
```

#### 25. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L229` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L762) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L229)

```diff
-         column: fZ
+         standing: Bh
```

#### 26. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L232-L234` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L773-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L773-L776) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L232-L234)

```diff
-         className: "PostMatchStatLabel",
-         children: [(0, pZ.jsx)(yZ, {
-           column: fZ
+         className: "RankedStanding",
+         children: [(0, Fh.jsx)(Uh.b, {
+           name: "pc" === Bh.inputClass ? "desktop" : "mobile-screen-button",
+           className: "RankedStandingDevice"
```

#### 27. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L236-L239` → after: `L778-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L778-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L778-L789) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L236-L239)

```diff
-           className: "PostMatchStatName",
-           children: (0, pZ.jsx)(GZ.c, {
-             text: fZ.label
-           })
+           className: "RankedStandingDeviceName",
+           children: "pc" === Bh.inputClass ? xh("homePage:rankedOnPc") : xh("homePage:rankedOnPhone")
+         }), Vh && (0, Fh.jsx)(Hb, {
+           icon: Vh.icon
+         }), null !== Bh.tierName && null !== Bh.tierColor ? (0, Fh.jsx)(Xb, {
+           name: Bh.tierName,
+           color: Bh.tierColor
+         }) : (0, Fh.jsx)("span", {
+           children: xh("homePage:rankedUnranked")
+         }), (0, Fh.jsx)("span", {
+           className: "RankedStandingMmr",
+           children: null !== (bh = Bh.mmr) && void 0 !== bh ? bh : `${Math.min(Bh.gamesPlayed,qh)}/${qh}`
```

#### 28. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L264-L265` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L796) · [Before (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L264-L265)

```diff
-         view: fZ,
-         lobbyOutfits: QZ
+         gameNameWithVariation: bh
```

#### 29. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L267-L276` → after: `L798-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L798-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L798-L852) · [Before (L267-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L267-L276)

```diff
-       const GZ = (0, yZ.d)("players", IZ.b),
-         uZ = QZ ? GZ : IZ.b,
-         qZ = fZ.advanced,
-         [zZ, hZ] = (0, sZ.useState)((() => new Set)),
-         oZ = fZ.groups.flatMap((ZZ => ZZ.rows)),
-         nZ = (0, sZ.useRef)(null),
-         {
-           after: JZ
-         } = (0, KZ.k)(nZ, "x");
-       return (0, vZ.jsx)("div", {
+       const {
+         t: Bh
+       } = (0, Rh.D)(), {
+         userContext: xh,
+         isUserContextUpdating: Vh
+       } = (0, Ch.e)(), kh = (0, eh.ob)(bh), Oh = (0, eh.wb)(bh) === Gh && function(hh) {
+         return yh.includes(hh)
+       }(kh), [vh, Zh] = (0, Xh.useState)(null), nh = `${xh.getPlayerName()}|${bh}`;
+       (0, Xh.useEffect)((() => {
+         let hh = !0;
+         return Oh && !Vh && async function(hh, bh) {
+           try {
+             const Bh = await (0, rh.postJsonWithMetricsCookiesAndJsonResponse)(`${Ph.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+               variation: bh
+             }, {
+               retries: 1
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L278-L279` → after: `L854-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L854-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L854-L902) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L278-L279)

```diff
-         className: pZ()("PostMatchAdvanced", {
-           MoreRight: JZ
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: ib,
+         children: [(0, Fh.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: Bh("homePage:rankGuide")
+         }), oh.map((hh => (0, Fh.jsx)(pb, {
+           standing: hh
+         }, hh.inputClass)))]
+       })
+     }
+     var Ib = Bh(7724),
+       Jb = Bh(87),
+       Sb = Bh(1965),
+       ab = Bh(7666),
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L281-L361` → after: `L904-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L904-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L904-L913) · [Before (L281-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L281-L361)

```diff
-         children: (0, vZ.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, vZ.jsx)("thead", {
-             children: (0, vZ.jsxs)("tr", {
-               children: [(0, vZ.jsx)("th", {
-                 className: "PostMatchAdvancedCorner"
-               }), oZ.map((ZZ => {
-                 var fZ;
-                 const QZ = (0, IZ.n)(ZZ, uZ.byId);
-                 return (0, vZ.jsxs)("th", {
-                   className: pZ()("PostMatchAdvancedPlayer", {
-                     IsLocal: ZZ.isLocal,
-                     Left: !0 === ZZ.left
-                   }),
-                   style: {
-                     "--teamColour": null !== (fZ = ZZ.colour) && void 0 !== fZ ? fZ : void 0
- ... (65 more removed lines; see GitHub link above)
+         children: (0, Fh.jsx)(Uh.b, {
+           name: Bh ? "triangle-exclamation" : "star"
+         })
+       }) : (0, Fh.jsx)("div", {
+         className: th()("FeaturedGamesPopupSlotThumbnail", Zh.e),
+         style: (0, Zh.d)(Vh),
+         role: "img",
+         "aria-label": bh.name,
+         children: (0, Fh.jsx)(Zh.b, {
+           image: Vh
```

#### 32. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L375-L378` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L920-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L920-L921) · [Before (L375-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L375-L378)

```diff
-         report: fZ,
-         view: QZ,
-         advancedOpen: sZ,
-         lobbyOutfits: GZ = !0
+         schematicId: bh,
+         gameName: Bh
```

#### 33. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L381-L387` → after: `L945-L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L945-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L945-L1023) · [Before (L381-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L381-L387)

```diff
-         className: "PostMatchBody",
-         children: [sZ && (0, vZ.jsx)(uZ, {
-           view: QZ,
-           lobbyOutfits: GZ
-         }), !sZ && fZ.columns.length > 0 && (0, vZ.jsx)(aZ.h, {
-           view: QZ,
-           lobbyOutfits: GZ
+         className: "FeaturedGamesPopupBody",
+         children: [(0, Fh.jsx)(mb.e, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !Oh && !Zh && (0, Fh.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, Fh.jsx)(BB.c, {})
+         }), Zh && (0, Fh.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: Zh
+         }), Oh && (0, Fh.jsxs)(Fh.Fragment, {
+           children: [(0, Fh.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: Oh.map((hh => {
+               const Bh = hh.schematicId === bh,
+ ... (63 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L391-L407` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1027-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1027-L1030) · [Before (L391-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L391-L407)

```diff
-   },
-   10630: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => IZ,
-       d: () => qZ,
-       f: () => CZ,
-       g: () => yZ,
-       h: () => NZ,
-       l: () => gZ,
-       n: () => KZ,
-       o: () => zZ,
-       q: () => uZ,
-       s: () => pZ
-     });
-     var aZ = QZ(167),
-       sZ = QZ(7618);
- ... (1 more removed lines; see GitHub link above)
+     var kB = Bh(7716),
+       OB = Bh(7560);
+     const vB = 8,
+       ZB = 12;
```

#### 35. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L410` → after: `L1033-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1033-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1033-L1055) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L410)

```diff
-       return Math.min(ZZ.winners.length, GZ)
+       let {
+         customLobbies: bh,
+         favouriteLobbies: Bh,
+         toggleLikeLobby: xh,
+         showReport: Vh
+       } = hh;
+       const [kh, Oh] = (0, Xh.useState)(vB);
+       return (0, Xh.useEffect)((() => {
+         if (kh >= bh.length) return;
+         let hh = !0;
+         return (0, ah.g)().then((() => {
+           hh && Oh(kh + ZB)
+         })), () => {
+           hh = !1
+         }
+       }), [kh, bh.length]), (0, Fh.jsx)(Fh.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L414-L451` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1090) · [Before (L414-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L414-L451)

```diff
-       var QZ;
-       let sZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const GZ = new Set(ZZ.winnerIndices),
-         pZ = new Set(ZZ.svpIndices),
-         yZ = ZZ.players.map(((QZ, yZ) => {
-           var rZ;
-           return {
-             ...QZ,
-             index: yZ,
-             isLocal: null !== fZ && QZ.id === fZ,
-             isViewer: null !== sZ && sZ !== fZ && QZ.id === sZ,
-             won: GZ.has(yZ),
-             isMvp: ZZ.mvpIndex === yZ,
-             isSvp: pZ.has(yZ),
-             colour: ZZ.teams && null !== QZ.team && null !== (rZ = (0, aZ.mb)(QZ.team)) && void 0 !== rZ ? rZ : null
-           }
- ... (22 more removed lines; see GitHub link above)
+       const Bh = Mb.j[hh.schematicId];
```

#### 37. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L453-L460` → after: `L1092-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1092-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1092-L1106) · [Before (L453-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L453-L460)

```diff
-         report: ZZ,
-         result: rZ(ZZ, NZ),
-         rows: yZ,
-         local: NZ,
-         groups: gZ,
-         winners: yZ.filter((ZZ => ZZ.won && !0 !== ZZ.left)),
-         winningGroup: ZZ.teams ? gZ.find((ZZ => ZZ.won)) : void 0,
-         advanced: vZ(ZZ, yZ)
+         listedVariations: [],
+         backgroundImage: (0, Oh.e)(hh, "large"),
+         badges: (0, oh.filterBadges)(null === Bh || void 0 === Bh ? void 0 : Bh.badges),
+         category: hh.gameCategory,
+         title: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.title) ? bh(Bh.title) : hh.name,
+         variationTitle: null,
+         description: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.description) ? bh(Bh.description) : hh.description,
+         ownerSocialPreviewWithoutLocation: "owner" in hh ? hh.owner : null,
+         ccu: hh.ccu,
+         favourites: hh.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in hh ? hh.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+         countdownInformation: null
```

#### 38. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L482-L483` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1111-L1118) · [Before (L482-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L482-L483)

```diff
-       var fZ;
-       return !0 === ZZ.left ? ZZ.index + 1 : null !== (fZ = ZZ.place) && void 0 !== fZ ? fZ : ZZ.index + 1
+       var bh, Bh, xh;
+       return null !== (bh = null !== (Bh = (0, mB.l)() ? function(hh) {
+         for (const [bh, Bh] of Object.entries(wB)) {
+           const xh = [bh, ...Bh.map((hh => (0, eh.sb)(bh, hh)))];
+           if (xh.includes(hh)) return xh
+         }
+         return null
+       }(hh) : null) && void 0 !== Bh ? Bh : null === (xh = Mb.e[hh]) || void 0 === xh ? void 0 : xh.listedVariations) && void 0 !== bh ? bh : null
```

#### 39. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L485-L489` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1120) · [Before (L485-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L485-L489)

```diff
-     const IZ = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
+     const QB = (0, Eb.c)() ? (0, Xh.lazy)((() => Promise.all([Bh.e(319), Bh.e(314), Bh.e(317), Bh.e(321), Bh.e(298)]).then((() => Bh(44867))))) : null;
```

#### 40. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L491-L494` → after: `L1122-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1122-L1130) · [Before (L491-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L491-L494)

```diff
-     function CZ(ZZ, fZ) {
-       var QZ, aZ;
-       const GZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
-       return GZ ? Object.entries((0, sZ.m)(GZ)) : null !== (aZ = ZZ.cosmetics) && void 0 !== aZ ? aZ : []
+     function LB() {
+       const {
+         gameNameWithVariation: hh
+       } = (0, gb.t)();
+       if ((0, Xh.useEffect)(TB.u, []), hh && (0, Db.p)(hh)) return (0, Fh.jsx)(pB, {
+         urlId: hh
+       }, hh);
+       const bh = hh && (0, jb.i)(hh) ? hh : "firstParty";
+       return (0, Fh.jsx)(IB, {}, bh)
```

#### 41. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L497-L500` → after: `L1133-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1133-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1133-L1170) · [Before (L497-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L497-L500)

```diff
-     function KZ(ZZ, fZ) {
-       var QZ;
-       const aZ = null === (QZ = fZ[ZZ.id]) || void 0 === QZ ? void 0 : QZ.cosmetics;
-       return aZ || (void 0 !== ZZ.cosmetics ? Object.fromEntries(ZZ.cosmetics) : void 0)
+     function pB(hh) {
+       let {
+         urlId: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Rh.D)(), {
+         userContext: xh,
+         isUserContextUpdating: Vh
+       } = (0, Ch.e)(), kh = (0, Xh.useMemo)((() => (0, Nb.i)(bh)), [bh]);
+       (0, Xh.useMemo)((() => {
+         if (null === kh) return;
+         const hh = rh.userContextManager.peekCurrentUserContext();
+         (null !== hh ? Sb.c.getGame(hh, kh.schematicId) : rh.userContextManager.getCurrentUserContext().then((hh => Sb.c.getGame(hh, kh.schematicId)))).catch((hh => {
+           null === (0, Sb.j)(hh) && console.error(`Failed to get the custom game ${kh.schematicId}`, hh), (0, Nb.f)(bh)
+         }))
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L504-L510` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1174) · [Before (L504-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L504-L510)

```diff
-       return ZZ.advanced.map((ZZ => ({
-         ...ZZ,
-         columns: ZZ.columns.filter((ZZ => fZ.some((fZ => {
-           var QZ;
-           return 0 !== (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0)
-         }))))
-       }))).filter((ZZ => ZZ.columns.length > 0))
+       (0, Fb.navigateToHomePage)(), (0, KB.g)(hh, bh)
```

#### 43. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L515-L516` → after: `L1224-L1829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1224-L1829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1224-L1829) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L515-L516)

```diff
-       const QZ = null === (fZ = ZZ.winningGroup) || void 0 === fZ ? void 0 : fZ.rows;
-       return ZZ.groups.every((ZZ => 1 === ZZ.rows.length)) && 1 === (null === QZ || void 0 === QZ ? void 0 : QZ.length) && !0 !== QZ[0].left ? QZ[0] : void 0
+       uh = Ah.gameNameWithVariation, (0, Xh.useEffect)((() => {
+         if (!fB.c.has(uh)) return XB.d.setViewingGame(uh), () => {
+           XB.d.setViewingGame(null)
+         }
+       }), [uh]);
+       const [hb, bb] = (0, Xh.useState)(""), Bb = Xh.useRef(null), [xb, Vb] = (0, Xh.useState)(), kb = (0, jb.i)(Mh.gameNameWithVariation), Ob = (0, Xh.useMemo)((() => kb ? null : function(hh, bh, Bh) {
+         var xh, Vh;
+         const kh = Mb.e[hh];
+         return (0, lB.K)(kh) ? null : {
+           listedVariations: YB(hh),
+           backgroundImage: (0, Oh.i)(hh, (0, Oh.b)(kh)),
+           badges: (0, oh.filterBadges)(kh.badges),
+           category: kh.type,
+           title: Bh(kh.title),
+           variationTitle: kh.variationTitle ? Bh(kh.variationTitle) : null,
+           description: Bh(kh.description),
+ ... (590 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L521` → after: `L1833-L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1833-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1833-L1866) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L521)

```diff
-       return "coop" !== ZZ.outcome
+       let {
+         variation: bh,
+         isSelected: Bh,
+         children: Vh
+       } = hh;
+       const Rh = Mb.e[bh],
+         oh = (0, Oh.i)(bh, (0, Oh.k)(Rh)),
+         Wh = (0, kh.f)(oh),
+         Th = (0, vh.d)([(0, Oh.f)(bh, (0, Oh.b)(Rh))]);
+       return (0, Fh.jsxs)(xh.c, {
+         as: Fb.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, Ih.y)(bh),
+         replace: !0,
+         className: th()("GameInformationVariation", Zh.e, {
+ ... (18 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L524` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1869) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L524)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   10673: (hh, bh, Bh) => {
```

#### 46. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L526-L527` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1871-L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1871-L1872) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L526-L527)

```diff
-       b: () => rZ,
-       e: () => NZ
+       e: () => Zh,
+       f: () => Rh
```

#### 47. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L529` → after: `L1874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1874) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L529)

```diff
-     var aZ = QZ(8405);
+     var xh = Bh(8428);
```

#### 48. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L544` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1889) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L544)

```diff
-       const sZ = IZ((0, aZ.b)(fZ)),
+       const Vh = oh((0, xh.e)(bh)),
```

#### 49. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L549` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1894) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L549)

```diff
-         pZ = (0, aZ.b)(ZZ);
+         Oh = (0, xh.e)(hh);
```

#### 50. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L552-L553` → after: `L1897-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1897-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1897-L1898) · [Before (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L552-L553)

```diff
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
+         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
+         if (kh(hh)) return (0, xh.f)(hh)
```

#### 51. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L566` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1911) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L566)

```diff
-   10671: (ZZ, fZ, QZ) => {
+   10168: (hh, bh, Bh) => {
```

#### 52. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L568-L569` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1913) · [Before (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L568-L569)

```diff
-       b: () => pZ,
-       d: () => GZ
+       c: () => mh
```

#### 53. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L571-L579` → after: `L1915-L2094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1915-L2094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L1915-L2094) · [Before (L571-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L571-L579)

```diff
-     var aZ = QZ(10648);
-     let sZ = {
-       open: async () => {
-         throw new Error(aZ.e.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
+     var xh = Bh(52),
+       Vh = Bh(1924),
+       kh = Bh(1965),
+       Oh = Bh(3026),
+       vh = Bh(1388),
+       Zh = Bh(1937),
+       Rh = Bh(1815),
+       nh = Bh(1835),
+       oh = Bh(1326),
+       Wh = Bh.n(oh),
+       Th = Bh(10163),
+       Hh = Bh(1364);
+ 
+     function th(hh) {
+       let {
+         info: bh,
+ ... (164 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L583` → after: `L2179-L2238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2179-L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2179-L2238) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L583)

```diff
-       sZ = ZZ
+       return null === hh.manualOverride && hh.rows.some((hh => "reportHold" === hh.kind && !hh.passed))
+     }
+   },
+   13702: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => fh,
+       g: () => Xh
+     });
+     var xh = Bh(395),
+       Vh = Bh(889),
+       kh = Bh(128),
+       Oh = Bh(1305),
+       vh = Bh(734),
+       Zh = Bh(2639),
+       Rh = Bh(3138),
+       nh = Bh(1965),
+ ... (44 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L587` → after: `L2242-L2267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2242-L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2242-L2267) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L587)

```diff
-       return sZ
+       return (0, kh.s)(Zh.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function mh(hh, bh, Bh, xh, Vh) {
+       !0 === await oh.NotificationProvider.showPromptPopup({
+         icon: bh,
+         title: Bh,
+         confirmText: xh,
+         cancelText: hh("general:cancel")
+       }).getResult() && (0, Hh.navigatePreserveSearch)((0, th.l)((0, Oh.e)(Vh), "manage"))
+     }
+     async function wh(hh) {
+       try {
+         return await nh.c.getGame(await Wh.userContextManager.getCurrentUserContext(), hh, !0)
+       } catch (bh) {
+         return (0, nh.f)(bh) || console.error(`Failed to get game ${hh}`, bh), null
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L590` → after: `L2270-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2270-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2270-L2277) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L590)

```diff
-   10648: (ZZ, fZ, QZ) => {
+   8428: (hh, bh, Bh) => {
+     function xh(hh) {
+       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function Vh(hh) {
+       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
+     }
```

#### 57. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L594-L595` → after: `L2288-L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2288-L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2288-L2291) · [Before (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L594-L595)

```diff
-       l: () => gZ,
-       n: () => rZ
+       j: () => nh,
+       m: () => oh,
+       o: () => Th,
+       p: () => Wh
```

#### 58. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L597-L709` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2293-L2294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2293-L2294) · [Before (L597-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L597-L709)

```diff
-     var aZ = QZ(23);
-     const sZ = 1500,
-       GZ = 1e3,
-       pZ = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (97 more removed lines; see GitHub link above)
+     var xh = Bh(889),
+       Vh = Bh(8533);
```

#### 59. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L712` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2297) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L712)

```diff
-       return ZZ instanceof Error && yZ.has(ZZ.message) ? ZZ.message : void 0
+       return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 60. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L716` → after: `L2301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2301) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L716)

```diff
-       aZ.l.jI("hideBottomMessage", ZZ.text)
+       return "object" === typeof hh && null !== hh ? hh.code : void 0
```

#### 61. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L720-L726` → after: `L2306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2306) · [Before (L720-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L720-L726)

```diff
-       var fZ;
-       const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
-       aZ.l.jI("showBottomMessage", {
-         message: ZZ.text,
-         timeoutLength: QZ,
-         type: ZZ.type
-       })
+       return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
```

#### 62. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L728-L729` → after: `L2308-L2313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2308-L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2308-L2313) · [Before (L728-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L728-L729)

```diff
-   },
-   8405: (ZZ, fZ, QZ) => {
+     let Rh = 0;
+ 
+     function nh() {
+       return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
```

#### 63. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L731` → after: `L2315-L2316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2315-L2316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2315-L2316) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L731)

```diff
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+       var bh;
+       return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
```

#### 64. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L735` → after: `L2320-L2326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2320-L2326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2320-L2326) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L735)

```diff
-       return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
+       return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Th = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 65. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L740` → after: `L2332-L2426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2332-L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/130.js#L2332-L2426) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/130.js#L740)

```diff
-     })
+     });
+     let xh = null,
+       Vh = null;
+ 
+     function kh() {
+       return xh ??= Promise.all([Bh.e(312), Bh.e(1)]).then((() => Bh(44935))).then((hh => (Vh = hh, hh)), (hh => {
+         throw xh = null, hh
+       })), xh
+     }
+   },
+   13974: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Vh,
+       g: () => xh
+     });
+     const xh = "skyblockSkills",
+ ... (79 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   10630: (ZZ, fZ, QZ) => {
+   10654: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L7) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L8)

```diff
-       f: () => CZ,
+       e: () => fh,
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L15` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L402-L403) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L15)

```diff
-       s: () => pZ
+       u: () => Xh,
+       y: () => th
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L17-L18` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L405-L406) · [Before (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L17-L18)

```diff
-     var aZ = QZ(167),
-       sZ = QZ(7618);
+     var xh = Bh(133),
+       Vh = Bh(7659);
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L40` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L428) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L40)

```diff
-             colour: ZZ.teams && null !== QZ.team && null !== (rZ = (0, aZ.mb)(QZ.team)) && void 0 !== rZ ? rZ : null
+             colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L43` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L431) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L43)

```diff
-         NZ = null !== (QZ = yZ.find((ZZ => ZZ.isLocal))) && void 0 !== QZ ? QZ : null,
+         Rh = null !== (Bh = vh.find((hh => hh.isLocal))) && void 0 !== Bh ? Bh : null,
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L48` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L436) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L48)

```diff
-             const ZZ = null !== (QZ = aZ.team) && void 0 !== QZ ? QZ : "";
+             const hh = null !== (Bh = xh.team) && void 0 !== Bh ? Bh : "";
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L95` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L483) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L95)

```diff
-       return !0 === ZZ.left ? ZZ.index + 1 : null !== (fZ = ZZ.place) && void 0 !== fZ ? fZ : ZZ.index + 1
+       return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L106` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L494) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L106)

```diff
-       return GZ ? Object.entries((0, sZ.m)(GZ)) : null !== (aZ = ZZ.cosmetics) && void 0 !== aZ ? aZ : []
+       return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L120` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L508) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L120)

```diff
-           return 0 !== (null !== (QZ = fZ.stats[ZZ.key]) && void 0 !== QZ ? QZ : 0)
+           return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L136` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L524) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L136)

```diff
-   10638: (ZZ, fZ, QZ) => {
+   10673: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L138-L139` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L526-L527) · [Before (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L138-L139)

```diff
-       b: () => rZ,
-       e: () => NZ
+       e: () => Zh,
+       f: () => Rh
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L141` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L529) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L141)

```diff
-     var aZ = QZ(8405);
+     var xh = Bh(8428);
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L156` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L544) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L156)

```diff
-       const sZ = IZ((0, aZ.b)(fZ)),
+       const Vh = oh((0, xh.e)(bh)),
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L161` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L549) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L161)

```diff
-         pZ = (0, aZ.b)(ZZ);
+         Oh = (0, xh.e)(hh);
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L164-L165` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L552-L553) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L164-L165)

```diff
-         const ZZ = (0, aZ.b)((0, aZ.d)(pZ.map((ZZ => ZZ + (255 - ZZ) * yZ / 100))));
-         if (GZ(ZZ)) return (0, aZ.d)(ZZ)
+         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
+         if (kh(hh)) return (0, xh.f)(hh)
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L178` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L566) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L178)

```diff
-   10733: (ZZ, fZ, QZ) => {
+   10701: (hh, bh, Bh) => {
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L180-L181` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L568-L569) · [Before (L180-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L180-L181)

```diff
-       f: () => IZ,
-       e: () => CZ
+       d: () => Oh,
+       h: () => kh
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L183-L238` → after: `L571-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L571-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L571-L587) · [Before (L183-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L183-L238)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(7695),
-       pZ = QZ(7703),
-       yZ = QZ(1509),
-       rZ = QZ(1909),
-       NZ = QZ(7483),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
-       let {
-         title: fZ,
-         owner: QZ,
-         goBack: aZ,
-         children: IZ
-       } = ZZ;
- ... (40 more removed lines; see GitHub link above)
+     var xh = Bh(10688);
+     let Vh = {
+       open: async () => {
+         throw new Error(xh.d.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
+ 
+     function kh(hh) {
+       Vh = hh
+     }
+ 
+     function Oh() {
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L241` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L590) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L241)

```diff
-   10747: (ZZ, fZ, QZ) => {
+   10688: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L243` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L592) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L243)

```diff
-       e: () => KZ,
+       d: () => Oh,
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L245-L587` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L594-L595) · [Before (L245-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L245-L587)

```diff
-       i: () => vZ
-     });
-     QZ(10609);
-     var aZ = QZ(74),
-       sZ = QZ(10728),
-       GZ = QZ(1509),
-       pZ = QZ(1782),
-       yZ = QZ(1937),
-       rZ = QZ(1909),
-       NZ = QZ(1829),
-       gZ = QZ(10713),
-       IZ = QZ(10707),
-       CZ = QZ(1395);
- 
-     function KZ(ZZ) {
-       let {
- ... (327 more removed lines; see GitHub link above)
+       j: () => nh,
+       l: () => Zh
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L708` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L716) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L708)

```diff
-       aZ.l.jI("hideBottomMessage", ZZ.text)
+       xh.i.OW("hideBottomMessage", hh.text)
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L713-L714` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L721-L722) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L713-L714)

```diff
-       const QZ = null !== (fZ = ZZ.timeoutMs) && void 0 !== fZ ? fZ : "Error" === ZZ.type ? sZ : GZ;
-       aZ.l.jI("showBottomMessage", {
+       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
+       xh.i.OW("showBottomMessage", {
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L721-L723` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L729-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L729-L731) · [Before (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L721-L723)

```diff
-   8405: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
+   8428: (hh, bh, Bh) => {
+     function xh(hh) {
+       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L730-L731` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L738-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/131.js#L738-L739) · [Before (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/131.js#L730-L731)

```diff
-       b: () => sZ,
-       d: () => aZ
+       e: () => Vh,
+       f: () => xh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   8425: (ZZ, fZ, QZ) => {
+   10657: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L7` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L8-L15) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L7)

```diff
-       h: () => EZ
+       e: () => fh,
+       f: () => Wh,
+       i: () => vh,
+       l: () => Rh,
+       n: () => nh,
+       q: () => Th,
+       u: () => Xh,
+       y: () => th
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L9-L28` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L17-L19) · [Before (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L9-L28)

```diff
-     var aZ = QZ(8434),
-       sZ = QZ(481);
-     const GZ = 120,
-       pZ = 260,
-       yZ = 1.15,
-       rZ = 1.2,
-       NZ = 2,
-       gZ = 1.08,
-       IZ = .8,
-       CZ = .95,
-       KZ = 8,
-       vZ = "[\"')\\]\u300d\u300f\uff09]*",
-       uZ = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vZ}$`),
-       qZ = new RegExp(`[?\uff1f]${vZ}$`),
-       zZ = new RegExp(`[!\uff01]${vZ}$`),
-       hZ = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var xh = Bh(133),
+       Vh = Bh(7659);
+     const kh = 4;
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L31-L33` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L22) · [Before (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L31-L33)

```diff
-       let fZ = 2166136261;
-       for (let QZ = 0; QZ < ZZ.length; QZ++) fZ ^= ZZ.charCodeAt(QZ), fZ = Math.imul(fZ, 16777619);
-       return (fZ >>> 0) / 4294967295 * 2 - 1
+       return Math.min(hh.winners.length, kh)
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L36` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L25) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L36)

```diff
-     function AZ(ZZ) {
+     function vh(hh, bh) {
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L38-L46` → after: `L27-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L27-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L27-L85) · [Before (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L38-L46)

```diff
-       if (nZ.test(ZZ)) return 1;
-       const QZ = ZZ.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         aZ = QZ.replace(/[^0-9]/g, "");
-       if (aZ.length > 0 && !/\p{L}/u.test(QZ)) return Math.min(aZ.length, 4);
-       const sZ = null !== (fZ = QZ.match(cZ)) && void 0 !== fZ ? fZ : [];
-       if (0 === sZ.length) {
-         var GZ, pZ;
-         const ZZ = null !== (GZ = null === (pZ = QZ.match(/\p{L}/gu)) || void 0 === pZ ? void 0 : pZ.length) && void 0 !== GZ ? GZ : 0;
-         return 0 === ZZ ? 0 : Math.min(Math.max(1, Math.round(ZZ / 2.5)), KZ)
+       let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const kh = new Set(hh.winnerIndices),
+         Oh = new Set(hh.svpIndices),
+         vh = hh.players.map(((Bh, vh) => {
+           var Zh;
+           return {
+             ...Bh,
+             index: vh,
+             isLocal: null !== bh && Bh.id === bh,
+             isViewer: null !== Vh && Vh !== bh && Bh.id === Vh,
+             won: kh.has(vh),
+             isMvp: hh.mvpIndex === vh,
+             isSvp: Oh.has(vh),
+             colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
+           }
+         })),
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L54` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L90) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L54)

```diff
-       return ZZ.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       return hh.players.some((hh => null !== hh.place))
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L58-L59` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L94-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L94-L106) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L58-L59)

```diff
-       const fZ = ZZ.replace(/[^\p{L}]/gu, "");
-       return fZ.length >= 2 && fZ === fZ.toUpperCase() && fZ !== fZ.toLowerCase()
+       var bh;
+       return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
+     }
+     const oh = {
+       ids: [],
+       byId: {},
+       localId: null
+     };
+ 
+     function Wh(hh, bh) {
+       var Bh, xh;
+       const kh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
+       return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L64-L155` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L111-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L111-L112) · [Before (L64-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L64-L155)

```diff
-       const KZ = fZ && (0, aZ.k)(fZ),
-         vZ = null !== (QZ = null === KZ || void 0 === KZ ? void 0 : KZ.syllableMs) && void 0 !== QZ ? QZ : aZ.c,
-         oZ = function(ZZ) {
-           const fZ = [];
-           for (const aZ of (0, sZ.Bc)(ZZ))
-             if ("string" === typeof aZ)
-               for (const ZZ of aZ.split(/(\s+)/)) {
-                 if ("" === ZZ) continue;
-                 if (/^\s+$/.test(ZZ)) {
-                   fZ.push({
-                     kind: "space",
-                     text: ZZ
-                   });
-                   continue
-                 }
-                 if (!nZ.test(ZZ)) {
- ... (76 more removed lines; see GitHub link above)
+       const xh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
+       return xh || (void 0 !== hh.cosmetics ? Object.fromEntries(hh.cosmetics) : void 0)
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L161-L164` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L115-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L115-L122) · [Before (L161-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L161-L164)

```diff
-     function dZ(ZZ) {
-       if ("string" === typeof ZZ) return ZZ;
-       const fZ = MZ.f.get().getCurrentLanguageCode();
-       return (0, eZ.z)(fZ, ZZ.translationKey, (0, eZ.v)(ZZ.params, XZ.b.shown))
+     function Hh(hh, bh) {
+       return hh.advanced.map((hh => ({
+         ...hh,
+         columns: hh.columns.filter((hh => bh.some((bh => {
+           var Bh;
+           return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
+         }))))
+       }))).filter((hh => hh.columns.length > 0))
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L168-L173` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L126-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L126-L128) · [Before (L168-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L168-L173)

```diff
-       const fZ = void 0 === ZZ.voice ? null : (0, aZ.n)(ZZ.voice),
-         QZ = fZ && (0, aZ.k)(fZ);
-       return {
-         plan: LZ(dZ(ZZ.line), QZ),
-         synth: QZ
-       }
+       var bh;
+       const Bh = null === (bh = hh.winningGroup) || void 0 === bh ? void 0 : bh.rows;
+       return hh.groups.every((hh => 1 === hh.rows.length)) && 1 === (null === Bh || void 0 === Bh ? void 0 : Bh.length) && !0 !== Bh[0].left ? Bh[0] : void 0
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L177-L183` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L133) · [Before (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L177-L183)

```diff
-       const fZ = [];
-       let QZ = [];
-       for (const [sZ, GZ] of ZZ.entries()) {
-         var aZ;
-         "space" === GZ.kind && (" " !== GZ.text || "icon" !== (null === (aZ = ZZ[sZ + 1]) || void 0 === aZ ? void 0 : aZ.kind)) ? (QZ.length > 0 && fZ.push(QZ), fZ.push([GZ]), QZ = []) : QZ.push(GZ)
-       }
-       return QZ.length > 0 && fZ.push(QZ), fZ
+       return "coop" !== hh.outcome
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L186` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L136) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L186)

```diff
-   65982: (ZZ, fZ, QZ) => {
+   10673: (hh, bh, Bh) => {
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L188` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L138-L139) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L188)

```diff
-       d: () => hf
+       e: () => Zh,
+       f: () => Rh
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L190-L230` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L141-L145) · [Before (L190-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L190-L230)

```diff
-     var aZ = QZ(44712),
-       sZ = QZ(3988),
-       GZ = QZ(10348),
-       pZ = QZ(10264);
-     const yZ = GZ.p.map((ZZ => {
-         const fZ = (0, GZ.m)(ZZ.source, ZZ.reach).map((ZZ => pZ.j[ZZ].id)),
-           QZ = "water" === ZZ.family;
-         return Object.freeze({
-           name: ZZ.kind,
-           family: ZZ.family,
-           reach: ZZ.reach,
-           stepTicks: QZ ? 5 : 10,
-           slopeDistance: QZ ? 4 : 2,
-           sourceId: pZ.j[ZZ.source].id,
-           fallingId: pZ.j[(0, GZ.j)(ZZ.source)].id,
-           flowingIds: Object.freeze(fZ),
- ... (25 more removed lines; see GitHub link above)
+     var xh = Bh(8428);
+     const Vh = "#35436e",
+       kh = 3,
+       Oh = "#35436e",
+       vh = 4.5;
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L232-L233` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L147-L148) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L232-L233)

```diff
-     function IZ(ZZ, fZ) {
-       return fZ && "water" === ZZ ? 2 : 0
+     function Zh(hh) {
+       return nh(hh, Vh, kh)
```

#### 17. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L236-L249` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L151-L152) · [Before (L236-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L236-L249)

```diff
-     function CZ() {
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KZ() + 1,
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.g,
-         QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GZ.c;
-       const aZ = new Uint8Array(ZZ);
-       for (const GZ of yZ) {
-         const pZ = ("water" === GZ.family ? 1 : 2) << 4,
-           yZ = fZ && "water" === GZ.family ? 128 : 0,
-           NZ = pZ | yZ | IZ(GZ.family, fZ);
-         for (const fZ of [GZ.stillId, GZ.sourceId]) fZ < ZZ && (aZ[fZ] = NZ);
-         for (const fZ of [GZ.fallingId, ...GZ.flowingIds]) fZ < ZZ && (aZ[fZ] = QZ ? pZ | yZ | 64 | ("flowing" !== (sZ = rZ.get(fZ)).state ? 0 : 2 + Math.round(12 * sZ.distance / sZ.kind.reach)) : NZ)
-       }
-       var sZ;
-       return aZ
+     function Rh(hh) {
+       return nh(hh, Oh, vh)
```

#### 18. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L252-L299` → after: `L155-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L155-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L155-L165) · [Before (L252-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L252-L299)

```diff
-     function KZ() {
-       let ZZ = 0;
-       for (const fZ of yZ) ZZ = Math.max(ZZ, fZ.stillId, fZ.sourceId, fZ.fallingId, ...fZ.flowingIds);
-       return ZZ
-     }
-     var vZ = QZ(65973),
-       uZ = QZ(45861);
-     class qZ {
-       constructor() {
-         this.bounds = new Int32Array(6 * uZ.f), this.next = new Float64Array(4 * uZ.f), this.sent = new Float64Array(4 * uZ.f), this.yV = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       KC(ZZ, fZ, QZ, aZ, sZ) {
-         this.midX = ZZ + aZ / 2, this.midY = fZ + sZ / 2, this.midZ = QZ + aZ / 2;
-         const GZ = this.bounds;
-         for (let pZ = 0; pZ < GZ.length; pZ += 6) GZ[pZ] = GZ[pZ + 1] = GZ[pZ + 2] = 2147483647, GZ[pZ + 3] = GZ[pZ + 4] = GZ[pZ + 5] = -2147483648
-       }
- ... (32 more removed lines; see GitHub link above)
+     function nh(hh, bh, Bh) {
+       const Vh = oh((0, xh.e)(bh)),
+         kh = hh => {
+           return bh = oh(hh), xh = Vh, (Math.max(bh, xh) + .05) / (Math.min(bh, xh) + .05) >= Bh;
+           var bh, xh
+         },
+         Oh = (0, xh.e)(hh);
+       if (kh(Oh)) return hh;
+       for (let vh = 5; vh < 100; vh += 5) {
+         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
+         if (kh(hh)) return (0, xh.f)(hh)
```

#### 19. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L334` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L171-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L171-L175) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L334)

```diff
-       return Math.sqrt(2 * (ZZ / 4 - nZ) / 24)
+       const [bh, Bh, xh] = hh.map((hh => {
+         const bh = hh / 255;
+         return bh <= .03928 ? bh / 12.92 : ((bh + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * bh + .7152 * Bh + .0722 * xh
```

#### 20. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L338-L442` → after: `L193-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L193-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L193-L209) · [Before (L338-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L338-L442)

```diff
-       const fZ = pZ.j[ZZ];
-       return 0 !== ZZ && !fZ.model && !fZ.iC && !fZ.transTex
-     }
-     const LZ = [(0, vZ.k)(0, ...JZ), (0, vZ.k)(.35, [228, 92, 24], [220, 84, 22]), (0, vZ.k)(.85, [206, 70, 18], [198, 64, 16]), (0, vZ.k)(1, [196, 62, 16], [188, 56, 14])],
-       eZ = {
-         ...cZ,
-         ramp: LZ,
-         size: [.09, .12],
-         life: [.8, 1.4],
-         shrinkFrom: .82
-       },
-       MZ = [0, 0, 0];
-     var XZ = function(ZZ) {
-       return ZZ[ZZ.Free = 0] = "Free", ZZ[ZZ.Hanging = 1] = "Hanging", ZZ[ZZ.Falling = 2] = "Falling", ZZ
-     }(XZ || {});
- 
- ... (89 more removed lines; see GitHub link above)
+       let {
+         title: bh,
+         owner: Bh,
+         goBack: xh,
+         children: oh
+       } = hh;
+       const {
+         t: Wh
+       } = (0, vh.D)();
+       return (0, Rh.c)(xh), (0, nh.jsxs)("div", {
+         className: Vh()("MatchListPage", (0, kh.o)()),
+         children: [(0, nh.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, nh.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L444-L628` → after: `L211-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L211-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L211-L228) · [Before (L444-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L444-L628)

```diff
-             gZ = fZ
-           } else gZ = fZ
-         }
-         return this.active++, !0
-       }
-       step(ZZ, fZ, QZ) {
-         for (const aZ of this.drips) {
-           if (aZ.phase === XZ.Free) continue;
-           if (aZ.timer -= fZ, aZ.timer > 0) continue;
-           if (aZ.phase === XZ.Hanging) {
-             this.falls[aZ.drop].emit(ZZ, aZ.at, QZ) && (aZ.phase = XZ.Falling, aZ.timer = aZ.drop ? WZ(aZ.drop) + .05 : oZ);
-             continue
-           }
-           const sZ = this.at;
-           sZ[0] = aZ.at[0], sZ[1] = aZ.at[1] + nZ - aZ.drop / 4 + .03, sZ[2] = aZ.at[2], aZ.speck && !this.land.emit(ZZ, sZ, QZ) || (aZ.phase = XZ.Free, this.active--)
-         }
- ... (169 more removed lines; see GitHub link above)
+           })
+         }), (0, nh.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, nh.jsx)(Zh.b, {
+             onClick: xh,
+             children: Wh("general:back")
+           })
+         }), (0, nh.jsxs)("div", {
+           className: "MatchListPageBody",
+           children: [(0, nh.jsxs)("h1", {
+             className: "MatchListPageTitle FullyFancyText",
+             children: [bh, null !== Bh && (0, nh.jsx)("span", {
+               className: "MatchListPageOwner SmallTextLight",
+               children: Bh
+             })]
+           }), oh]
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L631-L632` → after: `L231-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L231-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L231-L238) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L631-L632)

```diff
-     function RZ(ZZ, fZ, QZ, aZ) {
-       return (ZZ - aZ[0]) ** 2 + (fZ - aZ[1]) ** 2 + (QZ - aZ[2]) ** 2
+     function Wh(hh) {
+       let {
+         children: bh
+       } = hh;
+       return (0, nh.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: bh
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L635-L636` → after: `L259-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L259-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L259-L291) · [Before (L635-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L635-L636)

```diff
-     function mZ(ZZ, fZ) {
-       ZZ[0] = fZ[0], ZZ[1] = fZ[1], ZZ[2] = fZ[2]
+     function Th(hh) {
+       let {
+         clips: bh,
+         saver: Bh,
+         goTo: Oh,
+         openFullList: Zh
+       } = hh;
+       const {
+         t: Rh
+       } = (0, kh.D)(), [nh, oh] = (0, xh.useState)(!1), Th = Hh(bh);
+       if (0 === Th.length) return null;
+       const fh = Th.length > Vh.e && !nh;
+       return (0, Wh.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, Wh.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+ ... (17 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L639-L640` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L294-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L294-L298) · [Before (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L639-L640)

```diff
-     function lZ(ZZ, fZ, QZ, aZ) {
-       ZZ[0] = fZ, ZZ[1] = QZ, ZZ[2] = aZ
+     function Hh(hh) {
+       const {
+         removed: bh
+       } = (0, nh.n)();
+       return hh.filter((hh => !bh.has(hh.key)))
```

#### 25. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L644-L645` → after: `L302-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L302-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L302-L383) · [Before (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L644-L645)

```diff
-       let [fZ, QZ] = ZZ;
-       return fZ + Math.random() * (QZ - fZ)
+       let {
+         clips: bh,
+         saver: Bh,
+         goTo: Vh
+       } = hh;
+       const {
+         t: Th,
+         selectedLanguage: Hh
+       } = (0, kh.D)(), [th, fh] = (0, xh.useState)(new Set), [Xh] = (0, xh.useState)(Date.now), Kh = (0, kh.p)(Hh.code, "homePage:profileTimeAgo");
+       return (0, Wh.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: bh.map((hh => {
+           const bh = (0, oh.u)(hh.game);
+           return (0, Wh.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, Wh.jsxs)("button", {
+ ... (66 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L647-L708` → after: `L385-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L385-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L385-L409) · [Before (L647-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L647-L708)

```diff
-     const wZ = 17,
-       jZ = Math.ceil(4.25),
-       BZ = 64,
-       Zf = 6 - .3 * Math.SQRT2,
-       ff = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
-         ],
-         alpha: 1,
-         size: [.05, .09],
-         life: [1.2, 2.2],
-         power: [.5, 1],
-         lift: -.1,
-         spread: .3,
-         count: 1,
- ... (46 more removed lines; see GitHub link above)
+   },
+   10780: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Ch
+     });
+     Bh(10645);
+     var xh = Bh(52),
+       Vh = Bh(1986),
+       kh = Bh(10744),
+       Oh = Bh(2639),
+       vh = Bh(1334),
+       Zh = Bh(1467),
+       Rh = Bh(1835),
+       nh = Bh(1937),
+       oh = Bh(1974),
+       Wh = Bh(1924),
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L710-L711` → after: `L411-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L411-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L411-L498) · [Before (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L710-L711)

```diff
-     function Nf(ZZ, fZ) {
-       return Math.ceil((fZ * ZZ.life[1] + 1) * ZZ.count)
+     function Ch() {
+       var hh;
+       const {
+         t: bh
+       } = (0, Zh.D)(), Bh = (0, oh.useNavigatePreserveSearch)(), Ch = (0, Vh.q)(), {
+         urlId: ih = ""
+       } = (0, Vh.t)(), {
+         userContext: Yh,
+         isUserContextUpdating: Qh
+       } = (0, Hh.e)(), [Lh, ph] = (0, xh.useState)({
+         status: "loading"
+       }), [dh, Ih] = (0, xh.useState)(0), Jh = (0, kh.n)().version, Sh = (0, xh.useRef)(null);
+       (0, xh.useEffect)((() => {
+         Oh.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), vh.f.close({
+ ... (72 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L713-L716` → after: `L500-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L500-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L500-L516) · [Before (L713-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L713-L716)

```diff
-     const gf = Nf(ff, 4),
-       If = Nf(Qf, .5),
-       Cf = Nf(af, .5),
-       Kf = Nf(sf, .6);
+   },
+   10686: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => th,
+       e: () => Hh,
+       h: () => Th,
+       l: () => oh,
+       o: () => Wh
+     });
+     var xh = Bh(10690),
+       Vh = Bh(395),
+       kh = Bh(1965),
+       Oh = Bh(93),
+       vh = Bh(1391),
+       Zh = Bh(10688);
+     const Rh = "~potg",
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L718-L719` → after: `L518-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L518-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L518-L523) · [Before (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L718-L719)

```diff
-     function vf(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       ZZ.xs[fZ] = QZ, ZZ.ys[fZ] = aZ, ZZ.zs[fZ] = sZ, ZZ.blockIds[fZ] = GZ, ZZ.surfaceYs[fZ] = pZ
+     function oh(hh, bh) {
+       const {
+         from: Bh,
+         followEntityId: Vh
+       } = bh, kh = null !== Vh && xh.e.test(Vh) ? `~${Vh}` : "";
+       return "start" === Bh ? "" === kh ? hh : `${hh}${nh}${kh}` : `${hh}${Rh}${kh}`
```

#### 30. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L723-L759` → after: `L527-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L527-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L527-L538) · [Before (L723-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L723-L759)

```diff
-       return {
-         xs: new Int32Array(BZ),
-         ys: new Int32Array(BZ),
-         zs: new Int32Array(BZ),
-         blockIds: new Uint16Array(BZ),
-         surfaceYs: new Float32Array(BZ)
-       }
-     }
-     class qf {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = ZZ, this.sounds = fZ, this.lava = new Uint8Array(65536), this.fluidColumn = CZ(), this.embers = new vZ.i(ff, gf, Gf), this.pops = new vZ.i(Qf, If, pf), this.popSmoke = new vZ.i(af, Cf, yf), this.smoke = new vZ.i(sf, Kf, rf), this.drips = new EZ(this.l … [truncated]
-         for (const QZ of function(ZZ) {
-             return yZ.filter((fZ => fZ.family === ZZ)).flatMap((ZZ => [ZZ.stillId, ZZ.sourceId, ZZ.fallingId, ...ZZ.flowingIds]))
-           }("lava")) this.lava[QZ] = 1;
-         this.eye = fZ ? new HZ(ZZ, this.lava) : null
- ... (21 more removed lines; see GitHub link above)
+       const hh = Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM);
+       return null === hh ? null : (Oh.currentUrl.removeSearchParam(Oh.MATCH_REPLAY_PARAM), function(hh) {
+         const bh = hh.includes(nh),
+           Bh = bh ? nh : Rh,
+           Vh = hh.indexOf(Bh),
+           kh = Vh < 0 ? hh : hh.slice(0, Vh);
+         if (!(0, xh.k)(kh)) return null;
+         if (Vh < 0) return {
+           key: kh,
+           start: {
+             from: "start",
+             followEntityId: null
```

#### 31. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L761-L807` → after: `L540-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L540-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L540-L546) · [Before (L761-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L761-L807)

```diff
-         }
-         const GZ = Math.min(fZ, 250) / 1e3;
-         this.emit(ZZ, GZ, QZ), sZ && this.drips.update(ZZ, GZ, this.frame)
-       }
-       dispose(ZZ) {
-         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(ZZ)
-       }
-       reset(ZZ) {
-         var fZ, QZ;
-         this.lights.clear(ZZ), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (fZ = this.eye) || void 0 === fZ || fZ … [truncated]
-       }
-       startSweep(ZZ) {
-         var fZ;
-         this.x0 = Math.floor(ZZ[0]) - 8, this.y0 = Math.floor(ZZ[1]) - 5, this.z0 = Math.floor(ZZ[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ZZ[0], this.ear[1] = ZZ[1] + YZ, this.ear[2] = ZZ[2], this.feetY = ZZ[1], this.band = 0, this.lights.KC(t … [truncated]
-       }
-       sweepBand(ZZ) {
- ... (31 more removed lines; see GitHub link above)
+         };
+         const Oh = hh.slice(Vh + Bh.length);
+         return "" === Oh || Oh.startsWith("~") ? {
+           key: kh,
+           start: {
+             from: bh ? "start" : "playOfTheGame",
+             followEntityId: xh.e.test(Oh.slice(1)) ? Oh.slice(1) : null
```

#### 32. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L809-L827` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L548-L549) · [Before (L809-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L809-L827)

```diff
-         }
-         var KZ, vZ, uZ;
-         (this.band++, 4 === this.band) && (this.lights.finish(ZZ), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, BZ), this.next = this.live, this.live = aZ, this.nearCount = Math.min(this.nearSeen, BZ), this.nearNext = this.nearLive, this.nearLive = sZ, this.dri … [truncated]
-       }
-       emit(ZZ, fZ, QZ) {
-         const aZ = this.count;
-         if (0 === aZ) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
-         var sZ;
-         (this.emberBudget = zf(this.emberBudget, aZ, 3, 4, fZ), this.popBudget = zf(this.popBudget, this.nearCount, 14, .5, fZ), this.smokeBudget = zf(this.smokeBudget, aZ, 6, .6, fZ), QZ && this.emberBudget >= 1 && this.pickCell(ZZ, this.live, aZ, 0) && this.embers.emit(ZZ, this … [truncated]
-       }
-       pickCell(ZZ, fZ, QZ, aZ) {
-         const sZ = Math.floor(Math.random() * QZ),
-           GZ = fZ.xs[sZ],
-           pZ = fZ.ys[sZ],
-           yZ = fZ.zs[sZ];
-         if (ZZ.getBlockId(GZ, pZ, yZ) !== fZ.blockIds[sZ] || 0 !== ZZ.getBlockId(GZ, pZ + 1, yZ)) return !1;
- ... (3 more removed lines; see GitHub link above)
+         } : null
+       }(hh))
```

#### 33. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L830-L831` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L552-L553) · [Before (L830-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L830-L831)

```diff
-     function zf(ZZ, fZ, QZ, aZ, sZ) {
-       return Math.min(ZZ + Math.min(fZ / QZ, aZ) * sZ, 2)
+     function Th() {
+       return Oh.currentUrl.getSearchParam(Oh.MATCH_REPLAY_PARAM)
```

#### 34. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L834-L845` → after: `L556-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L556-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L556-L570) · [Before (L834-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L834-L845)

```diff
-     function hf(ZZ, fZ) {
-       let QZ;
-       const sZ = new qf(ZZ, new OZ(ZZ, fZ));
-       return {
-         onCreate(ZZ) {
-           QZ = ZZ, (0, aZ.e)() && sZ.drawNoParticles()
-         },
-         onAfterRender(ZZ) {
-           sZ.onAfterRender(QZ, ZZ)
-         },
-         onClose() {
-           sZ.dispose(QZ)
+     function Hh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Th();
+       if (null === bh) return hh;
+       const Bh = new URL(hh, window.location.origin);
+       return Bh.searchParams.set(Oh.MATCH_REPLAY_PARAM, bh), Bh.pathname + Bh.search + Bh.hash
+     }
+     async function th(hh) {
+       (0, Zh.j)(Zh.d.matchDownloading);
+       try {
+         return {
+           bytes: await kh.c.getMatchReplay(await vh.userContextManager.getCurrentUserContext(), hh),
+           source: {
+             fileName: hh.slice(hh.lastIndexOf("/") + 1),
+             matchKey: hh
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L850` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L582) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L850)

```diff
-   65973: (ZZ, fZ, QZ) => {
+   10688: (hh, bh, Bh) => {
```

#### 36. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L852-L854` → after: `L584-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L584-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L584-L587) · [Before (L852-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L852-L854)

```diff
-       e: () => aZ,
-       i: () => yZ,
-       k: () => sZ
+       d: () => Oh,
+       h: () => Rh,
+       j: () => nh,
+       l: () => Zh
```

#### 37. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L856` → after: `L589-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L589-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L589-L701) · [Before (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L856)

```diff
-     const aZ = 1 / .6;
+     var xh = Bh(23);
+     const Vh = 1500,
+       kh = 1e3,
+       Oh = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (97 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L858-L863` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L703-L704) · [Before (L858-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L858-L863)

```diff
-     function sZ(ZZ, fZ, QZ) {
-       return {
-         at: ZZ,
-         colours: [fZ, QZ],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function Zh(hh) {
+       return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
```

#### 39. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L870-L949` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L708) · [Before (L870-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L870-L949)

```diff
-       const [
-         [fZ, QZ, aZ],
-         [sZ, GZ, pZ]
-       ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
-         minColor: [fZ, QZ, aZ, yZ],
-         maxColor: [sZ, GZ, pZ, rZ]
-       }, gZ = [{
-         timeFraction: 0,
-         ...NZ
-       }];
-       return ZZ.hold && gZ.push({
-         timeFraction: ZZ.hold,
-         ...NZ
-       }), gZ.push({
-         timeFraction: 1,
-         minColor: [fZ, QZ, aZ, 0],
- ... (64 more removed lines; see GitHub link above)
+       xh.i.OW("hideBottomMessage", hh.text)
```

#### 40. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L960-L962` → after: `L711-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L711-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L711-L718) · [Before (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L960-L962)

```diff
-     function pZ() {
-       return "undefined" !== typeof window && (ZZ = (0, sZ.isMobile)(), fZ = (0, aZ.d)(), ZZ && null !== fZ && GZ.has(fZ));
-       var ZZ, fZ
+     function nh(hh) {
+       var bh;
+       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
+       xh.i.OW("showBottomMessage", {
+         message: hh.text,
+         timeoutLength: Bh,
+         type: hh.type
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L965-L980` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L721) · [Before (L965-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L965-L980)

```diff
-   65990: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       h: () => yZ
-     });
-     var aZ = QZ(10264),
-       sZ = QZ(10316),
-       GZ = QZ(10320);
-     const pZ = sZ.i.map((ZZ => {
-       let {
-         dx: fZ,
-         dz: QZ
-       } = ZZ;
-       return [fZ, 0, QZ]
-     }));
- 
+   8428: (hh, bh, Bh) => {
```

#### 42. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L982-L983` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L723) · [Before (L982-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L982-L983)

```diff
-       const fZ = aZ.j[ZZ];
-       return !!fZ && ZZ !== aZ.b && !fZ.model && !fZ.iC && !1 !== fZ.solid && !fZ.pY
+       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 43. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L985-L1009` → after: `L725-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L725-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L725-L727) · [Before (L985-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L985-L1009)

```diff
-     class rZ {
-       constructor(ZZ) {
-         this.model = ZZ, this.reshapeOffsets = [...pZ, [0, -1, 0]]
-       }
-       handles(ZZ) {
-         const fZ = aZ.j[ZZ];
-         return (null === fZ || void 0 === fZ ? void 0 : fZ.model) === this.model && void 0 !== fZ.attachedTop
-       }
-       affects(ZZ) {
-         return this.handles(ZZ) || yZ(ZZ) || (0, GZ.p)(aZ.j[ZZ])
-       }
-       shape(ZZ, fZ, QZ, pZ, rZ) {
-         let NZ = this.handles(ZZ(fZ, QZ + 1, pZ)) ? sZ.f : 0;
-         return sZ.i.forEach(((rZ, gZ) => {
-           let {
-             dx: IZ,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Vh(hh) {
+       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
```

#### 44. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1012` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L734) · [Before (L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L1012)

```diff
-   8434: (ZZ, fZ, QZ) => {
+   10690: (hh, bh, Bh) => {
```

#### 45. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1014` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L736) · [Before (L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L1014)

```diff
-       c: () => sZ,
+       e: () => nh,
```

#### 46. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1017-L1018` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L739) · [Before (L1017-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L1017-L1018)

```diff
-       k: () => rZ,
-       n: () => pZ
+       k: () => Wh
```

#### 47. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1020-L1159` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L741-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L741-L743) · [Before (L1020-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L1020-L1159)

```diff
-     const aZ = ["sine", "triangle", "square", "sawtooth"],
-       sZ = 55,
-       GZ = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     const xh = {
+       reason: "matchNotKept"
+     };
```

#### 48. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1162` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L746) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L1162)

```diff
-       return "string" !== typeof ZZ ? ZZ : Object.hasOwn(GZ, ZZ) ? GZ[ZZ] : null
+       return "object" === typeof hh && null !== hh && hh.reason === xh.reason
```

#### 49. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1165-L1166` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L753-L754) · [Before (L1165-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L1165-L1166)

```diff
-     function yZ(ZZ, fZ, QZ) {
-       return Math.min(QZ, Math.max(fZ, ZZ))
+     function Rh(hh) {
+       return "string" === typeof hh && Zh.test(hh)
```

#### 50. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1170-L1191` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L761-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/132.js#L761-L763) · [Before (L1170-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/132.js#L1170-L1191)

```diff
-       const fZ = yZ(ZZ.durationMs, 10, 500),
-         QZ = yZ(ZZ.attackMs, 0, fZ),
-         {
-           intonation: sZ
-         } = ZZ;
-       return {
-         waveform: aZ.includes(ZZ.waveform) ? ZZ.waveform : "sine",
-         pitchHz: yZ(ZZ.pitchHz, 20, 4e3),
-         glideSemitones: yZ(ZZ.glideSemitones, -24, 24),
-         durationMs: fZ,
-         attackMs: QZ,
-         releaseMs: yZ(ZZ.releaseMs, 0, fZ - QZ),
-         lowpassHz: null === ZZ.lowpassHz ? null : yZ(ZZ.lowpassHz, 20, 2e4),
-         volume: yZ(ZZ.volume, 0, 2),
-         intonation: {
-           variationSemitones: yZ(sZ.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       return Rh(hh) || function(hh) {
+         return "string" === typeof hh && oh.test(hh)
+       }(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L5-L13` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L5-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L5-L7) · [Before (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L5-L13)

```diff
-     QZ.r(fZ), QZ.d(fZ, {
-       Howl: () => sZ.Howl,
-       Howler: () => sZ.Howler,
-       howlerOutput: () => rZ,
-       howlerResumed: () => bZ,
-       musicOutput: () => nZ,
-       readyAudioContext: () => WZ,
-       resumeHowler: () => cZ,
-       whenAudioOutput: () => qZ
+     Bh.d(bh, {
+       d: () => Nh,
+       e: () => ah
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L9-L28) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L15-L19)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
-     const yZ = sZ.Howler,
-       rZ = yZ;
+     var xh = Bh(8454),
+       Vh = Bh(429);
+     const kh = 120,
+       Oh = 260,
+       vh = 1.15,
+       Zh = 1.2,
+       Rh = 2,
+       nh = 1.08,
+       oh = .8,
+       Wh = .95,
+       Th = 8,
+       Hh = "[\"')\\]\u300d\u300f\uff09]*",
+       th = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Hh}$`),
+       fh = new RegExp(`[?\uff1f]${Hh}$`),
+       Xh = new RegExp(`[!\uff01]${Hh}$`),
+       Kh = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L30-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L30-L207) · [Before (L21-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L21-L29)

```diff
-     function NZ() {
-       var ZZ, fZ;
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
-       const QZ = navigator.audioSession;
-       let aZ;
-       "auto" === (null === QZ || void 0 === QZ ? void 0 : QZ.type) && (QZ.type = "ambient");
-       try {
-         aZ = new AudioContext({
-           sampleRate: 44100
+     function ih(hh) {
+       let bh = 2166136261;
+       for (let Bh = 0; Bh < hh.length; Bh++) bh ^= hh.charCodeAt(Bh), bh = Math.imul(bh, 16777619);
+       return (bh >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function Yh(hh) {
+       var bh;
+       if (wh.test(hh)) return 1;
+       const Bh = hh.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         xh = Bh.replace(/[^0-9]/g, "");
+       if (xh.length > 0 && !/\p{L}/u.test(Bh)) return Math.min(xh.length, 4);
+       const Vh = null !== (bh = Bh.match(Ch)) && void 0 !== bh ? bh : [];
+       if (0 === Vh.length) {
+         var kh, Oh;
+         const hh = null !== (kh = null === (Oh = Bh.match(/\p{L}/gu)) || void 0 === Oh ? void 0 : Oh.length) && void 0 !== kh ? kh : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L209-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L209-L246) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       Zh = new Map;
+     for (const Sb of vh) Zh.set(Sb.sourceId, Object.freeze({
+       kind: Sb,
+       state: "source",
+       distance: 0
+     })), Zh.set(Sb.fallingId, Object.freeze({
+       kind: Sb,
+       state: "falling",
+       distance: 0
+     })), Sb.flowingIds.forEach(((hh, bh) => {
+       Zh.set(hh, Object.freeze({
+         kind: Sb,
+         state: "flowing",
+         distance: bh + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L34-L35` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L248-L249) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L34-L35)

```diff
-       const sZ = aZ.createGain();
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       var Vh;
+       return xh
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L37-L47` → after: `L251-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L251-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L251-L774) · [Before (L37-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L37-L47)

```diff
-     yZ._mobileUnloaded = !0;
-     const gZ = yZ.volume.bind(sZ.Howler);
-     yZ.volume = function() {
-       return NZ(), gZ(...arguments)
-     };
-     const IZ = yZ.mute.bind(sZ.Howler);
-     yZ.mute = ZZ => (NZ(), IZ(ZZ));
-     const CZ = sZ.Howl.prototype,
-       KZ = CZ.init;
-     CZ.init = function(ZZ) {
-       return NZ(), KZ.call(this, ZZ)
+ 
+     function Th() {
+       let hh = 0;
+       for (const bh of vh) hh = Math.max(hh, bh.stillId, bh.sourceId, bh.fallingId, ...bh.flowingIds);
+       return hh
+     }
+     var Hh = Bh(65985),
+       th = Bh(45776);
+     class fh {
+       constructor() {
+         this.bounds = new Int32Array(6 * th.g), this.next = new Float64Array(4 * th.g), this.sent = new Float64Array(4 * th.g), this.Iq = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       wW(hh, bh, Bh, xh, Vh) {
+         this.midX = hh + xh / 2, this.midY = bh + Vh / 2, this.midZ = Bh + xh / 2;
+         const kh = this.bounds;
+         for (let Oh = 0; Oh < kh.length; Oh += 6) kh[Oh] = kh[Oh + 1] = kh[Oh + 2] = 2147483647, kh[Oh + 3] = kh[Oh + 4] = kh[Oh + 5] = -2147483648
+ ... (508 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L49-L50` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L776-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L776-L795) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L49-L50)

```diff
-     let vZ = [];
-     const uZ = yZ._setup;
+ 
+     function xb() {
+       return !0
+     }
+ 
+     function Vb(hh, bh, Bh, xh) {
+       return (hh - xh[0]) ** 2 + (bh - xh[1]) ** 2 + (Bh - xh[2]) ** 2
+     }
+ 
+     function kb(hh, bh) {
+       hh[0] = bh[0], hh[1] = bh[1], hh[2] = bh[2]
+     }
+ 
+     function Ob(hh, bh) {
+       vb(hh, bh[0] + .5, bh[1] + 1, bh[2] + .5)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L53` → after: `L798-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L798-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L798-L873) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L53)

```diff
-       yZ.ctx && yZ.masterGain ? ZZ() : vZ.push(ZZ)
+       let [bh, Bh] = hh;
+       return bh + Math.random() * (Bh - bh)
+     }
+     const Rb = 17,
+       nb = Math.ceil(4.25),
+       ob = 64,
+       Wb = 6 - .3 * Math.SQRT2,
+       Tb = {
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L57-L59` → after: `L877-L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L877-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L877-L882) · [Before (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L57-L59)

```diff
-       for (; yZ._html5AudioPool.length < yZ.html5PoolSize;) {
-         const ZZ = new Audio;
-         ZZ._unlocked = !0, yZ._releaseHtml5Audio(ZZ)
+       return {
+         xs: new Int32Array(ob),
+         ys: new Int32Array(ob),
+         zs: new Int32Array(ob),
+         blockIds: new Uint16Array(ob),
+         surfaceYs: new Float32Array(ob)
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L61-L63` → after: `L884-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L884-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L884-L912) · [Before (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L61-L63)

```diff
-       for (const fZ of yZ._howls)
-         if (!fZ._webAudio)
-           for (const QZ of fZ._getSoundIds()) {
+     }
+     class db {
+       constructor(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = hh, this.sounds = bh, this.lava = Uh, this.fluidColumn = Wh(), this.embers = new Hh.i(Tb, Cb, Xb), this.pops = new Hh.i(Hb, ib, Kb), this.popSmoke = new Hh.i(tb, Yb, mb), this.smoke = new Hh.i(fb, Qb, wb), this.drips = new ah(this.lava, this.fluidColu … [truncated]
+       }
+       get sourceCount() {
+         return this.count
+       }
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
+       }
+       onAfterRender(hh, bh) {
+         this.frame++;
+         const Bh = hh.particlesEnabled();
+         if (!Bh && !this.sounds) return void this.reset(hh);
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L65-L66` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L914) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L65-L66)

```diff
-             const aZ = null === (ZZ = fZ._soundById(QZ)) || void 0 === ZZ ? void 0 : ZZ._node;
-             aZ && !aZ._unlocked && (aZ._unlocked = !0, aZ.load())
+             null === (Oh = this.sounds) || void 0 === Oh || Oh.readAhead(hh, bh)
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L68-L87` → after: `L916-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L916-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L916-L943) · [Before (L68-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L68-L87)

```diff
-     }
-     yZ._setup = function() {
-       if (null === uZ || void 0 === uZ || uZ.call(this), yZ.ctx && yZ.masterGain && vZ.length > 0) {
-         const fZ = vZ;
-         vZ = [];
-         for (const QZ of fZ) try {
-           QZ()
-         } catch (ZZ) {
-           console.error("Audio output waiter failed", ZZ)
-         }
-       }
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
-       const ZZ = yZ.ctx;
-       if (yZ._audioUnlocked || !ZZ) return;
-       yZ.autoUnlock = !1;
-       const fZ = ZZ.createBuffer(1, 1, 22050);
- ... (4 more removed lines; see GitHub link above)
+         }
+         const vh = Math.min(bh, 250) / 1e3;
+         this.emit(hh, vh, Bh), Vh && this.drips.update(hh, vh, this.frame)
+       }
+       dispose(hh) {
+         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(hh)
+       }
+       reset(hh) {
+         var bh, Bh;
+         this.lights.clear(hh), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (bh = this.eye) || void 0 === bh || bh … [truncated]
+       }
+       startSweep(hh) {
+         var bh;
+         this.x0 = Math.floor(hh[0]) - 8, this.y0 = Math.floor(hh[1]) - 5, this.z0 = Math.floor(hh[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = hh[0], this.ear[1] = hh[1] + hb, this.ear[2] = hh[2], this.feetY = hh[1], this.band = 0, this.lights.wW(t … [truncated]
+       }
+       sweepBand(hh) {
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L89-L94` → after: `L945-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L945-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L945-L962) · [Before (L89-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L89-L94)

```diff
-           if (yZ._audioUnlocked) return;
-           null === (aZ = yZ._autoResume) || void 0 === aZ || aZ.call(yZ);
-           const sZ = ZZ.createBufferSource();
-           sZ.buffer = fZ, sZ.connect(ZZ.destination), sZ.start(0), ZZ.resume().catch((() => {})), sZ.onended = () => {
-             sZ.disconnect(0), yZ._audioUnlocked = !0, QZ.abort();
-             for (const ZZ of yZ._howls) ZZ._emit("unlock")
+           const Rh = bh[fh];
+           if (0 === Rh) continue;
+           this.lavaSeen = !0;
+           const nh = Oh + fh % Rb,
+             Th = Bh[fh],
+             Hh = Zh + Math.floor(fh / Rb);
+           if (this.lights.add(nh, vh, Th, Hh), this.dripping && this.drips.consider(hh, nh, Th, Hh), !hh.isBlockInLoadedChunk(nh, Th + 1, Hh) || 0 !== hh.getBlockId(nh, Th + 1, Hh)) continue;
+           null === (Wh = this.sounds) || void 0 === Wh || Wh.offer(nh, Th, Hh, Rh), this.seen++;
+           const th = this.seen <= ob ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             Xh = Th + 1 - (oh ? (15 & this.fluidColumn[Rh]) / 16 : 0);
+           th < ob && Lb(xh, th, nh, Th, Hh, Rh, Xh);
+           const Kh = nh + .5 - kh[0],
+             mh = Hh + .5 - kh[2],
+             wh = Math.max(Math.abs(Xh - kh[1]), Math.abs(Xh - this.feetY));
+           if (Kh * Kh + wh * wh + mh * mh <= Wb * Wb) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L97-L98` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L996-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L996-L997) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L97-L98)

```diff
-         rZ = () => {
-           zZ(), sZ()
+         onAfterRender(hh) {
+           Vh.onAfterRender(Bh, hh)
```

#### 15. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L100-L115` → after: `L999-L1009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L999-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L999-L1009) · [Before (L100-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L100-L115)

```diff
-         NZ = fZ => {
-           if (zZ(), "inTap" === aZ) {
-             if ("running" === ZZ.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sZ()
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
-             aZ = "inTap", sZ()
-           })))
-         };
-       for (const GZ of ["touchstart", "touchend"]) document.addEventListener(GZ, rZ, {
-         capture: !0,
-         signal: QZ.signal
-       });
-       for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
-         capture: !0,
-         signal: QZ.signal
-       })
+         onClose() {
+           Vh.dispose(Bh)
+         }
+       }
+     }
+   },
+   65985: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh,
+       i: () => vh,
+       k: () => Vh
```

#### 16. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L117-L118` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1011) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L117-L118)

```diff
-     let hZ = 0;
-     const oZ = null === (aZ = yZ._autoSuspend) || void 0 === aZ ? void 0 : aZ.bind(sZ.Howler);
+     const xh = 1 / .6;
```

#### 17. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L120-L129` → after: `L1013-L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1013-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1013-L1059) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L120-L129)

```diff
-     function nZ() {
-       WZ();
-       const {
-         ctx: ZZ,
-         masterGain: fZ
-       } = yZ;
-       return ZZ && fZ ? {
-         ctx: ZZ,
-         destination: fZ,
-         holdAwake: ZZ => {
+     function Vh(hh, bh, Bh) {
+       return {
+         at: hh,
+         colours: [bh, Bh],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const kh = {
+       kind: "smokePuff"
+     };
+ 
+     function Oh(hh) {
+       const [
+         [bh, Bh, xh],
+         [Vh, kh, Oh]
+       ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
+ ... (31 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L131-L147` → after: `L1061-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1061-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1061-L1104) · [Before (L131-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L131-L147)

```diff
-           (hZ += ZZ ? 1 : -1, ZZ) ? null === (fZ = yZ._autoResume) || void 0 === fZ || fZ.call(yZ): null === (QZ = yZ._autoSuspend) || void 0 === QZ || QZ.call(yZ)
-         },
-         sleep: () => {
-           var fZ;
-           if (hZ > 0 || "suspending" === yZ.state || "running" !== ZZ.state) return;
-           JZ(), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ);
-           const QZ = yZ._suspendTimer;
-           if (null === QZ || void 0 === QZ) return;
-           clearTimeout(QZ), yZ._suspendTimer = null, yZ.state = "suspending";
-           const aZ = () => {
-             var ZZ, fZ;
-             (yZ.state = "suspended", yZ._resumeAfterSuspend) && (delete yZ._resumeAfterSuspend, null === (ZZ = yZ._autoResume) || void 0 === ZZ || ZZ.call(yZ), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ))
-           };
-           ZZ.suspend().then(aZ, aZ)
-         },
-         wake: cZ
- ... (1 more removed lines; see GitHub link above)
+           return {
+             texture: null !== (Bh = hh.texture) && void 0 !== Bh ? Bh : hh.soft ? kh : "square_particle",
+             capacity: bh,
+             minLifeTime: hh.life[0] / xh,
+             maxLifeTime: hh.life[1] / xh,
+             minEmitPower: hh.power[0] * xh,
+             maxEmitPower: hh.power[1] * xh,
+             minSize: hh.size[0],
+             maxSize: hh.size[1],
+             emitRate: 0,
+             gravity: [0, hh.lift * xh * xh, 0],
+             dir1: [-hh.spread, 1, -hh.spread],
+             dir2: [hh.spread, 1, hh.spread],
+             colorGradients: hh.ramp ? (Vh = hh.ramp, Vh.map((hh => {
+               let {
+                 at: bh,
+ ... (28 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L151` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1116-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1116-L1117) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L151)

```diff
-       yZ._suspendTimer && (clearTimeout(yZ._suspendTimer), yZ._suspendTimer = null)
+       return "undefined" !== typeof window && (hh = (0, Vh.isMobile)(), bh = (0, xh.e)(), hh && null !== bh && kh.has(bh));
+       var hh, bh
```

#### 20. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L154-L158` → after: `L1136-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1136-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1136-L1163) · [Before (L154-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L154-L158)

```diff
-     function cZ() {
-       const ZZ = yZ.ctx;
-       if (ZZ && "running" !== ZZ.state) {
-         if ("suspending" === yZ.state) return yZ._resumeAfterSuspend = !0, void ZZ.resume().catch((() => {}));
-         JZ(), ZZ.resume().then(AZ, (() => {}))
+     function vh(hh) {
+       const bh = xh.l[hh];
+       return !!bh && hh !== xh.d && !bh.model && !bh.DW && !1 !== bh.solid && !bh.QG
+     }
+     class Zh {
+       constructor(hh) {
+         this.model = hh, this.reshapeOffsets = [...Oh, [0, -1, 0]]
+       }
+       handles(hh) {
+         const bh = xh.l[hh];
+         return (null === bh || void 0 === bh ? void 0 : bh.model) === this.model && void 0 !== bh.attachedTop
+       }
+       affects(hh) {
+         return this.handles(hh) || vh(hh) || (0, kh.s)(xh.l[hh])
+       }
+       shape(hh, bh, Bh, Oh, Zh) {
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L162-L163` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1316-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1316-L1317) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L162-L163)

```diff
-     function bZ() {
-       "suspending" !== yZ.state ? AZ() : yZ._resumeAfterSuspend = !0
+     function Oh(hh) {
+       return "string" !== typeof hh ? hh : Object.hasOwn(kh, hh) ? kh[hh] : null
```

#### 22. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L166-L170` → after: `L1320-L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1320-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1320-L1321) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L166-L170)

```diff
-     function AZ() {
-       var ZZ;
-       yZ.state = "running";
-       for (const fZ of yZ._howls) fZ._emit("resume");
-       null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
+     function vh(hh, bh, Bh) {
+       return Math.min(Bh, Math.max(bh, hh))
```

#### 23. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L173-L175` → after: `L1324-L1346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R1324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L1324-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/133.js#L1324-L1346) · [Before (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/133.js#L173-L175)

```diff
-     function WZ() {
-       var ZZ;
-       (yZ.volume(), yZ.ctx && yZ.autoUnlock) && (null === (ZZ = yZ._unlockAudio) || void 0 === ZZ || ZZ.call(yZ))
+     function Zh(hh) {
+       const bh = vh(hh.durationMs, 10, 500),
+         Bh = vh(hh.attackMs, 0, bh),
+         {
+           intonation: Vh
+         } = hh;
+       return {
+         waveform: xh.includes(hh.waveform) ? hh.waveform : "sine",
+         pitchHz: vh(hh.pitchHz, 20, 4e3),
+         glideSemitones: vh(hh.glideSemitones, -24, 24),
+         durationMs: bh,
+         attackMs: Bh,
+         releaseMs: vh(hh.releaseMs, 0, bh - Bh),
+         lowpassHz: null === hh.lowpassHz ? null : vh(hh.lowpassHz, 20, 2e4),
+         volume: vh(hh.volume, 0, 2),
+         intonation: {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [133, 134, 262];
+ export const ids = [134];
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L17` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L15-L17) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/134.js#L15-L17)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L23) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/134.js#L23)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/134.js#L35)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L79) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/134.js#L79)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L104) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/134.js#L104)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/134.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/134.js#L177)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [133, 135];
+ export const ids = [134, 135, 264];
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L106` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L4-L17) · [Before (L4-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/135.js#L4-L106)

```diff
-   39533: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       countDecodesAs: () => CZ,
-       decodedAudio: () => KZ
-     });
-     var aZ = QZ(6382),
-       sZ = QZ(1866),
-       GZ = QZ(8451);
-     const pZ = GZ.Howler,
-       yZ = new Map;
-     let rZ = 0;
-     const NZ = {
-         song: 0,
-         sound: 0
-       },
-       gZ = new WeakMap,
- ... (87 more removed lines; see GitHub link above)
+   14125: (hh, bh, Bh) => {
+     async function xh(hh) {
+       const bh = await fetch(hh, {
+         priority: "low"
+       });
+       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
+       const Bh = bh.body.getReader();
+       for (; !(await Bh.read()).done;);
+     }
+     Bh.d(bh, {
+       c: () => xh
+     })
+   },
+   8465: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L117-L119` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L28-L30) · [Before (L117-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/135.js#L117-L119)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L125` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L36) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/135.js#L125)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L137` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L48) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/135.js#L137)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L181` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L92) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/135.js#L181)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L206` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L117) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/135.js#L206)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L279` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/135.js#L190) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/135.js#L279)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [133, 135, 136];
+ export const ids = [134, 136, 137];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L4)

```diff
-   39533: (ZZ, fZ, QZ) => {
+   39497: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L9-L11)

```diff
-     var aZ = QZ(6382),
-       sZ = QZ(1866),
-       GZ = QZ(8451);
+     var xh = Bh(6461),
+       Vh = Bh(1876),
+       kh = Bh(8465);
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L50)

```diff
-               rZ += GZ - (null !== (aZ = null === (sZ = yZ.get(fZ)) || void 0 === sZ ? void 0 : sZ.bytes) && void 0 !== aZ ? aZ : 0), yZ.set(fZ, {
+               Zh += kh - (null !== (xh = null === (Vh = vh.get(bh)) || void 0 === Vh ? void 0 : Vh.bytes) && void 0 !== xh ? xh : 0), vh.set(bh, {
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L52)

```diff
-                 songBuffer: uZ(ZZ) ? QZ : null
+                 songBuffer: th(hh) ? Bh : null
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L67-L68` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L67-L68) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L67-L68)

```diff
-       return "song" === gZ.get(ZZ) && (0, sZ.l)("userAgentData" in navigator, navigator.userAgent)
-     }(0, aZ.f)(KZ);
+       return "song" === nh.get(hh) && (0, Vh.k)("userAgentData" in navigator, navigator.userAgent)
+     }(0, xh.h)(Th);
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L106)

```diff
-   39567: (ZZ, fZ, QZ) => {
+   14125: (hh, bh, Bh) => {
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L111) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L111)

```diff
-       if (!fZ.ok) throw new Error(`Fetching ${ZZ} failed: HTTP ${fZ.status}`);
+       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L116)

```diff
-       b: () => aZ
+       c: () => xh
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L119)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L130-L132` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L130-L132) · [Before (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L130-L132)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L138)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L150) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L150)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L194) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L194)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L219) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L219)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L292) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L292)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L296) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L296)

```diff
-   39545: (ZZ, fZ, QZ) => {
+   14156: (hh, bh, Bh) => {
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L303) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L303)

```diff
-         GZ: pZ = () => !1
+         Zh: Oh = () => !1
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L317)

```diff
-       b: () => aZ
+       e: () => xh
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L320) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L320)

```diff
-   39560: (ZZ, fZ, QZ) => {
+   14167: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L324-L325) · [Before (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L324-L325)

```diff
-       g: () => GZ,
-       j: () => sZ
+       h: () => kh,
+       k: () => Vh
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L378-L380` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L378-L380) · [Before (L378-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L378-L380)

```diff
-   39538: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => aZ
+   39501: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L384-L385` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L384-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L384-L386) · [Before (L384-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L384-L385)

```diff
-   39554: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
+   14162: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Wh,
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L387-L392` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L388-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L388-L392) · [Before (L387-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L387-L392)

```diff
-       f: () => KZ,
-       g: () => vZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(1265),
-       GZ = QZ(39560),
+       f: () => Hh
+     });
+     var xh = Bh(19),
+       Vh = Bh(1230),
+       kh = Bh(14167),
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L394) · [Before (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L394)

```diff
-       yZ = QZ(944);
+       vh = Bh(913);
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L398) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L398)

```diff
-           (0, sZ.b)(fZ(), (() => {
+           (0, Vh.e)(bh(), (() => {
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L402)

```diff
-         GZ = pZ.l.subscribe("appManagerUpdated|gameState", (fZ => {
+         kh = Oh.i.subscribe("appManagerUpdated|gameState", (bh => {
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L412) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L412)

```diff
-             return (0, sZ.f)(QZ) || "inGame" === QZ && !ZZ.settled
+             return (0, Vh.h)(Bh) || "inGame" === Bh && !hh.settled
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L427) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L427)

```diff
-           pZ.l.unsubscribe(GZ)
+           Oh.i.unsubscribe(kh)
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L431-L433` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L431-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L431-L433) · [Before (L431-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L431-L433)

```diff
-     const NZ = () => aZ.e.get("gameState"),
-       gZ = rZ(GZ.g, NZ, yZ.i),
-       IZ = rZ(GZ.j, NZ, yZ.i),
+     const Rh = () => xh.d.get("gameState"),
+       nh = Zh(kh.h, Rh, vh.h),
+       oh = Zh(kh.k, Rh, vh.h),
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L438-L445` → after: `L438-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L438-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L438-L454) · [Before (L438-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L438-L445)

```diff
-   39564: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => yZ
-     });
-     var aZ = QZ(13968),
-       sZ = QZ(39567),
-       GZ = QZ(8451),
-       pZ = QZ(39545);
+   14142: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh,
+       e: () => Zh
+     });
+     var xh = Bh(14148),
+       Vh = Bh(14125),
+       kh = Bh(8465),
+       Oh = Bh(14156);
+ 
+     function vh(hh, bh) {
+       return hh.find((hh => {
+         var Bh;
+         const xh = null === (Bh = /\.([^.]+)$/.exec(hh.split("?", 1)[0])) || void 0 === Bh ? void 0 : Bh[1];
+         return void 0 !== xh && bh(xh.toLowerCase())
+       }))
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L450-L455` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L459) · [Before (L450-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L450-L455)

```diff
-           const QZ = (sZ = (0, aZ.q)(fZ).src, GZ = ZZ.canPlay, sZ.find((ZZ => {
-             var fZ;
-             const QZ = null === (fZ = /\.([^.]+)$/.exec(ZZ.split("?", 1)[0])) || void 0 === fZ ? void 0 : fZ[1];
-             return void 0 !== QZ && GZ(QZ.toLowerCase())
-           })));
-           var sZ, GZ;
+           const Bh = vh((0, xh.r)(bh).src, hh.canPlay);
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L462-L463` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L466-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L466-L467) · [Before (L462-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L462-L463)

```diff
-         fZ.has(rZ) || (fZ.add(rZ), NZ.push(...sZ((0, aZ.j)(rZ).filter((ZZ => ZZ !== GZ)))));
-         const [gZ, IZ] = null !== (yZ = [...aZ.e].find((ZZ => {
+         bh.has(Zh) || (bh.add(Zh), Rh.push(...Vh((0, xh.l)(Zh).filter((hh => hh !== kh)))));
+         const [nh, oh] = null !== (vh = [...xh.b].find((hh => {
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L466` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L470) · [Before (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L466)

```diff
-         }))) && void 0 !== yZ ? yZ : [void 0, []];
+         }))) && void 0 !== vh ? vh : [void 0, []];
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L469` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L473) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L469)

```diff
-           for (const ZZ of IZ) fZ.has(ZZ) || (fZ.add(ZZ), NZ.push(...sZ((0, aZ.j)(ZZ))))
+           for (const hh of oh) bh.has(hh) || (bh.add(hh), Rh.push(...Vh((0, xh.l)(hh))))
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L471` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L475) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L471)

```diff
-         NZ.length > 0 && (0, pZ.b)(NZ, ZZ)
+         Rh.length > 0 && (0, Oh.e)(Rh, hh)
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L474-L475` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L478-L479) · [Before (L474-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L474-L475)

```diff
-       ...QZ(39554).c,
-       fetchFile: sZ.b,
+       ...Bh(14162).b,
+       fetchFile: Vh.c,
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L479-L480` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L483-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L483-L485) · [Before (L479-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L479-L480)

```diff
-   39569: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
+   39509: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => mh,
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L482-L483` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L487) · [Before (L482-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L482-L483)

```diff
-       g: () => zZ,
-       k: () => qZ
+       h: () => fh
```

#### 40. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L486` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L490) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L486)

```diff
-       sZ = QZ(8451);
+       Vh = Bh(8465);
```

#### 41. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L516` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L520) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L516)

```diff
-       ZZ !== vZ && (0, aZ.l)("audio") && (0, aZ.i)("audio", "lava: muffle " + (ZZ ? "on" : "off")), vZ = ZZ, hZ()
+       hh !== Hh && (0, xh.m)("audio") && (0, xh.h)("audio", "lava: muffle " + (hh ? "on" : "off")), Hh = hh, Kh()
```

#### 42. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L526-L527` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L530-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L530-L531) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L526-L527)

```diff
-       if (!fZ || !QZ) return IZ = null, void((0, aZ.l)("audio") && (0, aZ.i)("audio", `muffle: no audio output yet, not muffled (${null!==ZZ&&void 0!==ZZ?ZZ:"out"})`));
-       IZ = ZZ, null !== CZ && (clearTimeout(CZ), CZ = null), NZ && NZ.context === fZ && gZ || (NZ = fZ.createBiquadFilter(), NZ.type = "lowpass", NZ.Q.value = GZ[null !== ZZ && void 0 !== ZZ ? ZZ : "water"].q, gZ = !1);
+       if (!bh || !Bh) return oh = null, void((0, xh.m)("audio") && (0, xh.h)("audio", `muffle: no audio output yet, not muffled (${null!==hh&&void 0!==hh?hh:"out"})`));
+       oh = hh, null !== Wh && (clearTimeout(Wh), Wh = null), Rh && Rh.context === bh && nh || (Rh = bh.createBiquadFilter(), Rh.type = "lowpass", Rh.Q.value = kh[null !== hh && void 0 !== hh ? hh : "water"].q, nh = !1);
```

#### 43. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L537` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L541) · [Before (L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L537)

```diff
-         return gZ ? (qZ.setValueAtTime(qZ.value, hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(zZ.value, hZ), zZ.linearRampToValueAtTime(yZ, hZ + pZ)) : (qZ.setValueAtTime(uZ(fZ), hZ), zZ.cancelScheduledValues(hZ), zZ.setValueAtTime(yZ, hZ), NZ.connect(fZ.destination), QZ. … [truncated]
+         return nh ? (fh.setValueAtTime(fh.value, Kh), Xh.cancelScheduledValues(Kh), Xh.setValueAtTime(Xh.value, Kh), Xh.linearRampToValueAtTime(vh, Kh + Oh)) : (fh.setValueAtTime(th(bh), Kh), Xh.cancelScheduledValues(Kh), Xh.setValueAtTime(vh, Kh), Rh.connect(bh.destination), Bh. … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L552` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L556) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L552)

```diff
-       ZZ && ZZ.context === fZ && (ZZ.connect(fZ.destination), JZ(ZZ, NZ)), NZ.disconnect(), (0, aZ.l)("audio") && (0, aZ.i)("audio", "muffle: low-pass out of the graph")
+       hh && hh.context === bh && (hh.connect(bh.destination), lh(hh, Rh)), Rh.disconnect(), (0, xh.m)("audio") && (0, xh.h)("audio", "muffle: low-pass out of the graph")
```

#### 45. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L563-L566` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L567-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L567-L570) · [Before (L563-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L563-L566)

```diff
-   39577: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       e: () => aZ
+   39514: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh,
+       i: () => xh
```

#### 46. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L634` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/136.js#L638) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/136.js#L634)

```diff
-         return ZZ ? fZ : null
+         return hh ? bh : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [133, 137];
+ export const ids = [134, 137];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L4)

```diff
-   42707: (ZZ, fZ, QZ) => {
+   39497: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L6)

```diff
-       recoverAudio: () => yZ
+       countDecodesAs: () => Wh,
+       decodedAudio: () => Th
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L11` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L9-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L9-L32) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L8-L11)

```diff
-     var aZ = QZ(1173),
-       sZ = QZ(8451),
-       GZ = QZ(7631);
-     let pZ = null;
+     var xh = Bh(6461),
+       Vh = Bh(1876),
+       kh = Bh(8465);
+     const Oh = kh.Howler,
+       vh = new Map;
+     let Zh = 0;
+     const Rh = {
+         song: 0,
+         sound: 0
+       },
+       nh = new WeakMap,
+       oh = new WeakSet;
+ 
+     function Wh(hh, bh) {
+       return nh.set(hh, bh), hh
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L14-L31` → after: `L35-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L35-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L35-L103) · [Before (L14-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L14-L31)

```diff
-       var fZ;
-       const QZ = sZ.howlerOutput.ctx;
-       if (!QZ) return;
-       if (null === (fZ = pZ) || void 0 === fZ || fZ.abort(), pZ = null, "hidden" !== document.visibilityState && ("running" === QZ.state ? (0, sZ.howlerResumed)() : (0, sZ.resumeHowler)(), ZZ()), "running" === QZ.state) return;
-       const yZ = new AbortController;
-       pZ = yZ;
-       const rZ = ZZ => {
-         "running" !== QZ.state ? (0, aZ.b)(ZZ.timeStamp, sZ.resumeHowler) : yZ.abort()
-       };
-       for (const aZ of GZ.e) document.addEventListener(aZ, rZ, {
-         capture: !0,
-         signal: yZ.signal
-       });
-       QZ.addEventListener("statechange", (() => {
-         "running" === QZ.state && yZ.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (oh.has(hh)) return;
+       oh.add(hh);
+       const bh = 1 === hh.decodeAudioData.length,
+         Bh = hh.decodeAudioData.bind(hh);
+       hh.decodeAudioData = (hh, xh, Vh) => {
+         const kh = hh => {
+           const bh = Oh._howls.filter((hh => "loaded" !== hh._state));
+           try {
+             null === xh || void 0 === xh || xh(hh)
+           } finally {
+             const Bh = bh.find((hh => "loaded" === hh._state));
+             void 0 !== Bh && "string" === typeof Bh._src && function(hh, bh, Bh) {
+               var xh, Vh;
+               const kh = Bh.length * Bh.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
+                 Oh = nh.get(hh);
+               Zh += kh - (null !== (xh = null === (Vh = vh.get(bh)) || void 0 === Vh ? void 0 : Vh.bytes) && void 0 !== xh ? xh : 0), vh.set(bh, {
+ ... (53 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L34` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L106) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L34)

```diff
-   8451: (ZZ, fZ, QZ) => {
+   8465: (hh, bh, Bh) => {
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L45-L47` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L117-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L117-L119) · [Before (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L45-L47)

```diff
-     var aZ, sZ = QZ(8455),
-       GZ = QZ(1173),
-       pZ = QZ(7631);
+     var xh, Vh = Bh(8467),
+       kh = Bh(1123),
+       Oh = Bh(7675);
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L53` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L125) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L53)

```diff
-       if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
+       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L65` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L137) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L65)

```diff
-       sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
+       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L109` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L181) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L109)

```diff
-     }, (0, pZ.j)() && (yZ._unlockAudio = () => {
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L134` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L206) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L134)

```diff
-           } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
+           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L207` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/137.js#L279) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/137.js#L207)

```diff
-     oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
+     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/138.js#L3)

```diff
- export const ids = [138];
+ export const ids = [134, 138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L4-L21) · [Before (L5-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/138.js#L5-L9)

```diff
-   8455: (ZZ, fZ, QZ) => {
-     var aZ;
-     ! function() {
-       var sZ = function() {
-         this.init()
+   42673: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       recoverAudio: () => vh
+     });
+     var xh = Bh(1123),
+       Vh = Bh(8465),
+       kh = Bh(7675);
+     let Oh = null;
+ 
+     function vh(hh) {
+       var bh;
+       const Bh = Vh.howlerOutput.ctx;
+       if (!Bh) return;
+       if (null === (bh = Oh) || void 0 === bh || bh.abort(), Oh = null, "hidden" !== document.visibilityState && ("running" === Bh.state ? (0, Vh.howlerResumed)() : (0, Vh.resumeHowler)(), hh()), "running" === Bh.state) return;
+       const vh = new AbortController;
+       Oh = vh;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L23-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L23-L106) · [Before (L11-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/138.js#L11-L163)

```diff
-       sZ.prototype = {
-         init: function() {
-           var ZZ = this || GZ;
-           return ZZ._counter = 1e3, ZZ._html5AudioPool = [], ZZ.html5PoolSize = 10, ZZ._codecs = {}, ZZ._howls = [], ZZ._muted = !1, ZZ._volume = 1, ZZ._canPlayEvent = "canplaythrough", ZZ._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, Z … [truncated]
-         },
-         volume: function(ZZ) {
-           var fZ = this || GZ;
-           if (ZZ = parseFloat(ZZ), fZ.ctx || KZ(), "undefined" !== typeof ZZ && ZZ >= 0 && ZZ <= 1) {
-             if (fZ._volume = ZZ, fZ._muted) return fZ;
-             fZ.usingWebAudio && fZ.masterGain.gain.setValueAtTime(ZZ, GZ.ctx.currentTime);
-             for (var QZ = 0; QZ < fZ._howls.length; QZ++)
-               if (!fZ._howls[QZ]._webAudio)
-                 for (var aZ = fZ._howls[QZ]._getSoundIds(), sZ = 0; sZ < aZ.length; sZ++) {
-                   var pZ = fZ._howls[QZ]._soundById(aZ[sZ]);
-                   pZ && pZ._node && (pZ._node.volume = pZ._volume * ZZ)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const xh of kh.c) document.addEventListener(xh, Zh, {
+         capture: !0,
+         signal: vh.signal
+       });
+       Bh.addEventListener("statechange", (() => {
+         "running" === Bh.state && vh.abort()
+       }), {
+         signal: vh.signal
+       })
+     }
+   },
+   8465: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       Howl: () => Vh.Howl,
+       Howler: () => Vh.Howler,
+       howlerOutput: () => Zh,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L108-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L108-L136) · [Before (L165-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/138.js#L165-L168)

```diff
-       };
-       var GZ = new sZ,
-         pZ = function(ZZ) {
-           ZZ.src && 0 !== ZZ.src.length ? this.init(ZZ) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+       const hh = vh.ctx;
+       if (vh._audioUnlocked || !hh) return;
+       vh.autoUnlock = !1;
+       const bh = hh.createBuffer(1, 1, 22050);
+       vh._scratchBuffer = bh;
+       const Bh = new AbortController;
+       let xh = "afterPaint";
+       const Vh = () => {
+           var xh;
+           if (vh._audioUnlocked) return;
+           null === (xh = vh._autoResume) || void 0 === xh || xh.call(vh);
+           const Vh = hh.createBufferSource();
+           Vh.buffer = bh, Vh.connect(hh.destination), Vh.start(0), hh.resume().catch((() => {})), Vh.onended = () => {
+             Vh.disconnect(0), vh._audioUnlocked = !0, Bh.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L138-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L138-L172) · [Before (L170-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/138.js#L170-L266)

```diff
-       pZ.prototype = {
-         init: function(ZZ) {
-           var fZ = this;
-           return GZ.ctx || KZ(), fZ._autoplay = ZZ.autoplay || !1, fZ._format = "string" !== typeof ZZ.format ? ZZ.format : [ZZ.format], fZ._html5 = ZZ.html5 || !1, fZ._muted = ZZ.mute || !1, fZ._loop = ZZ.loop || !1, fZ._pool = ZZ.pool || 5, fZ._preload = "boolean" !== typeof ZZ … [truncated]
-             method: ZZ.xhr && ZZ.xhr.method ? ZZ.xhr.method : "GET",
-             headers: ZZ.xhr && ZZ.xhr.headers ? ZZ.xhr.headers : null,
-             withCredentials: !(!ZZ.xhr || !ZZ.xhr.withCredentials) && ZZ.xhr.withCredentials
-           }, fZ._duration = 0, fZ._state = "unloaded", fZ._sounds = [], fZ._endTimers = {}, fZ._queue = [], fZ._playLock = !1, fZ._onend = ZZ.onend ? [{
-             fn: ZZ.onend
-           }] : [], fZ._onfade = ZZ.onfade ? [{
-             fn: ZZ.onfade
-           }] : [], fZ._onload = ZZ.onload ? [{
-             fn: ZZ.onload
-           }] : [], fZ._onloaderror = ZZ.onloaderror ? [{
-             fn: ZZ.onloaderror
-           }] : [], fZ._onplayerror = ZZ.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const kh of ["touchstart", "touchend"]) document.addEventListener(kh, Zh, {
+         capture: !0,
+         signal: Bh.signal
+       });
+       for (const kh of Oh.b) document.addEventListener(kh, Rh, {
+         capture: !0,
+         signal: Bh.signal
+       })
+     });
+     let Kh = 0;
+     const mh = null === (xh = vh._autoSuspend) || void 0 === xh ? void 0 : xh.bind(Vh.Howler);
+ 
+     function wh() {
+       Qh();
+       const {
+         ctx: hh,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L174-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L174-L188) · [Before (L268-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/138.js#L268-L891)

```diff
-           if (!(NZ >= KZ)) {
-             var uZ = yZ._node;
-             if (QZ._webAudio) {
-               var qZ = function() {
-                 QZ._playLock = !1, vZ(), QZ._refreshBuffer(yZ);
-                 var ZZ = yZ._muted || QZ._muted ? 0 : yZ._volume;
-                 uZ.gain.setValueAtTime(ZZ, GZ.ctx.currentTime), yZ._playStart = GZ.ctx.currentTime, "undefined" === typeof uZ.bufferSource.start ? yZ._loop ? uZ.bufferSource.noteGrainOn(0, NZ, 86400) : uZ.bufferSource.noteGrainOn(0, NZ, gZ) : yZ._loop ? uZ.bufferSource.start(0, N … [truncated]
-                   QZ._emit("play", yZ._id), QZ._loadQueue()
-                 }), 0)
-               };
-               "running" === GZ.state && "interrupted" !== GZ.ctx.state ? qZ() : (QZ._playLock = !0, QZ.once("resume", qZ), QZ._clearTimer(yZ._id))
-             } else {
-               var zZ = function() {
-                 uZ.currentTime = NZ, uZ.muted = yZ._muted || QZ._muted || GZ._muted || uZ.muted, uZ.volume = yZ._volume * GZ.volume(), uZ.playbackRate = yZ._rate;
-                 try {
-                   var aZ = uZ.play();
- ... (608 more removed lines; see GitHub link above)
+           hh.suspend().then(xh, xh)
+         },
+         wake: Ch
+       } : null
+     }
+ 
+     function lh() {
+       vh._suspendTimer && (clearTimeout(vh._suspendTimer), vh._suspendTimer = null)
+     }
+ 
+     function Ch() {
+       const hh = vh.ctx;
+       if (hh && "running" !== hh.state) {
+         if ("suspending" === vh.state) return vh._resumeAfterSuspend = !0, void hh.resume().catch((() => {}));
+         lh(), hh.resume().then(Yh, (() => {}))
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L190-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/138.js#L190-L209) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/138.js#L893)

```diff
-     }()
+     }
+ 
+     function ih() {
+       "suspending" !== vh.state ? Yh() : vh._resumeAfterSuspend = !0
+     }
+ 
+     function Yh() {
+       var hh;
+       vh.state = "running";
+       for (const bh of vh._howls) bh._emit("resume");
+       null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
+     }
+ 
+     function Qh() {
+       var hh;
+       (vh.volume(), vh.ctx && vh.autoUnlock) && (null === (hh = vh._unlockAudio) || void 0 === hh || hh.call(vh))
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L182` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L5-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L5-L163) · [Before (L4-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/139.js#L4-L182)

```diff
-   8475: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => CZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
-     function CZ(ZZ) {
-       let {
- ... (163 more removed lines; see GitHub link above)
+   8467: (hh, bh, Bh) => {
+     var xh;
+     ! function() {
+       var Vh = function() {
+         this.init()
+       };
+       Vh.prototype = {
+         init: function() {
+           var hh = this || kh;
+           return hh._counter = 1e3, hh._html5AudioPool = [], hh.html5PoolSize = 10, hh._codecs = {}, hh._howls = [], hh._muted = !1, hh._volume = 1, hh._canPlayEvent = "canplaythrough", hh._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, h … [truncated]
+         },
+         volume: function(hh) {
+           var bh = this || kh;
+           if (hh = parseFloat(hh), bh.ctx || Th(), "undefined" !== typeof hh && hh >= 0 && hh <= 1) {
+             if (bh._volume = hh, bh._muted) return bh;
+             bh.usingWebAudio && bh.masterGain.gain.setValueAtTime(hh, kh.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L184-L248` → after: `L165-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L165-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L165-L782) · [Before (L184-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/139.js#L184-L248)

```diff
-       }), [QZ, ...fZ]);
-       return [yZ, (0, aZ.useCallback)((ZZ => {
-         rZ((fZ => "loaded" === fZ.status ? {
-           status: "loaded",
-           data: ZZ(fZ.data)
-         } : fZ))
-       }), [])]
-     }
- 
-     function GZ(ZZ, fZ, QZ, aZ) {
-       return sZ(ZZ, fZ, QZ, aZ)[0]
-     }
- 
-     function pZ() {
-       for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-       return fZ.some((ZZ => "error" === ZZ.status)) ? "error" : fZ.some((ZZ => "loading" === ZZ.status)) ? "loading" : "ready"
- ... (49 more removed lines; see GitHub link above)
+       };
+       var kh = new Vh,
+         Oh = function(hh) {
+           hh.src && 0 !== hh.src.length ? this.init(hh) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       Oh.prototype = {
+         init: function(hh) {
+           var bh = this;
+           return kh.ctx || Th(), bh._autoplay = hh.autoplay || !1, bh._format = "string" !== typeof hh.format ? hh.format : [hh.format], bh._html5 = hh.html5 || !1, bh._muted = hh.mute || !1, bh._loop = hh.loop || !1, bh._pool = hh.pool || 5, bh._preload = "boolean" !== typeof hh … [truncated]
+             method: hh.xhr && hh.xhr.method ? hh.xhr.method : "GET",
+             headers: hh.xhr && hh.xhr.headers ? hh.xhr.headers : null,
+             withCredentials: !(!hh.xhr || !hh.xhr.withCredentials) && hh.xhr.withCredentials
+           }, bh._duration = 0, bh._state = "unloaded", bh._sounds = [], bh._endTimers = {}, bh._queue = [], bh._playLock = !1, bh._onend = hh.onend ? [{
+             fn: hh.onend
+           }] : [], bh._onfade = hh.onfade ? [{
+             fn: hh.onfade
+ ... (602 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L250-L253` → after: `L784-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L784-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L784-L789) · [Before (L250-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/139.js#L250-L253)

```diff
-         for (let rZ = sZ.exec(ZZ); rZ; rZ = sZ.exec(ZZ)) {
-           const QZ = CZ(ZZ, fZ, rZ.index) - rZ.index;
-           if (rZ[0] = rZ[0].slice(QZ), rZ.index += QZ, GZ.push(rZ), !fZ.global) break;
-           sZ.lastIndex = pZ(rZ)
+         for (var kh = xh._getSoundIds(Bh), Oh = 0; Oh < kh.length; Oh++) {
+           var vh = xh._soundById(kh[Oh]);
+           if (vh) {
+             if ("number" !== typeof hh) return vh._stereo;
+             vh._stereo = hh, vh._pos = [hh, 0, 0], vh._node && (vh._pannerAttr.panningModel = "equalpower", vh._panner && vh._panner.pan || bh(vh, Vh), "spatial" === Vh ? "undefined" !== typeof vh._panner.positionX ? (vh._panner.positionX.setValueAtTime(hh, Howler.ctx.currentTime … [truncated]
+           }
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L256-L263` → after: `L792-L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L792-L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L792-L811) · [Before (L256-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/139.js#L256-L263)

```diff
-       }(ZZ, fZ, QZ.notAfter) : function(ZZ, fZ, QZ) {
-         const aZ = new RegExp(fZ.source, `${fZ.flags.replace(/[gy]/g,"")}g`),
-           sZ = [];
-         for (let GZ = aZ.exec(ZZ); GZ; GZ = aZ.exec(ZZ))
-           if (!QZ || QZ(GZ)) {
-             if (sZ.push(GZ), !fZ.global) break;
-             "" === GZ[0] && (aZ.lastIndex = CZ(ZZ, fZ, aZ.lastIndex))
-           } else aZ.lastIndex = CZ(ZZ, fZ, GZ.index);
+       }, Howl.prototype.pos = function(hh, Bh, xh, Vh) {
+         var kh = this;
+         if (!kh._webAudio) return kh;
+         if ("loaded" !== kh._state) return kh._queue.push({
+           event: "pos",
+           action: function() {
+             kh.pos(hh, Bh, xh, Vh)
+           }
+         }), kh;
+         if (Bh = "number" !== typeof Bh ? 0 : Bh, xh = "number" !== typeof xh ? -.5 : xh, "undefined" === typeof Vh) {
+           if ("number" !== typeof hh) return kh._pos;
+           kh._pos = [hh, Bh, xh]
+         }
+         for (var Oh = kh._getSoundIds(Vh), vh = 0; vh < Oh.length; vh++) {
+           var Zh = kh._soundById(Oh[vh]);
+           if (Zh) {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L265-L473` → after: `L813-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L813-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L813-L891) · [Before (L265-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/139.js#L265-L473)

```diff
-       }(ZZ, fZ, QZ)
-     }
- 
-     function gZ(ZZ, fZ, QZ, aZ) {
-       let sZ = "",
-         GZ = 0;
-       for (const pZ of NZ(ZZ, fZ, QZ)) sZ += ZZ.slice(GZ, pZ.index) + aZ(pZ), GZ = pZ.index + pZ[0].length;
-       return sZ + ZZ.slice(GZ)
-     }
- 
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = [];
-       let sZ = 0;
-       for (const GZ of NZ(ZZ, fZ, QZ)) aZ.push(ZZ.slice(sZ, GZ.index)), sZ = GZ.index + GZ[0].length;
-       return [...aZ, ZZ.slice(sZ)]
-     }
- ... (193 more removed lines; see GitHub link above)
+       }, Howl.prototype.orientation = function(hh, Bh, xh, Vh) {
+         var kh = this;
+         if (!kh._webAudio) return kh;
+         if ("loaded" !== kh._state) return kh._queue.push({
+           event: "orientation",
+           action: function() {
+             kh.orientation(hh, Bh, xh, Vh)
+           }
+         }), kh;
+         if (Bh = "number" !== typeof Bh ? kh._orientation[1] : Bh, xh = "number" !== typeof xh ? kh._orientation[2] : xh, "undefined" === typeof Vh) {
+           if ("number" !== typeof hh) return kh._orientation;
+           kh._orientation = [hh, Bh, xh]
+         }
+         for (var Oh = kh._getSoundIds(Vh), vh = 0; vh < Oh.length; vh++) {
+           var Zh = kh._soundById(Oh[vh]);
+           if (Zh) {
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L475-L479` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L893-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/139.js#L893-L894) · [Before (L475-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/139.js#L475-L479)

```diff
-       return aZ
-     }
-   },
-   10169: () => {},
-   8472: () => {}
+     }()
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L4-L17) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   55201: ZZ => {
+   8484: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Wh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L7` → after: `L19-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L19-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L19-L47) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L6-L7)

```diff
-       var fZ = new Error("Cannot find module '" + ZZ + "'");
-       throw fZ.code = "MODULE_NOT_FOUND", fZ
+       let {
+         game: bh,
+         defer: Bh = !1
+       } = hh;
+       const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
+         Hh = void 0 !== Th.blurhash;
+       return (0, oh.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
+           loaderType: "Secondary"
+         }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
+           className: Vh()("SchematicImage", nh.e, {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L11` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L50) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L11)

```diff
-   55259: (ZZ, fZ, QZ) => {
+   10183: (hh, bh, Bh) => {
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L14-L24` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L53-L56) · [Before (L14-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L14-L24)

```diff
-       d: () => sZ
-     });
-     const aZ = "Sends one question to the AI",
-       sZ = {
-         title: aZ,
-         "data-asks-ai": !0
-       }
-   },
-   55166: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
+       g: () => oh,
+       h: () => Hh,
+       j: () => Th,
+       l: () => Wh
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L26-L2318` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L58-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L58-L67) · [Before (L26-L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L26-L2318)

```diff
-     const aZ = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (2277 more removed lines; see GitHub link above)
+     Bh(10190);
+     var xh = Bh(52),
+       Vh = Bh(1981),
+       kh = Bh(1467),
+       Oh = Bh(1835),
+       vh = Bh(1974),
+       Zh = Bh(1388),
+       Rh = Bh(10199),
+       nh = Bh(1364);
+     const oh = (0, xh.createContext)(!1);
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L2320-L3097` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L69-L71) · [Before (L2320-L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L2320-L3097)

```diff
- 	}
- 	/** Game API */
- 	declare const api: GameApi;
- type EntityId = string
- type Pos = [number, number, number]
- type LifeformId = EntityId
- type PlayerId = LifeformId
- type PlayerDbId = string
- type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
- interface PlayerAttemptDamageOtherPlayerOpts {
- 	eId: PlayerId
- 	hitEId: PlayerId
- 	attemptedDmgAmt: number
- 	withItem: string
- 	bodyPartHit?: LifeformBodyPart
- 	attackDir?: number[]
- ... (762 more removed lines; see GitHub link above)
+     function Wh() {
+       return (0, xh.useContext)(oh)
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3099-L3100` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L73-L78) · [Before (L3099-L3100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L3099-L3100)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+     function Th() {
+       const {
+         userContext: hh
+       } = (0, Zh.e)(), [bh] = (0, Vh.e)();
+       return bh.get(Rh.q) === Rh.n && hh.playerHasRank("developer")
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3102` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L80-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L80-L94) · [Before (L3102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L3102)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function Hh(hh) {
+       let {
+         to: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)();
+       return (0, nh.jsxs)(vh.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: bh,
+         children: [(0, nh.jsx)(Oh.b, {
+           name: "eye"
+         }), Bh("creatorMonetise:viewAsCreator")]
+       })
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3104` → after: `L96-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L96-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L96-L139) · [Before (L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L3104)

```diff
- 	keepScopeOnShot?: boolean
+     function th(hh) {
+       let {
+         name: bh,
+         exitTo: Bh,
+         tabTo: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, kh.D)(), [Zh, Rh] = Vh("creatorMonetise:viewingAs", {
+         name: "\x01"
+       }).split("\x01");
+       return (0, nh.jsxs)("div", {
+         className: "CreatorViewBar",
+         children: [(0, nh.jsxs)("span", {
+           className: "CreatorViewBarText",
+           children: [(0, nh.jsx)(Oh.b, {
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3106` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L141-L145) · [Before (L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L3106)

```diff
- 	aimZoomFactor?: number
+     function vh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Bh = (0, Vh.l)((0, xh.e)(hh), "monetise");
+       return bh ? `${Bh}&${kh}=${Oh}` : Bh
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3108-L3117` → after: `L147-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L147-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L147-L162) · [Before (L3108-L3117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L3108-L3117)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function Zh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Bh = `${Vh.p.monetise}/${encodeURIComponent(hh)}`;
+       return bh ? `${Bh}?${kh}=${Oh}` : Bh
+     }
+     const Rh = "/docs/how-to-monetise-your-game"
+   },
+   10166: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Zh
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(734),
+       Oh = Bh(1467),
+       vh = Bh(1364);
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3119-L3241` → after: `L164-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L164-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L164-L189) · [Before (L3119-L3241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L3119-L3241)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function Zh(hh) {
+       let {
+         ccu: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Oh.D)();
+       return (0, vh.jsxs)("div", {
+         className: Vh()("StudioLiveCcu", {
+           StudioLiveCcuUnknown: null === bh
+         }),
+         children: [(0, vh.jsx)("span", {
+           className: "StudioLiveCcuDot"
+         }), Bh("studio:liveCcu", {
+           players: null === bh ? "-" : (0, kh.B)(bh)
+         })]
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3243-L3245` → after: `L191-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L191-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L191-L223) · [Before (L3243-L3245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L3243-L3245)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function Vh(hh, bh, Bh, Vh) {
+       let {
+         keepOnReload: kh,
+         keepOnFailedReload: Oh = !1
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [vh, Zh] = (0, xh.useState)({
+         status: "loading"
+       });
+       (0, xh.useEffect)((() => {
+         if (!Bh) return;
+         let bh = !1;
+         return Zh((hh => "loaded" === hh.status && !0 === (null === kh || void 0 === kh ? void 0 : kh(hh.data)) ? hh : {
+           status: "loading"
+         })), hh().then((hh => {
+           bh || Zh({
+             status: "loaded",
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L3247-L4189` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L225-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L225-L227) · [Before (L3247-L4189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L3247-L4189)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (927 more removed lines; see GitHub link above)
+     function kh(hh, bh, Bh, xh) {
+       return Vh(hh, bh, Bh, xh)[0]
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4191-L4452` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L229-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L229-L232) · [Before (L4191-L4452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4191-L4452)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (246 more removed lines; see GitHub link above)
+     function Oh() {
+       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+       return bh.some((hh => "error" === hh.status)) ? "error" : bh.some((hh => "loading" === hh.status)) ? "loading" : "ready"
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4454` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L234) · [Before (L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4454)

```diff
-   8460: (ZZ, fZ, QZ) => {
+   8471: (hh, bh, Bh) => {
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4462-L4463` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L242) · [Before (L4462-L4463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4462-L4463)

```diff
-       h: () => NZ,
-       j: () => yZ,
+       i: () => Rh,
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4469` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L248-L249) · [Before (L4469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4469)

```diff
-       t: () => IZ
+       v: () => nh,
+       z: () => oh
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4483` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L263) · [Before (L4483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4483)

```diff
-       return ZZ.index > 0 && new RegExp(`[${fZ}]`).test(ZZ.input[ZZ.index - 1])
+       return hh.index > 0 && new RegExp(`[${bh}]`).test(hh.input[hh.index - 1])
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4491` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L271) · [Before (L4491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4491)

```diff
-           sZ = new RegExp(`[^${QZ}](?:${fZ.source})`, `${aZ}g`),
+           Vh = new RegExp(`[^${Bh}](?:${bh.source})`, `${xh}g`),
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4497` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L277) · [Before (L4497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4497)

```diff
-           yZ = new RegExp(`(?:${fZ.source})`, `${aZ}y`).exec(ZZ);
+           vh = new RegExp(`(?:${bh.source})`, `${xh}y`).exec(hh);
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4509` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L289) · [Before (L4509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4509)

```diff
-         const aZ = new RegExp(fZ.source, `${fZ.flags.replace(/[gy]/g,"")}g`),
+         const xh = new RegExp(bh.source, `${bh.flags.replace(/[gy]/g,"")}g`),
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4536` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L316) · [Before (L4536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4536)

```diff
-       return QZ + (fZ.unicode && (null !== (aZ = ZZ.codePointAt(QZ)) && void 0 !== aZ ? aZ : 0) > 65535 ? 2 : 1)
+       return Bh + (bh.unicode && (null !== (xh = hh.codePointAt(Bh)) && void 0 !== xh ? xh : 0) > 65535 ? 2 : 1)
```

#### 24. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4539` → after: `L319-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L319-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L319-L437) · [Before (L4539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4539)

```diff
-   55247: ZZ => {
+   10122: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh,
+       i: () => vh,
+       l: () => kh,
+       o: () => Vh
+     });
+     var xh = Bh(10064);
+ 
+     function Vh(hh) {
+       return hh.split(" / ").pop()
+     }
+ 
+     function kh(hh, bh) {
+       return /^-?\d+$/.test(bh) ? `${hh} ${bh}` : bh
+     }
+ ... (103 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4541-L4542` → after: `L439-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L439-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L439-L507) · [Before (L4541-L4542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4541-L4542)

```diff
-       var fZ = new Error("Cannot find module '" + ZZ + "'");
-       throw fZ.code = "MODULE_NOT_FOUND", fZ
+       return hh.length > 3 && hh.endsWith("s") && !hh.endsWith("ss") ? hh.slice(0, -1) : hh
+     }
+   },
+   10064: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh,
+       f: () => kh,
+       g: () => Oh,
+       i: () => Vh,
+       m: () => vh,
+       p: () => nh,
+       r: () => Zh
+     });
+     const xh = "All Game Categories",
+       Vh = 120,
+       kh = 200,
+ ... (53 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4546-L4553` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L510-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/140.js#L510-L511) · [Before (L4546-L4553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/140.js#L4546-L4553)

```diff
-   55192: () => {},
-   55230: () => {},
-   55216: () => {},
-   55251: () => {},
-   55222: () => {},
-   55220: () => {},
-   55209: () => {},
-   55239: () => {}
+   10190: () => {},
+   8482: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L4-L17)

```diff
-   8475: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => CZ
-     });
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
+   55325: hh => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L19-L44` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L6-L7) · [Before (L19-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L19-L44)

```diff
-       let {
-         game: fZ
-       } = ZZ;
-       const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
-         KZ = void 0 !== CZ.blurhash;
-       return (0, IZ.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
-           loaderType: "Secondary"
-         }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
-           className: sZ()("SchematicImage", gZ.i, {
-             SchematicImageFadeIn: CZ.fadeIn && !KZ
-           }),
-           style: (0, gZ.e)(CZ),
- ... (10 more removed lines; see GitHub link above)
+       var bh = new Error("Cannot find module '" + hh + "'");
+       throw bh.code = "MODULE_NOT_FOUND", bh
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L47-L49` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L11-L14) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L47-L49)

```diff
-   8465: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => WZ
+   55390: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh,
+       d: () => Vh
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L51-L72` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L16-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L16-L35) · [Before (L51-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L51-L72)

```diff
-     QZ(8472);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(481),
-       yZ = QZ(1331),
-       rZ = QZ(746),
-       NZ = QZ(1509),
-       gZ = QZ(1422),
-       IZ = QZ(1957),
-       CZ = QZ(8475),
-       KZ = QZ(1909),
-       vZ = QZ(8482),
-       uZ = QZ(1923),
-       qZ = QZ(1970),
-       zZ = QZ(3124),
- ... (6 more removed lines; see GitHub link above)
+     const xh = "Sends one question to the AI",
+       Vh = {
+         title: xh,
+         "data-asks-ai": !0
+       }
+   },
+   55300: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
+     });
+     const xh = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L74-L120` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L37-L41) · [Before (L74-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L74-L120)

```diff
-     function AZ() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)(), fZ = (0, qZ.useNavigatePreserveSearch)(), QZ = (0, nZ.n)(), sZ = (0, aZ.useMemo)((() => [...oZ.c].sort(((fZ, aZ) => {
-         var sZ, GZ;
-         const pZ = (null !== (sZ = (0, nZ.d)(aZ, QZ)) && void 0 !== sZ ? sZ : 0) - (null !== (GZ = (0, nZ.d)(fZ, QZ)) && void 0 !== GZ ? GZ : 0);
-         return 0 !== pZ ? pZ : (0, cZ.s)(fZ, ZZ).localeCompare((0, cZ.s)(aZ, ZZ))
-       }))), [QZ, ZZ]);
-       return (0, bZ.jsxs)(bZ.Fragment, {
-         children: [(0, bZ.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, bZ.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: ZZ("studio:firstPartyGames")
-           })
-         }), (0, bZ.jsx)(vZ.b, {
- ... (31 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L122-L233` → after: `L43-L4454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L43-L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L43-L4454) · [Before (L122-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L122-L233)

```diff
-     function WZ() {
-       const {
-         t: ZZ
-       } = (0, NZ.J)(), fZ = (0, qZ.useNavigatePreserveSearch)(), {
-         userContext: QZ,
-         isUserContextUpdating: sZ
-       } = (0, gZ.d)(), {
-         isCreating: oZ,
-         create: nZ
-       } = (0, zZ.g)(), [WZ, SZ] = (0, aZ.useState)(null), [LZ, eZ] = (0, aZ.useState)(null), [MZ, XZ] = (0, aZ.useState)(!1);
-       (0, aZ.useEffect)((() => {
-         sZ || (XZ(!1), IZ.c.getPublishedGamePreviews(QZ, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
- ... (96 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4396 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L235` → after: `L4456-L4461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4456-L4461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4456-L4461) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L235)

```diff
-   8490: (ZZ, fZ, QZ) => {
+   8471: (hh, bh, Bh) => {
+     function xh(hh) {
+       return {
+         notAfter: hh
+       }
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L237-L238` → after: `L4463-L4471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4463-L4471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4463-L4471) · [Before (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L237-L238)

```diff
-       b: () => gZ,
-       d: () => NZ
+       e: () => Zh,
+       i: () => Rh,
+       k: () => vh,
+       n: () => xh,
+       o: () => Vh,
+       q: () => kh,
+       s: () => Oh,
+       v: () => nh,
+       z: () => oh
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L240-L244` → after: `L4473-L4474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4473-L4474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4473-L4474) · [Before (L240-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L240-L244)

```diff
-     var aZ = QZ(746),
-       sZ = QZ(1509),
-       GZ = QZ(1794),
-       pZ = QZ(1994),
-       yZ = QZ(1395);
+     const Vh = xh("\\w$."),
+       kh = xh("\\w.,");
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L247-L264` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4477) · [Before (L247-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L247-L264)

```diff
-       let {
-         ccu: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), pZ = QZ("studio:liveCcu", {
-         players: (0, aZ.M)(fZ)
-       });
-       return (0, yZ.jsx)(GZ.h, {
-         tooltipInner: pZ,
-         hoverOnly: !0,
-         children: (0, yZ.jsx)("span", {
-           className: "StudioTableThumbnailCcu SmallTextBold",
-           role: "img",
-           "aria-label": pZ,
-           children: (0, aZ.M)(fZ)
- ... (2 more removed lines; see GitHub link above)
+       return bh => Zh(bh, hh)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L268-L284` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4481) · [Before (L268-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L268-L284)

```diff
-       let {
-         thumbnail: fZ,
-         name: QZ,
-         ccu: aZ = null
-       } = ZZ;
-       return (0, yZ.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, yZ.jsxs)("div", {
-           className: "StudioTableThumbnail",
-           children: [fZ, null !== aZ && (0, yZ.jsx)(rZ, {
-             ccu: aZ
-           })]
-         }), (0, yZ.jsx)("span", {
-           className: "StudioTableGameName",
-           children: QZ
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return bh => !hh.test(bh.input.slice(0, bh.index))
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L287-L295` → after: `L4484-L4485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4484-L4485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4484-L4485) · [Before (L287-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L287-L295)

```diff
-     function gZ(ZZ) {
-       let {
-         game: fZ
-       } = ZZ;
-       return (0, yZ.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, pZ.r)(fZ),
-         alt: ""
-       })
+     function Zh(hh, bh) {
+       return hh.index > 0 && new RegExp(`[${bh}]`).test(hh.input[hh.index - 1])
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L308-L330` → after: `L4543-L4544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4543-L4544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4543-L4544) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L308-L330)

```diff
-       let {
-         columns: fZ,
-         rows: QZ,
-         getRowKey: sZ,
-         renderRow: yZ,
-         className: rZ,
-         style: NZ
-       } = ZZ;
-       return (0, pZ.jsxs)("table", {
-         className: GZ()("Table", rZ),
-         style: NZ,
-         children: [(0, pZ.jsx)("thead", {
-           children: (0, pZ.jsx)("tr", {
-             children: fZ.map((ZZ => (0, pZ.jsx)("th", {
-               children: ZZ.header
-             }, ZZ.key)))
- ... (7 more removed lines; see GitHub link above)
+       var bh = new Error("Cannot find module '" + hh + "'");
+       throw bh.code = "MODULE_NOT_FOUND", bh
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L333` → after: `L4548-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4548-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/141.js#L4548-L4555) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/141.js#L333)

```diff
-   8472: () => {}
+   55320: () => {},
+   55362: () => {},
+   55339: () => {},
+   55378: () => {},
+   55355: () => {},
+   55348: () => {},
+   55332: () => {},
+   55370: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L4)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8484: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L6)

```diff
-       e: () => CZ
+       c: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L20` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L10-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L10-L21) · [Before (L10-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L10-L20)

```diff
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
- 
-     function CZ(ZZ) {
-       let {
-         game: fZ
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
+ 
+     function Wh(hh) {
+       let {
+         game: bh,
+         defer: Bh = !1
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L23-L24` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L24-L27) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L23-L24)

```diff
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L28` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L31) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L28)

```diff
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L31` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L34) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L31)

```diff
-           className: sZ()("SchematicImage", gZ.i, {
+           className: Vh()("SchematicImage", nh.e, {
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L34-L35` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L37-L38) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L34-L35)

```diff
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L40` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L43) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L40)

```diff
-           children: (0, IZ.jsx)(GZ.d, {
+           children: (0, oh.jsx)(kh.b, {
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L47` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L50) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L47)

```diff
-   10182: (ZZ, fZ, QZ) => {
+   8480: (hh, bh, Bh) => {
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L53` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L54-L56) · [Before (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L51-L53)

```diff
-     QZ(8472);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     Bh(8482);
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L55-L145` → after: `L58-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L58-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L58-L75) · [Before (L55-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L55-L145)

```diff
-       pZ = QZ(481),
-       yZ = QZ(10180),
-       rZ = QZ(1331),
-       NZ = QZ(746),
-       gZ = QZ(1323),
-       IZ = QZ(1509),
-       CZ = QZ(1957),
-       KZ = QZ(6969),
-       vZ = QZ(1422),
-       uZ = QZ(8475),
-       qZ = QZ(5331),
-       zZ = QZ(5333),
-       hZ = QZ(1909),
-       oZ = QZ(7498),
-       nZ = QZ(8482),
-       JZ = QZ(1923),
- ... (75 more removed lines; see GitHub link above)
+       Oh = Bh(429),
+       vh = Bh(1305),
+       Zh = Bh(734),
+       Rh = Bh(1467),
+       nh = Bh(1388),
+       oh = Bh(1965),
+       Wh = Bh(8484),
+       Th = Bh(1924),
+       Hh = Bh(8489),
+       th = Bh(1937),
+       fh = Bh(1974),
+       Xh = Bh(3125),
+       Kh = Bh(1835),
+       mh = Bh(1296),
+       wh = Bh(5084),
+       lh = Bh(8498),
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L151-L257` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L80-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L80-L85) · [Before (L151-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L151-L257)

```diff
-       } = (0, IZ.J)(), sZ = (0, cZ.useNavigatePreserveSearch)(), {
-         userContext: GZ,
-         isUserContextUpdating: LZ
-       } = (0, vZ.d)(), HZ = (0, AZ.n)(), [VZ, DZ] = (0, bZ.m)(), YZ = (OZ = VZ.get(EZ), XZ.some((ZZ => ZZ.scope === OZ)) ? OZ : iZ);
-       var OZ;
-       const FZ = function(ZZ) {
-           return pZ.fb.includes(ZZ) ? ZZ : null
-         }(VZ.get(tZ)),
-         TZ = (0, bZ.h)(VZ.get(bZ.e)),
-         [RZ, mZ] = (0, aZ.useState)(null),
-         [lZ, xZ] = (0, aZ.useState)(!1);
- 
-       function wZ(ZZ) {
-         DZ((fZ => {
-           (0, bZ.i)(fZ, EZ, ZZ.scope === iZ ? null : ZZ.scope), (0, bZ.i)(fZ, tZ, ZZ.category), (0, bZ.l)(fZ, ZZ.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), Bh = (0, wh.o)(), Vh = (0, xh.useMemo)((() => [...mh.e].sort(((bh, xh) => {
+         var Vh, kh;
+         const Oh = (null !== (Vh = (0, wh.e)(xh, Bh)) && void 0 !== Vh ? Vh : 0) - (null !== (kh = (0, wh.e)(bh, Bh)) && void 0 !== kh ? kh : 0);
+         return 0 !== Oh ? Oh : (0, Ch.k)(bh, hh).localeCompare((0, Ch.k)(xh, hh))
+       }))), [Bh, hh]);
+       return (0, ih.jsxs)(ih.Fragment, {
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L359` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L90-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L90-L108) · [Before (L262-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L262-L359)

```diff
-             children: QZ("studio:leaderboard")
-           })
-         }), (0, MZ.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!Zf && (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardBanner")
-           }), Zf && (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardDormantBanner")
-           }), (0, MZ.jsx)("div", {
-             children: QZ("studio:leaderboardMetricsBanner", {
-               days: pZ.lb
-             })
-           })]
-         }), jZ && (0, MZ.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: XZ.map((ZZ => (0, MZ.jsx)(hZ.U, {
- ... (82 more removed lines; see GitHub link above)
+             children: hh("studio:firstPartyGames")
+           })
+         }), (0, ih.jsx)(Hh.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: hh("general:game")
+           }, {
+             key: "ccu",
+             header: hh("studio:metricCcu")
+           }],
+           rows: Vh,
+           getRowKey: hh => hh,
+           renderRow: xh => {
+             var Vh;
+             return (0, ih.jsxs)("tr", {
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L361-L362` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L110-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L110-L116) · [Before (L361-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L361-L362)

```diff
-               children: [(0, MZ.jsx)(PZ, {
-                 position: ZZ.position
+               children: [(0, ih.jsx)("td", {
+                 children: (0, ih.jsx)(lh.g, {
+                   thumbnail: (0, ih.jsx)(lh.e, {
+                     game: xh
+                   }),
+                   name: (0, Ch.k)(xh, hh)
+                 })
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L364-L384` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L118) · [Before (L364-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L364-L384)

```diff
-                 children: (0, MZ.jsx)(SZ.d, {
-                   thumbnail: ZZ.thumbnail,
-                   name: ZZ.name,
-                   ccu: Zf ? null : ZZ.ccu
-                 })
-               }), (0, MZ.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === ZZ.owner && "-", null !== ZZ.owner && (0, MZ.jsx)(qZ.h, {
-                   playerSocialPreview: ZZ.owner,
-                   showLocation: !1
-                 })]
-               }), null === FZ && (0, MZ.jsx)("td", {
-                 children: (0, pZ.vb)(ZZ.category)
-               }), jZ && (0, MZ.jsx)(kZ, {
-                 discoverability: ZZ.discoverability
-               }), (0, MZ.jsx)(UZ, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, Zh.B)(null !== (Vh = (0, wh.e)(xh, Bh)) && void 0 !== Vh ? Vh : 0)
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L402-L417` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L125-L126) · [Before (L402-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L402-L417)

```diff
-   },
-   8490: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => gZ,
-       d: () => NZ
-     });
-     var aZ = QZ(746),
-       sZ = QZ(1509),
-       GZ = QZ(1794),
-       pZ = QZ(1994),
-       yZ = QZ(1395);
- 
-     function rZ(ZZ) {
-       let {
-         ccu: fZ
-       } = ZZ;
+ 
+     function Qh() {
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L420-L421` → after: `L129-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L129-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L129-L258) · [Before (L420-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L420-L421)

```diff
-       } = (0, sZ.J)(), pZ = QZ("studio:liveCcu", {
-         players: (0, aZ.M)(fZ)
+       } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), {
+         userContext: Bh,
+         isUserContextUpdating: Vh
+       } = (0, nh.e)(), {
+         isCreating: mh,
+         create: wh
+       } = (0, Xh.f)(), [Qh, Lh] = (0, xh.useState)(null), [ph, dh] = (0, xh.useState)(null), [Ih, Jh] = (0, xh.useState)(!1);
+       (0, xh.useEffect)((() => {
+         Vh || (Jh(!1), oh.c.getPublishedGamePreviews(Bh, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+ ... (114 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L423` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L260) · [Before (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L423)

```diff
-       return (0, yZ.jsx)(GZ.h, {
+       return (0, vh.jsx)(kh.f, {
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L430` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L267) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L430)

```diff
-           children: (0, aZ.M)(fZ)
+           children: (0, xh.B)(bh)
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L461` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L298) · [Before (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L461)

```diff
-         src: (0, pZ.r)(fZ),
+         src: (0, Oh.h)(bh),
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L466-L542` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L303) · [Before (L466-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L466-L542)

```diff
-   10191: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => IZ,
-       d: () => gZ,
-       h: () => NZ
-     });
-     var aZ = QZ(10180),
-       sZ = QZ(746),
-       GZ = QZ(1509),
-       pZ = QZ(4513),
-       yZ = QZ(1794),
-       rZ = QZ(1395);
- 
-     function NZ(ZZ) {
-       const fZ = (0, aZ.d)(ZZ);
-       return 0 === fZ ? (0, sZ.M)(Math.round(ZZ)) : ZZ.toLocaleString(void 0, {
- ... (61 more removed lines; see GitHub link above)
+   8489: (hh, bh, Bh) => {
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L546-L547` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L307-L308) · [Before (L546-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L546-L547)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L549` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L310) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L549)

```diff
-       pZ = QZ(1395);
+       Oh = Bh(1364);
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L577-L608` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/142.js#L338) · [Before (L577-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/142.js#L577-L608)

```diff
-   10180: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return Math.round(10 * ZZ) >= 1e3 ? 0 : Math.round(100 * ZZ) < 100 ? 2 : 1
-     }
- 
-     function sZ(ZZ) {
-       const {
-         earningsPerPlayer_total: fZ,
-         earningsPerPlayer_superGems: QZ,
-         earningsPerPlayer_memberCores: aZ
-       } = ZZ;
-       return void 0 === fZ || void 0 === QZ || void 0 === aZ ? null : {
-         total: fZ,
-         superGems: QZ,
-         memberCores: aZ
-       }
- ... (16 more removed lines; see GitHub link above)
+   8482: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L4)

```diff
-   8475: (ZZ, fZ, QZ) => {
+   8484: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L6)

```diff
-       e: () => CZ
+       c: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L10-L16) · [Before (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L10-L16)

```diff
-       GZ = QZ(1829),
-       pZ = QZ(1923),
-       yZ = QZ(5619),
-       rZ = QZ(826),
-       NZ = QZ(5596),
-       gZ = QZ(6945),
-       IZ = QZ(1395);
+       kh = Bh(1835),
+       Oh = Bh(1937),
+       vh = Bh(5793),
+       Zh = Bh(810),
+       Rh = Bh(5768),
+       nh = Bh(7014),
+       oh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L20` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L20-L21) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L20)

```diff
-         game: fZ
+         game: bh,
+         defer: Bh = !1
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L23-L24` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L24-L27) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L23-L24)

```diff
-         aZ = (0, NZ.d)(fZ, QZ),
-         CZ = (0, yZ.g)(aZ),
+         Wh = (0, Rh.e)(bh, xh),
+         Th = (0, vh.f)(Wh, {
+           defer: Bh
+         }),
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L28` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L31) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L28)

```diff
-         children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
+         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L31` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L34) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L31)

```diff
-           className: sZ()("SchematicImage", gZ.i, {
+           className: Vh()("SchematicImage", nh.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L34-L35` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L37-L38) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L34-L35)

```diff
-           style: (0, gZ.e)(CZ),
-           children: (0, IZ.jsx)(gZ.c, {
+           style: (0, nh.d)(Th),
+           children: (0, oh.jsx)(nh.b, {
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L40` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L43) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L40)

```diff
-           children: (0, IZ.jsx)(GZ.d, {
+           children: (0, oh.jsx)(kh.b, {
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L47-L49` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L50-L52) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L47-L49)

```diff
-   39825: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => CZ
+   10214: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => ch
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L51-L52` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L54-L56) · [Before (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L51-L52)

```diff
-     var aZ = QZ(1581),
-       sZ = QZ(1360),
+     Bh(8482);
+     var xh = Bh(52),
+       Vh = Bh(1326),
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L55-L69` → after: `L74-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L74-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L74-L100) · [Before (L55-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L55-L69)

```diff
-       yZ = QZ(1935),
-       rZ = QZ(2838),
-       NZ = QZ(2593),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
-       return Array.isArray(ZZ) ? ZZ.map((ZZ => "object" === typeof ZZ && "style" in ZZ && ZZ.style ? {
-         ...ZZ,
-         style: {
-           ...ZZ.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : ZZ)) : ZZ
-     }
+       Ch = Bh(1974),
+       ih = Bh(7534),
+       Yh = Bh(5084),
+       Qh = Bh(10216),
+       Lh = Bh(8498),
+       ph = Bh(10029),
+       dh = Bh(2007),
+       Ih = Bh(1364);
+     const Jh = [{
+         scope: "customGames",
+         title: "studio:leaderboardCustomGames"
+       }, {
+         scope: "allGames",
+         title: "studio:leaderboardAllGames"
+       }, {
+         scope: "dormantGames",
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L74-L79` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L104) · [Before (L74-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L74-L79)

```diff
-         title: sZ,
-         buttonText: CZ,
-         onClick: KZ,
-         analyticsClick: vZ,
-         touchPressOn: uZ,
-         compact: qZ = !1
+         position: bh
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L81-L84` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L106-L110) · [Before (L81-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L81-L84)

```diff
-       return (0, gZ.jsxs)(aZ.d, {
-         level: 2,
-         className: GZ()("ShopHyperOffer", {
-           Compact: qZ
+       const Bh = ph.e[bh];
+       return (0, Ih.jsxs)("td", {
+         className: kh()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Bh,
+           [`StudioLeaderboardTopPosition${bh}`]: void 0 !== Bh
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L86-L103` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L112-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L112-L116) · [Before (L86-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L86-L103)

```diff
-         "data-pad-focusable": !0,
-         ...(0, pZ.getAnalyticsClickAttributes)(vZ),
-         ...uZ ? (0, yZ.f)(KZ, uZ) : {
-           onClick: KZ
-         },
-         children: [(0, gZ.jsx)(rZ.e, {
-           className: "ShopHyperOfferLogo"
-         }), (0, gZ.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, gZ.jsx)(NZ.c, {
-             text: null !== (fZ = IZ(sZ)) && void 0 !== fZ ? fZ : ""
-           })
-         }), !qZ && void 0 !== CZ && (0, gZ.jsx)("div", {
-           className: "ShopHyperOfferButton",
-           children: (0, gZ.jsx)(NZ.c, {
-             text: null !== (QZ = IZ(CZ)) && void 0 !== QZ ? QZ : ""
- ... (2 more removed lines; see GitHub link above)
+         children: [void 0 !== Bh && (0, Ih.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Bh,
+           alt: ""
+         }), bh]
```

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L118-L123` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L122) · [Before (L118-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L118-L123)

```diff
-         columns: fZ,
-         rows: QZ,
-         getRowKey: sZ,
-         renderRow: yZ,
-         className: rZ,
-         style: NZ
+         discoverability: bh
```

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L125-L137` → after: `L124-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L124-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L124-L135) · [Before (L125-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L125-L137)

```diff
-       return (0, pZ.jsxs)("table", {
-         className: GZ()("Table", rZ),
-         style: NZ,
-         children: [(0, pZ.jsx)("thead", {
-           children: (0, pZ.jsx)("tr", {
-             children: fZ.map((ZZ => (0, pZ.jsx)("th", {
-               children: ZZ.header
-             }, ZZ.key)))
-           })
-         }), (0, pZ.jsx)("tbody", {
-           children: QZ.map(((ZZ, fZ) => (0, pZ.jsx)(aZ.Fragment, {
-             children: yZ(ZZ, fZ)
-           }, sZ(ZZ))))
+       const {
+         playsPerDay: Bh,
+         avgPlaytimeMinutes: Vh,
+         retention: kh
+       } = null === bh ? Fh : (0, Th.k)(bh);
+       return (0, Ih.jsxs)(xh.Fragment, {
+         children: [(0, Ih.jsx)("td", {
+           children: null !== Bh ? (0, Th.e)(Bh) : "-"
+         }), (0, Ih.jsx)("td", {
+           children: null !== Vh ? (0, Th.g)(Vh) : "-"
+         }), (0, Ih.jsx)("td", {
+           children: null !== kh ? (0, Th.j)(kh) : "-"
```

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L224-L226` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L142) · [Before (L224-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L224-L226)

```diff
-         place: fZ,
-         hidden: QZ = !1,
-         children: aZ
+         discoverability: bh
```

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L228-L240` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L144-L146) · [Before (L228-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L228-L240)

```diff
-       return "OverHotbar" !== fZ ? (0, pZ.jsx)("div", {
-         className: sZ()("ClientGameCentreSlot", fZ, {
-           Hidden: QZ
-         }),
-         children: aZ
-       }) : (0, pZ.jsx)(GZ.e, {
-         children: (0, pZ.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, pZ.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: aZ
-           })
-         })
+       return (0, Ih.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === bh || void 0 === bh ? void 0 : bh.engagementScore) ? (0, Rh.B)(Math.round(bh.engagementScore)) : "-"
```

#### 21. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L391` → after: `L154-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L154-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L154-L173) · [Before (L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L391)

```diff
-       } = (0, AZ.J)(), [yZ, rZ] = (0, aZ.useState)(!1), [NZ, gZ] = (0, aZ.useState)(!1), IZ = sZ && "open" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ[0]) ? ZZ[1] : null, CZ = sZ && "pending" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ[0]);
+       } = (0, oh.D)(), Vh = (0, Ch.useNavigatePreserveSearch)(), {
+         userContext: kh,
+         isUserContextUpdating: ph
+       } = (0, Hh.e)(), Fh = (0, Yh.o)(), [ch, Dh] = (0, ih.l)(), jh = (eh = ch.get(ah), Jh.some((hh => hh.scope === eh)) ? eh : gh);
+       var eh;
+       const Gh = function(hh) {
+           return Oh.nb.includes(hh) ? hh : null
+         }(ch.get(Nh)),
+         yh = (0, ih.f)(ch.get(ih.d)),
+         [Ph, rh] = (0, xh.useState)(null),
+         [Uh, Ah] = (0, xh.useState)(!1);
+ 
+       function Mh(hh) {
+         Dh((bh => {
+           (0, ih.j)(bh, ah, hh.scope === gh ? null : hh.scope), (0, ih.j)(bh, Nh, hh.category), (0, ih.k)(bh, hh.page)
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L393-L407` → after: `L175-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L175-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L175-L196) · [Before (L393-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L393-L407)

```diff
-         if (!sZ) return;
-         fZ.showAddMap(!0);
-         const ZZ = setInterval((() => {
-           fZ.showAddMap(!0)
-         }), DZ);
-         return () => {
-           clearInterval(ZZ), fZ.showAddMap(!1)
-         }
-       }), [sZ, fZ]), (0, aZ.useEffect)((() => {
-         if (!NZ) return;
-         const ZZ = setTimeout((() => {
-           gZ(!1)
-         }), dZ.d);
-         return () => {
-           clearTimeout(ZZ)
+         if (ph) return;
+         let hh = !1;
+         return rh(null), Ah(!1), Wh.c.getPublishedGamePreviews(kh, {
+           searchQuery: null,
+           pageNumber: yh,
+           pageSize: Sh,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== Gh ? [Gh] : [],
+           upAndComing: !1,
+           dormantGames: hb,
+           sortByEngagementScore: !0,
+           firstPartyGameNames: uh ? nh.e : void 0,
+           includeOwners: !0
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L409-L455` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L198-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L198-L253) · [Before (L409-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L409-L455)

```diff
-       }), [NZ, ZZ]);
-       const KZ = CZ || void 0 !== ZZ && null !== ZZ && "open" !== ZZ[0];
-       (0, aZ.useEffect)((() => {
-         KZ && NZ && gZ(!1)
-       }), [KZ, NZ]), (0, aZ.useEffect)((() => {
-         null === IZ && rZ(!1)
-       }), [IZ]);
-       return {
-         maps: IZ,
-         adding: CZ || NZ,
-         pickerOpen: yZ && null !== IZ,
-         pressAdd: () => {
-           (0, EZ.g)({
-             id: "map_vote.add_map"
-           }), rZ(!0)
-         },
- ... (31 more removed lines; see GitHub link above)
+       }), [ph, uh, hb, Gh, yh, kh]);
+       const bb = null !== (hh = null === Ph || void 0 === Ph ? void 0 : Ph.results) && void 0 !== hh ? hh : null,
+         Bb = function(hh, bh, Bh) {
+           const [Vh, kh] = (0, xh.useState)({}), Oh = Bh ? (null !== hh && void 0 !== hh ? hh : []).flatMap((hh => "firstPartyGame" === hh.type ? [(0, Zh.i)(hh.gameNameWithVariation, !0)] : [])).join(",") : "", vh = (0, xh.useMemo)((() => "" === Oh ? [] : Oh.split(",")), [Oh]);
+           return (0, xh.useEffect)((() => {
+             if (0 === vh.length) return void kh({});
+             let hh = !1;
+             return Wh.c.getGamesByAnalyticsIds(bh, vh).then((bh => {
+               hh || kh(bh)
+             })).catch((hh => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", hh)
+             })), () => {
+               hh = !0
+             }
+           }), [vh, bh]), Vh
+         }(bb, kh, Eh),
+ ... (40 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L457-L468` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L255-L258) · [Before (L457-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L457-L468)

```diff
-         }
-       }
-     }
- 
-     function RZ(ZZ) {
-       let {
-         name: fZ,
-         src: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, AZ.J)();
+         }(bb, Fh, Bb, (yh - 1) * Sh, Bh) : [],
+         Vb = !Uh && null === Ph,
+         kb = !Vb && !Uh && 0 === xb.length,
+         Ob = null !== (bh = null === Ph || void 0 === Ph ? void 0 : Ph.totalPages) && void 0 !== bh ? bh : 1;
```

#### 25. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L470-L479` → after: `L260-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L260-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L260-L402) · [Before (L470-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L470-L479)

```diff
-         className: "MapAddConfirmCard",
-         children: [(0, VZ.jsx)("img", {
-           alt: "",
-           src: QZ
-         }), (0, VZ.jsx)("div", {
-           className: "MapAddConfirmName",
-           children: fZ
-         }), (0, VZ.jsx)("div", {
-           className: "MapAddConfirmText",
-           children: aZ("mapPick:confirmText")
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, Ih.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, Ih.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Bh("studio:leaderboard")
+           })
+         }), (0, Ih.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!hb && (0, Ih.jsx)("div", {
+             children: Bh("studio:leaderboardBanner")
+           }), hb && (0, Ih.jsx)("div", {
+             children: Bh("studio:leaderboardDormantBanner")
+           }), (0, Ih.jsx)("div", {
+             children: Bh("studio:leaderboardMetricsBanner", {
+               days: Oh.vb
+ ... (127 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L486-L498` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L420) · [Before (L486-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L486-L498)

```diff
-         price: fZ
-       } = ZZ;
-       return (0, VZ.jsxs)("span", {
-         className: "MapAddPrice",
-         children: [(0, VZ.jsx)(iZ.g, {}), fZ]
-       })
-     }
- 
-     function lZ(ZZ) {
-       let {
-         adding: fZ,
-         price: QZ,
-         onOpen: aZ
+         ccu: bh
```

#### 27. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L502-L512` → after: `L424-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L424-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L424-L435) · [Before (L502-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L502-L512)

```diff
-       } = (0, AZ.J)();
-       return (0, VZ.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: fZ,
-         ...(0, WZ.f)(aZ, "pointerup"),
-         children: [(0, VZ.jsx)(rZ.d, {
-           name: "plus"
-         }), sZ(fZ ? "mapPick:adding" : "mapPick:addMapShort"), !fZ && (0, VZ.jsx)(mZ, {
-           price: QZ
-         })]
+       } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
+         players: (0, xh.B)(bh)
+       });
+       return (0, vh.jsx)(kh.f, {
+         tooltipInner: Oh,
+         hoverOnly: !0,
+         children: (0, vh.jsx)("span", {
+           className: "StudioTableThumbnailCcu SmallTextBold",
+           role: "img",
+           "aria-label": Oh,
+           children: (0, xh.B)(bh)
+         })
```

#### 28. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L518-L521` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L441-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L441-L443) · [Before (L518-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L518-L521)

```diff
-         maps: fZ,
-         imageDir: QZ,
-         onPick: aZ,
-         onBack: sZ
+         thumbnail: bh,
+         name: Bh,
+         ccu: xh = null
```

#### 29. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L527` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L446) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L527)

```diff
-         className: "MapAddPicker",
+         className: "StudioTableGameCell",
```

#### 30. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L529-L539` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L448-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L448-L450) · [Before (L529-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L529-L539)

```diff
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, VZ.jsx)("span", {
-             className: "MapVoteTitle",
-             children: GZ("mapPick:pickTitle")
-           }), (0, VZ.jsxs)("button", {
-             type: "button",
-             className: "MapVoteHide",
-             ...(0, WZ.f)(sZ, "pointerup"),
-             children: [(0, VZ.jsx)(rZ.d, {
-               name: "arrow-left"
-             }), GZ("mapPick:back")]
+           className: "StudioTableThumbnail",
+           children: [bh, null !== xh && (0, vh.jsx)(Zh, {
+             ccu: xh
```

#### 31. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L581` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L453) · [Before (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L581)

```diff
-           className: "MapAddPickerMapName",
+           className: "StudioTableGameName",
```

#### 32. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L590` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L461) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L590)

```diff
-         addedBy: QZ
+         game: bh
```

#### 33. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L592-L604` → after: `L463-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L463-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L463-L466) · [Before (L592-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L592-L604)

```diff
-       const {
-         t: aZ
-       } = (0, AZ.J)(), sZ = null === (fZ = (0, bZ.i)("players").byId[QZ]) || void 0 === fZ ? void 0 : fZ.name, GZ = sZ ? aZ("mapPick:addedBy", {
-         player: (0, UZ.h)(sZ, HZ.gameBridge.latest("hiddenPlayerNames"))
-       }) : aZ("mapPick:addedTag");
-       return (0, VZ.jsxs)("span", {
-         className: "MapVoteCardAdded",
-         children: [(0, VZ.jsx)(rZ.d, {
-           name: "plus"
-         }), (0, VZ.jsx)("span", {
-           className: "MapVoteCardAddedText",
-           children: GZ
-         })]
+       return (0, vh.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, Oh.h)(bh),
+         alt: ""
```

#### 34. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L607-L614` → after: `L469-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L469-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L469-L481) · [Before (L607-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L607-L614)

```diff
-     var BZ = QZ(66116);
-     const Zf = "mapVoteStrip",
-       ff = 8;
- 
-     function Qf() {
-       const ZZ = (0, oZ.p)();
-       return 1 === ZZ.length && ZZ[0] === Zf && ((0, oZ.r)(Zf), !0)
-     }
+   },
+   10216: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => oh,
+       f: () => nh,
+       h: () => Rh
+     });
+     var xh = Bh(10209),
+       Vh = Bh(734),
+       kh = Bh(1467),
+       Oh = Bh(4803),
+       vh = Bh(1815),
+       Zh = Bh(1364);
```

#### 35. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L617-L782` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L484-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L484-L487) · [Before (L617-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L617-L782)

```diff
-       var fZ, QZ, sZ, CZ, vZ;
-       let {
-         maps: oZ,
-         myVoteWeight: bZ,
-         votes: eZ,
-         imageDir: MZ,
-         mutationLabel: XZ,
-         className: dZ,
-         mapAdd: tZ
-       } = ZZ;
-       const {
-         t: iZ
-       } = (0, AZ.J)(), HZ = bZ > 1, UZ = (0, gZ.d)(), kZ = !HZ && UZ, [DZ, RZ] = (0, aZ.useState)(null), mZ = (0, hZ.k)(SZ.b, eZ.getView()), {
-         isTouchScreen: wZ,
-         loadingOverlayVisible: jZ
-       } = (0, JZ.p)(["isTouchScreen", "loadingOverlayVisible"]), ff = (0, cZ.p)().length > 0, af = (0, BZ.d)(DZ, wZ), Gf = function() {
- ... (150 more removed lines; see GitHub link above)
+       const bh = (0, xh.b)(hh);
+       return 0 === bh ? (0, Vh.B)(Math.round(hh)) : hh.toLocaleString(void 0, {
+         minimumFractionDigits: bh,
+         maximumFractionDigits: bh
```

#### 36. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L788-L795` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L500) · [Before (L788-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L788-L795)

```diff
-         map: fZ,
-         chance: QZ,
-         mine: sZ,
-         onVote: pZ,
-         showHeads: yZ,
-         imageDir: NZ,
-         mutationLabel: gZ,
-         addShown: IZ
+         earnings: bh
```

#### 37. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L799-L851` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L504-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L504-L511) · [Before (L799-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L799-L851)

```diff
-       } = (0, AZ.J)(), [uZ, qZ, zZ, , hZ, , , oZ, nZ, JZ] = fZ, [cZ, bZ] = (0, aZ.useState)(!1);
-       return (0, VZ.jsxs)(KZ.d, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: GZ()("MapVoteCard", {
-           Mine: sZ
-         }),
-         "aria-pressed": sZ,
-         ...(0, WZ.f)((() => {
-           sZ || pZ(uZ)
-         }), "pointerup"),
-         children: [(0, VZ.jsxs)("div", {
-           className: "MapVoteCardImage",
-           children: [null !== nZ && (0, VZ.jsx)(CZ.e, {
- ... (37 more removed lines; see GitHub link above)
+       } = (0, kh.D)();
+       return null === bh ? (0, Zh.jsx)("td", {
+         children: "-"
+       }) : (0, Zh.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Zh.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: Rh(bh.total)
```

#### 38. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L853-L868` → after: `L513-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L513-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L513-L531) · [Before (L853-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L853-L868)

```diff
-           className: "MapVoteCardBar",
-           children: (0, VZ.jsx)("i", {
-             style: {
-               width: `${QZ}%`
-             }
-           })
-         }), (0, VZ.jsxs)("div", {
-           className: "MapVoteCardFooter",
-           children: [yZ && (0, VZ.jsx)(Gf, {
-             voters: oZ
-           }), (0, VZ.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: vZ("clientGameLobby:chance", {
-               percent: QZ
-             })
-           })]
+           className: "StudioLeaderboardEarningsParts",
+           children: nh.map((hh => {
+             let {
+               id: xh,
+               icon: Vh
+             } = hh;
+             const kh = Bh(`creatorMonetise:earningsPerPlayer_${xh}`),
+               Oh = Rh(bh[xh]);
+             return (0, Zh.jsx)(vh.f, {
+               tooltipInner: kh,
+               hoverOnly: !0,
+               children: (0, Zh.jsxs)("span", {
+                 className: "StudioLeaderboardEarningsPart",
+                 role: "img",
+                 "aria-label": `${kh}: ${Oh}`,
+                 children: [Vh, Oh]
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L890` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L536) · [Before (L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L890)

```diff
-   66063: (ZZ, fZ, QZ) => {
+   10029: (hh, bh, Bh) => {
```

#### 40. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L896-L952` → after: `L540-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L540-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L540-L543) · [Before (L896-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L896-L952)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1829),
-       pZ = QZ(1581),
-       yZ = QZ(1909),
-       rZ = QZ(7453),
-       NZ = QZ(8482),
-       gZ = QZ(4607),
-       IZ = QZ(66072),
-       CZ = QZ(1395);
- 
-     function KZ(ZZ) {
-       let {
-         titleId: fZ,
-         title: QZ,
-         meta: aZ,
- ... (41 more removed lines; see GitHub link above)
+     const xh = {
+       1: Bh(10038),
+       2: Bh(10042),
+       3: Bh(10045)
```

#### 41. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L998-L1002` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L564-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/143.js#L564-L565) · [Before (L998-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/143.js#L998-L1002)

```diff
-       return (0, CZ.jsxs)("tr", {
-         className: sZ()({
-           Mine: aZ,
-           Dead: GZ
-         }),
+       return (0, Oh.jsxs)("table", {
+         className: kh()("Table", Zh),
```
