# Changed — Bundle Modifications Report (Part 030 / 123)

- **Updated at**: `2026-12-28T01:01 JST`
- **Part**: `30 / 123` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (bh5xp.f7492d1c → vulf6.a745cd61 · continued)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L166-L177` → after: `L833-L847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L833-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L833-L847) · [Before (L166-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L166-L177)

```diff
-   },
-   8241: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => dt
-     });
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(7251),
-       gt = Bt(1452),
-       Lt = Bt(1540),
-       Yt = Bt(1338);
-     const Dt = [...Nt.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+     var Jf = QZ(1791),
+       bf = QZ(8533);
+     const Af = [{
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
+       key: "creatorPayout:helpTeam"
+     }];
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L179` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L849) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L179)

```diff
-     function dt(tt) {
+     function Wf() {
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L185-L204` → after: `L852-L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L852-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L852-L899) · [Before (L185-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L185-L204)

```diff
-       } = (0, gt.B)(), St = (tt.advancedMode ? Dt.map((rt => [rt, tt.callbacks[rt]])) : Nt.l.map((rt => [rt, tt.callbacks[rt]]))).map((tt => {
-         let [Bt, kt] = tt;
-         return (0, Yt.jsx)(xt, {
-           plugin: Bt,
-           callbacks: kt,
-           disabled: rt
-         }, Bt)
-       }));
-       return Bt ? (0, Yt.jsx)("div", {
-         className: "PluginsGrid",
-         children: St
-       }) : (0, Yt.jsxs)("div", {
-         className: "BloxdForm",
-         children: [(0, Yt.jsx)("div", {
-           className: "SectionTitle",
-           children: kt("worldBuilder:pluginsSection")
- ... (4 more removed lines; see GitHub link above)
+       } = (0, GZ.J)(), [fZ, QZ] = (0, aZ.useState)(!1), sZ = () => {
+         QZ(!1)
+       };
+       return (0, MZ.jsxs)(MZ.Fragment, {
+         children: [(0, MZ.jsx)("button", {
+           type: "button",
+           className: "CreatorPayoutHelpButton",
+           "aria-label": ZZ("creatorPayout:help"),
+           onClick: () => {
+             QZ(!0)
+           },
+           children: (0, MZ.jsx)(pZ.d, {
+             name: "circle-question"
+           })
+         }), fZ && (0, MZ.jsx)(Jf.f, {
+           close: sZ,
+ ... (32 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L211-L214` → after: `L956-L1000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L956-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L956-L1000) · [Before (L211-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L211-L214)

```diff
-         plugin: rt,
-         callbacks: {
-           isEnabled: Bt,
-           Wy: kt
+         visible: QZ,
+         fading: aZ
+       } = fZ;
+       const {
+         milestones: sZ,
+         rolledOver: GZ,
+         barPosition: pZ
+       } = ZZ, yZ = sZ.length - 1, rZ = Math.max(0, yZ - (QZ - 1)), NZ = 0 === rZ ? 0 : sZ[rZ - 1].payoutUsd, gZ = 0 === rZ ? 0 : sZ[rZ - 1].barSuperGems, IZ = QZ + aZ, CZ = [];
+       for (let bZ = rZ, AZ = NZ; CZ.length < IZ; bZ++) {
+         var KZ, vZ;
+         const ZZ = bZ < sZ.length ? sZ[bZ] : null;
+         AZ = null !== (KZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.payoutUsd) && void 0 !== KZ ? KZ : Ef(AZ);
+         const fZ = bZ < yZ ? "reached" : bZ === yZ ? "next" : "ahead",
+           aZ = Math.max(0, CZ.length + 1 - QZ);
+         CZ.push({
+           usd: AZ,
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L216` → after: `L1002-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1002-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1002-L1015) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L216)

```diff
-         disabled: Nt
+         unlockedUsd: 0 === yZ ? 0 : sZ[yZ - 1].payoutUsd,
+         nextUsd: sZ[yZ].payoutUsd
+       }
+     }
+ 
+     function Df(ZZ) {
+       return ZZ < 1e4 ? ZZ.toLocaleString() : (0, Uf.d)(ZZ)
+     }
+     var Yf = QZ(10436),
+       Of = QZ(10421);
+ 
+     function Ff(ZZ) {
+       let {
+         line: fZ
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L220-L225` → after: `L1019-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1019-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1019-L1024) · [Before (L220-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L220-L225)

```diff
-       } = (0, gt.B)(), dt = Bt();
-       return (0, Yt.jsxs)(Lt.d, {
-         level: 2,
-         className: St()("PluginCard", {
-           PluginCardEnabled: dt,
-           PluginCardDisabledForm: Nt
+       } = (0, GZ.J)(), aZ = function(ZZ) {
+         return null !== ZZ.priceSuperGems && ZZ.barSuperGems < ZZ.priceSuperGems ? ZZ.priceSuperGems : null
+       }(fZ);
+       return (0, MZ.jsxs)("span", {
+         className: If()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== aZ && fZ.barSuperGems <= 0
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L227-L245` → after: `L1026-L1142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1026-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1026-L1142) · [Before (L227-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L227-L245)

```diff
-         "data-pad-focusable": !0,
-         "aria-disabled": Nt || void 0,
-         onClick: () => {
-           Nt || kt(!dt)
-         },
-         children: [(0, Yt.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Yt.jsx)("img", {
-             src: `/textures/games/classic/customGames/${rt}.png`,
-             alt: rt
-           })
-         }), (0, Yt.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, Yt.jsx)("div", {
-             className: "PluginCardTitle",
-             children: Dt(nt[rt])
- ... (3 more removed lines; see GitHub link above)
+         children: [(0, MZ.jsx)(vf.g, {}), null !== aZ && (0, MZ.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: aZ.toLocaleString()
+         }), fZ.barSuperGems.toLocaleString(), null !== fZ.reason && (0, MZ.jsx)("span", {
+           className: "CreatorPayoutLineReason",
+           children: QZ(`creatorPayout:reason_${fZ.reason}`)
+         })]
+       })
+     }
+ 
+     function Tf(ZZ, fZ) {
+       var QZ, aZ;
+       switch (fZ.kind) {
+         case "adjustment":
+           return null !== (QZ = fZ.note) && void 0 !== QZ ? QZ : ZZ("creatorPayout:lineAdjustment");
+         case "superGemSale":
+ ... (101 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L254-L260` → after: `L1148-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1148-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1148-L1165) · [Before (L254-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L254-L260)

```diff
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
+       rolledOver: "CreatorPayoutSwatch CreatorPayoutSwatchRolledOver",
+       gems: "CreatorPayoutSwatch CreatorPayoutSwatchGems",
+       cores: "CreatorPayoutSwatch CreatorPayoutSwatchCores"
+     };
+ 
+     function ZQ(ZZ) {
+       let {
+         part: fZ
+       } = ZZ;
+       return (0, MZ.jsx)("span", {
+         className: Bf[fZ]
+       })
+     }
+     var fQ = QZ(1932);
+     const QQ = 4,
+       aQ = {
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L263-L283` → after: `L1168-L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1168-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1168-L1205) · [Before (L263-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L263-L283)

```diff
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
-       }
-   },
-   38962: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => dt,
-       f: () => xt
-     });
-     var kt = Bt(1540),
-       St = (Bt(69), Bt(1313)),
- ... (5 more removed lines; see GitHub link above)
+         visible: 3,
+         fading: 1
+       };
+     const GQ = (0, aZ.memo)((function(ZZ) {
+       let {
+         usd: fZ,
+         barSuperGems: QZ,
+         state: sZ,
+         leftPercent: yZ,
+         distance: rZ
+       } = ZZ;
+       const {
+         t: NZ
+       } = (0, GZ.J)(), gZ = (0, aZ.useRef)(null), IZ = "next" === sZ;
+       return (0, fQ.e)(gZ, IZ), (0, MZ.jsxs)("li", {
+         ref: gZ,
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L287-L290` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1209) · [Before (L287-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L287-L290)

```diff
-         value: rt,
-         onChange: Bt,
-         showAll: St,
-         disabled: dt = !1
+         track: fZ
```

#### 24. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L294-L308` → after: `L1213-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1213-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1213-L1240) · [Before (L294-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L294-L308)

```diff
-       } = (0, Yt.B)();
-       return (0, Dt.jsxs)("div", {
-         className: Nt()("BloxdForm GamemodeForm", {
-           BasicOptions: !St
-         }),
-         children: [(0, Dt.jsx)("div", {
-           className: "SectionTitle",
-           children: xt("classic:defaultGamemode")
-         }), (0, Dt.jsx)(kt.d, {
-           level: 2,
-           className: "SectionBody",
-           children: gt.x.map((tt => St || (0, gt.t)(tt) ? (0, Dt.jsx)("button", {
-             type: "button",
-             className: Nt()("WorldGamemode", {
-               Selected: rt === tt
+       } = (0, GZ.J)(), {
+         milestones: aZ,
+         fill: sZ,
+         filled: yZ,
+         startUsd: rZ,
+         fadeFrom: NZ,
+         nextUsd: gZ
+       } = fZ, IZ = aZ.length, CZ = {
+         transform: `translateX(${0===yZ?"-100%":`max(${100*(yZ-1)}%, -100% + ${QQ}px)`})`
+       };
+       return (0, MZ.jsx)("div", {
+         className: "CreatorPayoutTrack",
+         children: (0, MZ.jsxs)("div", {
+           className: "CreatorPayoutTrackRoad",
+           children: [yZ > 0 && (0, MZ.jsx)("div", {
+             className: "CreatorPayoutTrackGlow",
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L310-L313` → after: `L1242-L1299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1242-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1242-L1299) · [Before (L310-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L310-L313)

```diff
-             disabled: dt,
-             onClick: () => {
-               Bt(tt)
-             },
+             children: (0, MZ.jsxs)("div", {
+               className: "CreatorPayoutTrackFill",
+               style: CZ,
+               children: [sZ.rolledOver > 0 && (0, MZ.jsx)("span", {
+                 className: "CreatorPayoutFillRolledOver",
+                 style: {
+                   width: 100 * sZ.rolledOver + "%"
+                 }
+               }), sZ.memberCores > 0 && (0, MZ.jsx)("span", {
+                 className: "CreatorPayoutFillCores",
+                 style: {
+                   width: 100 * sZ.memberCores + "%"
+                 }
+               }), sZ.superGems > 0 && (0, MZ.jsx)("span", {
+                 className: "CreatorPayoutFillGems",
+                 style: {
+ ... (42 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L315-L318` → after: `L1301-L1362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1301-L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1301-L1362) · [Before (L315-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L315-L318)

```diff
-               "--background-image": `url(${Lt.w[tt]})`
-             },
-             children: Lt.v[tt]
-           }, tt) : null))
+               left: 100 * NZ + "%"
+             }
+           })]
+         })
+       })
+     }
+ 
+     function yQ(ZZ) {
+       let {
+         progress: fZ,
+         joined: QZ
+       } = ZZ;
+       const {
+         t: aZ
+       } = (0, GZ.J)(), sZ = Vf(fZ, (0, IZ.o)(NZ.p) ? sQ : aQ), {
+         fill: yZ,
+ ... (46 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L325` → after: `L1369-L1452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1369-L1452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1369-L1452) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L325)

```diff
-         mapTypes: rt,
+         isOwn: fZ,
+         joined: QZ,
+         state: aZ
+       } = ZZ;
+       const {
+         t: sZ
+       } = (0, GZ.J)();
+       let rZ = kf;
+       return QZ && (rZ = "loaded" === aZ.status ? aZ.data : null), (0, MZ.jsxs)(WZ.d, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, MZ.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+           children: [(0, MZ.jsxs)("h2", {
+ ... (68 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L327-L330` → after: `L1454-L1462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1454-L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1454-L1462) · [Before (L327-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L327-L330)

```diff
-         onChange: St,
-         showAll: dt,
-         disabled: xt = !1,
-         children: nt
+         children: (0, MZ.jsx)(IQ, {
+           dbId: ZZ
+         }, `${fZ}|${ZZ}`)
+       })
+     }
+ 
+     function IQ(ZZ) {
+       let {
+         dbId: fZ
```

#### 29. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L334` → after: `L1466-L1591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1466-L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1466-L1591) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L334)

```diff
-       } = (0, Yt.B)();
+       } = (0, GZ.J)(), sZ = (0, qZ.k)(), {
+         userContext: hZ
+       } = (0, gZ.d)(), oZ = (0, vZ.A)(fZ, {
+         refresh: !0
+       }), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), AZ = (0, aZ.useRef)(null), WZ = () => {
+         AZ.current ??= vZ.h.prefetch(hZ)
+       };
+       (0, aZ.useEffect)((() => () => {
+         var ZZ;
+         null === (ZZ = AZ.current) || void 0 === ZZ || ZZ.call(AZ)
+       }), []);
+       const SZ = void 0 === fZ,
+         LZ = SZ || sZ,
+         eZ = "loaded" === oZ.kind ? oZ.status.tab : null,
+         XZ = "loaded" === oZ.kind && "monetiseOnboarding" === eZ && null !== oZ.status.agreement,
+         dZ = "monetiseManage" === eZ || "monetiseRevoked" === eZ || XZ,
+ ... (110 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L336-L337` → after: `L1593-L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1593-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1593-L1664) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L336-L337)

```diff
-         className: Nt()("BloxdForm MapTypeForm", {
-           BasicOptions: !dt
+         className: "StudioPage StudioMonetise AnimFadeIn",
+         children: [ff, EZ && (0, MZ.jsxs)("div", {
+           className: "StudioPageHeader",
+           children: [(0, MZ.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: LZ ? QZ("creatorMonetise:tab") : (0, vZ.r)(QZ, Qf)
+           }), af && !sZ && (0, MZ.jsx)(rZ.g, {
+             ...sf,
+             children: pf
+           }), af && sZ && (0, MZ.jsxs)("div", {
+             className: "CreatorViewAgreement",
+             children: [(0, MZ.jsx)(rZ.g, {
+               disabled: !0,
+               children: pf
+             }), (0, MZ.jsx)("span", {
+               className: "CreatorViewNote",
+ ... (56 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L339-L359` → after: `L1666-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1666-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1666-L1669) · [Before (L339-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L339-L359)

```diff
-         children: [(0, Dt.jsx)("div", {
-           className: "SectionTitle",
-           children: Ut("customLobby:mapType")
-         }), (0, Dt.jsx)(kt.d, {
-           level: 2,
-           className: "SectionBody",
-           children: rt.map((tt => dt || (0, gt.u)(tt) ? (0, Dt.jsx)("button", {
-             type: "button",
-             className: Nt()("MapType", {
-               Selected: Bt === tt
-             }),
-             disabled: xt,
-             onClick: () => {
-               St(tt)
-             },
-             style: {
- ... (5 more removed lines; see GitHub link above)
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         "data-pad-default-focus": sZ || void 0,
+         children: fZ
```

#### 32. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L363-L364` → after: `L1673-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R1673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L1673-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/153.js#L1673-L2019) · [Before (L363-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/153.js#L363-L364)

```diff
-   8237: () => {},
-   38954: () => {}
+   10445: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => sZ,
+       h: () => pZ
+     });
+     const aZ = [{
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
+ ... (331 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L4-L19) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   38970: (tt, rt, Bt) => {
+   8575: (ZZ, fZ) => {
+     fZ.e = function(ZZ, fZ) {
+       if (ZZ && fZ) {
+         var QZ = Array.isArray(fZ) ? fZ : fZ.split(","),
+           aZ = ZZ.name || "",
+           sZ = (ZZ.type || "").toLowerCase(),
+           GZ = sZ.replace(/\/.*$/, "");
+         return QZ.some((function(ZZ) {
+           var fZ = ZZ.trim().toLowerCase();
+           return "." === fZ.charAt(0) ? aZ.toLowerCase().endsWith(fZ) : fZ.endsWith("/*") ? GZ === fZ.replace(/\/.*$/, "") : sZ === fZ
+         }))
+       }
+       return !0
+     }
+   },
+   8552: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L6` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L21) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L6)

```diff
-       b: () => Yt
+       c: () => Kf
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L12` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L23-L25) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L8-L12)

```diff
-     var kt = Bt(1313),
-       St = Bt.n(kt),
-       Nt = Bt(69),
-       gt = Bt(7197),
-       Lt = Bt(1338);
+     var aZ = QZ(74),
+       sZ = QZ(8558),
+       GZ = QZ.n(sZ);
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L14-L29` → after: `L27-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L27-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L27-L52) · [Before (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L14-L29)

```diff
-     function Yt(tt) {
-       let {
-         locked: rt,
-         children: Bt
-       } = tt;
-       const kt = (0, Nt.useRef)(null),
-         Yt = (0, gt.g)(kt, "y");
-       return (0, Lt.jsx)("div", {
-         ref: kt,
-         className: St()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Yt.before,
-           CreateCustomLobbyBodyMoreBelow: Yt.after
-         }),
-         "data-pad-ignore": rt || void 0,
-         children: Bt
-       })
+     function pZ(ZZ, fZ, QZ, aZ) {
+       return new(QZ || (QZ = Promise))((function(sZ, GZ) {
+         function pZ(ZZ) {
+           try {
+             rZ(aZ.next(ZZ))
+           } catch (fZ) {
+             GZ(fZ)
+           }
+         }
+ 
+         function yZ(ZZ) {
+           try {
+             rZ(aZ.throw(ZZ))
+           } catch (fZ) {
+             GZ(fZ)
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L52-L70` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L55-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L55-L60) · [Before (L52-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L52-L70)

```diff
-     function ft(tt) {
-       const rt = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
-       Lt.NotificationProvider.showCustomPopup({
-         body: Bt => (0, Wt.jsx)(Kt, {
-           flow: rt,
-           close: Bt,
-           ...tt
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           rt.requestClose("x")
- ... (3 more removed lines; see GitHub link above)
+     function yZ(ZZ, fZ) {
+       var QZ, aZ, sZ, GZ, pZ = {
+         label: 0,
+         sent: function() {
+           if (1 & sZ[0]) throw sZ[1];
+           return sZ[1]
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L72-L73` → after: `L62-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L62-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L62-L126) · [Before (L72-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L72-L73)

```diff
-         onClose: () => {
-           rt.closed = !0, rt.requested || (0, it.m)("none")
+         trys: [],
+         ops: []
+       };
+       return GZ = {
+         next: yZ(0),
+         throw: yZ(1),
+         return: yZ(2)
+       }, "function" === typeof Symbol && (GZ[Symbol.iterator] = function() {
+         return this
+       }), GZ;
+ 
+       function yZ(yZ) {
+         return function(rZ) {
+           return function(yZ) {
+             if (QZ) throw new TypeError("Generator is already executing.");
+             for (; GZ && (GZ = 0, yZ[0] && (pZ = 0)), pZ;) try {
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L75` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L128) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L75)

```diff
-       })
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L79-L106` → after: `L273-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L273-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L273-L293) · [Before (L79-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L79-L106)

```diff
-       let {
-         flow: rt,
-         close: Bt,
-         onCreating: Lt,
-         onCreated: ft,
-         onFailedClosed: Kt,
-         join: Zt
-       } = tt;
-       const {
-         t: Xt
-       } = (0, gt.B)(), [Qt, wt] = (0, St.useState)(kt.r), [ht, Ot] = (0, St.useState)(!1), [jt, Pt] = (0, St.useState)(!1), [ct, bt] = (0, St.useState)(""), mt = (0, St.useRef)(performance.now()), yt = (0, Ut.d)();
-       (0, St.useEffect)((() => {
-         (0, it.v)()
-       }), []);
-       const Ft = () => (performance.now() - mt.current) / 1e3,
-         pt = tt => ({
- ... (12 more removed lines; see GitHub link above)
+       return "object" === typeof ZZ && null !== ZZ
+     }
+ 
+     function vZ(ZZ) {
+       return hZ(ZZ.target.files).map((function(ZZ) {
+         return IZ(ZZ)
+       }))
+     }
+ 
+     function uZ(ZZ) {
+       return pZ(this, void 0, void 0, (function() {
+         return yZ(this, (function(fZ) {
+           switch (fZ.label) {
+             case 0:
+               return [4, Promise.all(ZZ.map((function(ZZ) {
+                 return ZZ.getFile()
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L108-L116` → after: `L295-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L295-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L295-L391) · [Before (L108-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L108-L116)

```diff
-         }),
-         st = tt => {
-           (0, it.j)(tt, Ft()), rt.requested = !0, Pt(!0), Lt(!0), bt(""), (0, it.r)(Qt), Nt.d.createPersonalWorld(Qt).then((tt => {
-             Lt(!1);
-             const kt = ft(tt);
-             !rt.closed && yt.current ? (Bt(), Zt(tt)) : kt || (0, it.m)("Vx")
-           }), (tt => {
-             if (console.error("Failed to create personal world:", tt), Lt(!1), rt.requested = !1, rt.closed || !yt.current) return (0, it.m)("none"), void Kt(tt);
-             bt(tt.message), Pt(!1)
+         }))
+       }))
+     }
+ 
+     function qZ(ZZ, fZ) {
+       return pZ(this, void 0, void 0, (function() {
+         var QZ;
+         return yZ(this, (function(aZ) {
+           switch (aZ.label) {
+             case 0:
+               return ZZ.items ? (QZ = hZ(ZZ.items).filter((function(ZZ) {
+                 return "file" === ZZ.kind
+               })), "drop" !== fZ ? [2, QZ] : [4, Promise.all(QZ.map(oZ))]) : [3, 2];
+             case 1:
+               return [2, zZ(nZ(aZ.sent()))];
+             case 2:
+ ... (81 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L118-L198` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L393-L394) · [Before (L118-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L118-L198)

```diff
-         };
-       (0, St.useLayoutEffect)((() => {
-         rt.requestClose = tt => {
-           if (rt.requested || ct) return (0, it.j)(tt, Ft()), void Bt();
-           st(tt)
-         }
-       }));
-       const Ct = (0, it.f)(Qt, Xt);
-       return (0, Wt.jsxs)("div", {
-         className: "CreateCustomLobby FirstWorldSetup",
-         children: [(0, Wt.jsx)(nt.e, {
-           children: Xt("homePage:myWorld")
-         }), (0, Wt.jsxs)("div", {
-           className: "FirstWorldSetupLead",
-           children: [(0, Wt.jsx)("div", {
-             className: "FirstWorldSetupSummary",
- ... (65 more removed lines; see GitHub link above)
+         }()
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L214-L240` → after: `L398-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L398-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L398-L409) · [Before (L214-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L214-L240)

```diff
-       const {
-         disabled: rt,
-         hideWrapper: Bt
-       } = tt, {
-         t: kt
-       } = (0, gt.B)(), St = (tt.advancedMode ? Dt.map((rt => [rt, tt.callbacks[rt]])) : Nt.l.map((rt => [rt, tt.callbacks[rt]]))).map((tt => {
-         let [Bt, kt] = tt;
-         return (0, Yt.jsx)(xt, {
-           plugin: Bt,
-           callbacks: kt,
-           disabled: rt
-         }, Bt)
-       }));
-       return Bt ? (0, Yt.jsx)("div", {
-         className: "PluginsGrid",
-         children: St
- ... (11 more removed lines; see GitHub link above)
+       return pZ(this, void 0, void 0, (function() {
+         return yZ(this, (function(fZ) {
+           return [2, new Promise((function(fZ, QZ) {
+             ZZ.file((function(QZ) {
+               var aZ = IZ(QZ, ZZ.fullPath);
+               fZ(aZ)
+             }), (function(ZZ) {
+               QZ(ZZ)
+             }))
+           }))]
+         }))
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L244-L285` → after: `L414-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L414-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L414-L431) · [Before (L244-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L244-L285)

```diff
-       let {
-         plugin: rt,
-         callbacks: {
-           isEnabled: Bt,
-           Wy: kt
-         },
-         disabled: Nt
-       } = tt;
-       const {
-         t: Dt
-       } = (0, gt.B)(), dt = Bt();
-       return (0, Yt.jsxs)(Lt.d, {
-         level: 2,
-         className: St()("PluginCard", {
-           PluginCardEnabled: dt,
-           PluginCardDisabledForm: Nt
- ... (26 more removed lines; see GitHub link above)
+       return function(ZZ) {
+         if (Array.isArray(ZZ)) return EZ(ZZ)
+       }(ZZ) || function(ZZ) {
+         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
+       }(ZZ) || dZ(ZZ) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function LZ(ZZ, fZ) {
+       var QZ = Object.keys(ZZ);
+       if (Object.getOwnPropertySymbols) {
+         var aZ = Object.getOwnPropertySymbols(ZZ);
+         fZ && (aZ = aZ.filter((function(fZ) {
+           return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
+         }))), QZ.push.apply(QZ, aZ)
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L287-L294` → after: `L433-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L433-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L433-L516) · [Before (L287-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L287-L294)

```diff
-     const nt = {
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
+ 
+     function eZ(ZZ) {
+       for (var fZ = 1; fZ < arguments.length; fZ++) {
+         var QZ = null != arguments[fZ] ? arguments[fZ] : {};
+         fZ % 2 ? LZ(Object(QZ), !0).forEach((function(fZ) {
+           MZ(ZZ, fZ, QZ[fZ])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : LZ(Object(QZ)).forEach((function(fZ) {
+           Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
+         }))
+       }
+       return ZZ
+     }
+ 
+     function MZ(ZZ, fZ, QZ) {
+       return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
+         value: QZ,
+ ... (68 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L297-L303` → after: `L519-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L519-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L519-L563) · [Before (L297-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L297-L303)

```diff
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
-         dayNight: "classic:enableDayNightDescription"
+         code: PZ,
+         message: "Too many files"
+       };
+ 
+     function YZ(ZZ, fZ) {
+       var QZ = "application/x-moz-file" === ZZ.type || (0, WZ.e)(ZZ, fZ);
+       return [QZ, QZ ? null : UZ(fZ)]
+     }
+ 
+     function OZ(ZZ, fZ, QZ) {
+       if (FZ(ZZ.size))
+         if (FZ(fZ) && FZ(QZ)) {
+           if (ZZ.size > QZ) return [!1, kZ(QZ)];
+           if (ZZ.size < fZ) return [!1, VZ(fZ)]
+         } else {
+           if (FZ(fZ) && ZZ.size < fZ) return [!1, VZ(fZ)];
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L305-L317` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L565) · [Before (L305-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L305-L317)

```diff
-   },
-   38962: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => dt,
-       f: () => xt
-     });
-     var kt = Bt(1540),
-       St = (Bt(69), Bt(1313)),
-       Nt = Bt.n(St),
-       gt = Bt(7251),
-       Lt = Bt(471),
-       Yt = Bt(1452),
-       Dt = Bt(1338);
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L320-L354` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L568) · [Before (L320-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L320-L354)

```diff
-       let {
-         value: rt,
-         onChange: Bt,
-         showAll: St,
-         disabled: dt = !1
-       } = tt;
-       const {
-         t: xt
-       } = (0, Yt.B)();
-       return (0, Dt.jsxs)("div", {
-         className: Nt()("BloxdForm GamemodeForm", {
-           BasicOptions: !St
-         }),
-         children: [(0, Dt.jsx)("div", {
-           className: "SectionTitle",
-           children: xt("classic:defaultGamemode")
- ... (19 more removed lines; see GitHub link above)
+       return "audio/*" === ZZ || "video/*" === ZZ || "image/*" === ZZ || "text/*" === ZZ || /\w+\/[-+.\w]+/g.test(ZZ)
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L358-L359` → after: `L572-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L572-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L572-L653) · [Before (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L358-L359)

```diff
-       let {
-         mapTypes: rt,
+       return /^.*\.[\w]+$/.test(ZZ)
+     }
+     var jZ = ["children"],
+       BZ = ["open"],
+       Zf = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       ff = ["refKey", "onChange", "onClick"];
+ 
+     function Qf(ZZ) {
+       return function(ZZ) {
+         if (Array.isArray(ZZ)) return Gf(ZZ)
+       }(ZZ) || function(ZZ) {
+         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
+       }(ZZ) || sf(ZZ) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L361-L393` → after: `L655-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L655-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L655-L1075) · [Before (L361-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L361-L393)

```diff
-         onChange: St,
-         showAll: dt,
-         disabled: xt = !1,
-         children: nt
-       } = tt;
-       const {
-         t: Ut
-       } = (0, Yt.B)();
-       return (0, Dt.jsxs)("div", {
-         className: Nt()("BloxdForm MapTypeForm", {
-           BasicOptions: !dt
-         }),
-         children: [(0, Dt.jsx)("div", {
-           className: "SectionTitle",
-           children: Ut("customLobby:mapType")
-         }), (0, Dt.jsx)(kt.d, {
- ... (17 more removed lines; see GitHub link above)
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : ZZ[fZ] = QZ, ZZ
+     }
+ 
+     function Nf(ZZ, fZ) {
+       if (null == ZZ) return {};
+       var QZ, aZ, sZ = function(ZZ, fZ) {
+         if (null == ZZ) return {};
+         var QZ, aZ, sZ = {},
+           GZ = Object.keys(ZZ);
+         for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || (sZ[QZ] = ZZ[QZ]);
+         return sZ
+       }(ZZ, fZ);
+       if (Object.getOwnPropertySymbols) {
+ ... (405 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L396-L398` → after: `L1078-L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1078-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/154.js#L1078-L1116) · [Before (L396-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/154.js#L396-L398)

```diff
-   },
-   8237: () => {},
-   38954: () => {}
+ 
+     function vf(ZZ, fZ) {
+       switch (fZ.type) {
+         case "focus":
+           return yf(yf({}, ZZ), {}, {
+             isFocused: !0
+           });
+         case "blur":
+           return yf(yf({}, ZZ), {}, {
+             isFocused: !1
+           });
+         case "openDialog":
+           return yf(yf({}, Cf), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L14` → after: `L5-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L5-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L5-L38) · [Before (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L4-L14)

```diff
-   8294: (tt, rt) => {
-     rt.d = function(tt, rt) {
-       if (tt && rt) {
-         var Bt = Array.isArray(rt) ? rt : rt.split(","),
-           kt = tt.name || "",
-           St = (tt.type || "").toLowerCase(),
-           Nt = St.replace(/\/.*$/, "");
-         return Bt.some((function(tt) {
-           var rt = tt.trim().toLowerCase();
-           return "." === rt.charAt(0) ? kt.toLowerCase().endsWith(rt) : rt.endsWith("/*") ? Nt === rt.replace(/\/.*$/, "") : St === rt
-         }))
+   9788: function(ZZ, fZ, QZ) {
+     var aZ;
+     ! function() {
+       var sZ, GZ = 1e9,
+         pZ = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         yZ = !0,
+         rZ = "[DecimalError] ",
+         NZ = rZ + "Invalid argument: ",
+         gZ = rZ + "Exponent out of range: ",
+         IZ = Math.floor,
+ ... (18 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L27-L33` → after: `L41-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L41-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L41-L196) · [Before (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L27-L33)

```diff
-     function gt(tt, rt, Bt, kt) {
-       return new(Bt || (Bt = Promise))((function(St, Nt) {
-         function gt(tt) {
-           try {
-             Yt(kt.next(tt))
-           } catch (rt) {
-             Nt(rt)
+       function oZ(ZZ, fZ, QZ) {
+         if (ZZ !== ~~ZZ || ZZ < fZ || ZZ > QZ) throw Error(NZ + ZZ)
+       }
+ 
+       function nZ(ZZ) {
+         var fZ, QZ, aZ, sZ = ZZ.length - 1,
+           GZ = "",
+           pZ = ZZ[0];
+         if (sZ > 0) {
+           for (GZ += pZ, fZ = 1; fZ < sZ; fZ++)(QZ = 7 - (aZ = ZZ[fZ] + "").length) && (GZ += WZ(QZ)), GZ += aZ;
+           (QZ = 7 - (aZ = (pZ = ZZ[fZ]) + "").length) && (GZ += WZ(QZ))
+         } else if (0 === pZ) return "0";
+         for (; pZ % 10 === 0;) pZ /= 10;
+         return GZ + pZ
+       }
+       zZ.absoluteValue = zZ.abs = function() {
+ ... (140 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L37-L41` → after: `L221-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L221-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L221-L253) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L37-L41)

```diff
-         function Lt(tt) {
-           try {
-             Yt(kt.throw(tt))
-           } catch (rt) {
-             Nt(rt)
+         function fZ(ZZ, fZ, QZ, aZ) {
+           var sZ, GZ;
+           if (QZ != aZ) GZ = QZ > aZ ? 1 : -1;
+           else
+             for (sZ = GZ = 0; sZ < QZ; sZ++)
+               if (ZZ[sZ] != fZ[sZ]) {
+                 GZ = ZZ[sZ] > fZ[sZ] ? 1 : -1;
+                 break
+               } return GZ
+         }
+ 
+         function QZ(ZZ, fZ, QZ) {
+           for (var aZ = 0; QZ--;) ZZ[QZ] -= aZ, aZ = ZZ[QZ] < fZ[QZ] ? 1 : 0, ZZ[QZ] = aZ * vZ + ZZ[QZ] - fZ[QZ];
+           for (; !ZZ[0] && ZZ.length > 1;) ZZ.shift()
+         }
+         return function(aZ, sZ, GZ, pZ) {
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L45-L49` → after: `L259-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L259-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L259-L272) · [Before (L45-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L45-L49)

```diff
-         function Yt(tt) {
-           var rt;
-           tt.done ? St(tt.value) : (rt = tt.value, rt instanceof Bt ? rt : new Bt((function(tt) {
-             tt(rt)
-           }))).then(gt, Lt)
+       function cZ(ZZ, fZ) {
+         var QZ, aZ, GZ, pZ, rZ, NZ = 0,
+           IZ = 0,
+           KZ = ZZ.constructor,
+           vZ = KZ.precision;
+         if (bZ(ZZ) > 16) throw Error(gZ + bZ(ZZ));
+         if (!ZZ.s) return new KZ(sZ);
+         for (null == fZ ? (yZ = !1, rZ = vZ) : rZ = fZ, pZ = new KZ(.03125); ZZ.abs().gte(.1);) ZZ = ZZ.times(pZ), IZ += 5;
+         for (rZ += Math.log(CZ(2, IZ)) / Math.LN10 * 2 + 5 | 0, QZ = aZ = GZ = new KZ(sZ), KZ.precision = rZ;;) {
+           if (aZ = eZ(aZ.times(ZZ), rZ), QZ = QZ.times(++NZ), nZ((pZ = GZ.plus(JZ(aZ, QZ, rZ))).d).slice(0, rZ) === nZ(GZ.d).slice(0, rZ)) {
+             for (; IZ--;) GZ = eZ(GZ.times(GZ), rZ);
+             return KZ.precision = vZ, null == fZ ? (yZ = !0, eZ(GZ, vZ)) : GZ
+           }
+           GZ = pZ
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L51-L53` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L274) · [Before (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L51-L53)

```diff
-         Yt((kt = kt.apply(tt, rt || [])).next())
-       }))
-     }
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L55-L71` → after: `L276-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L276-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L276-L284) · [Before (L55-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L55-L71)

```diff
-     function Lt(tt, rt) {
-       var Bt, kt, St, Nt, gt = {
-         label: 0,
-         sent: function() {
-           if (1 & St[0]) throw St[1];
-           return St[1]
-         },
-         trys: [],
-         ops: []
-       };
-       return Nt = {
-         next: Lt(0),
-         throw: Lt(1),
-         return: Lt(2)
-       }, "function" === typeof Symbol && (Nt[Symbol.iterator] = function() {
-         return this
- ... (1 more removed lines; see GitHub link above)
+       function bZ(ZZ) {
+         for (var fZ = 7 * ZZ.e, QZ = ZZ.d[0]; QZ >= 10; QZ /= 10) fZ++;
+         return fZ
+       }
+ 
+       function AZ(ZZ, fZ, QZ) {
+         if (fZ > ZZ.LN10.sd()) throw yZ = !0, QZ && (ZZ.precision = QZ), Error(rZ + "LN10 precision limit exceeded");
+         return eZ(new ZZ(ZZ.LN10), fZ)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L74-L127` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L287-L288) · [Before (L74-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L74-L127)

```diff
-         return function(Yt) {
-           return function(Lt) {
-             if (Bt) throw new TypeError("Generator is already executing.");
-             for (; Nt && (Nt = 0, Lt[0] && (gt = 0)), gt;) try {
-               if (Bt = 1, kt && (St = 2 & Lt[0] ? kt.return : Lt[0] ? kt.throw || ((St = kt.return) && St.call(kt), 0) : kt.next) && !(St = St.call(kt, Lt[1])).done) return St;
-               switch (kt = 0, St && (Lt = [2 & Lt[0], St.value]), Lt[0]) {
-                 case 0:
-                 case 1:
-                   St = Lt;
-                   break;
-                 case 4:
-                   return gt.label++, {
-                     value: Lt[1],
-                     done: !1
-                   };
-                 case 5:
- ... (38 more removed lines; see GitHub link above)
+         for (var fZ = ""; ZZ--;) fZ += "0";
+         return fZ
```

#### 8. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L132-L142` → after: `L291-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L291-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L291-L304) · [Before (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L132-L142)

```diff
-     function Yt(tt, rt) {
-       var Bt = "function" === typeof Symbol && tt[Symbol.iterator];
-       if (!Bt) return tt;
-       var kt, St, Nt = Bt.call(tt),
-         gt = [];
-       try {
-         for (;
-           (void 0 === rt || rt-- > 0) && !(kt = Nt.next()).done;) gt.push(kt.value)
-       } catch (Lt) {
-         St = {
-           error: Lt
+       function SZ(ZZ, fZ) {
+         var QZ, aZ, GZ, pZ, NZ, gZ, IZ, CZ, KZ, vZ = 1,
+           uZ = ZZ,
+           qZ = uZ.d,
+           zZ = uZ.constructor,
+           hZ = zZ.precision;
+         if (uZ.s < 1) throw Error(rZ + (uZ.s ? "NaN" : "-Infinity"));
+         if (uZ.eq(sZ)) return new zZ(0);
+         if (null == fZ ? (yZ = !1, CZ = hZ) : CZ = fZ, uZ.eq(10)) return null == fZ && (yZ = !0), AZ(zZ, CZ);
+         if (CZ += 10, zZ.precision = CZ, aZ = (QZ = nZ(qZ)).charAt(0), pZ = bZ(uZ), !(Math.abs(pZ) < 15e14)) return IZ = AZ(zZ, CZ + 2, hZ).times(pZ + ""), uZ = SZ(new zZ(aZ + "." + QZ.slice(1)), CZ - 10).plus(IZ), zZ.precision = hZ, null == fZ ? (yZ = !0, eZ(uZ, hZ)) : uZ;
+         for (; aZ < 7 && 1 != aZ || 1 == aZ && QZ.charAt(1) > 3;) aZ = (QZ = nZ((uZ = uZ.times(ZZ)).d)).charAt(0), vZ++;
+         for (pZ = bZ(uZ), aZ > 1 ? (uZ = new zZ("0." + QZ), pZ++) : uZ = new zZ(aZ + "." + QZ.slice(1)), gZ = NZ = uZ = JZ(uZ.minus(sZ), uZ.plus(sZ), CZ), KZ = eZ(uZ.times(uZ), CZ), GZ = 3;;) {
+           if (NZ = eZ(NZ.times(KZ), CZ), nZ((IZ = gZ.plus(JZ(NZ, new zZ(GZ), CZ))).d).slice(0, CZ) === nZ(gZ.d).slice(0, CZ)) return gZ = gZ.times(2), 0 !== pZ && (gZ = gZ.plus(AZ(zZ, CZ + 2, hZ).times(pZ + ""))), gZ = JZ(gZ, new zZ(vZ), CZ), zZ.precision = hZ, null == fZ ? (yZ = … [truncated]
+           gZ = IZ, GZ += 2
```

#### 9. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L144-L242` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L306) · [Before (L144-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L144-L242)

```diff
-       } finally {
-         try {
-           kt && !kt.done && (Bt = Nt.return) && Bt.call(Nt)
-         } finally {
-           if (St) throw St.error
-         }
-       }
-       return gt
-     }
- 
-     function Dt(tt, rt, Bt) {
-       if (Bt || 2 === arguments.length)
-         for (var kt, St = 0, Nt = rt.length; St < Nt; St++) !kt && St in rt || (kt || (kt = Array.prototype.slice.call(rt, 0, St)), kt[St] = rt[St]);
-       return tt.concat(kt || Array.prototype.slice.call(rt))
-     }
-     Object.create;
- ... (83 more removed lines; see GitHub link above)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L244-L255` → after: `L308-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L308-L330) · [Before (L244-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L244-L255)

```diff
-     function xt(tt, rt) {
-       var Bt = function(tt) {
-         var rt = tt.name;
-         if (rt && -1 !== rt.lastIndexOf(".") && !tt.type) {
-           var Bt = rt.split(".").pop().toLowerCase(),
-             kt = dt.get(Bt);
-           kt && Object.defineProperty(tt, "type", {
-             value: kt,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
+       function LZ(ZZ, fZ) {
+         var QZ, aZ, sZ;
+         for ((QZ = fZ.indexOf(".")) > -1 && (fZ = fZ.replace(".", "")), (aZ = fZ.search(/e/i)) > 0 ? (QZ < 0 && (QZ = aZ), QZ += +fZ.slice(aZ + 1), fZ = fZ.substring(0, aZ)) : QZ < 0 && (QZ = fZ.length), aZ = 0; 48 === fZ.charCodeAt(aZ);) ++aZ;
+         for (sZ = fZ.length; 48 === fZ.charCodeAt(sZ - 1);) --sZ;
+         if (fZ = fZ.slice(aZ, sZ)) {
+           if (sZ -= aZ, QZ = QZ - aZ - 1, ZZ.e = IZ(QZ / 7), ZZ.d = [], aZ = (QZ + 1) % 7, QZ < 0 && (aZ += 7), aZ < sZ) {
+             for (aZ && ZZ.d.push(+fZ.slice(0, aZ)), sZ -= 7; aZ < sZ;) ZZ.d.push(+fZ.slice(aZ, aZ += 7));
+             aZ = 7 - (fZ = fZ.slice(aZ)).length
+           } else aZ -= sZ;
+           for (; aZ--;) fZ += "0";
+           if (ZZ.d.push(+fZ), yZ && (ZZ.e > qZ || ZZ.e < -qZ)) throw Error(gZ + QZ)
+         } else ZZ.s = 0, ZZ.e = 0, ZZ.d = [0];
+         return ZZ
+       }
+ 
+       function eZ(ZZ, fZ, QZ) {
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L272-L274` → after: `L347-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L347-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L347-L372) · [Before (L272-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L272-L274)

```diff
-     function Ut(tt) {
-       return "object" === typeof tt && null !== tt
-     }
+       function MZ(ZZ, fZ) {
+         var QZ, aZ, sZ, GZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ = ZZ.constructor,
+           uZ = KZ.precision;
+         if (!ZZ.s || !fZ.s) return fZ.s ? fZ.s = -fZ.s : fZ = new KZ(ZZ), yZ ? eZ(fZ, uZ) : fZ;
+         if (NZ = ZZ.d, CZ = fZ.d, aZ = fZ.e, gZ = ZZ.e, NZ = NZ.slice(), pZ = gZ - aZ) {
+           for ((IZ = pZ < 0) ? (QZ = NZ, pZ = -pZ, rZ = CZ.length) : (QZ = CZ, aZ = gZ, rZ = NZ.length), pZ > (sZ = Math.max(Math.ceil(uZ / 7), rZ) + 2) && (pZ = sZ, QZ.length = 1), QZ.reverse(), sZ = pZ; sZ--;) QZ.push(0);
+           QZ.reverse()
+         } else {
+           for ((IZ = (sZ = NZ.length) < (rZ = CZ.length)) && (rZ = sZ), sZ = 0; sZ < rZ; sZ++)
+             if (NZ[sZ] != CZ[sZ]) {
+               IZ = NZ[sZ] < CZ[sZ];
+               break
+             } pZ = 0
+         }
+         for (IZ && (QZ = NZ, NZ = CZ, CZ = QZ, fZ.s = -fZ.s), rZ = NZ.length, sZ = CZ.length - rZ; sZ > 0; --sZ) NZ[rZ++] = 0;
+         for (sZ = CZ.length; sZ > pZ;) {
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L276-L280` → after: `L374-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L374-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L374-L379) · [Before (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L276-L280)

```diff
-     function Mt(tt) {
-       return Kt(tt.target.files).map((function(tt) {
-         return xt(tt)
-       }))
-     }
+       function XZ(ZZ, fZ, QZ) {
+         var aZ, sZ = bZ(ZZ),
+           GZ = nZ(ZZ.d),
+           pZ = GZ.length;
+         return fZ ? (QZ && (aZ = QZ - pZ) > 0 ? GZ = GZ.charAt(0) + "." + GZ.slice(1) + WZ(aZ) : pZ > 1 && (GZ = GZ.charAt(0) + "." + GZ.slice(1)), GZ = GZ + (sZ < 0 ? "e" : "e+") + sZ) : sZ < 0 ? (GZ = "0." + WZ(-sZ - 1) + GZ, QZ && (aZ = QZ - pZ) > 0 && (GZ += WZ(aZ))) : sZ >=  … [truncated]
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L282-L297` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L381-L383) · [Before (L282-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L282-L297)

```diff
-     function it(tt) {
-       return gt(this, void 0, void 0, (function() {
-         return Lt(this, (function(rt) {
-           switch (rt.label) {
-             case 0:
-               return [4, Promise.all(tt.map((function(tt) {
-                 return tt.getFile()
-               })))];
-             case 1:
-               return [2, rt.sent().map((function(tt) {
-                 return xt(tt)
-               }))]
-           }
-         }))
-       }))
-     }
+       function dZ(ZZ, fZ) {
+         if (ZZ.length > fZ) return ZZ.length = fZ, !0
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L299-L313` → after: `L385-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L385-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L385-L412) · [Before (L299-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L299-L313)

```diff
-     function Wt(tt, rt) {
-       return gt(this, void 0, void 0, (function() {
-         var Bt;
-         return Lt(this, (function(kt) {
-           switch (kt.label) {
-             case 0:
-               return tt.items ? (Bt = Kt(tt.items).filter((function(tt) {
-                 return "file" === tt.kind
-               })), "drop" !== rt ? [2, Bt] : [4, Promise.all(Bt.map(Zt))]) : [3, 2];
-             case 1:
-               return [2, ft(Xt(kt.sent()))];
-             case 2:
-               return [2, ft(Kt(tt.files).map((function(tt) {
-                 return xt(tt)
-               })))]
+       function EZ(ZZ) {
+         if (!ZZ || "object" !== typeof ZZ) throw Error(rZ + "Object expected");
+         var fZ, QZ, aZ, sZ = ["precision", 1, GZ, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
+         for (fZ = 0; fZ < sZ.length; fZ += 3)
+           if (void 0 !== (aZ = ZZ[QZ = sZ[fZ]])) {
+             if (!(IZ(aZ) === aZ && aZ >= sZ[fZ + 1] && aZ <= sZ[fZ + 2])) throw Error(NZ + QZ + ": " + aZ);
+             this[QZ] = aZ
+           } if (void 0 !== (aZ = ZZ[QZ = "LN10"])) {
+           if (aZ != Math.LN10) throw Error(NZ + QZ + ": " + aZ);
+           this[QZ] = new this(aZ)
+         }
+         return this
+       }
+       pZ = function ZZ(fZ) {
+         var QZ, aZ, sZ;
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L315-L317` → after: `L414-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L414-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L414-L435) · [Before (L315-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L315-L317)

```diff
-         }))
-       }))
-     }
+           if ("string" !== typeof ZZ) throw Error(NZ + ZZ);
+           if (45 === ZZ.charCodeAt(0) ? (ZZ = ZZ.slice(1), fZ.s = -1) : fZ.s = 1, !KZ.test(ZZ)) throw Error(NZ + ZZ);
+           LZ(fZ, ZZ)
+         }
+         if (GZ.prototype = zZ, GZ.ROUND_UP = 0, GZ.ROUND_DOWN = 1, GZ.ROUND_CEIL = 2, GZ.ROUND_FLOOR = 3, GZ.ROUND_HALF_UP = 4, GZ.ROUND_HALF_DOWN = 5, GZ.ROUND_HALF_EVEN = 6, GZ.ROUND_HALF_CEIL = 7, GZ.ROUND_HALF_FLOOR = 8, GZ.clone = ZZ, GZ.config = GZ.set = EZ, void 0 === fZ & … [truncated]
+           for (sZ = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], QZ = 0; QZ < sZ.length;) fZ.hasOwnProperty(aZ = sZ[QZ++]) || (fZ[aZ] = this[aZ]);
+         return GZ.config(fZ), GZ
+       }(pZ), pZ.default = pZ.Decimal = pZ, sZ = new pZ(1), void 0 === (aZ = function() {
+         return pZ
+       }.call(fZ, QZ, fZ, ZZ)) || (ZZ.exports = aZ)
+     }()
+   },
+   9383: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8860)(QZ(8696), "DataView");
+     ZZ.exports = aZ
+   },
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L320-L322` → after: `L438-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L438-L443) · [Before (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L320-L322)

```diff
-       return tt.filter((function(tt) {
-         return -1 === nt.indexOf(tt.name)
-       }))
+       var fZ = -1,
+         QZ = null == ZZ ? 0 : ZZ.length;
+       for (this.clear(); ++fZ < QZ;) {
+         var aZ = ZZ[fZ];
+         this.set(aZ[0], aZ[1])
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L326-L327` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L455-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L455-L457) · [Before (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L326-L327)

```diff
-       if (null === tt) return [];
-       for (var rt = [], Bt = 0; Bt < tt.length; Bt++) {
+       var fZ = -1,
+         QZ = null == ZZ ? 0 : ZZ.length;
+       for (this.clear(); ++fZ < QZ;) {
```

#### 18. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L329` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L459) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L329)

```diff
-         rt.push(kt)
+         this.set(aZ[0], aZ[1])
```

#### 19. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L335-L337` → after: `L476-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L476-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L476-L481) · [Before (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L335-L337)

```diff
-       if ("function" !== typeof tt.webkitGetAsEntry) return Qt(tt);
-       var rt = tt.webkitGetAsEntry();
-       return rt && rt.isDirectory ? ht(rt) : Qt(tt)
+       var fZ = -1,
+         QZ = null == ZZ ? 0 : ZZ.length;
+       for (this.clear(); ++fZ < QZ;) {
+         var aZ = ZZ[fZ];
+         this.set(aZ[0], aZ[1])
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L341-L343` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L499-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L499-L501) · [Before (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L341-L343)

```diff
-       return tt.reduce((function(tt, rt) {
-         return Dt(Dt([], Yt(tt), !1), Yt(Array.isArray(rt) ? Xt(rt) : [rt]), !1)
-       }), [])
+       var fZ = -1,
+         QZ = null == ZZ ? 0 : ZZ.length;
+       for (this.__data__ = new aZ; ++fZ < QZ;) this.add(ZZ[fZ])
```

#### 21. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L347-L350` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L514-L515) · [Before (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L347-L350)

```diff
-       var rt = tt.getAsFile();
-       if (!rt) return Promise.reject("".concat(tt, " is not a File"));
-       var Bt = xt(rt);
-       return Promise.resolve(Bt)
+       var fZ = this.__data__ = new aZ(ZZ);
+       this.size = fZ.size
```

#### 22. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L352-L358` → after: `L517-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L517-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L517-L543) · [Before (L352-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L352-L358)

```diff
- 
-     function wt(tt) {
-       return gt(this, void 0, void 0, (function() {
-         return Lt(this, (function(rt) {
-           return [2, tt.isDirectory ? ht(tt) : Ot(tt)]
-         }))
-       }))
+     NZ.prototype.clear = sZ, NZ.prototype.delete = GZ, NZ.prototype.get = pZ, NZ.prototype.has = yZ, NZ.prototype.set = rZ, ZZ.exports = NZ
+   },
+   8743: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8696).Symbol;
+     ZZ.exports = aZ
+   },
+   9254: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8696).Uint8Array;
+     ZZ.exports = aZ
+   },
+   9399: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8860)(QZ(8696), "WeakMap");
+     ZZ.exports = aZ
+   },
+   9533: ZZ => {
+     ZZ.exports = function(ZZ, fZ, QZ) {
+ ... (11 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L360-L394` → after: `L545-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L545-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L545-L550) · [Before (L360-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L360-L394)

```diff
- 
-     function ht(tt) {
-       var rt = tt.createReader();
-       return new Promise((function(tt, Bt) {
-         var kt = [];
-         ! function St() {
-           var Nt = this;
-           rt.readEntries((function(rt) {
-             return gt(Nt, void 0, void 0, (function() {
-               var Nt, gt, Yt;
-               return Lt(this, (function(Lt) {
-                 switch (Lt.label) {
-                   case 0:
-                     if (rt.length) return [3, 5];
-                     Lt.label = 1;
-                   case 1:
- ... (19 more removed lines; see GitHub link above)
+   },
+   9845: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length; ++QZ < aZ;)
+         if (!fZ(ZZ[QZ], QZ, ZZ)) return !1;
+       return !0
```

#### 24. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L396-L409` → after: `L552-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L552-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L552-L559) · [Before (L396-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L396-L409)

```diff
- 
-     function Ot(tt) {
-       return gt(this, void 0, void 0, (function() {
-         return Lt(this, (function(rt) {
-           return [2, new Promise((function(rt, Bt) {
-             tt.file((function(Bt) {
-               var kt = xt(Bt, tt.fullPath);
-               rt(kt)
-             }), (function(tt) {
-               Bt(tt)
-             }))
-           }))]
-         }))
-       }))
+   },
+   9289: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = 0, GZ = []; ++QZ < aZ;) {
+         var pZ = ZZ[QZ];
+         fZ(pZ, QZ, ZZ) && (GZ[sZ++] = pZ)
+       }
+       return GZ
```

#### 25. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L411-L420` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L561-L565) · [Before (L411-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L411-L420)

```diff
-     var jt = Bt(8294);
- 
-     function Pt(tt) {
-       return function(tt) {
-         if (Array.isArray(tt)) return pt(tt)
-       }(tt) || function(tt) {
-         if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
-       }(tt) || Ft(tt) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+   },
+   9608: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9611);
+     ZZ.exports = function(ZZ, fZ) {
+       return !!(null == ZZ ? 0 : ZZ.length) && aZ(ZZ, fZ, 0) > -1
```

#### 26. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L422-L430` → after: `L567-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L567-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L567-L591) · [Before (L422-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L422-L430)

```diff
- 
-     function ct(tt, rt) {
-       var Bt = Object.keys(tt);
-       if (Object.getOwnPropertySymbols) {
-         var kt = Object.getOwnPropertySymbols(tt);
-         rt && (kt = kt.filter((function(rt) {
-           return Object.getOwnPropertyDescriptor(tt, rt).enumerable
-         }))), Bt.push.apply(Bt, kt)
-       }
+   },
+   9635: ZZ => {
+     ZZ.exports = function(ZZ, fZ, QZ) {
+       for (var aZ = -1, sZ = null == ZZ ? 0 : ZZ.length; ++aZ < sZ;)
+         if (QZ(fZ, ZZ[aZ])) return !0;
+       return !1
+     }
+   },
+   9306: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9311),
+       sZ = QZ(9144),
+       GZ = QZ(8778),
+       pZ = QZ(9317),
+       yZ = QZ(9108),
+       rZ = QZ(9326),
+       NZ = Object.prototype.hasOwnProperty;
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L433-L442` → after: `L594-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L594-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L594-L597) · [Before (L433-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L433-L442)

```diff
- 
-     function bt(tt) {
-       for (var rt = 1; rt < arguments.length; rt++) {
-         var Bt = null != arguments[rt] ? arguments[rt] : {};
-         rt % 2 ? ct(Object(Bt), !0).forEach((function(rt) {
-           mt(tt, rt, Bt[rt])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : ct(Object(Bt)).forEach((function(rt) {
-           Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
-         }))
-       }
+   },
+   9016: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = Array(aZ); ++QZ < aZ;) sZ[QZ] = fZ(ZZ[QZ], QZ, ZZ);
```

#### 28. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L445-L449` → after: `L600-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L600-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L600-L630) · [Before (L445-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L445-L449)

```diff
- 
-     function mt(tt, rt, Bt) {
-       return rt in tt ? Object.defineProperty(tt, rt, {
-         value: Bt,
-         enumerable: !0,
+   },
+   9135: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = fZ.length, sZ = ZZ.length; ++QZ < aZ;) ZZ[sZ + QZ] = fZ[QZ];
+       return ZZ
+     }
+   },
+   9247: ZZ => {
+     ZZ.exports = function(ZZ, fZ) {
+       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length; ++QZ < aZ;)
+         if (fZ(ZZ[QZ], QZ, ZZ)) return !0;
+       return !1
+     }
+   },
+   9687: ZZ => {
+     ZZ.exports = function(ZZ) {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L452` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L635) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L452)

```diff
-       }) : tt[rt] = Bt, tt
+       }) : ZZ[fZ] = QZ
```

#### 30. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L454-L478` → after: `L637-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L637-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L637-L649) · [Before (L454-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L454-L478)

```diff
- 
-     function yt(tt, rt) {
-       return function(tt) {
-         if (Array.isArray(tt)) return tt
-       }(tt) || function(tt, rt) {
-         var Bt = null == tt ? null : "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
-         if (null == Bt) return;
-         var kt, St, Nt = [],
-           gt = !0,
-           Lt = !1;
-         try {
-           for (Bt = Bt.call(tt); !(gt = (kt = Bt.next()).done) && (Nt.push(kt.value), !rt || Nt.length !== rt); gt = !0);
-         } catch (Yt) {
-           Lt = !0, St = Yt
-         } finally {
-           try {
- ... (9 more removed lines; see GitHub link above)
+   },
+   9471: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9477),
+       sZ = QZ(9493)(aZ);
+     ZZ.exports = sZ
+   },
+   9847: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9471);
+     ZZ.exports = function(ZZ, fZ) {
+       var QZ = !0;
+       return aZ(ZZ, (function(ZZ, aZ, sZ) {
+         return QZ = !!fZ(ZZ, aZ, sZ)
+       })), QZ
```

#### 31. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L480-L485` → after: `L651-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L651-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L651-L659) · [Before (L480-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L480-L485)

```diff
- 
-     function Ft(tt, rt) {
-       if (tt) {
-         if ("string" === typeof tt) return pt(tt, rt);
-         var Bt = Object.prototype.toString.call(tt).slice(8, -1);
-         return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? pt(tt, rt) : void 0
+   },
+   9756: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8735);
+     ZZ.exports = function(ZZ, fZ, QZ) {
+       for (var sZ = -1, GZ = ZZ.length; ++sZ < GZ;) {
+         var pZ = ZZ[sZ],
+           yZ = fZ(pZ);
+         if (null != yZ && (void 0 === rZ ? yZ === yZ && !aZ(yZ) : QZ(yZ, rZ))) var rZ = yZ,
+           NZ = pZ
```

#### 32. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L494-L497` → after: `L663-L19343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L663-L19343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L663-L19343) · [Before (L494-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L494-L497)

```diff
-     var st = "file-invalid-type",
-       Ct = "file-too-large",
-       Vt = "file-too-small",
-       Tt = "too-many-files",
+   },
+   9617: ZZ => {
+     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
+       for (var sZ = ZZ.length, GZ = QZ + (aZ ? 1 : -1); aZ ? GZ-- : ++GZ < sZ;)
+         if (fZ(ZZ[GZ], GZ, ZZ)) return GZ;
+       return -1
+     }
+   },
+   9130: (ZZ, fZ, QZ) => {
+     var aZ = QZ(9135),
+       sZ = QZ(9140);
+     ZZ.exports = function ZZ(fZ, QZ, GZ, pZ, yZ) {
+       var rZ = -1,
+         NZ = fZ.length;
+       for (GZ || (GZ = sZ), yZ || (yZ = []); ++rZ < NZ;) {
+         var gZ = fZ[rZ];
+ ... (18665 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L502-L503` → after: `L19346-L19347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR19346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L19346-L19347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L19346-L19347) · [Before (L502-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L502-L503)

```diff
-           code: st,
-           message: "File type must be ".concat(rt)
+           top: ZZ.top + window.scrollY - document.documentElement.clientTop,
+           left: ZZ.left + window.scrollX - document.documentElement.clientLeft
```

#### 34. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L508-L509` → after: `L19438-L19441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR19438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L19438-L19441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L19438-L19441) · [Before (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L508-L509)

```diff
-           code: Ct,
-           message: "File is larger than ".concat(tt, " ").concat(1 === tt ? "byte" : "bytes")
+           xmin: pZ,
+           xmax: yZ,
+           a: IZ,
+           b: (aZ - IZ * QZ) / fZ
```

#### 35. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L514-L515` → after: `L19551-L19552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR19551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L19551-L19552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L19551-L19552) · [Before (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L514-L515)

```diff
-           code: Vt,
-           message: "File is smaller than ".concat(tt, " ").concat(1 === tt ? "byte" : "bytes")
+           x: ZZ + Math.cos(-yZ * aZ) * QZ,
+           y: fZ + Math.sin(-yZ * aZ) * QZ
```

#### 36. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L518-L520` → after: `L19555-L19715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR19555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L19555-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L19555-L19715) · [Before (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L518-L520)

```diff
-       qt = {
-         code: Tt,
-         message: "Too many files"
+       gZ = function(ZZ, fZ) {
+         var QZ = ZZ.x,
+           aZ = ZZ.y,
+           sZ = fZ.cx,
+           GZ = fZ.cy,
+           pZ = function(ZZ, fZ) {
+             var QZ = ZZ.x,
+               aZ = ZZ.y,
+               sZ = fZ.x,
+               GZ = fZ.y;
+             return Math.sqrt(Math.pow(QZ - sZ, 2) + Math.pow(aZ - GZ, 2))
+           }({
+             x: QZ,
+             y: aZ
+           }, {
+             x: sZ,
+ ... (145 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L524-L525` → after: `L19719-L19922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR19719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L19719-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L19719-L19922) · [Before (L524-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L524-L525)

```diff
-       var Bt = "application/x-moz-file" === tt.type || (0, jt.d)(tt, rt);
-       return [Bt, Bt ? null : ut(rt)]
+       var QZ = [],
+         aZ = [];
+       return aZ = Array.isArray(fZ) ? fZ.map((function(ZZ) {
+         return bZ(ZZ)
+       })) : [bZ(fZ)], SZ(ZZ).forEach((function(ZZ) {
+         var fZ = sZ()(ZZ, "type.displayName") || sZ()(ZZ, "type.name"); - 1 !== aZ.indexOf(fZ) && QZ.push(ZZ)
+       })), QZ
+     }
+ 
+     function eZ(ZZ, fZ) {
+       var QZ = LZ(ZZ, fZ);
+       return QZ && QZ[0]
+     }
+     var MZ = function(ZZ) {
+         if (!ZZ || !ZZ.props) return !1;
+         var fZ = ZZ.props,
+ ... (188 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L529-L536` → after: `L19935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR19935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L19935) · [Before (L529-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L529-L536)

```diff
-       if (ot(tt.size))
-         if (ot(rt) && ot(Bt)) {
-           if (tt.size > Bt) return [!1, Jt(Bt)];
-           if (tt.size < rt) return [!1, At(rt)]
-         } else {
-           if (ot(rt) && tt.size < rt) return [!1, At(rt)];
-           if (ot(Bt) && tt.size > Bt) return [!1, Jt(Bt)]
-         } return [!0, null]
+       return !0 === fZ ? sZ()(ZZ, QZ) : pZ()(fZ) ? sZ()(ZZ, fZ) : ZZ
```

#### 39. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L540` → after: `L19951-L19955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR19951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L19951-L19955) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L540)

```diff
-       return void 0 !== tt && null !== tt
+       return pZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
+         return typeof ZZ
+       } : function(ZZ) {
+         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
+       }, pZ(ZZ)
```

#### 40. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L544` → after: `L20006-L20033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20006-L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20006-L20033) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L544)

```diff
-       return "function" === typeof tt.isPropagationStopped ? tt.isPropagationStopped() : "undefined" !== typeof tt.cancelBubble && tt.cancelBubble
+       if ("object" === typeof ZZ && null !== ZZ) {
+         var fZ = ZZ.$$typeof;
+         switch (fZ) {
+           case aZ:
+             switch (ZZ = ZZ.type) {
+               case GZ:
+               case yZ:
+               case pZ:
+               case CZ:
+               case KZ:
+                 return ZZ;
+               default:
+                 switch (ZZ = ZZ && ZZ.$$typeof) {
+                   case gZ:
+                   case NZ:
+                   case IZ:
+ ... (12 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L546-L550` → after: `L20035-L20036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20035-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20035-L20036) · [Before (L546-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L546-L550)

```diff
- 
-     function Ht(tt) {
-       return tt.dataTransfer ? Array.prototype.some.call(tt.dataTransfer.types, (function(tt) {
-         return "Files" === tt || "application/x-moz-file" === tt
-       })) : !!tt.target && !!tt.target.files
+     QZ = Symbol.for("react.module.reference"), fZ.isFragment = function(ZZ) {
+       return zZ(ZZ) === GZ
```

#### 42. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L552` → after: `L20038-L20042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20038-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20038-L20042) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L552)

```diff
- 
+   },
+   9036: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ(9045)
+   },
+   8669: (ZZ, fZ, QZ) => {
```

#### 43. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L554` → after: `L20044-L20059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20044-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20044-L20059) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L554)

```diff
-       tt.preventDefault()
+       var fZ, QZ, sZ = "";
+       if ("string" == typeof ZZ || "number" == typeof ZZ) sZ += ZZ;
+       else if ("object" == typeof ZZ)
+         if (Array.isArray(ZZ)) {
+           var GZ = ZZ.length;
+           for (fZ = 0; fZ < GZ; fZ++) ZZ[fZ] && (QZ = aZ(ZZ[fZ])) && (sZ && (sZ += " "), sZ += QZ)
+         } else
+           for (QZ in ZZ) ZZ[QZ] && (sZ && (sZ += " "), sZ += QZ);
+       return sZ
+     }
+     QZ.d(fZ, {
+       e: () => sZ
+     });
+     const sZ = function() {
+       for (var ZZ, fZ, QZ = 0, sZ = "", GZ = arguments.length; QZ < GZ; QZ++)(ZZ = arguments[QZ]) && (fZ = aZ(ZZ)) && (sZ && (sZ += " "), sZ += fZ);
+       return sZ
```

#### 44. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L558-L563` → after: `L20071-L20094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20071-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20071-L20094) · [Before (L558-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L558-L563)

```diff
-       for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
-       return function(tt) {
-         for (var Bt = arguments.length, kt = new Array(Bt > 1 ? Bt - 1 : 0), St = 1; St < Bt; St++) kt[St - 1] = arguments[St];
-         return rt.some((function(rt) {
-           return !et(tt) && rt && rt.apply(void 0, [tt].concat(kt)), et(tt)
-         }))
+       var ZZ, fZ, QZ = (0, sZ.d)().unknown(void 0),
+         pZ = QZ.domain,
+         yZ = QZ.range,
+         rZ = 0,
+         NZ = 1,
+         gZ = !1,
+         IZ = 0,
+         CZ = 0,
+         KZ = .5;
+ 
+       function vZ() {
+         var QZ = pZ().length,
+           aZ = NZ < rZ,
+           sZ = aZ ? NZ : rZ,
+           GZ = aZ ? rZ : NZ;
+         ZZ = (GZ - sZ) / Math.max(1, QZ - IZ + 2 * CZ), gZ && (ZZ = Math.floor(ZZ)), sZ += (GZ - sZ - ZZ * (QZ - IZ)) * KZ, fZ = ZZ * (1 - IZ), gZ && (sZ = Math.round(sZ), fZ = Math.round(fZ));
+ ... (8 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L568` → after: `L20122-L20125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20122-L20125) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L568)

```diff
-       return "audio/*" === tt || "video/*" === tt || "image/*" === tt || "text/*" === tt || /\w+\/[-+.\w]+/g.test(tt)
+       var fZ = ZZ.copy;
+       return ZZ.padding = ZZ.paddingOuter, delete ZZ.paddingInner, delete ZZ.paddingOuter, ZZ.copy = function() {
+         return pZ(fZ())
+       }, ZZ
```

#### 46. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L571-L572` → after: `L20128-L20129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20128-L20129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20128-L20129) · [Before (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L571-L572)

```diff
-     function Rt(tt) {
-       return /^.*\.[\w]+$/.test(tt)
+     function yZ() {
+       return pZ(GZ.apply(null, arguments).paddingInner(1))
```

#### 47. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L574-L586` → after: `L20131-L20143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20131-L20143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20131-L20143) · [Before (L574-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L574-L586)

```diff
-     var Et = ["children"],
-       tr = ["open"],
-       rr = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       Br = ["refKey", "onChange", "onClick"];
- 
-     function kr(tt) {
-       return function(tt) {
-         if (Array.isArray(tt)) return gr(tt)
-       }(tt) || function(tt) {
-         if ("undefined" !== typeof Symbol && null != tt[Symbol.iterator] || null != tt["@@iterator"]) return Array.from(tt)
-       }(tt) || Nr(tt) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+   },
+   9742: (ZZ, fZ, QZ) => {
+     function aZ(ZZ, fZ) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(ZZ);
+           break;
+         default:
+           this.range(fZ).domain(ZZ)
+       }
+       return this
```

#### 48. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L590-L612` → after: `L20147-L20192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20147-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20147-L20192) · [Before (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L590-L612)

```diff
-       return function(tt) {
-         if (Array.isArray(tt)) return tt
-       }(tt) || function(tt, rt) {
-         var Bt = null == tt ? null : "undefined" !== typeof Symbol && tt[Symbol.iterator] || tt["@@iterator"];
-         if (null == Bt) return;
-         var kt, St, Nt = [],
-           gt = !0,
-           Lt = !1;
-         try {
-           for (Bt = Bt.call(tt); !(gt = (kt = Bt.next()).done) && (Nt.push(kt.value), !rt || Nt.length !== rt); gt = !0);
-         } catch (Yt) {
-           Lt = !0, St = Yt
-         } finally {
-           try {
-             gt || null == Bt.return || Bt.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof ZZ ? this.interpolator(ZZ) : this.range(ZZ);
+           break;
+         default:
+           this.domain(ZZ), "function" === typeof fZ ? this.interpolator(fZ) : this.range(fZ)
+       }
+       return this
+     }
+     QZ.d(fZ, {
+       e: () => sZ,
+       g: () => aZ
+     })
+   },
+ ... (30 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L616-L620` → after: `L20197-L20202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20197-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20197-L20202) · [Before (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L616-L620)

```diff
-       if (tt) {
-         if ("string" === typeof tt) return gr(tt, rt);
-         var Bt = Object.prototype.toString.call(tt).slice(8, -1);
-         return "Object" === Bt && tt.constructor && (Bt = tt.constructor.name), "Map" === Bt || "Set" === Bt ? Array.from(tt) : "Arguments" === Bt || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bt) ? gr(tt, rt) : void 0
-       }
+       let {
+         _intern: QZ,
+         _key: aZ
+       } = ZZ;
+       const sZ = aZ(fZ);
+       return QZ.has(sZ) ? QZ.get(sZ) : fZ
```

#### 50. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L624-L626` → after: `L20206-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20206-L20211) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L624-L626)

```diff
-       (null == rt || rt > tt.length) && (rt = tt.length);
-       for (var Bt = 0, kt = new Array(rt); Bt < rt; Bt++) kt[Bt] = tt[Bt];
-       return kt
+       let {
+         _intern: QZ,
+         _key: aZ
+       } = ZZ;
+       const sZ = aZ(fZ);
+       return QZ.has(sZ) ? QZ.get(sZ) : (QZ.set(sZ, fZ), fZ)
```

#### 51. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L630-L637` → after: `L20215-L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20215-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20215-L20220) · [Before (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L630-L637)

```diff
-       var Bt = Object.keys(tt);
-       if (Object.getOwnPropertySymbols) {
-         var kt = Object.getOwnPropertySymbols(tt);
-         rt && (kt = kt.filter((function(rt) {
-           return Object.getOwnPropertyDescriptor(tt, rt).enumerable
-         }))), Bt.push.apply(Bt, kt)
-       }
-       return Bt
+       let {
+         _intern: QZ,
+         _key: aZ
+       } = ZZ;
+       const sZ = aZ(fZ);
+       return QZ.has(sZ) && (fZ = QZ.get(sZ), QZ.delete(sZ)), fZ
```

#### 52. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L641-L649` → after: `L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20224) · [Before (L641-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L641-L649)

```diff
-       for (var rt = 1; rt < arguments.length; rt++) {
-         var Bt = null != arguments[rt] ? arguments[rt] : {};
-         rt % 2 ? Lr(Object(Bt), !0).forEach((function(rt) {
-           Dr(tt, rt, Bt[rt])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Lr(Object(Bt)).forEach((function(rt) {
-           Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
-         }))
-       }
-       return tt
+       return null !== ZZ && "object" === typeof ZZ ? ZZ.valueOf() : ZZ
```

#### 53. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L652-L658` → after: `L20229-L20254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20229-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20229-L20254) · [Before (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L652-L658)

```diff
-     function Dr(tt, rt, Bt) {
-       return rt in tt ? Object.defineProperty(tt, rt, {
-         value: Bt,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : tt[rt] = Bt, tt
+     function gZ() {
+       var ZZ = new aZ,
+         fZ = [],
+         QZ = [],
+         sZ = NZ;
+ 
+       function GZ(aZ) {
+         let GZ = ZZ.get(aZ);
+         if (void 0 === GZ) {
+           if (sZ !== NZ) return sZ;
+           ZZ.set(aZ, GZ = fZ.push(aZ) - 1)
+         }
+         return QZ[GZ % QZ.length]
+       }
+       return GZ.domain = function(QZ) {
+         if (!arguments.length) return fZ.slice();
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L661-L667` → after: `L20263-L20269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20263-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20263-L20269) · [Before (L661-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L661-L667)

```diff
-     function dr(tt, rt) {
-       if (null == tt) return {};
-       var Bt, kt, St = function(tt, rt) {
-         if (null == tt) return {};
-         var Bt, kt, St = {},
-           Nt = Object.keys(tt);
-         for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || (St[Bt] = tt[Bt]);
+     function aZ(ZZ) {
+       return "object" === typeof ZZ && "length" in ZZ ? ZZ : Array.from(ZZ)
+     }
+   },
+   9697: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       return function() {
```

#### 55. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L676-L751` → after: `L20273-L20284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20273-L20284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20273-L20284) · [Before (L676-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L676-L751)

```diff
-     var xr = (0, kt.forwardRef)((function(tt, rt) {
-       var Bt = tt.children,
-         St = Mr(dr(tt, Et)),
-         Nt = St.open,
-         gt = dr(St, tr);
-       return (0, kt.useImperativeHandle)(rt, (function() {
-         return {
-           open: Nt
-         }
-       }), [Nt]), kt.createElement(kt.Fragment, null, Bt(Yr(Yr({}, gt), {}, {
-         open: Nt
-       })))
-     }));
-     xr.displayName = "Dropzone";
-     var nr = {
-       disabled: !1,
- ... (60 more removed lines; see GitHub link above)
+     QZ.d(fZ, {
+       b: () => aZ
+     })
+   },
+   9699: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       b: () => NZ
+     });
+     const aZ = Math.PI,
+       sZ = 2 * aZ,
+       GZ = 1e-6,
+       pZ = sZ - GZ;
```

#### 56. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L753-L792` → after: `L20286-L20296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20286-L20296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20286-L20296) · [Before (L753-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L753-L792)

```diff
-     function Mr() {
-       var tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         rt = Yr(Yr({}, nr), tt),
-         Bt = rt.accept,
-         St = rt.disabled,
-         Nt = rt.getFilesFromEvent,
-         gt = rt.maxSize,
-         Lt = rt.minSize,
-         Yt = rt.multiple,
-         Dt = rt.maxFiles,
-         dt = rt.onDragEnter,
-         xt = rt.onDragLeave,
-         nt = rt.onDragOver,
-         Ut = rt.onDrop,
-         Mt = rt.onDropAccepted,
-         it = rt.onDropRejected,
- ... (24 more removed lines; see GitHub link above)
+     function yZ(ZZ) {
+       this._ += ZZ[0];
+       for (let fZ = 1, QZ = ZZ.length; fZ < QZ; ++fZ) this._ += arguments[fZ] + ZZ[fZ]
+     }
+     class rZ {
+       constructor(ZZ) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ZZ ? yZ : function(ZZ) {
+           let fZ = Math.floor(ZZ);
+           if (!(fZ >= 0)) throw new Error(`invalid digits: ${ZZ}`);
+           if (fZ > 15) return yZ;
+           const QZ = 10 ** fZ;
```

#### 57. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L794-L1066` → after: `L20298-L20299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20298-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20298-L20299) · [Before (L794-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L794-L1066)

```diff
-             return ot(tt) ? [{
-               description: "Files",
-               accept: Object.entries(tt).filter((function(tt) {
-                 var rt = yt(tt, 2),
-                   Bt = rt[0],
-                   kt = rt[1],
-                   St = !0;
-                 return Gt(Bt) || (console.warn('Skipped "'.concat(Bt, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), St = !1), Array.isArray(kt) && kt.every … [truncated]
-               })).reduce((function(tt, rt) {
-                 var Bt = yt(rt, 2),
-                   kt = Bt[0],
-                   St = Bt[1];
-                 return bt(bt({}, tt), {}, mt({}, kt, St))
-               }), {})
-             }] : tt
-           }(Bt)
- ... (257 more removed lines; see GitHub link above)
+             this._ += ZZ[0];
+             for (let fZ = 1, aZ = ZZ.length; fZ < aZ; ++fZ) this._ += Math.round(arguments[fZ] * QZ) / QZ + ZZ[fZ]
```

#### 58. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1068-L1076` → after: `L20301-L20358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20301-L20358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20301-L20358) · [Before (L1068-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L1068-L1076)

```diff
-         }), [Tt, Bt, Yt, Qr, St]);
-       return Yr(Yr({}, Jt), {}, {
-         isFocused: Et && !St,
-         getRootProps: Fr,
-         getInputProps: ar,
-         rootRef: Vt,
-         inputRef: Tt,
-         open: cr(wr)
-       })
+         }(ZZ)
+       }
+       moveTo(ZZ, fZ) {
+         this._append`M${this._x0=this._x1=+ZZ},${this._y0=this._y1=+fZ}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(ZZ, fZ) {
+         this._append`L${this._x1=+ZZ},${this._y1=+fZ}`
+       }
+       quadraticCurveTo(ZZ, fZ, QZ, aZ) {
+         this._append`Q${+ZZ},${+fZ},${this._x1=+QZ},${this._y1=+aZ}`
+       }
+       bezierCurveTo(ZZ, fZ, QZ, aZ, sZ, GZ) {
+         this._append`C${+ZZ},${+fZ},${+QZ},${+aZ},${this._x1=+sZ},${this._y1=+GZ}`
+ ... (42 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L1080-L1111` → after: `L20384-L20388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR20384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L20384-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/155.js#L20384-L20388) · [Before (L1080-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/155.js#L1080-L1111)

```diff
-       switch (rt.type) {
-         case "focus":
-           return Yr(Yr({}, tt), {}, {
-             isFocused: !0
-           });
-         case "blur":
-           return Yr(Yr({}, tt), {}, {
-             isFocused: !1
-           });
-         case "openDialog":
-           return Yr(Yr({}, Ur), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return Yr(Yr({}, tt), {}, {
-             isFileDialogActive: !1
- ... (16 more removed lines; see GitHub link above)
+       if (!ZZ) {
+         if (aZ) throw new Error(sZ);
+         var QZ = "function" === typeof fZ ? fZ() : fZ,
+           GZ = QZ ? "".concat(sZ, ": ").concat(QZ) : sZ;
+         throw new Error(GZ)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L3)

```diff
- export const ids = [156];
+ export const ids = [156, 710];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L5-L19365` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L4-L6) · [Before (L5-L19365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L5-L19365)

```diff
-   9502: function(tt, rt, Bt) {
-     var kt;
-     ! function() {
-       var St, Nt = 1e9,
-         gt = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         Lt = !0,
-         Yt = "[DecimalError] ",
-         Dt = Yt + "Invalid argument: ",
-         dt = Yt + "Exponent out of range: ",
-         xt = Math.floor,
- ... (19345 more removed lines; see GitHub link above)
+   10817: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       default: () => KZ
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19367-L19369` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L8) · [Before (L19367-L19369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19367-L19369)

```diff
-     var kt = Bt(8467),
-       St = Bt.n(kt),
-       Nt = Bt(8482),
+     var aZ = QZ(1360),
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19371-L19523` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L10-L17) · [Before (L19371-L19523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19371-L19523)

```diff
-       Lt = Bt(8486),
-       Yt = Bt.n(Lt),
-       Dt = Bt(8484),
-       dt = Bt.n(Dt),
-       xt = Bt(8726),
-       nt = Bt.n(xt),
-       Ut = function(tt) {
-         return 0 === tt ? 0 : tt > 0 ? 1 : -1
-       },
-       Mt = function(tt) {
-         return St()(tt) && tt.indexOf("%") === tt.length - 1
-       },
-       it = function(tt) {
-         return dt()(tt) && !gt()(tt)
-       },
-       Wt = function(tt) {
- ... (137 more removed lines; see GitHub link above)
+       GZ = QZ(7695),
+       pZ = QZ(1970),
+       yZ = QZ(1909),
+       rZ = QZ(1509),
+       NZ = QZ(10819),
+       gZ = QZ(7761),
+       IZ = QZ(10787),
+       CZ = QZ(1395);
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19525-L19631` → after: `L19-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L19-L46) · [Before (L19525-L19631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19525-L19631)

```diff
-     function gt(tt, rt, Bt) {
-       return (rt = function(tt) {
-         var rt = function(tt, rt) {
-           if ("object" != kt(tt) || !tt) return tt;
-           var Bt = tt[Symbol.toPrimitive];
-           if (void 0 !== Bt) {
-             var St = Bt.call(tt, rt || "default");
-             if ("object" != kt(St)) return St;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === rt ? String : Number)(tt)
-         }(tt, "string");
-         return "symbol" == kt(rt) ? rt : rt + ""
-       }(rt)) in tt ? Object.defineProperty(tt, rt, {
-         value: Bt,
-         enumerable: !0,
- ... (91 more removed lines; see GitHub link above)
+     function KZ() {
+       const {
+         t: ZZ
+       } = (0, rZ.J)(), fZ = (0, pZ.useNavigatePreserveSearch)(), {
+         label: QZ,
+         goBack: aZ
+       } = (0, gZ.l)();
+       return (0, CZ.jsxs)("div", {
+         className: sZ()("ShaderPackPublishPage AnimFadeIn", (0, GZ.n)()),
+         children: [(0, CZ.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, CZ.jsx)(yZ.b, {
+             onClick: aZ,
+             children: QZ
+           })
+         }), (0, CZ.jsx)("h1", {
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19633` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L48) · [Before (L19633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19633)

```diff
-   8738: (tt, rt, Bt) => {
+   10787: (ZZ, fZ, QZ) => {
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19635` → after: `L50-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L50-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L50-L62) · [Before (L19635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19635)

```diff
-       B: () => mt,
+       D: () => vZ,
+       F: () => AZ,
+       G: () => SZ,
+       I: () => CZ,
+       L: () => iZ,
+       O: () => EZ,
+       S: () => tZ,
+       T: () => NZ,
+       W: () => yZ,
+       Y: () => XZ,
+       _: () => dZ,
+       ab: () => qZ,
+       cb: () => WZ,
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19637-L19639` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L64-L65) · [Before (L19637-L19639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19637-L19639)

```diff
-       h: () => ct,
-       i: () => bt,
-       l: () => ht,
+       g: () => uZ,
+       j: () => cZ,
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19641` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L67-L68) · [Before (L19641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19641)

```diff
-       q: () => pt,
+       p: () => LZ,
+       t: () => gZ,
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19646-L19662` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L73-L78) · [Before (L19646-L19662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19646-L19662)

```diff
-     var kt = Bt(8486),
-       St = Bt.n(kt),
-       Nt = Bt(8726),
-       gt = Bt.n(Nt),
-       Lt = Bt(8467),
-       Yt = Bt.n(Lt),
-       Dt = Bt(8564),
-       dt = Bt.n(Dt),
-       xt = Bt(8383),
-       nt = Bt.n(xt),
-       Ut = Bt(69),
-       Mt = Bt(8744),
-       it = Bt(8459),
-       Wt = Bt(8754),
-       ft = Bt(8759),
-       Kt = ["children"],
- ... (1 more removed lines; see GitHub link above)
+     var aZ = QZ(10789),
+       sZ = QZ(459),
+       GZ = QZ(7489),
+       pZ = QZ(7761);
+     const yZ = `${pZ.f}/publish`,
+       rZ = "/docs/shaders";
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19664-L19679` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L80-L81) · [Before (L19664-L19679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19664-L19679)

```diff
-     function Xt(tt, rt) {
-       if (null == tt) return {};
-       var Bt, kt, St = function(tt, rt) {
-         if (null == tt) return {};
-         var Bt = {};
-         for (var kt in tt)
-           if (Object.prototype.hasOwnProperty.call(tt, kt)) {
-             if (rt.indexOf(kt) >= 0) continue;
-             Bt[kt] = tt[kt]
-           } return Bt
-       }(tt, rt);
-       if (Object.getOwnPropertySymbols) {
-         var Nt = Object.getOwnPropertySymbols(tt);
-         for (kt = 0; kt < Nt.length; kt++) Bt = Nt[kt], rt.indexOf(Bt) >= 0 || Object.prototype.propertyIsEnumerable.call(tt, Bt) && (St[Bt] = tt[Bt])
-       }
-       return St
+     function NZ(ZZ) {
+       return `${pZ.f}/${encodeURIComponent(ZZ)}`
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19683-L19687` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L85) · [Before (L19683-L19687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19683-L19687)

```diff
-       return Qt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
-         return typeof tt
-       } : function(tt) {
-         return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
-       }, Qt(tt)
+       return ZZ.playerHasRank("developer") || ZZ.playerHasRank("admin")
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19689-L19715` → after: `L87-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L87-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L87-L94) · [Before (L19689-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19689-L19715)

```diff
-     var wt = {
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
- ... (11 more removed lines; see GitHub link above)
+     const IZ = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
+       CZ = {
+         terrain: "shaderPackListing:filterTerrain",
+         water: "shaderPackListing:filterWater",
+         models: "shaderPackListing:filterModels",
+         sky: "shaderPackListing:filterSky",
+         sunShadows: "shaderPackListing:filterShadows",
+         strict: "shaderPackListing:filterAllGames"
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19719-L19725` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L98) · [Before (L19719-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19719-L19725)

```diff
-       var Bt = [],
-         kt = [];
-       return kt = Array.isArray(rt) ? rt.map((function(tt) {
-         return ht(tt)
-       })) : [ht(rt)], Pt(tt).forEach((function(tt) {
-         var rt = St()(tt, "type.displayName") || St()(tt, "type.name"); - 1 !== kt.indexOf(rt) && Bt.push(tt)
-       })), Bt
+       return ZZ.withFeatures.includes(fZ) ? "with" : ZZ.withoutFeatures.includes(fZ) ? "without" : null
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19728-L19818` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L101-L102) · [Before (L19728-L19818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19728-L19818)

```diff
-     function bt(tt, rt) {
-       var Bt = ct(tt, rt);
-       return Bt && Bt[0]
-     }
-     var mt = function(tt) {
-         if (!tt || !tt.props) return !1;
-         var rt = tt.props,
-           Bt = rt.width,
-           kt = rt.height;
-         return !(!(0, it.C)(Bt) || Bt <= 0 || !(0, it.C)(kt) || kt <= 0)
-       },
-       yt = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       Ft = function(tt) {
-         return tt && tt.type && Yt()(tt.type) && yt.indexOf(tt.type) >= 0
-       },
-       pt = function(tt) {
- ... (75 more removed lines; see GitHub link above)
+     function vZ(ZZ) {
+       return null === ZZ ? "with" : "with" === ZZ ? "without" : null
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19833-L19837` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L106) · [Before (L19833-L19837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19833-L19837)

```diff
-       return gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
-         return typeof tt
-       } : function(tt) {
-         return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
-       }, gt(tt)
+       return "with" === ZZ ? "only" : null === ZZ ? "include" : void 0
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19841-L19846` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L110-L114) · [Before (L19841-L19846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19841-L19846)

```diff
-       var Bt = Object.keys(tt);
-       if (Object.getOwnPropertySymbols) {
-         var kt = Object.getOwnPropertySymbols(tt);
-         rt && (kt = kt.filter((function(rt) {
-           return Object.getOwnPropertyDescriptor(tt, rt).enumerable
-         }))), Bt.push.apply(Bt, kt)
+       const QZ = KZ(ZZ, fZ),
+         aZ = ZZ => ZZ.filter((ZZ => ZZ !== fZ));
+       return {
+         withFeatures: null === QZ ? [...ZZ.withFeatures, fZ] : aZ(ZZ.withFeatures),
+         withoutFeatures: "with" === QZ ? [...ZZ.withoutFeatures, fZ] : aZ(ZZ.withoutFeatures)
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19852-L19858` → after: `L126-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L126-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L126-L137) · [Before (L19852-L19858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19852-L19858)

```diff
-       for (var rt = 1; rt < arguments.length; rt++) {
-         var Bt = null != arguments[rt] ? arguments[rt] : {};
-         rt % 2 ? Lt(Object(Bt), !0).forEach((function(rt) {
-           Dt(tt, rt, Bt[rt])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(Bt)) : Lt(Object(Bt)).forEach((function(rt) {
-           Object.defineProperty(tt, rt, Object.getOwnPropertyDescriptor(Bt, rt))
-         }))
+       var fZ, QZ, sZ;
+       const pZ = ZZ.get(zZ),
+         yZ = (null !== (fZ = ZZ.get(oZ)) && void 0 !== fZ ? fZ : bZ).split(","),
+         rZ = ZZ.get(JZ);
+       return {
+         section: "favourites" === pZ || "mine" === pZ ? pZ : "explore",
+         sort: null !== (QZ = aZ.z.find((fZ => fZ === ZZ.get(hZ)))) && void 0 !== QZ ? QZ : cZ,
+         withFeatures: IZ.filter((ZZ => yZ.includes(ZZ) && !yZ.includes(`-${ZZ}`))),
+         withoutFeatures: IZ.filter((ZZ => yZ.includes(`-${ZZ}`))),
+         searchQuery: (null === (sZ = ZZ.get(nZ)) || void 0 === sZ ? void 0 : sZ.slice(0, aZ.L)) || null,
+         pageNumber: (0, GZ.h)(ZZ.get(GZ.e)),
+         banned: "only" === rZ ? "with" : "include" === rZ ? null : "without"
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19863-L19881` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L141-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L141-L144) · [Before (L19863-L19881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19863-L19881)

```diff
-     function Dt(tt, rt, Bt) {
-       return (rt = function(tt) {
-         var rt = function(tt, rt) {
-           if ("object" != gt(tt) || !tt) return tt;
-           var Bt = tt[Symbol.toPrimitive];
-           if (void 0 !== Bt) {
-             var kt = Bt.call(tt, rt || "default");
-             if ("object" != gt(kt)) return kt;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === rt ? String : Number)(tt)
-         }(tt, "string");
-         return "symbol" == gt(rt) ? rt : rt + ""
-       }(rt)) in tt ? Object.defineProperty(tt, rt, {
-         value: Bt,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function WZ(ZZ, fZ) {
+       var QZ;
+       const aZ = MZ(fZ);
+       (0, GZ.i)(ZZ, zZ, "explore" === fZ.section ? null : fZ.section), (0, GZ.i)(ZZ, hZ, fZ.sort === cZ ? null : fZ.sort), (0, GZ.i)(ZZ, oZ, aZ === bZ ? null : aZ), (0, GZ.i)(ZZ, nZ, fZ.searchQuery), (0, GZ.i)(ZZ, JZ, null !== (QZ = uZ(fZ.banned)) && void 0 !== QZ ? QZ : null), ( … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19883-L19922` → after: `L146-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L146-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L146-L157) · [Before (L19883-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19883-L19922)

```diff
-     var dt = function(tt) {
-       var rt = tt.children,
-         Bt = tt.formattedGraphicalItems,
-         gt = tt.legendWidth,
-         Lt = tt.legendContent,
-         Dt = (0, Nt.i)(rt, kt.d);
-       if (!Dt) return null;
-       var dt, xt = kt.d.defaultProps,
-         nt = void 0 !== xt ? Yt(Yt({}, xt), Dt.props) : {};
-       return dt = Dt.props && Dt.props.payload ? Dt.props && Dt.props.payload : "children" === Lt ? (Bt || []).reduce((function(tt, rt) {
-         var Bt = rt.item,
-           kt = rt.props,
-           St = kt.sectors || kt.data || [];
-         return tt.concat(St.map((function(tt) {
-           return {
-             type: Dt.props.iconType || Bt.props.legendType,
- ... (24 more removed lines; see GitHub link above)
+ 
+     function SZ(ZZ) {
+       const fZ = new URLSearchParams;
+       return WZ(fZ, {
+         section: "explore",
+         sort: cZ,
+         withFeatures: "strict" === ZZ ? [ZZ] : [ZZ, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${pZ.f}?${fZ.toString()}`
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19934-L19935` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L160-L161) · [Before (L19934-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19934-L19935)

```diff
-     function Lt(tt, rt, Bt) {
-       return !0 === rt ? St()(tt, Bt) : gt()(rt) ? St()(tt, rt) : tt
+     function LZ(ZZ) {
+       return MZ(ZZ) === bZ
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19951-L19955` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L165) · [Before (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19951-L19955)

```diff
-       return gt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
-         return typeof tt
-       } : function(tt) {
-         return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
-       }, gt(tt)
+       return null !== ZZ.searchQuery || "with" === ZZ.banned || MZ(ZZ) !== bZ
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19957-L19974` → after: `L167-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L167-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L167-L177) · [Before (L19957-L19974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19957-L19974)

```diff
-     var Lt = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       Yt = ["points", "pathLength"],
-       Dt = {
-         svg: ["viewBox", "children"],
-         polygon: Yt,
-         polyline: Yt
-       },
-       dt = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       xt = function(tt, rt) {
-         if (!tt || "function" === typeof tt || "boolean" === typeof tt) return null;
-         var Bt = tt;
-         if ((0, kt.isValidElement)(tt) && (Bt = tt.props), !Nt()(Bt)) return null;
-         var St = {};
-         return Object.keys(Bt).forEach((function(tt) {
-           dt.includes(tt) && (St[tt] = rt || function(rt) {
-             return Bt[tt](Bt, rt)
- ... (2 more removed lines; see GitHub link above)
+ 
+     function MZ(ZZ) {
+       return IZ.flatMap((fZ => {
+         const QZ = KZ(ZZ, fZ);
+         return "with" === QZ ? [fZ] : "without" === QZ ? [`-${fZ}`] : []
+       })).join(",")
+     }
+     const XZ = {
+         popular: "shaderPackListing:sortPopular",
+         updated: "shaderPackListing:sortUpdated",
+         newest: "shaderPackListing:sortNewest"
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19976-L20003` → after: `L179-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L179-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L179-L185) · [Before (L19976-L20003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L19976-L20003)

```diff
-       nt = function(tt, rt, Bt) {
-         if (!Nt()(tt) || "object" !== gt(tt)) return null;
-         var kt = null;
-         return Object.keys(tt).forEach((function(St) {
-           var Nt = tt[St];
-           dt.includes(St) && "function" === typeof Nt && (kt || (kt = {}), kt[St] = function(tt, rt, Bt) {
-             return function(kt) {
-               return tt(rt, Bt, kt), null
-             }
-           }(Nt, rt, Bt))
-         })), kt
-       }
-   },
-   8749: (tt, rt) => {
-     var Bt, kt = Symbol.for("react.element"),
-       St = Symbol.for("react.portal"),
- ... (12 more removed lines; see GitHub link above)
+       dZ = {
+         forest: "shaderPackListing:viewForest",
+         desert: "shaderPackListing:viewDesert",
+         water: "shaderPackListing:viewWater",
+         night: "shaderPackListing:viewNight",
+         cave: "shaderPackListing:viewCave"
+       };
```

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20006-L20033` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L188) · [Before (L20006-L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20006-L20033)

```diff
-       if ("object" === typeof tt && null !== tt) {
-         var rt = tt.$$typeof;
-         switch (rt) {
-           case kt:
-             switch (tt = tt.type) {
-               case Nt:
-               case Lt:
-               case gt:
-               case nt:
-               case Ut:
-                 return tt;
-               default:
-                 switch (tt = tt && tt.$$typeof) {
-                   case dt:
-                   case Dt:
-                   case xt:
- ... (12 more removed lines; see GitHub link above)
+       return Math.round(100 * Math.max(0, 1 - 1 / ZZ))
```

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20035-L20036` → after: `L190-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L190-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L190-L226) · [Before (L20035-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20035-L20036)

```diff
-     Bt = Symbol.for("react.module.reference"), rt.isFragment = function(tt) {
-       return ft(tt) === Nt
+ 
+     function tZ(ZZ, fZ, QZ, sZ) {
+       const GZ = [];
+       ZZ.isBanned && GZ.push({
+         tone: "warning",
+         text: sZ("shaderPackListing:ownerBanned"),
+         detail: null
+       });
+       const {
+         pending: pZ
+       } = ZZ;
+       if (null === ZZ.brokenError || pZ && !pZ.error || GZ.push({
+           tone: "warning",
+           text: sZ("shaderPackListing:ownerBroken"),
+           detail: ZZ.brokenError
+         }), null !== pZ && void 0 !== pZ && pZ.error) GZ.push({
+ ... (21 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20038-L20042` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L228) · [Before (L20038-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20038-L20042)

```diff
-   },
-   8744: (tt, rt, Bt) => {
-     tt.exports = Bt(8749)
-   },
-   8372: (tt, rt, Bt) => {
+ 
```

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20044-L20052` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L230) · [Before (L20044-L20052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20044-L20052)

```diff
-       var rt, Bt, St = "";
-       if ("string" == typeof tt || "number" == typeof tt) St += tt;
-       else if ("object" == typeof tt)
-         if (Array.isArray(tt)) {
-           var Nt = tt.length;
-           for (rt = 0; rt < Nt; rt++) tt[rt] && (Bt = kt(tt[rt])) && (St && (St += " "), St += Bt)
-         } else
-           for (Bt in tt) tt[Bt] && (St && (St += " "), St += Bt);
-       return St
+       return Math.max(1, Math.round(ZZ / 1024))
```

#### 29. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20055` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L239-L240) · [Before (L20055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20055)

```diff
-       d: () => St
+       b: () => sZ,
+       c: () => GZ
```

#### 30. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20057-L20059` → after: `L242-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L242-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L242-L247) · [Before (L20057-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20057-L20059)

```diff
-     const St = function() {
-       for (var tt, rt, Bt = 0, St = "", Nt = arguments.length; Bt < Nt; Bt++)(tt = arguments[Bt]) && (rt = kt(tt)) && (St && (St += " "), St += rt);
-       return St
+     var aZ = QZ(34);
+     const sZ = "shaderPack";
+     async function GZ() {
+       var ZZ;
+       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
```

#### 31. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20062` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L250) · [Before (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20062)

```diff
-   9455: (tt, rt, Bt) => {
+   10789: (ZZ, fZ, QZ) => {
```

#### 32. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20064-L20065` → after: `L252-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L252-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L252-L270) · [Before (L20064-L20065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20064-L20065)

```diff
-       e: () => Nt,
-       f: () => Lt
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
+       m: () => vZ,
+       q: () => bZ,
+       t: () => rZ,
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20067-L20079` → after: `L272-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L272-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L272-L290) · [Before (L20067-L20079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20067-L20079)

```diff
-     var kt = Bt(9457),
-       St = Bt(9460);
- 
-     function Nt() {
-       var tt, rt, Bt = (0, St.c)().unknown(void 0),
-         gt = Bt.domain,
-         Lt = Bt.range,
-         Yt = 0,
-         Dt = 1,
-         dt = !1,
-         xt = 0,
-         nt = 0,
-         Ut = .5;
+     const aZ = ["forest", "desert", "water", "night", "cave"];
+     const sZ = {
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
+         }
+       },
+       GZ = ["popular", "updated", "newest"],
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20081-L20118` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L292-L293) · [Before (L20081-L20118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20081-L20118)

```diff
-       function Mt() {
-         var Bt = gt().length,
-           kt = Dt < Yt,
-           St = kt ? Dt : Yt,
-           Nt = kt ? Yt : Dt;
-         tt = (Nt - St) / Math.max(1, Bt - xt + 2 * nt), dt && (tt = Math.floor(tt)), St += (Nt - St - tt * (Bt - xt)) * Ut, rt = tt * (1 - xt), dt && (St = Math.round(St), rt = Math.round(rt));
-         var Mt = function(tt, rt, Bt) {
-           tt = +tt, rt = +rt, Bt = (St = arguments.length) < 2 ? (rt = tt, tt = 0, 1) : St < 3 ? 1 : +Bt;
-           for (var kt = -1, St = 0 | Math.max(0, Math.ceil((rt - tt) / Bt)), Nt = new Array(St); ++kt < St;) Nt[kt] = tt + kt * Bt;
-           return Nt
-         }(Bt).map((function(rt) {
-           return St + tt * rt
-         }));
-         return Lt(kt ? Mt.reverse() : Mt)
-       }
-       return delete Bt.unknown, Bt.domain = function(tt) {
- ... (22 more removed lines; see GitHub link above)
+     function NZ(ZZ, fZ) {
+       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
```

#### 35. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20122-L20125` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L300-L302) · [Before (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20122-L20125)

```diff
-       var rt = tt.copy;
-       return tt.padding = tt.paddingOuter, delete tt.paddingInner, delete tt.paddingOuter, tt.copy = function() {
-         return gt(rt())
-       }, tt
+       const fZ = ZZ,
+         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
+       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 36. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20134-L20141` → after: `L306-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L306-L311) · [Before (L20134-L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20134-L20141)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(tt);
-           break;
-         default:
-           this.range(rt).domain(tt)
+       return {
+         apiVersion: fZ.apiVersion,
+         name: ZZ.name,
+         author: ZZ.ownerName,
+         description: ZZ.description || null,
+         keepCircleShadows: !0 === fZ.keepCircleShadows
```

#### 37. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20146-L20192` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L317-L318) · [Before (L20146-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20146-L20192)

```diff
-     function St(tt, rt) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof tt ? this.interpolator(tt) : this.range(tt);
-           break;
-         default:
-           this.domain(tt), "function" === typeof rt ? this.interpolator(rt) : this.range(rt)
-       }
-       return this
-     }
-     Bt.d(rt, {
-       e: () => St,
-       g: () => kt
-     })
- ... (31 more removed lines; see GitHub link above)
+     function zZ(ZZ) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
```

#### 38. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20194` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L320-L321) · [Before (L20194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20194)

```diff
-     Set;
+     const hZ = "Screenshot generation failed.",
+       oZ = "Its screenshots couldn't be generated:";
```

#### 39. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20196-L20202` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L323-L325) · [Before (L20196-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20196-L20202)

```diff
-     function St(tt, rt) {
-       let {
-         _intern: Bt,
-         _key: kt
-       } = tt;
-       const St = kt(rt);
-       return Bt.has(St) ? Bt.get(St) : rt
+     function nZ(ZZ) {
+       var fZ;
+       return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
```

#### 40. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20206-L20211` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L329) · [Before (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20206-L20211)

```diff
-       let {
-         _intern: Bt,
-         _key: kt
-       } = tt;
-       const St = kt(rt);
-       return Bt.has(St) ? Bt.get(St) : (Bt.set(St, rt), rt)
+       return `shaderPacks/${ZZ}/${fZ}.json`
```

#### 41. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20214-L20220` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L332-L333) · [Before (L20214-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20214-L20220)

```diff
-     function gt(tt, rt) {
-       let {
-         _intern: Bt,
-         _key: kt
-       } = tt;
-       const St = kt(rt);
-       return Bt.has(St) && (rt = Bt.get(St), Bt.delete(St)), rt
+     function cZ(ZZ, fZ, QZ, aZ) {
+       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
```

#### 42. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20223-L20224` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L336-L337) · [Before (L20223-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20223-L20224)

```diff
-     function Lt(tt) {
-       return null !== tt && "object" === typeof tt ? tt.valueOf() : tt
+     function bZ(ZZ, fZ, QZ, aZ) {
+       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
```

#### 43. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20226-L20227` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L339-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L339-L341) · [Before (L20226-L20227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20226-L20227)

```diff
-     var Yt = Bt(9457);
-     const Dt = Symbol("implicit");
+   },
+   8564: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8567);
```

#### 44. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20229-L20233` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L343) · [Before (L20229-L20233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20229-L20233)

```diff
-     function dt() {
-       var tt = new kt,
-         rt = [],
-         Bt = [],
-         St = Dt;
+     function sZ() {}
```

#### 45. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20235-L20239` → after: `L345-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L345-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L345-L350) · [Before (L20235-L20239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20235-L20239)

```diff
-       function Nt(kt) {
-         let Nt = tt.get(kt);
-         if (void 0 === Nt) {
-           if (St !== Dt) return St;
-           tt.set(kt, Nt = rt.push(kt) - 1)
+     function GZ() {}
+     GZ.resetWarningCache = sZ, ZZ.exports = function() {
+       function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
+         if (pZ !== aZ) {
+           var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw yZ.name = "Invariant Violation", yZ
```

#### 46. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20263-L20269` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L354) · [Before (L20263-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20263-L20269)

```diff
-     function kt(tt) {
-       return "object" === typeof tt && "length" in tt ? tt : Array.from(tt)
-     }
-   },
-   9411: (tt, rt, Bt) => {
-     function kt(tt) {
-       return function() {
+       function fZ() {
```

#### 47. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20277-L20374` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L384-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L384-L385) · [Before (L20277-L20374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20277-L20374)

```diff
-   9418: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Dt
-     });
-     const kt = Math.PI,
-       St = 2 * kt,
-       Nt = 1e-6,
-       gt = St - Nt;
- 
-     function Lt(tt) {
-       this._ += tt[0];
-       for (let rt = 1, Bt = tt.length; rt < Bt; ++rt) this._ += arguments[rt] + tt[rt]
-     }
-     class Yt {
-       constructor(tt) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == tt ? Lt : function(tt) {
- ... (82 more removed lines; see GitHub link above)
+   8558: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ(8564)()
```

#### 48. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20376-L20390` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/156.js#L387-L388) · [Before (L20376-L20390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/156.js#L20376-L20390)

```diff
-   9283: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => Nt
-     });
-     var kt = !0,
-       St = "Invariant failed";
- 
-     function Nt(tt, rt) {
-       if (!tt) {
-         if (kt) throw new Error(St);
-         var Bt = "function" === typeof rt ? rt() : rt,
-           Nt = Bt ? "".concat(St, ": ").concat(Bt) : St;
-         throw new Error(Nt)
-       }
-     }
+   8567: ZZ => {
+     ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 710];
+ export const ids = [157];
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L6` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/157.js#L4-L446) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/157.js#L4-L6)

```diff
-   10585: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => dt
+   10941: (ZZ, fZ, QZ) => {
+     function aZ(ZZ) {
+       return aZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
+         return typeof ZZ
+       } : function(ZZ) {
+         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
+       }, aZ(ZZ)
+     }
+     Object.defineProperty(fZ, "__esModule", {
+       value: !0
+     }), fZ.default = void 0;
+     var sZ = IZ(QZ(1360)),
+       GZ = function(ZZ, fZ) {
+         if (!fZ && ZZ && ZZ.__esModule) return ZZ;
+         if (null === ZZ || "object" !== aZ(ZZ) && "function" !== typeof ZZ) return {
+           default: ZZ
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8-L42` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/157.js#L448-L449) · [Before (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/157.js#L8-L42)

```diff
-     var kt = Bt(1977),
-       St = Bt(1902),
-       Nt = Bt(1452),
-       gt = Bt(10592),
-       Lt = Bt(10569),
-       Yt = Bt(8176),
-       Dt = Bt(1338);
- 
-     function dt() {
-       const {
-         t: tt
-       } = (0, Nt.B)(), rt = (0, kt.useNavigatePreserveSearch)();
-       return (0, Lt.b)(), (0, Dt.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, Dt.jsx)("div", {
-           className: "ShaderPackPublishBack",
- ... (19 more removed lines; see GitHub link above)
+     var cZ = JZ;
+     fZ.default = cZ
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L44-L55` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L451-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/157.js#L451-L457) · [Before (L44-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/157.js#L44-L55)

```diff
-   10657: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => St,
-       g: () => Nt
-     });
-     var kt = Bt(31);
-     const St = "shaderPack";
-     async function Nt() {
-       var tt;
-       let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (tt = await kt.e.getItem(St, rt)) && void 0 !== tt ? tt : null
-     }
+   10935: (ZZ, fZ, QZ) => {
+     var aZ;
+     fZ.d = void 0;
+     var sZ = ((aZ = QZ(10941)) && aZ.__esModule ? aZ : {
+       default: aZ
+     }).default;
+     fZ.d = sZ
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L57-L58` → after: `L459-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L459-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/157.js#L459-L469) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/157.js#L57-L58)

```diff
-   8279: (tt, rt, Bt) => {
-     var kt = Bt(8287);
+   10955: (ZZ, fZ) => {
+     Object.defineProperty(fZ, "__esModule", {
+       value: !0
+     }), fZ.capitalize = function(ZZ) {
+       return ZZ.charAt(0).toUpperCase() + ZZ.substr(1)
+     }, fZ.clamp = function(ZZ, fZ, QZ) {
+       return Math.min(Math.max(ZZ, fZ), QZ)
+     }
+   },
+   8564: (ZZ, fZ, QZ) => {
+     var aZ = QZ(8567);
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L101-L102` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/157.js#L512-L513) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/157.js#L101-L102)

```diff
-   8271: (tt, rt, Bt) => {
-     tt.exports = Bt(8279)()
+   8558: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ(8564)()
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L104` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/157.js#L515) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/157.js#L104)

```diff
-   8287: tt => {
+   8567: ZZ => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L11` → after: `L5-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L5-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L5-L16) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L4-L11)

```diff
-   10686: (tt, rt, Bt) => {
-     function kt(tt) {
-       return kt = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
-         return typeof tt
-       } : function(tt) {
-         return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
-       }, kt(tt)
-     }
+   42155: (ZZ, fZ) => {
+     var QZ = "anchor",
+       aZ = [9875],
+       sZ = "f13d",
+       GZ = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     fZ.b = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [576, 512, aZ, sZ, GZ]
+     }, fZ.f = fZ.b
+   },
+   11254: (ZZ, fZ) => {
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L448-L459` → after: `L20-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L20-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L20-L118) · [Before (L448-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L448-L459)

```diff
-     var wt = Qt;
-     rt.default = wt
-   },
-   10683: (tt, rt, Bt) => {
-     var kt;
-     rt.b = void 0;
-     var St = ((kt = Bt(10686)) && kt.__esModule ? kt : {
-       default: kt
-     }).default;
-     rt.b = St
-   },
-   10697: (tt, rt) => {
+     var QZ = "bolt",
+       aZ = [9889, "zap"],
+       sZ = "f0e7",
+       GZ = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     fZ.definition = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [448, 512, aZ, sZ, GZ]
+     }, fZ.faBolt = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
+   },
+   11350: (ZZ, fZ) => {
+     var QZ = "circle",
+       aZ = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       sZ = "f111",
+       GZ = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     fZ.b = {
+ ... (83 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L462-L465` → after: `L121-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L121-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L121-L204) · [Before (L462-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L462-L465)

```diff
-     }), rt.capitalize = function(tt) {
-       return tt.charAt(0).toUpperCase() + tt.substr(1)
-     }, rt.clamp = function(tt, rt, Bt) {
-       return Math.min(Math.max(tt, rt), Bt)
+     });
+     var QZ = "plus",
+       aZ = [10133, 61543, "add"],
+       sZ = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     fZ.definition = {
+       prefix: "fas",
+       iconName: QZ,
+       icon: [448, 512, aZ, "2b", sZ]
+     }, fZ.faPlus = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = "2b", fZ.svgPathData = sZ, fZ.aliases = aZ
+   },
+   12317: (ZZ, fZ) => {
+     var QZ = "snowflake",
+       aZ = [10052, 10054],
+       sZ = "f2dc",
+       GZ = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     fZ.b = {
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L467-L469` → after: `L206-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L206-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L206-L294) · [Before (L467-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L467-L469)

```diff
-   },
-   8279: (tt, rt, Bt) => {
-     var kt = Bt(8287);
+     QZ.isEventKey = function(ZZ, fZ) {
+       if (ZZ && "object" === typeof ZZ) {
+         var QZ = ZZ.which || ZZ.keyCode || ZZ.charCode;
+         if (null === QZ || void 0 === QZ) return !1;
+         if ("string" === typeof fZ) {
+           var GZ;
+           if (GZ = aZ[fZ.toLowerCase()]) return GZ === QZ;
+           if (GZ = sZ[fZ.toLowerCase()]) return GZ === QZ
+         } else if ("number" === typeof fZ) return fZ === QZ;
+         return !1
+       }
+     };
+     var aZ = (fZ = ZZ.exports = QZ).code = fZ.codes = {
+         backspace: 8,
+         tab: 9,
+         enter: 13,
+ ... (73 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L512-L515` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L337-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L337-L340) · [Before (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L512-L515)

```diff
-   8271: (tt, rt, Bt) => {
-     tt.exports = Bt(8279)()
-   },
-   8287: tt => {
+   8558: (ZZ, fZ, QZ) => {
+     ZZ.exports = QZ(8564)()
+   },
+   8567: ZZ => {
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L518-L520` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L343-L345) · [Before (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L518-L520)

```diff
-   10695: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       default: () => Ot
+   42942: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => pZ
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L522-L533` → after: `L347-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L347-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L347-L364) · [Before (L522-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L522-L533)

```diff
-     var kt = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function tt(tt, rt) {
-           var Bt = -1;
-           return tt.some((function(tt, kt) {
-             return tt[0] === rt && (Bt = kt, !0)
-           })), Bt
-         }
-         return function() {
-           function rt() {
-             this.__entries__ = []
+     var aZ = QZ(74);
+     const sZ = aZ.useLayoutEffect;
+     const GZ = function(ZZ) {
+       var fZ = (0, aZ.useRef)(ZZ);
+       return sZ((function() {
+         fZ.current = ZZ
+       })), fZ
+     };
+     var pZ = function(ZZ) {
+       var fZ = GZ(ZZ);
+       (0, aZ.useEffect)((function() {
+         var ZZ = function(ZZ) {
+           var QZ;
+           if (null != fZ.current && (QZ = fZ.current(ZZ)), ZZ.defaultPrevented && (ZZ.returnValue = ""), "string" === typeof QZ) return ZZ.returnValue = QZ, QZ
+         };
+         return window.addEventListener("beforeunload", ZZ),
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L535-L570` → after: `L366-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L366-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L366-L476) · [Before (L535-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L535-L570)

```diff
-           return Object.defineProperty(rt.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
-             },
-             enumerable: !0,
-             configurable: !0
-           }), rt.prototype.get = function(rt) {
-             var Bt = tt(this.__entries__, rt),
-               kt = this.__entries__[Bt];
-             return kt && kt[1]
-           }, rt.prototype.set = function(rt, Bt) {
-             var kt = tt(this.__entries__, rt);
-             ~kt ? this.__entries__[kt][1] = Bt : this.__entries__.push([rt, Bt])
-           }, rt.prototype.delete = function(rt) {
-             var Bt = this.__entries__,
-               kt = tt(Bt, rt);
- ... (20 more removed lines; see GitHub link above)
+       }), [])
+     }
+   },
+   42869: ZZ => {
+     var fZ, QZ = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       aZ = /OS X/.test(QZ),
+       sZ = /Opera/.test(QZ),
+       GZ = !/like Gecko/.test(QZ) && !sZ,
+       pZ = ZZ.exports = {
+         0: aZ ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+ ... (95 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L572-L799` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/158.js#L478-L482) · [Before (L572-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/158.js#L572-L799)

```diff
-     var Lt = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
-       Yt = "undefined" !== typeof MutationObserver,
-       Dt = function() {
-         function tt() {
-           this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(tt, rt) {
-             var Bt = !1,
-               kt = !1,
-               St = 0;
- 
-             function Nt() {
-               Bt && (Bt = !1, tt()), kt && Yt()
-             }
- 
-             function Lt() {
-               gt(Nt)
-             }
- ... (212 more removed lines; see GitHub link above)
+     for (fZ = 58; fZ < 65; ++fZ) pZ[fZ] = String.fromCharCode(fZ);
+     for (fZ = 48; fZ < 58; ++fZ) pZ[fZ] = fZ - 48 + "";
+     for (fZ = 65; fZ < 91; ++fZ) pZ[fZ] = String.fromCharCode(fZ);
+     for (fZ = 96; fZ < 106; ++fZ) pZ[fZ] = "<num-" + (fZ - 96) + ">";
+     for (fZ = 112; fZ < 136; ++fZ) pZ[fZ] = "F" + (fZ - 111)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/159.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/159.js#L3)

```diff
- export const ids = [159];
+ export const ids = [159, 160];
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L5-L14` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/159.js#L4-L28) · [Before (L5-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/159.js#L5-L14)

```diff
-   41712: (tt, rt) => {
-     var Bt = "anchor",
-       kt = [9875],
-       St = "f13d",
-       Nt = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     rt.c = {
-       prefix: "fas",
-       iconName: Bt,
-       icon: [576, 512, kt, St, Nt]
-     }, rt.g = rt.c
+   8580: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => pZ,
+       f: () => GZ
+     });
+     var aZ = QZ(1514),
+       sZ = QZ(1957);
+     async function GZ(ZZ, fZ) {
+       try {
+         return await sZ.c.getGame(ZZ, fZ, !0)
+       } catch (QZ) {
+         if ((0, sZ.e)(QZ)) throw QZ;
+         return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
+       }
+     }
+     async function pZ(ZZ) {
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L16-L28` → after: `L30-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L30-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/159.js#L30-L129) · [Before (L16-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/159.js#L16-L28)

```diff
-   10975: (tt, rt) => {
-     Object.defineProperty(rt, "__esModule", {
-       value: !0
-     });
-     var Bt = "bolt",
-       kt = [9889, "zap"],
-       St = "f0e7",
-       Nt = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     rt.definition = {
-       prefix: "fas",
-       iconName: Bt,
-       icon: [448, 512, kt, St, Nt]
-     }, rt.faBolt = rt.definition, rt.prefix = "fas", rt.iconName = Bt, rt.width = 448, rt.height = 512, rt.ligatures = kt, rt.unicode = St, rt.svgPathData = Nt, rt.aliases = kt
+   13607: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => CZ,
+       g: () => rZ,
+       i: () => NZ,
+       l: () => IZ,
+       p: () => KZ
+     });
+     var aZ = QZ(459),
+       sZ = QZ(1552),
+       GZ = QZ(2374);
+     const pZ = 5e3;
+ 
+     function yZ(ZZ) {
+       return ZZ.code !== aZ.n.REQUEST_TO_MATCHMAKING || !0 === ZZ.debugResult.GZ ? null : void 0 !== ZZ.debugResult.error ? (0, GZ.b)(ZZ.debugResult.error) ? "unreachable" : null : ZZ.message === aZ.o || ZZ.message === aZ.k ? "noServer" : null
+     }
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L30-L39` → after: `L131-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L131-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/159.js#L131-L142) · [Before (L30-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/159.js#L30-L39)

```diff
-   11071: (tt, rt) => {
-     var Bt = "circle",
-       kt = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       St = "f111",
-       Nt = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     rt.e = {
-       prefix: "fas",
-       iconName: Bt,
-       icon: [512, 512, kt, St, Nt]
-     }, rt.h = rt.e
+   44920: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       gamePackSource: () => sZ
+     });
+     var aZ = QZ(8580);
+ 
+     function sZ(ZZ) {
+       return {
+         packKey: async fZ => (await (0, aZ.f)(ZZ, fZ)).customTexturePackKey,
+         fetchPack: aZ.d
+       }
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L41-L283` → after: `L144-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L144-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/159.js#L144-L238) · [Before (L41-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/159.js#L41-L283)

```diff
-   41719: (tt, rt) => {
-     var Bt = "cloud",
-       kt = [9729],
-       St = "f0c2",
-       Nt = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     rt.c = {
-       prefix: "fas",
-       iconName: Bt,
-       icon: [576, 512, kt, St, Nt]
-     }, rt.d = rt.c
-   },
-   41721: (tt, rt) => {
-     var Bt = "club",
-       kt = [9827],
-       St = "f327",
-       Nt = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (227 more removed lines; see GitHub link above)
+   55906: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       fetchGuestContext: () => vZ,
+       guestJoinTarget: () => JZ,
+       guestJoinWithPack: () => qZ,
+       guestPackForGame: () => uZ,
+       invalidateGuestTrafficCode: () => nZ
+     });
+     var aZ = QZ(1552),
+       sZ = QZ(1514),
+       GZ = QZ(1957),
+       pZ = QZ(116),
+       yZ = QZ(42734),
+       rZ = QZ(13607),
+       NZ = QZ(1428),
+       gZ = QZ(42360),
+ ... (79 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L285-L482` → after: `L240-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L240-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/159.js#L240-L248) · [Before (L285-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/159.js#L285-L482)

```diff
-     for (Nt = 97; Nt < 123; Nt++) kt[String.fromCharCode(Nt)] = Nt - 32;
-     for (var Nt = 48; Nt < 58; Nt++) kt[Nt - 48] = Nt;
-     for (Nt = 1; Nt < 13; Nt++) kt["f" + Nt] = Nt + 111;
-     for (Nt = 0; Nt < 10; Nt++) kt["numpad " + Nt] = Nt + 96;
-     var gt = rt.names = rt.title = {};
-     for (Nt in kt) gt[kt[Nt]] = Nt;
-     for (var Lt in St) kt[Lt] = St[Lt]
-   },
-   8279: (tt, rt, Bt) => {
-     var kt = Bt(8287);
- 
-     function St() {}
- 
-     function Nt() {}
-     Nt.resetWarningCache = St, tt.exports = function() {
-       function tt(tt, rt, Bt, St, Nt, gt) {
- ... (182 more removed lines; see GitHub link above)
+       return {
+         target: {
+           ...await (0, CZ.g)(gZ, qZ, QZ, !1),
+           postCookies: oZ
+         },
+         matchedAt: vZ,
+         freshMs: CZ.e
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 161];
+ export const ids = [160];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   8299: (tt, rt, Bt) => {
+   8580: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L6-L7)

```diff
-       c: () => gt,
-       e: () => Nt
+       d: () => pZ,
+       f: () => GZ
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L9-L10)

```diff
-     var kt = Bt(1465),
-       St = Bt(1960);
+     var aZ = QZ(1514),
+       sZ = QZ(1957);
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L13) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L13)

```diff
-         return await St.e.getGame(tt, rt, !0)
+         return await sZ.c.getGame(ZZ, fZ, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L15-L16)

```diff
-         if ((0, St.i)(Bt)) throw Bt;
-         return console.error("Failed to get game, asking again", Bt), await St.e.getGame(tt, rt, !0)
+         if ((0, sZ.e)(QZ)) throw QZ;
+         return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L20)

```diff
-       const rt = await fetch(`${kt.clientSideServerUrls.s3Url}/${tt}`, {
+       const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L26)

```diff
-       if (!rt.ok) throw new Error(`Failed to download the texture pack (${rt.status})`);
+       if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L30-L131` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L30) · [Before (L30-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L30-L131)

```diff
-   13381: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => nt,
-       f: () => Yt,
-       i: () => Dt,
-       l: () => xt,
-       p: () => Ut
-     });
-     var kt = Bt(459),
-       St = Bt(1501),
-       Nt = Bt(2358);
-     const gt = 5e3;
- 
-     function Lt(tt) {
-       return tt.code !== kt.n.REQUEST_TO_MATCHMAKING || !0 === tt.debugResult.PB ? null : void 0 !== tt.debugResult.error ? (0, Nt.d)(tt.debugResult.error) ? "unreachable" : null : tt.message === kt.r || tt.message === kt.j ? "noServer" : null
-     }
- ... (86 more removed lines; see GitHub link above)
+   44920: (ZZ, fZ, QZ) => {
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L135` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L34) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L135)

```diff
-     var kt = Bt(8299);
+     var aZ = QZ(8580);
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L139-L246` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/160.js#L38-L39) · [Before (L139-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/160.js#L139-L246)

```diff
-         packKey: async rt => (await (0, kt.e)(tt, rt)).customTexturePackKey,
-         fetchPack: kt.c
-       }
-     }
-   },
-   55385: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       fetchGuestContext: () => Mt,
-       guestJoinTarget: () => Qt,
-       guestJoinWithPack: () => Wt,
-       guestPackForGame: () => it,
-       invalidateGuestTrafficCode: () => Xt
-     });
-     var kt = Bt(1501),
-       St = Bt(1465),
-       Nt = Bt(1960),
- ... (92 more removed lines; see GitHub link above)
+         packKey: async fZ => (await (0, aZ.f)(ZZ, fZ)).customTexturePackKey,
+         fetchPack: aZ.d
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161];
+ export const ids = [161, 166, 205];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   8299: (tt, rt, Bt) => {
+   8610: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L10` → after: `L9-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L9-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/161.js#L9-L671) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/161.js#L9-L10)

```diff
-     var kt = Bt(1465),
-       St = Bt(1960);
+     var aZ = QZ(74),
+       sZ = QZ(1909),
+       GZ = QZ(1509),
+       pZ = QZ(116),
+       yZ = QZ(6489),
+       rZ = QZ(1395);
+ 
+     function NZ() {
+       return !(0, pZ.isMobile)()
+     }
+ 
+     function gZ(ZZ) {
+       let {
+         disabled: fZ,
+         openFolderPicker: QZ,
+         onFiles: pZ
+ ... (647 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L12-L22` → after: `L673-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L673-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/161.js#L673-L768) · [Before (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/161.js#L12-L22)

```diff
-       try {
-         return await St.e.getGame(tt, rt, !0)
-       } catch (Bt) {
-         if ((0, St.i)(Bt)) throw Bt;
-         return console.error("Failed to get game, asking again", Bt), await St.e.getGame(tt, rt, !0)
-       }
-     }
-     async function gt(tt) {
-       const rt = await fetch(`${kt.clientSideServerUrls.s3Url}/${tt}`, {
-         headers: {
-           Accept: "application/json"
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
+           }
+         };
+       return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
+     }
+ 
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L24-L36` → after: `L770-L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L770-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/161.js#L770-L865) · [Before (L24-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/161.js#L24-L36)

```diff
-       });
-       if (404 === rt.status || 403 === rt.status) return null;
-       if (!rt.ok) throw new Error(`Failed to download the texture pack (${rt.status})`);
-       return await rt.json()
-     }
-   },
-   44392: (tt, rt, Bt) => {
-     Bt.r(rt), Bt.d(rt, {
-       gamePackSource: () => St
-     });
-     var kt = Bt(8299);
- 
-     function St(tt) {
+         of ZZ) QZ += fZ.encode(aZ).byteLength;
+       return QZ
+     }
+ 
+     function KZ(ZZ) {
+       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
+       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
+       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
+       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+     }
+     const vZ = /^(.*)\[rot\[([1-4])$/;
+ 
+     function uZ(ZZ, fZ) {
+       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const aZ = new Map;
+       fZ.forEach(((ZZ, fZ) => {
+ ... (80 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L38-L39` → after: `L867-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L867-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/161.js#L867-L878) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/161.js#L38-L39)

```diff
-         packKey: async rt => (await (0, kt.e)(tt, rt)).customTexturePackKey,
-         fetchPack: kt.c
+         named: [...CZ].sort(((ZZ, fZ) => {
+           let [QZ] = ZZ, [aZ] = fZ;
+           return QZ < aZ ? -1 : QZ > aZ ? 1 : 0
+         })).map((ZZ => {
+           let [fZ, QZ] = ZZ;
+           return {
+             name: fZ,
+             id: QZ
+           }
+         })),
+         aliases: [...KZ.values()],
+         layers: IZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 167, 204];
+ export const ids = [162, 294];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   8336: (tt, rt, Bt) => {
+   39908: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L6-L7)

```diff
-       c: () => dt,
-       g: () => Dt
+       c: () => pZ
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L9-L18` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L8-L10) · [Before (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L9-L18)

```diff
-     var kt = Bt(69),
-       St = Bt(1902),
-       Nt = Bt(1452),
-       gt = Bt(112),
-       Lt = Bt(6236),
-       Yt = Bt(1338);
- 
-     function Dt() {
-       return !(0, gt.isMobile)()
-     }
+     var aZ = QZ(74);
+     const sZ = 2e3,
+       GZ = 10;
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L22-L24` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L14-L19) · [Before (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L22-L24)

```diff
-         disabled: rt,
-         openFolderPicker: Bt,
-         onFiles: gt
+         waiting: fZ,
+         store: QZ,
+         data: pZ,
+         arrived: yZ,
+         onArrived: rZ,
+         onGaveUp: NZ
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L26-L48` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L21-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L21-L39) · [Before (L26-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L26-L48)

```diff
-       const {
-         t: dt
-       } = (0, Nt.B)(), xt = (0, kt.useRef)(null);
-       return (0, Yt.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Yt.jsx)("input", {
-           ref: xt,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(tt) {
-             const rt = Array.from(tt.target.files);
-             tt.target.value = "", gt(rt)
-           }
-         }), Dt() && (0, Yt.jsx)(St.g, {
- ... (7 more removed lines; see GitHub link above)
+       const gZ = (0, aZ.useRef)({
+         arrived: yZ,
+         onArrived: rZ,
+         onGaveUp: NZ
+       });
+       gZ.current = {
+         arrived: yZ,
+         onArrived: rZ,
+         onGaveUp: NZ
+       }, (0, aZ.useEffect)((() => {
+         fZ && gZ.current.arrived(pZ) && gZ.current.onArrived()
+       }), [fZ, pZ]), (0, aZ.useEffect)((() => {
+         if (!fZ) return;
+         let ZZ, aZ = !1,
+           pZ = 0;
+         const yZ = () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L50-L52` → after: `L41-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L41-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L41-L47) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L50-L52)

```diff
-           children: dt("general:chooseZip")
-         })]
-       })
+           rZ = async () => {
+             pZ++, await QZ.refresh(), aZ || gZ.current.arrived(QZ.getState().data) || (pZ >= GZ ? gZ.current.onGaveUp() : yZ())
+           };
+         return yZ(), () => {
+           aZ = !0, clearTimeout(ZZ)
+         }
+       }), [fZ, QZ])
```

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L55-L58` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L50-L52) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L55-L58)

```diff
-   10597: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Lt,
-       e: () => Yt
+   39601: (ZZ, fZ, QZ) => {
+     QZ.r(fZ), QZ.d(fZ, {
+       EverythingMenu: () => bq
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L60-L62` → after: `L54-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L54-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L54-L197) · [Before (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L60-L62)

```diff
-     var kt = Bt(1815),
-       St = Bt(8321),
-       Nt = Bt(1338);
+     var aZ = QZ(74),
+       sZ = QZ(92),
+       GZ = QZ(1422),
+       pZ = QZ(1200),
+       yZ = QZ(4573),
+       rZ = QZ(116),
+       NZ = QZ(1509),
+       gZ = QZ(2637),
+       IZ = QZ(7392),
+       CZ = QZ(1853),
+       KZ = QZ(20),
+       vZ = QZ(1364),
+       uZ = QZ(1381),
+       qZ = QZ(1900),
+       zZ = QZ(481),
+       hZ = QZ(472),
+ ... (128 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L64-L70` → after: `L199-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L199-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L199-L216) · [Before (L64-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L64-L70)

```diff
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
+         stringLength: 200,
+         userAgentLength: 500,
+         routeLength: 300,
+         breakStateLength: 500,
+         deviceLines: 12,
+         deviceLineLength: 200,
+         recentErrors: 20,
+         recentErrorMessageLength: 300,
+         recentErrorFieldLength: 100
+       },
+       ff = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
+     var Qf = QZ(39610),
+       af = QZ(459),
+       sf = QZ(1532),
+       Gf = QZ(1514),
+       pf = QZ(1428);
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L73-L103` → after: `L219-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L219-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L219-L481) · [Before (L73-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L73-L103)

```diff
-       let {
-         diagnostics: rt,
-         more: Bt = 0,
-         t: kt
-       } = tt;
-       return (0, Nt.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [rt.map(((tt, rt) => {
-           const Bt = (0, St.i)(tt),
-             Lt = function(tt, rt) {
-               const Bt = (0, St.e)(null !== tt && void 0 !== tt ? tt : []);
-               if (0 === Bt.length) return null;
-               return Bt.map((tt => tt.map((tt => rt(gt[tt]))).join(", "))).join("; ")
-             }(tt.variants, kt);
-           return (0, Nt.jsxs)("li", {
-             children: [Bt && (0, Nt.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+       var fZ;
+       return (new TextEncoder).encode(null !== (fZ = JSON.stringify(ZZ)) && void 0 !== fZ ? fZ : "").length
+     }
+ 
+     function gf(ZZ) {
+       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
+           var ZZ, fZ;
+           const QZ = null !== (ZZ = null === (fZ = pf.userContextManager.peekCurrentUserContext()) || void 0 === fZ ? void 0 : fZ.getMetricsCookies()) && void 0 !== ZZ ? ZZ : null;
+           return yf - (null === QZ ? 4096 : Nf(QZ) + 512)
+         }(),
+         QZ = ZZ;
+       for (const aZ of rf) {
+         if (Nf(QZ) <= fZ) break;
+         const ZZ = {
+           ...QZ.context
+         };
+ ... (247 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L108-L111` → after: `L516-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L516-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L516-L520) · [Before (L108-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L108-L111)

```diff
-         className: rt,
-         label: Bt,
-         diagnostics: St,
-         t: gt
+         kind: QZ,
+         category: aZ,
+         severity: sZ,
+         text: GZ,
+         files: pZ
```

#### 13. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L113-L122` → after: `L522-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L522-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L522-L601) · [Before (L113-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L113-L122)

```diff
-       return 0 === St.length ? null : (0, Nt.jsxs)(Nt.Fragment, {
-         children: [(0, Nt.jsxs)("div", {
-           className: rt,
-           children: [(0, Nt.jsx)(kt.b, {
-             name: "triangle-exclamation"
-           }), " ", gt(Bt)]
-         }), (0, Nt.jsx)(Lt, {
-           diagnostics: St,
-           t: gt
-         })]
+       if (!(QZ in xZ)) return "invalid";
+       if (!xZ[QZ].includes(aZ)) return "badCategory";
+       if (! function(ZZ, fZ) {
+           return void 0 === fZ || null === fZ ? "bug" !== ZZ : wZ.includes(fZ)
+         }(QZ, sZ)) return "badSeverity";
+       if (GZ.length < fZ.minTextLength) return "textTooShort";
+       if (GZ.length > fZ.maxTextLength) return "textTooLong";
+       if (pZ.length > fZ.maxFiles) return "tooManyAttachments";
+       for (const yZ of pZ) {
+         if (!fZ.contentTypes.includes(yZ.type)) return "attachmentTypeNotAllowed";
+         if (yZ.size < 1) return "invalid";
+         if (yZ.size > fZ.maxFileBytes) return "attachmentTooLarge"
+       }
+       return null
+     }
+     async function GQ(ZZ, fZ) {
+ ... (64 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L125-L142` → after: `L604-L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L604-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L604-L687) · [Before (L125-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L125-L142)

```diff
-   },
-   10604: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => it,
-       i: () => Wt
-     });
-     var kt = Bt(69),
-       St = Bt(1313),
-       Nt = Bt.n(St),
-       gt = Bt(8263),
-       Lt = Bt(1912),
-       Yt = Bt(1815),
-       Dt = Bt(1452),
-       dt = Bt(10610),
-       xt = Bt(6309),
-       nt = Bt(8321),
- ... (2 more removed lines; see GitHub link above)
+     async function rQ(ZZ) {
+       try {
+         if (!1 === Rf || lf) return {
+           ok: !1,
+           reason: "disabled"
+         };
+         const QZ = {
+             ...ZZ,
+             text: ZZ.text.trim(),
+             files: [...ZZ.files]
+           },
+           aZ = sQ(QZ, aQ());
+         if (null !== aZ) return {
+           ok: !1,
+           reason: "refused",
+           refusal: aZ
+ ... (68 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L146-L149` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L691) · [Before (L146-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L146-L149)

```diff
-         busy: rt,
-         disabled: Bt,
-         onFiles: kt,
-         footer: St
+         setApplySettingsCallback: fZ
```

#### 16. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L152-L164` → after: `L694-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L694-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L694-L710) · [Before (L152-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L152-L164)

```diff
-         t: dt
-       } = (0, Dt.B)(), {
-         getRootProps: xt,
-         getInputProps: nt,
-         isDragActive: it,
-         open: Wt
-       } = (0, gt.b)({
-         onDrop: kt,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Bt
-       });
+         clientEscMenuOptions: QZ
+       } = (0, KZ.p)(["clientEscMenuOptions"]), [sZ, GZ] = (0, aZ.useState)(!1), [pZ, yZ] = (0, aZ.useState)(!1), [rZ, NZ] = (0, aZ.useState)(6400), [gZ, IZ] = (0, aZ.useState)(3600), [CZ, vZ] = (0, aZ.useState)(!1), [uZ, qZ] = (0, aZ.useState)(!1);
+ 
+       function zZ(ZZ) {
+         const fZ = "screenshot" === ZZ ? yZ : GZ;
+         fZ(!0);
+         const QZ = CZ ? "normals" : uZ ? "depth" : null;
+         hQ.devTools.downloadScene(ZZ, {
+           width: rZ,
+           height: gZ,
+           colouring: QZ
+         }).catch((ZZ => {
+           console.error("Couldn't download the scene", ZZ)
+         })).finally((() => {
+           fZ(!1)
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L166-L182` → after: `L712-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L712-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L712-L740) · [Before (L166-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L166-L182)

```diff
-         ...xt({
-           className: Nt()("ShaderPackDropZone", {
-             ActiveDrag: it,
-             Disabled: Bt
-           })
-         }),
-         children: [(0, Mt.jsx)("input", {
-           ...nt({
-             webkitdirectory: "true"
-           })
-         }), (0, Mt.jsxs)("div", {
-           className: "ShaderPackDropZoneBody",
-           children: [rt && (0, Mt.jsx)(Lt.c, {}), !rt && (0, Mt.jsxs)(Mt.Fragment, {
-             children: [(0, Mt.jsx)("div", {
-               className: "ShaderPackDropZoneIcon",
-               children: (0, Mt.jsx)(Yt.b, {
- ... (1 more removed lines; see GitHub link above)
+         className: "DeveloperToolsCategory",
+         children: [(0, nQ.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, nQ.jsx)("div", {
+             className: "SettingLabel",
+             children: "Console logs"
+           }), (0, nQ.jsx)(CQ.d, {
+             onClick: oQ.i,
+             children: "Open Console"
+           })]
+         }), (0, nQ.jsx)(zQ.b, {
+           label: "Disable Ambient Occlusion",
+           checked: QZ.disableAmbientOcclusion,
+           onClick: ZZ => {
+             KZ.e.setClientEscMenuOptions({
+               disableAmbientOcclusion: ZZ
+ ... (13 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L184-L190` → after: `L742-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L742-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L742-L820) · [Before (L184-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L184-L190)

```diff
-             }), (0, Mt.jsx)("div", {
-               className: "ShaderPackDropZoneInstructions",
-               children: dt((0, Ut.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-             }), (0, Mt.jsx)(Ut.c, {
-               disabled: Bt,
-               openFolderPicker: Wt,
-               onFiles: kt
+             })).catch((ZZ => {
+               console.error("Couldn't set the ambient light", ZZ)
+             }))
+           },
+           circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
+         }), hQ.devTools.supports("weaponRaycasts") && (0, nQ.jsx)(zQ.b, {
+           label: "Show Weapon Raycasts",
+           checked: QZ.showWeaponRaycasts,
+           onClick: ZZ => {
+             KZ.e.setClientEscMenuOptions({
+               showWeaponRaycasts: ZZ
+             })
+           },
+           circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
+         }), (0, nQ.jsx)(zQ.b, {
+           label: "Hide Nametags",
+ ... (63 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L204-L221` → after: `L16969-L16973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR16969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L16969-L16973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L16969-L16973) · [Before (L204-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L204-L221)

```diff
-       const {
-         t: rt
-       } = (0, Dt.B)(), [Bt, St] = (0, kt.useState)(!1), [Nt, gt] = (0, kt.useState)(null), Lt = (0, kt.useRef)(!1);
-       return {
-         loading: Bt,
-         error: Nt,
-         setError: gt,
-         onFiles: async function(Bt) {
-           if (!Lt.current) {
-             Lt.current = !0, St(!0), gt(null);
-             try {
-               await tt(await (0, dt.e)(Bt))
-             } catch (kt) {
-               kt instanceof xt.e ? gt((0, nt.l)(rt, kt.translationKey, kt.params)) : (console.error("Failed to load the shader pack", kt), gt(rt("shaderPack:unexpectedError")))
-             } finally {
-               Lt.current = !1, St(!1)
- ... (2 more removed lines; see GitHub link above)
+       const fZ = Math.abs(ZZ),
+         QZ = ZZ < 0 ? "-" : "";
+       for (const {
+           threshold: aZ,
+           suffix: sZ
```

#### 20. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L223` → after: `L16975-L16991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR16975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L16975-L16991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L16975-L16991) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L223)

```diff
-       }
+         of GZ)
+         if (fZ >= aZ) {
+           const ZZ = fZ / aZ;
+           if (ZZ >= 1e3) return `${QZ}${fZ.toExponential(2).replace("e+","e")}`;
+           let GZ;
+           return GZ = ZZ >= 100 ? Math.floor(ZZ).toString() : ZZ >= 10 ? ZZ.toFixed(1).replace(/\.0$/, "") : ZZ.toFixed(2).replace(/\.?0+$/, ""), `${QZ}${GZ}${sZ}`
+         } return `${QZ}${fZ}`
+     }
+   },
+   39603: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => sZ
+     });
+     var aZ = QZ(913);
+ 
+     function sZ(ZZ) {
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L226` → after: `L16994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR16994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L16994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L16994) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L226)

```diff
-   8321: (tt, rt, Bt) => {
+   10249: (ZZ, fZ, QZ) => {
```

#### 22. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L230` → after: `L16998-L17000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR16998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L16998-L17000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L16998-L17000) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L230)

```diff
-       l: () => Nt
+       l: () => vZ,
+       m: () => IZ,
+       q: () => CZ
```

#### 23. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L232-L233` → after: `L17002-L17008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17002-L17008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17002-L17008) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L232-L233)

```diff
-     var kt = Bt(8330);
-     const St = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];
+     var aZ = QZ(10251),
+       sZ = QZ(10260),
+       GZ = QZ(10258),
+       pZ = QZ(155);
+     const yZ = new Set(["Air", "Unloaded", "temp"]),
+       rZ = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       NZ = new Set(aZ.h);
```

#### 24. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L235-L239` → after: `L17010-L17012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17010-L17012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17010-L17012) · [Before (L235-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L235-L239)

```diff
-     function Nt(tt, rt) {
-       let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const kt = {};
-       for (const St in Bt) kt[St] = `\0${St}\0`;
-       return tt(rt, kt).replace(/\0(\w+)\0/g, ((tt, rt) => Bt[rt]))
+     function gZ(ZZ) {
+       var fZ;
+       return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
```

#### 25. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L243` → after: `L17016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17016) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L243)

```diff
-       return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
+       return NZ.has(ZZ)
```

#### 26. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L247-L250` → after: `L17020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17020) · [Before (L247-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L247-L250)

```diff
-       const rt = new Map(tt.map((tt => [Yt(tt).join("."), tt])));
-       if (0 === rt.size) return [];
-       const Bt = dt([...rt.values()]);
-       return 0 === Bt[0].length ? [] : Bt
+       return gZ(ZZ) || IZ(ZZ)
```

#### 27. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L254` → after: `L17025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17025) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L254)

```diff
-       return St.map((rt => rt(tt)))
+       return KZ.includes(ZZ)
```

#### 28. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L256` → after: `L17027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17027) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L256)

```diff
-     const Dt = St.map((tt => new Set(kt.f.map(tt)).size));
+     let uZ = null;
```

#### 29. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L258-L269` → after: `L17029-L17030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17029-L17030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17029-L17030) · [Before (L258-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L258-L269)

```diff
-     function dt(tt) {
-       const rt = St.map((rt => new Set(tt.map(rt)))),
-         Bt = rt.reduce(((tt, rt) => tt * rt.size), 1),
-         kt = rt.every(((tt, rt) => 1 === tt.size || tt.size === Dt[rt]));
-       if (Bt === tt.length && kt) return [St.filter(((tt, Bt) => 1 === rt[Bt].size)).map((rt => rt(tt[0])))];
-       let Nt = null;
-       for (let gt = 0; gt < St.length; gt++) {
-         if (1 === rt[gt].size) continue;
-         const Bt = xt(tt, St[gt]).flatMap(dt);
-         (null === Nt || Bt.length < Nt.length) && (Nt = Bt)
-       }
-       return Nt
+     function qZ() {
+       return null === uZ && (sZ.d.finish(), uZ = Object.keys(sZ.e).filter(gZ).sort(((ZZ, fZ) => Number(void 0 === sZ.e[ZZ].type) - Number(void 0 === sZ.e[fZ].type)))), uZ
```

#### 30. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L272-L279` → after: `L17033-L17035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17033-L17035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17033-L17035) · [Before (L272-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L272-L279)

```diff
-     function xt(tt, rt) {
-       const Bt = new Map;
-       for (const St of tt) {
-         var kt;
-         const tt = rt(St);
-         Bt.set(tt, [...null !== (kt = Bt.get(tt)) && void 0 !== kt ? kt : [], St])
-       }
-       return [...Bt.values()]
+     function zZ(ZZ) {
+       var fZ, QZ;
+       return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
```

#### 31. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L282` → after: `L17038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17038) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L282)

```diff
-   10661: (tt, rt, Bt) => {
+   39803: (ZZ, fZ, QZ) => {
```

#### 32. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L284` → after: `L17040-L17043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17040-L17043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17040-L17043) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L284)

```diff
-       e: () => nt
+       e: () => IZ,
+       g: () => pZ,
+       h: () => NZ,
+       l: () => rZ
```

#### 33. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L286-L293` → after: `L17045-L17120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17045-L17120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17045-L17120) · [Before (L286-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L286-L293)

```diff
-     var kt = Bt(69),
-       St = Bt(8179),
-       Nt = Bt(1452),
-       gt = Bt(8176),
-       Lt = Bt(1338);
-     const Yt = "\ue000",
-       Dt = "\ue001",
-       dt = new RegExp(`([${Yt}${Dt}])`);
+     var aZ = QZ(167);
+     const sZ = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       GZ = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (60 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L296-L306` → after: `L17123-L17126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17123-L17126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17123-L17126) · [Before (L296-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L296-L306)

```diff
-       let {
-         href: rt,
-         text: Bt
-       } = tt;
-       return (0, Lt.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: rt,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: Bt
-       })
+       var fZ;
+       return null !== (fZ = GZ[ZZ]) && void 0 !== fZ ? fZ : {
+         translationKey: ""
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L310-L330` → after: `L17182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17182) · [Before (L310-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L310-L330)

```diff
-       let {
-         className: rt
-       } = tt;
-       const {
-         t: Bt
-       } = (0, Nt.B)(), nt = Bt("shaderPackListing:bloxdhubHelp", {
-         site: Yt,
-         docs: Dt
-       }).split(dt);
-       return (0, Lt.jsx)("p", {
-         className: rt,
-         children: nt.map(((tt, rt) => tt === Yt ? (0, Lt.jsx)(xt, {
-           href: St.h,
-           text: St.b
-         }, rt) : tt === Dt ? (0, Lt.jsx)(xt, {
-           href: gt.d,
- ... (5 more removed lines; see GitHub link above)
+       return sZ.includes(ZZ)
```

#### 36. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L356-L494` → after: `L17186-L17187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17186-L17187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17186-L17187) · [Before (L356-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L356-L494)

```diff
-       var rt, Bt, xt;
-       let {
-         existing: Xt,
-         onPublished: wt
-       } = tt;
-       const {
-         t: ht
-       } = (0, Mt.B)(), {
-         userContext: Ot,
-         isUserContextUpdating: jt
-       } = (0, dt.e)(), [Pt, ct] = (0, kt.useState)(null), [bt, mt] = (0, kt.useState)(0), [yt, Ft] = (0, kt.useState)(null !== (rt = null === Xt || void 0 === Xt ? void 0 : Xt.name) && void 0 !== rt ? rt : ""), pt = (0, kt.useRef)(yt), st = (0, kt.useRef)(""), Ct = tt => {
-         pt.current = tt, Ft(tt)
-       }, [Vt, Tt] = (0, kt.useState)(null !== (Bt = null === Xt || void 0 === Xt ? void 0 : Xt.description) && void 0 !== Bt ? Bt : ""), ut = (0, kt.useRef)(Vt), Jt = (0, kt.useRef)(""), At = tt => {
-         ut.current = tt, Tt(tt)
-       }, [qt, zt] = (0, kt.useState)(!1), {
-         loading: lt,
- ... (123 more removed lines; see GitHub link above)
+       var fZ;
+       return !0 === (null === ZZ || void 0 === ZZ || null === (fZ = ZZ.customAttributes) || void 0 === fZ ? void 0 : fZ.cannotEnchant)
```

#### 37. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L498-L501` → after: `L17191-L17220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17191-L17220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17191-L17220) · [Before (L498-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L498-L501)

```diff
-       var rt;
-       let {
-         picked: Bt
-       } = tt;
+       const fZ = Math.sin(ZZ / 80),
+         QZ = ZZ => {
+           if (ZZ <= 0) return 0;
+           if (ZZ > 1) return 1;
+           let fZ = 0;
+           const QZ = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let aZ = 0; aZ < QZ.length; aZ++) {
+             fZ += (aZ % 2 === 0 ? 1 : -1) * QZ[aZ] * Math.pow(ZZ, 2 + aZ) / (2 + aZ)
+           }
+           return 72 * fZ
+         },
+         aZ = .3 - .78 * fZ,
+         sZ = .5 - .78 * fZ,
+         GZ = .6 - .7 * fZ,
+         pZ = .8 - .6 * fZ;
+       let yZ = QZ(aZ),
+ ... (14 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L503-L533` → after: `L17222-L17227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17222-L17227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17222-L17227) · [Before (L503-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L503-L533)

```diff
-         t: kt
-       } = (0, Mt.B)(), {
-         validation: St
-       } = Bt;
-       if (null === St) return (0, Zt.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: kt("shaderPackListing:publishUnchecked")
-       });
-       if (!St.ok) {
-         const {
-           forWarnings: tt,
-           errors: rt,
-           warnings: Bt
-         } = (0, Wt.b)(St);
-         return (0, Zt.jsxs)(Zt.Fragment, {
-           children: [(0, Zt.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+         min: QZ,
+         max: sZ
+       } = yZ[ZZ][fZ], GZ = aZ.d.sampleUniformIntDistribution(QZ, sZ, "includeMax");
+       return {
+         ...gZ(GZ),
+         level: GZ
```

#### 39. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L555` → after: `L17231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17231) · [Before (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L555)

```diff
-   8330: (tt, rt, Bt) => {
+   10251: (ZZ, fZ, QZ) => {
```

#### 40. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L557-L559` → after: `L17233-L17234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17233-L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17233-L17234) · [Before (L557-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L557-L559)

```diff
-       b: () => kt.g,
-       f: () => St,
-       i: () => kt.l
+       e: () => aZ,
+       h: () => sZ
```

#### 41. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L561-L565` → after: `L17236-L17237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17236-L17237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17236-L17237) · [Before (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L561-L565)

```diff
-     var kt = Bt(8334);
-     const St = [!1, !0].flatMap((tt => ["terrain", "liquid", "model", "sky"].map((rt => ({
-       strict: tt,
-       program: rt
-     })))))
+     const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L567` → after: `L17239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17239) · [Before (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L567)

```diff
-   10638: (tt, rt, Bt) => {
+   10380: (ZZ, fZ, QZ) => {
```

#### 43. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L569-L570` → after: `L17241-L17242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17241-L17242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17241-L17242) · [Before (L569-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L569-L570)

```diff
-       b: () => gt,
-       shaderPackTextures: () => Lt
+       d: () => sZ,
+       g: () => GZ
```

#### 44. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L572-L590` → after: `L17244-L17246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17244-L17246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17244-L17246) · [Before (L572-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L572-L590)

```diff
-     var kt = Bt(8334);
-     let St = null,
-       Nt = null;
- 
-     function gt() {
-       return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: rt,
-           textureNameToIndex: Bt,
-           textureAnimationData: Nt
-         } = tt;
-         return St ??= (0, kt.h)(Bt, Nt, rt), St
-       })), Nt
-     }
- 
-     function Lt() {
- ... (3 more removed lines; see GitHub link above)
+     var aZ = QZ(10310);
+     const sZ = "Air",
+       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 45. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L592` → after: `L17248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17248) · [Before (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L592)

```diff
-   10647: (tt, rt, Bt) => {
+   39965: (ZZ, fZ, QZ) => {
```

#### 46. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L594-L596` → after: `L17250-L17277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17250-L17277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17250-L17277) · [Before (L594-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L594-L596)

```diff
-       b: () => dt,
-       f: () => Ut,
-       i: () => xt
+       b: () => aZ
+     });
+     const aZ = 10
+   },
+   39613: (ZZ, fZ, QZ) => {
+     QZ.d(fZ, {
+       d: () => aZ,
+       g: () => sZ,
+       h: () => yZ,
+       i: () => GZ,
+       j: () => pZ
+     });
+     const aZ = 4194304,
+       sZ = 16777216,
+       GZ = 25,
+       pZ = 4096,
+ ... (12 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L598-L604` → after: `L17279-L17286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17279-L17286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17279-L17286) · [Before (L598-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L598-L604)

```diff
-     var kt = Bt(6035),
-       St = Bt(10649),
-       Nt = Bt(10652),
-       gt = Bt(10638),
-       Lt = Bt(814);
-     const Yt = 100,
-       Dt = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var aZ = QZ(39613);
+     const sZ = "/v1/part",
+       GZ = "/v1/finish",
+       pZ = "/v1/release",
+       yZ = "/v1/relay",
+       rZ = aZ.d,
+       NZ = 6e4,
+       gZ = 15e3;
```

#### 48. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L607-L697` → after: `L17289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17289) · [Before (L607-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L607-L697)

```diff
-       var rt;
-       const Bt = null !== (rt = tt.warnings) && void 0 !== rt ? rt : [],
-         kt = tt.errors.length > 0 && 0 === tt.moreErrors && tt.errors.every((tt => null !== tt.file && Dt.some((rt => tt.message.includes(rt))) && Bt.some((rt => rt.file === tt.file && rt.line === tt.line))));
-       return kt ? {
-         forWarnings: kt,
-         errors: Bt,
-         warnings: []
-       } : {
-         forWarnings: kt,
-         errors: tt.errors,
-         warnings: Bt
-       }
-     }
- 
-     function xt(tt, rt, Bt) {
-       let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Lt.y)();
- ... (75 more removed lines; see GitHub link above)
+       return Math.ceil(ZZ / 16384 * 1e3)
```

#### 49. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L700` → after: `L17292-L17293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17292-L17293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17292-L17293) · [Before (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L700)

```diff
-   8334: (tt, rt, Bt) => {
+   39957: () => {},
+   8604: (ZZ, fZ, QZ) => {
```

#### 50. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L709-L711` → after: `L17300-L17304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17300-L17304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17300-L17304) · [Before (L709-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L709-L711)

```diff
-       o: () => Dt,
-       p: () => dt,
-       q: () => nt
+       q: () => sZ,
+       s: () => GZ,
+       v: () => NZ,
+       y: () => gZ,
+       z: () => CZ
```

#### 51. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L730` → after: `L17323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17323) · [Before (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L730)

```diff
-         if ("string" !== typeof kt) return `${Bt} isn't text.`;
+         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
```

#### 52. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L739` → after: `L17332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17332) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L739)

```diff
-           if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
+           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
```

#### 53. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L747` → after: `L17340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17340) · [Before (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L747)

```diff
-             if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
+             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
```

#### 54. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L750` → after: `L17343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17343) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L750)

```diff
-           return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
+           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
```

#### 55. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L775-L778` → after: `L17368-L17371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17368-L17371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17368-L17371) · [Before (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L775-L778)

```diff
-       if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
-       if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
-       if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
-       return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
+       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
+       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
+       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
+       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
```

#### 56. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L811` → after: `L17404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR17404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L17404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/162.js#L17404) · [Before (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/162.js#L811)

```diff
-           return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
+           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 293];
+ export const ids = [163, 166, 205];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   39438: (tt, rt, Bt) => {
+   8598: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6-L16319` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L6-L8) · [Before (L6-L16319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L6-L16319)

```diff
-       b: () => gt
-     });
-     var kt = Bt(69);
-     const St = 2e3,
-       Nt = 10;
- 
-     function gt(tt) {
-       let {
-         waiting: rt,
-         store: Bt,
-         data: gt,
-         arrived: Lt,
-         onArrived: Yt,
-         onGaveUp: Dt
-       } = tt;
-       const dt = (0, kt.useRef)({
- ... (16298 more removed lines; see GitHub link above)
+       e: () => aZ.h,
+       h: () => sZ,
+       k: () => aZ.q
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16321` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L10) · [Before (L16321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16321)

```diff
-     var kt = Bt(8334);
+     var aZ = QZ(8604);
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16327-L16340` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L16) · [Before (L16327-L16340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16327-L16340)

```diff
-   10657: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => St,
-       g: () => Nt
-     });
-     var kt = Bt(31);
-     const St = "shaderPack";
-     async function Nt() {
-       var tt;
-       let rt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (tt = await kt.e.getItem(St, rt)) && void 0 !== tt ? tt : null
-     }
-   },
-   39025: (tt, rt, Bt) => {
+   44397: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16343-L16385` → after: `L19-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L19-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L19-L29) · [Before (L16343-L16385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16343-L16385)

```diff
-       f: () => Dt,
-       i: () => it,
-       k: () => Mt
-     });
-     var kt = Bt(459),
-       St = Bt(1525),
-       Nt = Bt(1465),
-       gt = Bt(1375),
-       Lt = Bt(2312);
-     const Yt = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
- ... (27 more removed lines; see GitHub link above)
+       installListedShaderPack: () => CZ
+     });
+     var aZ = QZ(10789),
+       sZ = QZ(8604),
+       GZ = QZ(1514),
+       pZ = QZ(10843),
+       yZ = QZ(8598),
+       rZ = QZ(6251),
+       NZ = QZ(6261),
+       gZ = QZ(10893),
+       IZ = QZ(10875);
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16387-L16412` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L31-L35) · [Before (L16387-L16412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16387-L16412)

```diff
-       const rt = await xt(tt, "/index/name/random", {});
-       return nt(rt) ? rt : "err" in rt ? Ut(rt.err) : (tt.setPlayerName(rt.name), {
-         outcome: "changed",
-         name: rt.name
-       })
-     }
-     async function it(tt, rt) {
-       const Bt = await xt(tt, "/index/name/update", {
-         name: rt
-       });
-       return nt(Bt) ? Bt : "err" in Bt ? Ut(Bt.err) : Bt.nameExists ? {
-         outcome: "taken"
-       } : (tt.setPlayerName(rt), {
-         outcome: "changed",
-         name: rt
-       })
- ... (10 more removed lines; see GitHub link above)
+       const fZ = await (0, pZ.loadPageShaderPackCompiler)();
+       if (null === fZ) return {
+         kind: "failed",
+         reason: "compiler"
+       };
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16414-L16677` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L37-L39) · [Before (L16414-L16677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16414-L16677)

```diff
-       if ("taken" !== Bt.outcome) return Bt;
-       for (const kt of ft) {
-         const Bt = Wt(rt, kt),
-           St = await it(tt, Bt);
-         if ("taken" !== St.outcome) return St
-       }
-       return {
-         outcome: "taken"
-       }
-     }
-   },
-   39296: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => Lt,
-       f: () => Nt,
-       j: () => gt
- ... (248 more removed lines; see GitHub link above)
+       return "failed" === QZ.kind ? QZ : await (0, gZ.saveShaderPack)(QZ.stored, fZ) ? ((0, rZ.g)(), (0, NZ.noteShaderPackPresetV2Changed)(), QZ) : {
+         kind: "failed",
+         reason: "save"
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16680-L16875` → after: `L42-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L42-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L42-L58) · [Before (L16680-L16875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16680-L16875)

```diff
-   },
-   10212: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => St,
-       f: () => gt
-     });
-     const kt = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
- ... (180 more removed lines; see GitHub link above)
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
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16877-L16889` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L60-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L60-L64) · [Before (L16877-L16889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16877-L16889)

```diff
-         rt = BigInt(Math.floor(tt))
-       } else rt = tt;
-       const St = rt < 0n ? -rt : rt,
-         Nt = rt < 0n ? "-" : "",
-         gt = St.toString();
-       if (gt.length <= Bt) return `${Nt}${gt}`;
-       const Lt = 3 * Math.floor((gt.length - 1) / 3);
-       if (Lt < 3) return `${Nt}${gt}`;
-       if (Lt > 3 * kt.length) {
-         const tt = gt[0],
-           rt = gt.slice(1, 3).replace(/0+$/, "");
-         return `${Nt}${rt?`${tt}.${rt}`:tt}e${gt.length-1}`
-       }
+       }(ZZ);
+       if (null === QZ) return {
+         kind: "failed",
+         reason: "download"
+       };
```

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16891-L16900` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L66-L67) · [Before (L16891-L16900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16891-L16900)

```diff
-         threshold: Yt,
-         suffix: Dt
-       } = kt[kt.length - Lt / 3], dt = St / Yt, xt = Number(1000n * (St % Yt) / Yt), nt = Number(dt) + xt / 1e3;
-       let Ut;
-       return Ut = nt >= 100 ? Math.floor(nt).toString() : nt >= 10 ? nt.toFixed(1).replace(/\.0$/, "") : nt.toFixed(2).replace(/\.?0+$/, ""), `${Nt}${Ut}${Dt}`
-     }
-     const Nt = kt.map((tt => {
-       let {
-         threshold: rt,
-         suffix: Bt
+         apiVersion: pZ,
+         keepCircleShadows: rZ
```

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16903-L16904` → after: `L91-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L91-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L91-L95) · [Before (L16903-L16904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16903-L16904)

```diff
-         threshold: Number(rt),
-         suffix: Bt
+         kind: "loaded",
+         stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
+           packId: ZZ.packId,
+           sourceHash: ZZ.sourceHash
+         })
```

#### 13. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16939` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L99) · [Before (L16939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16939)

```diff
-   9982: (tt, rt, Bt) => {
+   10859: (ZZ, fZ, QZ) => {
```

#### 14. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16941-L16945` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L101-L102) · [Before (L16941-L16945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16941-L16945)

```diff
-       c: () => Wt,
-       d: () => ft,
-       g: () => Mt,
-       i: () => xt,
-       m: () => nt
+       e: () => pZ,
+       shaderPackTextures: () => yZ
```

#### 15. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16947-L16972` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L104-L106) · [Before (L16947-L16972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16947-L16972)

```diff
-     var kt = Bt(9985),
-       St = Bt(9991),
-       Nt = Bt(9987),
-       gt = Bt(147);
-     const Lt = new Set(["Air", "Unloaded", "temp"]),
-       Yt = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       Dt = new Set(kt.h);
- 
-     function dt(tt) {
-       var rt;
-       return !Lt.has(tt) && !Yt.test(tt) && (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.name) === tt
-     }
- 
-     function xt(tt) {
-       return Dt.has(tt)
-     }
- ... (10 more removed lines; see GitHub link above)
+     var aZ = QZ(8604);
+     let sZ = null,
+       GZ = null;
```

#### 16. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16975` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L109-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L109-L116) · [Before (L16975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16975)

```diff
-       return null === it && (St.d.finish(), it = Object.keys(St.f).filter(dt).sort(((tt, rt) => Number(void 0 === St.f[tt].type) - Number(void 0 === St.f[rt].type)))), it
+       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: fZ,
+           textureNameToIndex: QZ,
+           textureAnimationData: GZ
+         } = ZZ;
+         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+       })), GZ
```

#### 17. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16978-L16980` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L119-L121) · [Before (L16978-L16980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16978-L16980)

```diff
-     function ft(tt) {
-       var rt, Bt;
-       return ("GrayscaleArmour" === (null === (rt = (0, gt.c)(St.f, tt)) || void 0 === rt ? void 0 : rt.type) || Object.hasOwn(Nt.e, tt)) && null !== (Bt = (0, Nt.g)(tt)) && void 0 !== Bt ? Bt : null
+     function yZ() {
+       if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return sZ
```

#### 18. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16983` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L124) · [Before (L16983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16983)

```diff
-   39348: (tt, rt, Bt) => {
+   10875: (ZZ, fZ, QZ) => {
```

#### 19. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16986-L16988` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L128) · [Before (L16986-L16988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16986-L16988)

```diff
-       f: () => gt,
-       i: () => Dt,
-       l: () => Yt
+       i: () => IZ
```

#### 20. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16990-L17065` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L130-L136) · [Before (L16990-L17065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L16990-L17065)

```diff
-     var kt = Bt(155);
-     const St = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       Nt = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (60 more removed lines; see GitHub link above)
+     var aZ = QZ(6268),
+       sZ = QZ(10884),
+       GZ = QZ(10893),
+       pZ = QZ(10859),
+       yZ = QZ(781);
+     const rZ = 100,
+       NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 21. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17069-L17070` → after: `L140-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L140-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L140-L149) · [Before (L17069-L17070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17069-L17070)

```diff
-       return null !== (rt = Nt[tt]) && void 0 !== rt ? rt : {
-         translationKey: ""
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

#### 22. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17126-L17127` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L153-L155) · [Before (L17126-L17127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17126-L17127)

```diff
-     function Yt(tt) {
-       return St.includes(tt)
+     function IZ(ZZ, fZ, QZ) {
+       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
+       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
```

#### 23. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17129-L17132` → after: `L157-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L157-L202) · [Before (L17129-L17132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17129-L17132)

```diff
- 
-     function Dt(tt) {
-       var rt;
-       return !0 === (null === tt || void 0 === tt || null === (rt = tt.customAttributes) || void 0 === rt ? void 0 : rt.cannotEnchant)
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
+         }
+       }(GZ);
+       if (!pZ) return null;
+ ... (30 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17134-L17143` → after: `L204-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L204-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L204-L215) · [Before (L17134-L17143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17134-L17143)

```diff
- 
-     function dt(tt) {
-       const rt = Math.sin(tt / 80),
-         Bt = tt => {
-           if (tt <= 0) return 0;
-           if (tt > 1) return 1;
-           let rt = 0;
-           const Bt = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let kt = 0; kt < Bt.length; kt++) {
-             rt += (kt % 2 === 0 ? 1 : -1) * Bt[kt] * Math.pow(tt, 2 + kt) / (2 + kt)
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

#### 25. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17145-L17162` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L217-L218) · [Before (L17145-L17162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17145-L17162)

```diff
-           return 72 * rt
-         },
-         kt = .3 - .78 * rt,
-         St = .5 - .78 * rt,
-         Nt = .6 - .7 * rt,
-         gt = .8 - .6 * rt;
-       let Lt = Bt(kt),
-         Yt = Bt(St) - Lt,
-         Dt = Bt(Nt) - Yt - Lt,
-         dt = Bt(gt) - Dt - Yt - Lt;
-       kt < .041 && (Yt /= 1 - Lt, Dt /= 1 - Lt, dt /= 1 - Lt, Lt = 0), St < .041 && (Lt /= 1 - Yt, Dt /= 1 - Yt, dt /= 1 - Yt, Yt = 0), Nt < .041 && (Lt /= 1 - Dt, Yt /= 1 - Dt, dt /= 1 - Dt, Dt = 0), gt < .041 && (Lt /= 1 - dt, Yt /= 1 - dt, Dt /= 1 - dt, dt = 0);
-       return {
-         commonProb: Lt,
-         uncommonProb: Yt,
-         rareProb: Dt,
-         epicProb: dt,
- ... (2 more removed lines; see GitHub link above)
+         };
+       return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
```

#### 26. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17165-L17169` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L221) · [Before (L17165-L17169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17165-L17169)

```diff
-     function xt(tt, rt) {
-       const {
-         min: Bt,
-         max: St
-       } = Lt[tt][rt], Nt = kt.c.sampleUniformIntDistribution(Bt, St, "includeMax");
+     function vZ(ZZ, fZ, QZ) {
```

#### 27. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17171-L17172` → after: `L223-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L223-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L223-L228) · [Before (L17171-L17172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17171-L17172)

```diff
-         ...dt(Nt),
-         level: Nt
+         headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
+         ok: 0 === fZ.length,
+         errors: fZ.slice(0, rZ),
+         moreErrors: Math.max(0, fZ.length - rZ),
+         offInStrict: QZ.offInStrict,
+         warnings: QZ.warnings
```

#### 28. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17176-L17238` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L232) · [Before (L17176-L17238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17176-L17238)

```diff
-   9985: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       e: () => kt,
-       h: () => St
-     });
-     const kt = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       St = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   10115: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       c: () => St,
-       e: () => Nt
-     });
-     var kt = Bt(10033);
-     const St = "Air",
-       Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
- ... (47 more removed lines; see GitHub link above)
+   8604: (ZZ, fZ, QZ) => {
```

#### 29. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17247-L17249` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L239-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L239-L243) · [Before (L17247-L17249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17247-L17249)

```diff
-       o: () => Dt,
-       p: () => dt,
-       q: () => nt
+       q: () => sZ,
+       s: () => GZ,
+       v: () => NZ,
+       y: () => gZ,
+       z: () => CZ
```

#### 30. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17268` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L262) · [Before (L17268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17268)

```diff
-         if ("string" !== typeof kt) return `${Bt} isn't text.`;
+         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
```

#### 31. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17277` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L271) · [Before (L17277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17277)

```diff
-           if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
+           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
```

#### 32. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17285` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L279) · [Before (L17285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17285)

```diff
-             if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
+             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
```

#### 33. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17288` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L282) · [Before (L17288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17288)

```diff
-           return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
+           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
```

#### 34. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17313-L17316` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L307-L310) · [Before (L17313-L17316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17313-L17316)

```diff
-       if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
-       if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
-       if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
-       return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
+       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
+       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
+       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
+       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
```

#### 35. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17349` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/163.js#L343) · [Before (L17349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/163.js#L17349)

```diff
-           return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
+           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 167, 204];
+ export const ids = [164, 166, 205, 206, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   8330: (tt, rt, Bt) => {
+   8598: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L6-L8)

```diff
-       b: () => kt.g,
-       f: () => St,
-       i: () => kt.l
+       e: () => aZ.h,
+       h: () => sZ,
+       k: () => aZ.q
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L10)

```diff
-     var kt = Bt(8334);
+     var aZ = QZ(8604);
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L16-L19` → after: `L16-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L16-L34) · [Before (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L16-L19)

```diff
-   43911: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       d: () => Ut,
-       installListedShaderPack: () => nt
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
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L21-L31` → after: `L36-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L36-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L36-L130) · [Before (L21-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L21-L31)

```diff
-     var kt = Bt(8179),
-       St = Bt(8334),
-       Nt = Bt(1465),
-       gt = Bt(10617),
-       Lt = Bt(8330),
-       Yt = Bt(6014),
-       Dt = Bt(6027),
-       dt = Bt(10652),
-       xt = Bt(10647);
-     async function nt(tt) {
-       const rt = await (0, gt.loadPageShaderPackCompiler)();
+     var aZ = QZ(8604),
+       sZ = QZ(8598),
+       GZ = QZ(34),
+       pZ = QZ(6268),
+       yZ = QZ(1093),
+       rZ = QZ(6233),
+       NZ = QZ(10897),
+       gZ = QZ(10859);
+     const IZ = "shaderPackOwn";
+     let CZ = null;
+ 
+     function KZ(ZZ, fZ, QZ) {
+       return {
+         manifest: ZZ.manifest,
+         files: (0, aZ.y)(ZZ.files),
+         validation: fZ,
+ ... (79 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L33-L34` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L132-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L132-L133) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L33-L34)

```diff
-         kind: "failed",
-         reason: "compiler"
+         kind: "none",
+         reason: "nothingStored"
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L36-L60` → after: `L135-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L135-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L135-L145) · [Before (L36-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L36-L60)

```diff
-       const Bt = await Ut(tt, rt);
-       return "failed" === Bt.kind ? Bt : await (0, dt.saveShaderPack)(Bt.stored, rt) ? ((0, Yt.d)(), (0, Dt.noteShaderPackPresetV2Changed)(), Bt) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function Ut(tt, rt) {
-       const Bt = await async function(tt) {
-         let {
-           packId: rt,
-           sourceHash: Bt
-         } = tt;
-         try {
-           const tt = await fetch(`${Nt.clientSideServerUrls.s3Url}/${(0,kt.R)(rt,Bt)}`, {
-             headers: {
-               Accept: "application/json"
- ... (9 more removed lines; see GitHub link above)
+       if ((0, pZ.j)(ZZ)) return {
+         kind: "active"
+       };
+       if (MZ(ZZ)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (QZ = ZZ.validation) || void 0 === QZ ? void 0 : QZ.ok) && (ZZ.validation.failedInGame || !ZZ.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L62-L63` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L147-L148) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L62-L63)

```diff
-         kind: "failed",
-         reason: "download"
+         kind: "none",
+         reason: "noCompiler"
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L65-L96` → after: `L150-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L150-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L150-L189) · [Before (L65-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L65-L96)

```diff
-       const {
-         apiVersion: gt,
-         keepCircleShadows: Yt
-       } = Bt;
-       if (!(0, Lt.i)(gt)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const Dt = (0, St.o)(Bt.files);
-       if ("string" === typeof Dt) return console.error(`A listed shader pack breaks the pack rules: ${Dt}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const nt = await (0, xt.i)(rt, Dt);
-       if (!1 === (null === nt || void 0 === nt ? void 0 : nt.ok)) return {
-         kind: "failed",
- ... (16 more removed lines; see GitHub link above)
+       const aZ = dZ(ZZ, fZ);
+       return !aZ && ZZ.validation.ok ? {
+         kind: "active"
+       } : void 0 !== ZZ.preset ? {
+         kind: "none",
+         reason: "presetOff"
+       } : {
+         kind: "blocked",
+         messageKey: aZ ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
+       }
+     }
+ 
+     function MZ(ZZ) {
+       return !(0, sZ.k)(ZZ.manifest.apiVersion)
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L99` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L192) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L99)

```diff
-   10638: (tt, rt, Bt) => {
+   10897: (ZZ, fZ, QZ) => {
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L104` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L210) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L104)

```diff
-     var kt = Bt(8334);
+     var aZ = QZ(8604);
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L109` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L215) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L109)

```diff
-       return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
+       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L115` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L221) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L115)

```diff
-         return St ??= (0, kt.h)(Bt, Nt, rt), St
+         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L124-L232` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L230) · [Before (L124-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L124-L232)

```diff
-   10647: (tt, rt, Bt) => {
-     Bt.d(rt, {
-       b: () => dt,
-       f: () => Ut,
-       i: () => xt
-     });
-     var kt = Bt(6035),
-       St = Bt(10649),
-       Nt = Bt(10652),
-       gt = Bt(10638),
-       Lt = Bt(814);
-     const Yt = 100,
-       Dt = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function dt(tt) {
-       var rt;
- ... (93 more removed lines; see GitHub link above)
+   8604: (ZZ, fZ, QZ) => {
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L241-L243` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L237-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L237-L241) · [Before (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L241-L243)

```diff
-       o: () => Dt,
-       p: () => dt,
-       q: () => nt
+       q: () => sZ,
+       s: () => GZ,
+       v: () => NZ,
+       y: () => gZ,
+       z: () => CZ
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L262` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L260) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L262)

```diff
-         if ("string" !== typeof kt) return `${Bt} isn't text.`;
+         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L271` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L269) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L271)

```diff
-           if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
+           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L279` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L277) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L279)

```diff
-             if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
+             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L282` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L280) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L282)

```diff
-           return nt(tt) > gt ? `The pack's .wgsl files are over ${gt/1024} KB in total.` : null
+           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L307-L310` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L305-L308) · [Before (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L307-L310)

```diff
-       if (!tt.toLowerCase().endsWith(".wgsl")) return `${tt} isn't a .wgsl file.`;
-       if (tt.length > Yt) return `A file path is over ${Yt} characters.`;
-       if (tt.includes("\\") || /[\u0000-\u001f]/.test(tt)) return `${tt} isn't a valid file path.`;
-       return tt.split("/").some((tt => "" === tt || "." === tt || ".." === tt)) ? `${tt} isn't a valid file path.` : null
+       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
+       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
+       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
+       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
```

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L343` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/164.js#L341) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/164.js#L343)

```diff
-           return (rt[Bt]?.numAnimStates ?? 0) > 1 && !Lt.has(kt) ? kt : tt
+           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (bh5xp.f7492d1c → vulf6.a745cd61)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 167, 204, 205, 209];
+ export const ids = [165, 166, 205];
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   8330: (tt, rt, Bt) => {
+   8598: (ZZ, fZ, QZ) => {
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L6-L10) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L6-L10)

```diff
-       b: () => kt.g,
-       f: () => St,
-       i: () => kt.l
-     });
-     var kt = Bt(8334);
+       e: () => aZ.h,
+       h: () => sZ,
+       k: () => aZ.q
+     });
+     var aZ = QZ(8604);
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L16) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L16)

```diff
-   10652: (tt, rt, Bt) => {
+   42725: (ZZ, fZ, QZ) => {
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L18-L86` → after: `L18-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L18-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L18-L70) · [Before (L18-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L18-L86)

```diff
-       forgetOwnShaderPack: () => Qt,
-       forgetShaderPackActiveHint: () => st,
-       isOtherApiVersion: () => mt,
-       isShaderPackActive: () => ct,
-       loadOwnShaderPack: () => Xt,
-       pageShaderPackValidationVersion: () => yt,
-       reconcileStoredShaderPackHint: () => pt,
-       removeShaderPack: () => jt,
-       removeShaderPackIf: () => Pt,
-       replaceShaderPack: () => wt,
-       restoreOwnShaderPack: () => Zt,
-       saveShaderPack: () => ft,
-       shaderPackNeedsCheck: () => Ft,
-       storedPackOutcome: () => bt,
-       storedShaderPackFiles: () => Mt,
-       switchShaderPack: () => Kt,
- ... (53 more removed lines; see GitHub link above)
+       ShaderPackPage: () => KZ,
+       harnessShaderPackMode: () => zZ,
+       setHarnessUrlShaderPack: () => qZ,
+       shaderPackPage: () => uZ
+     });
+     var aZ = QZ(116),
+       sZ = (QZ(6246), QZ(6268)),
+       GZ = QZ(6251),
+       pZ = (QZ(8598), QZ(6240)),
+       yZ = QZ(1093),
+       rZ = QZ(10897),
+       NZ = QZ(6233),
+       gZ = QZ(6261);
+     QZ(10859);
+     const IZ = {
+         status: "active",
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L88-L90` → after: `L72-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L72-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L72-L129) · [Before (L88-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L88-L90)

```diff
-         const Bt = null !== (rt = await Nt.e.getItem(xt)) && void 0 !== rt ? rt : null;
-         return null !== Bt && await ht(Bt, tt) ? (await Nt.e.removeItem(xt), Bt) : null
-       }))
+         return "none" === (null === (ZZ = this.resolved) || void 0 === ZZ ? void 0 : ZZ.status)
+       }
+       presetLabel(ZZ) {
+         var fZ, QZ;
+         return ZZ && "active" === (null === (fZ = this.resolved) || void 0 === fZ ? void 0 : fZ.status) ? null !== (QZ = this.resolved.pack.preset) && void 0 !== QZ ? QZ : "custom" : "none"
+       }
+       block(ZZ) {
+         this.resolved = {
+           status: "blocked",
+           messageKey: ZZ,
+           variants: null
+         }, this.pagePack = Promise.resolve(this.resolved)
+       }
+       loadOnce() {
+         if (null === this.pagePack) {
+           const ZZ = this.read().catch((ZZ => (console.error("Failed to load the shader pack", ZZ), CZ))).then((fZ => (this.pagePack === ZZ && (this.resolved = fZ), fZ)));
+ ... (42 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L93-L95` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L132-L142) · [Before (L93-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L93-L95)

```diff
-       var tt;
-       return null !== (tt = await Nt.e.getItem(xt)) && void 0 !== tt ? tt : null
-     }
+       if (!(0, pZ.i)(aZ.featureFlags.settings.canUseShaderPacks)) return null;
+       try {
+         const ZZ = await (0, rZ.c)(!0);
+         return ZZ || (0, yZ.h)("none"), await (0, gZ.startShaderPackPresetV2)(ZZ), ZZ
+       } catch (ZZ) {
+         return console.error("Failed to read the stored shader pack", ZZ), (0, yZ.h)(null), null
+       }
+     }
+     const uZ = new KZ;
+ 
+     function qZ(ZZ, fZ) {}
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L98-L189` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L145) · [Before (L98-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L98-L189)

```diff
-       return Wt((async () => {
-         await Nt.e.removeItem(xt)
-       }))
-     }
- 
-     function wt(tt, rt, Bt) {
-       return Wt((async () => JSON.stringify(await (0, Dt.g)()) === JSON.stringify(tt) && (null === rt ? (await Ot(), !0) : ht(rt, Bt))))
-     }
-     async function ht(tt, rt) {
-       const Bt = await Nt.e.setItem(Dt.c, tt);
-       return Bt && Ct(tt, rt), Bt
-     }
-     async function Ot() {
-       await Nt.e.removeItem(Dt.c), (0, Lt.f)(null)
-     }
- 
- ... (76 more removed lines; see GitHub link above)
+       return null
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L192` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L148) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L192)

```diff
-   10657: (tt, rt, Bt) => {
+   10897: (ZZ, fZ, QZ) => {
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L194-L197` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L150-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L150-L153) · [Before (L194-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L194-L197)

```diff
-       c: () => St,
-       g: () => Nt
-     });
-     var kt = Bt(31);
+       b: () => sZ,
+       c: () => GZ
+     });
+     var aZ = QZ(34);
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L202` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L158) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L202)

```diff
-       return null !== (tt = await kt.e.getItem(St, rt)) && void 0 !== tt ? tt : null
+       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L205` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L161) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L205)

```diff
-   10638: (tt, rt, Bt) => {
+   10859: (ZZ, fZ, QZ) => {
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L207` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L163) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L207)

```diff
-       b: () => gt,
+       e: () => pZ,
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L210` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L166) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L210)

```diff
-     var kt = Bt(8334);
+     var aZ = QZ(8604);
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L215` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L171) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L215)

```diff
-       return Nt ??= Promise.all([Bt.e(101), Bt.e(178)]).then((() => Bt(43893))).then((tt => {
+       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L221` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L177) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L221)

```diff
-         return St ??= (0, kt.h)(Bt, Nt, rt), St
+         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L230` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L186) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L230)

```diff
-   8334: (tt, rt, Bt) => {
+   8604: (ZZ, fZ, QZ) => {
```

#### 18. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L239-L241` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L193-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L193-L197) · [Before (L239-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L239-L241)

```diff
-       o: () => Dt,
-       p: () => dt,
-       q: () => nt
+       q: () => sZ,
+       s: () => GZ,
+       v: () => NZ,
+       y: () => gZ,
+       z: () => CZ
```

#### 19. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L260` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L216) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L260)

```diff
-         if ("string" !== typeof kt) return `${Bt} isn't text.`;
+         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
```

#### 20. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L269` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L225) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L269)

```diff
-           if (tt.length > Lt) return `The pack has more than ${Lt} .wgsl files.`;
+           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
```

#### 21. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L277` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/de336d8f3142ffa5da7f5811c6d0d11998aa7e62...build/bloxd.io/vulf6.a745cd61#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vulf6.a745cd61/bundles/bloxd.io/chunks/js/165.js#L233) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/de336d8f3142ffa5da7f5811c6d0d11998aa7e62/bundles/bloxd.io/chunks/js/165.js#L277)

```diff
-             if (rt.has(Bt)) return `The pack has two files at ${Bt}.`;
+             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
```
