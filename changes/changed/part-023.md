# Changed — Bundle Modifications Report (Part 023 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `23 / 91` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L497-L591` → after: `L1344-L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1344-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1344-L1350) · [Before (L497-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L497-L591)

```diff
-       }), [uE, pE]);
-       (0, PE.useEffect)((() => {
-         cE()
-       }), [cE]);
-       const ME = (EE, mE) => {
-         CE || (IE(!0), wE.b.setFeaturedGame(uE, EE, mE).then((() => {
-           pE.current && cE()
-         })).catch((EE => {
-           console.error("Failed to set featured game", EE), pE.current && qE("Failed to update the featured slot")
-         })).finally((() => {
-           pE.current && IE(!1)
-         })))
-       };
-       return (0, gE.jsxs)("div", {
-         className: "FeaturedGamesPopupBody",
-         children: [(0, gE.jsx)(Mm.b, {
- ... (79 more removed lines; see GitHub link above)
+       }(kk), ("lr" === Gk || "rl" === Gk) && (function(kk) {
+         kk.nodes().forEach((mk => ym(kk.node(mk)))), kk.edges().forEach((mk => {
+           var Gk;
+           let Qk = kk.edge(mk);
+           null == (Gk = Qk.points) || Gk.forEach(ym), Object.hasOwn(Qk, "x") && ym(Qk)
+         }))
+       }(kk), Vm(kk))
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L599-L621` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1354) · [Before (L599-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L599-L621)

```diff
-       let {
-         customLobbies: mE,
-         favouriteLobbies: XE,
-         toggleLikeLobby: uE,
-         showReport: OE
-       } = EE;
-       const [pE, lE] = (0, PE.useState)(Jm);
-       return (0, PE.useEffect)((() => {
-         if (pE >= mE.length) return;
-         let EE = !0;
-         return (0, BE.f)().then((() => {
-           EE && lE(pE + Tm)
-         })), () => {
-           EE = !1
-         }
-       }), [pE, mE.length]), (0, gE.jsx)(gE.Fragment, {
- ... (7 more removed lines; see GitHub link above)
+       kk.nodes().forEach((mk => zm(kk.node(mk)))), kk.edges().forEach((mk => zm(kk.edge(mk))))
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L655-L673` → after: `L1357-L1359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1357-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1357-L1359) · [Before (L655-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L655-L673)

```diff
-     function gm(EE, mE) {
-       const XE = qm.g[EE.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, lE.e)(EE, "large"),
-         badges: [],
-         category: EE.gameCategory,
-         title: void 0 !== (null === XE || void 0 === XE ? void 0 : XE.title) ? mE(XE.title) : EE.name,
-         variationTitle: null,
-         description: void 0 !== (null === XE || void 0 === XE ? void 0 : XE.description) ? mE(XE.description) : EE.description,
-         ownerSocialPreviewWithoutLocation: "owner" in EE ? EE.owner : null,
-         ccu: EE.ccu,
-         favourites: EE.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in EE ? EE.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
- ... (3 more removed lines; see GitHub link above)
+     function zm(kk) {
+       let mk = kk.width;
+       kk.width = kk.height, kk.height = mk
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L677-L684` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1363) · [Before (L677-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L677-L684)

```diff
-       var mE, XE, uE;
-       return null !== (mE = null !== (XE = (0, Rm.l)() ? function(EE) {
-         for (const [mE, XE] of Object.entries(Bm)) {
-           const uE = [mE, ...XE.map((EE => (0, mm.xb)(mE, EE)))];
-           if (uE.includes(EE)) return uE
-         }
-         return null
-       }(EE) : null) && void 0 !== XE ? XE : null === (uE = qm.c[EE]) || void 0 === uE ? void 0 : uE.listedVariations) && void 0 !== mE ? mE : null
+       kk.y = -kk.y
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L688-L696` → after: `L1366-L1368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1366-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1366-L1368) · [Before (L688-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L688-L696)

```diff
-     function Nm() {
-       const {
-         gameNameWithVariation: EE
-       } = (0, VE.E)();
-       if ((0, PE.useEffect)(jm.t, []), EE && (0, tE.u)(EE)) return (0, gE.jsx)(Fm, {
-         urlId: EE
-       }, EE);
-       const mE = EE && (0, Em.k)(EE) ? EE : "firstParty";
-       return (0, gE.jsx)(Gm, {}, mE)
+     function ym(kk) {
+       let mk = kk.x;
+       kk.x = kk.y, kk.y = mk
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L700-L736` → after: `L1372-L1388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1372-L1388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1372-L1388) · [Before (L700-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L700-L736)

```diff
-       let {
-         urlId: mE
-       } = EE;
-       const {
-         t: XE
-       } = (0, qE.F)(), {
-         userContext: uE,
-         isUserContextUpdating: OE
-       } = (0, bE.d)(), pE = (0, PE.useMemo)((() => (0, nE.h)(mE)), [mE]);
-       (0, PE.useMemo)((() => {
-         if (null === pE) return;
-         const EE = GE.userContextManager.peekCurrentUserContext();
-         (null !== EE ? wE.b.getGame(EE, pE.schematicId) : GE.userContextManager.getCurrentUserContext().then((EE => wE.b.getGame(EE, pE.schematicId)))).catch((EE => {
-           null === (0, wE.g)(EE) && console.error(`Failed to get the custom game ${pE.schematicId}`, EE), (0, nE.g)(mE)
-         }))
-       }), [pE, mE]);
- ... (21 more removed lines; see GitHub link above)
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         Gk = {},
+         Qk = kk.nodes().filter((mk => !kk.children(mk).length)),
+         hk = Qk.map((mk => kk.node(mk).rank)),
+         ck = mm(yk(Math.max, hk) + 1).map((() => []));
+       return Qk.sort(((mk, Gk) => kk.node(mk).rank - kk.node(Gk).rank)).forEach((function Qk(hk) {
+         if (Gk[hk]) return;
+         Gk[hk] = !0;
+         let xk = kk.node(hk);
+         ck[xk.rank].push(hk);
+         let Hk = kk.successors(hk);
+         Hk && [...Hk].sort(((Gk, Qk) => function(Gk, Qk) {
+           let hk = kk.node(Gk),
+             ck = kk.node(Qk);
+           return cm(mk, hk, ck)
+         }(Gk, Qk))).forEach(Qk)
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L740` → after: `L1392-L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1392-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1392-L1394) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L740)

```diff
-       (0, YE.navigateToHomePage)(), (0, sm.g)(EE, mE)
+       let Gk = 0;
+       for (let Qk = 1; Qk < mk.length; ++Qk) Gk += rm(kk, mk[Qk - 1], mk[Qk]);
+       return Gk
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L743-L775` → after: `L1397-L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1397-L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1397-L1449) · [Before (L743-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L743-L775)

```diff
-     function Gm(EE) {
-       var mE, XE, UE, ME, sE, RE, BE, fE;
-       let {
-         gameNameWithVariation: KE,
-         knownCustomGame: xE = null
-       } = EE;
-       const {
-         t: GE
-       } = (0, qE.F)();
-       (0, Um.j)();
-       const vE = (0, Um.r)(),
-         {
-           userContext: nE,
-           isUserContextUpdating: rE
-         } = (0, bE.d)(),
-         tE = (0, hm.d)(),
- ... (17 more removed lines; see GitHub link above)
+     function rm(kk, mk, Gk) {
+       let Qk = function(kk, mk) {
+           return kk.reduce(((kk, Gk, Qk) => (kk[Gk] = mk[Qk], kk)), {})
+         }(Gk, Gk.map(((kk, mk) => mk))),
+         hk = mk.flatMap((mk => {
+           let Gk = kk.outEdges(mk);
+           return Gk ? Gk.map((mk => ({
+             pos: Qk[mk.w],
+             weight: kk.edge(mk).weight
+           }))).sort(((kk, mk) => kk.pos - mk.pos)) : []
+         })),
+         ck = 1;
+       for (; ck < Gk.length;) ck <<= 1;
+       let xk = 2 * ck - 1;
+       ck -= 1;
+       let Hk = new Array(xk).fill(0),
+ ... (37 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L777-L792` → after: `L1451-L1496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1451-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1451-L1496) · [Before (L777-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L777-L792)

```diff
-         }), [em]);
-       (0, PE.useEffect)((() => {
-         const EE = em.gameNameWithVariation;
-         Jm.gameNameWithVariation !== EE && EE !== (0, mm.Ab)(EE) && Cm((0, iE.A)(Jm.gameNameWithVariation), {
-           replace: !0
-         })
-       }), [Jm.gameNameWithVariation, em.gameNameWithVariation, Cm]);
-       const Tm = (0, Qm.o)({
-         kind: "play",
-         gameNameWithVariation: Jm.gameNameWithVariation,
-         lobbyName: null
-       });
-       var jm;
-       jm = em.gameNameWithVariation, (0, PE.useEffect)((() => {
-         if (!Sm.d.has(jm)) return im.e.setViewingGame(jm), () => {
-           im.e.setViewingGame(null)
+ 
+           function Qk(mk) {
+             return Gk => {
+               Gk.in.push(mk), 0 === --Gk.indegree && kk.push(Gk)
+             }
+           }
+           for (; kk.length;) {
+             let hk = kk.pop();
+             mk.push(hk), hk.in.reverse().forEach(Gk(hk)), hk.out.forEach(Qk(hk))
+           }
+           return mk.filter((kk => !kk.merged)).map((kk => Gm(kk, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(Gk).filter((kk => !kk.indegree)))
+     }
+ 
+     function kG(kk, mk, Gk, Qk, hk) {
+       let ck = {},
+ ... (30 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L794-L863` → after: `L1498-L1533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1498-L1533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1498-L1533) · [Before (L794-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L794-L863)

```diff
-       }), [jm]);
-       const [sm, Rm] = (0, PE.useState)(""), Bm = PE.useRef(null), [Nm, Fm] = (0, PE.useState)(), Gm = (0, Em.k)(Jm.gameNameWithVariation), Vm = (0, PE.useMemo)((() => Gm ? null : function(EE, mE, XE) {
-         var uE, OE;
-         const pE = qm.c[EE];
-         return (0, fm.H)(pE) ? null : {
-           listedVariations: Wm(EE),
-           backgroundImage: (0, lE.h)(EE, (0, lE.c)(pE)),
-           badges: (0, IE.filterBadges)(pE.badges),
-           category: pE.type,
-           title: XE(pE.title),
-           variationTitle: pE.variationTitle ? XE(pE.variationTitle) : null,
-           description: XE(pE.description),
-           ownerSocialPreviewWithoutLocation: null,
-           ccu: null !== mE ? null !== (uE = mE[EE]) && void 0 !== uE ? uE : 0 : null,
-           favourites: null,
-           isFavourite: null,
- ... (54 more removed lines; see GitHub link above)
+       }(Hk, xk, !!Jk));
+       for (let [gk, lk] of Object.entries(ck)) {
+         let kk = Zk.findIndex((kk => kk.vs[0] === gk));
+         Zk.splice(kk + 1, 0, lk)
+       }
+       Xk = mG(Mk, jk, Xk), Zk.forEach((kk => {
+         Xk += kk.vs.length, Mk.push(kk.vs), nk += kk.barycenter * kk.weight, ek += kk.weight, Xk = mG(Mk, jk, Xk)
+       }));
+       let Uk = {
+         vs: Mk.flat(1)
+       };
+       return ek && (Uk.barycenter = nk / ek, Uk.weight = ek), Uk
+     }
+ 
+     function mG(kk, mk, Gk) {
+       let Qk;
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L865-L893` → after: `L1535-L1551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1535-L1551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1535-L1551) · [Before (L865-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L865-L893)

```diff
-         return document.addEventListener("pointerdown", EE, !0), document.addEventListener("keydown", mE, !0), () => {
-           document.removeEventListener("pointerdown", EE, !0), document.removeEventListener("keydown", mE, !0)
-         }
-       }), []), (0, HE.e)("Enter", (EE => {
-         const mE = EE.target instanceof Element ? EE.target : null;
-         if (EE.defaultPrevented || null !== mE && void 0 !== mE && mE.closest("input, textarea, select")) return;
-         const XE = null === mE || void 0 === mE ? void 0 : mE.closest("a, button");
-         XE && XE !== MX.current || (EE.preventDefault(), zX())
-       })), (0, hE.d)(YE.navigateToHomePage);
-       const eX = XX.length > 0 || uX.length > 0,
-         AX = XX[0],
-         PX = Tm.asksLeader || !tm.useRejoinLastLobbyButton || 0 === XX.length,
-         oX = Gm && null === tm.ownerSocialPreviewWithoutLocation,
-         JX = nE.getPlayerName() === (null === Nm || void 0 === Nm || null === (mE = Nm.owner) || void 0 === mE ? void 0 : mE.name),
-         TX = nE.playerHasRank("developer") || nE.playerHasRank("admin") && JX ? (0, Xm.g)(Jm.gameNameWithVariation, !0) : null,
-         yX = null !== (XE = null === (UE = tm.badges.find((EE => "event" === EE.type))) || void 0 === UE ? void 0 : UE.event) && void 0 !== XE ? XE : null,
- ... (13 more removed lines; see GitHub link above)
+           {
+             let Qk = Gk.reduce(((mk, Gk) => {
+               let Qk = kk.edge(Gk),
+                 hk = kk.node(Gk.v);
+               return {
+                 sum: mk.sum + Qk.weight * hk.order,
+                 weight: mk.weight + Qk.weight
+               }
+             }), {
+               sum: 0,
+               weight: 0
+             });
+             return {
+               v: mk,
+               barycenter: Qk.sum / Qk.weight,
+               weight: Qk.weight
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L895-L914` → after: `L1553-L1634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1553-L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1553-L1634) · [Before (L895-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L895-L914)

```diff
-         }(sm, AX, !PX, GE),
-         hX = (0, gE.jsx)(cE.g, {
-           tooltipInner: (0, gE.jsx)("div", {
-             children: GE("homePage:quickPlayInfo")
-           }),
-           hoverOnly: !0,
-           children: (0, gE.jsx)(bX, {
-             className: "GameInformationButton",
-             padDefaultFocus: PX,
-             disabled: Tm.requested,
-             onClick: () => {
-               zX()
-             },
-             children: (0, gE.jsxs)("div", {
-               className: "GameInformationButtonInner",
-               children: [PX && !Tm.requested && (0, gE.jsxs)(gE.Fragment, {
- ... (4 more removed lines; see GitHub link above)
+         }))
+       }(kk, lk);
+       Pk.forEach((mk => {
+         if (kk.children(mk.v).length) {
+           let {
+             result: Qk
+           } = GG(kk, mk.v, Gk, Uk, gk);
+           Rk[mk.v] = Qk, Object.hasOwn(Qk, "barycenter") && function(kk, mk) {
+             void 0 !== kk.barycenter ? (kk.barycenter = (kk.barycenter * kk.weight + mk.barycenter * mk.weight) / (kk.weight + mk.weight), kk.weight += mk.weight) : (kk.barycenter = mk.barycenter, kk.weight = mk.weight)
+           }(mk, Qk)
+         }
+       }));
+       let Lk = sm(Pk, Gk);
+       ! function(kk, mk) {
+         kk.forEach((kk => {
+           kk.vs = kk.vs.flatMap((kk => mk[kk] ? mk[kk].vs : kk))
+ ... (66 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L917-L1393` → after: `L1640-L1641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1640-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1640-L1641) · [Before (L917-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L917-L1393)

```diff
-         });
-       (0, PE.useEffect)((() => {
-         if (!Gm || rE) return;
-         let EE = !0;
-         const mE = (0, Em.u)(Jm.gameNameWithVariation);
-         return wE.b.getGame(nE, mE).then((mE => {
-           EE && (mE.takenDown ? Zm({
-             ownGame: mE
-           }) : LX(mE))
-         })).catch((mE => {
-           const XE = null !== (0, wE.g)(mE);
-           XE || console.error("Failed to get Custom Game information", mE), EE && (XE ? Zm({
-             ownGame: null
-           }) : (0, YE.navigateToHomePage)())
-         })), wE.b.getFavouriteGames(nE).then((XE => {
-           EE && am((EE => ({
- ... (461 more removed lines; see GitHub link above)
+         }
+       })), ck
```

#### 27. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1397-L1430` → after: `L1645-L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1645-L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1645-L1660) · [Before (L1397-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1397-L1430)

```diff
-       let {
-         variation: mE,
-         isSelected: XE,
-         children: OE
-       } = EE;
-       const qE = qm.c[mE],
-         IE = (0, lE.h)(mE, (0, lE.l)(qE)),
-         cE = (0, pE.g)(IE),
-         LE = (0, UE.i)([(0, lE.g)(mE, (0, lE.c)(qE))]);
-       return (0, gE.jsxs)(uE.e, {
-         as: YE.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, iE.A)(mE),
-         replace: !0,
-         className: eE()("GameInformationVariation", DE.k, {
- ... (18 more removed lines; see GitHub link above)
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof mk.customOrder) return void mk.customOrder(kk, hG);
+       let Qk = Fk(kk),
+         hk = cG(kk, mm(1, Qk + 1), "inEdges"),
+         ck = cG(kk, mm(Qk - 1, -1, -1), "outEdges"),
+         xk = Fm(kk, Gk);
+       if (HG(kk, xk), mk.disableOptimalOrderHeuristic) return;
+       let Hk, Jk = Number.POSITIVE_INFINITY,
+         dk = mk.constraints || [];
+       for (let Zk = 0, jk = 0; jk < 4; ++Zk, ++jk) {
+         xG(Zk % 2 ? hk : ck, Zk % 4 >= 2, dk, Gk), xk = Vk(kk);
+         let mk = fm(kk, xk);
+         mk < Jk ? (jk = 0, Hk = Object.assign({}, xk), Jk = mk) : mk === Jk && (Hk = structuredClone(xk))
+       }
+       HG(kk, Hk)
```

#### 28. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1450-L1492` → after: `L1663-L1675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1663-L1675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1663-L1675) · [Before (L1450-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1450-L1492)

```diff
-     function eE(EE) {
-       let {
-         info: mE,
-         className: XE
-       } = EE;
-       const {
-         statusText: uE,
-         rowText: OE
-       } = (0, LE.e)();
-       return (0, ME.jsxs)("div", {
-         className: cE()("GameApprovalInfoDetails", XE),
-         children: [(0, ME.jsxs)("div", {
-           className: cE()("GameApprovalInfoSummary", mE.overallPassed ? "Passed" : "Failed"),
-           children: [(0, ME.jsx)(CE.d, {
-             name: mE.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, ME.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+     function cG(kk, mk, Gk) {
+       let Qk = new Map,
+         hk = (kk, mk) => {
+           Qk.has(kk) || Qk.set(kk, []), Qk.get(kk).push(mk)
+         };
+       for (let ck of kk.nodes()) {
+         let mk = kk.node(ck);
+         if ("number" == typeof mk.rank && hk(mk.rank, ck), "number" == typeof mk.minRank && "number" == typeof mk.maxRank)
+           for (let kk = mk.minRank; kk <= mk.maxRank; kk++) kk !== mk.rank && hk(kk, ck)
+       }
+       return mk.map((function(mk) {
+         return QG(kk, mk, Gk, Qk.get(mk) || [])
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1498-L1506` → after: `L1678-L1699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1678-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1678-L1699) · [Before (L1498-L1506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1498-L1506)

```diff
-     function JE(EE) {
-       PE.NotificationProvider.showCustomPopup({
-         body: () => (0, ME.jsx)(TE, {
-           ...EE
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+     function xG(kk, mk, Gk, Qk) {
+       let hk = !0,
+         ck = new tk;
+       kk.forEach((function(kk) {
+         Gk.forEach((kk => ck.setEdge(kk.left, kk.right)));
+         let xk = kk.graph().root,
+           {
+             result: Hk,
+             usedBias: Jk
+           } = GG(kk, xk, ck, Qk, hk);
+         mk && Jk && (hk = !hk), Hk.vs.forEach(((mk, Gk) => kk.node(mk).order = Gk)),
+           function(kk, mk, Gk) {
+             let Qk, hk = {};
+             Gk.forEach((Gk => {
+               let ck, xk, Hk = kk.parent(Gk);
+               for (; Hk;) {
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1509-L1600` → after: `L1702-L1703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1702-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1702-L1703) · [Before (L1509-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1509-L1600)

```diff
-     function TE(EE) {
-       let {
-         schematicId: mE,
-         canOverride: XE,
-         onApprovalChanged: IE
-       } = EE;
-       const {
-         t: cE
-       } = (0, AE.F)(), {
-         userContext: LE
-       } = (0, UE.d)(), PE = (0, lE.c)(), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(null), [HE, hE] = (0, uE.useState)(!1), jE = (0, uE.useCallback)((() => {
-         bE(null), pE.b.getGameApprovalInfo(LE, mE).then((EE => {
-           PE.current && TE(EE)
-         })).catch((EE => {
-           console.error("Failed to get game approval info", EE), PE.current && bE(cE("studio:approvalLoadFailed"))
-         }))
- ... (76 more removed lines; see GitHub link above)
+     function HG(kk, mk) {
+       Object.values(mk).forEach((mk => mk.forEach(((mk, Gk) => kk.node(mk).order = Gk))))
```

#### 31. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1619-L1639` → after: `L1706-L1749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1706-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1706-L1749) · [Before (L1619-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1619-L1639)

```diff
-     function lE() {
-       const {
-         t: EE,
-         selectedLanguage: mE
-       } = (0, OE.F)();
-       return {
-         statusText: mE => EE(pE[mE]),
-         rowText: XE => {
-           const pE = (EE, XE) => (0, uE.O)((0, OE.q)(mE.code, EE), 0, XE),
-             lE = (mE, XE) => null === XE ? mE : EE("studio:approvalWithMinDays", {
-               value: mE,
-               days: XE
-             });
-           switch (XE.kind) {
-             case "ownerAccountAge": {
-               const mE = XE.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
- ... (5 more removed lines; see GitHub link above)
+     function JG(kk, mk, Gk) {
+       if (mk > Gk) {
+         let kk = mk;
+         mk = Gk, Gk = kk
+       }
+       let Qk = kk[mk];
+       Qk || (kk[mk] = Qk = {}), Qk[Gk] = !0
+     }
+ 
+     function dG(kk, mk, Gk) {
+       if (mk > Gk) {
+         let kk = mk;
+         mk = Gk, Gk = kk
+       }
+       let Qk = kk[mk];
+       return void 0 !== Qk && Object.hasOwn(Qk, Gk)
+ ... (28 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1641-L1673` → after: `L1751-L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1751-L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1751-L1764) · [Before (L1641-L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1641-L1673)

```diff
-             }
-             case "sinceUnbannedOrUnmuted":
-               return {
-                 label: EE("studio:approvalSinceUnbannedLabel"), value: lE(pE("studio:approvalSinceUnbannedLabel", XE.sinceMs), XE.minDays)
-               };
-             case "reportHold": {
-               const {
-                 detail: mE
-               } = XE;
-               if (null === mE) return {
-                 label: EE("studio:approvalUnderInvestigation"),
-                 value: null
-               };
-               const uE = mE.weightedReporters.toFixed(1),
-                 OE = mE.threshold.toFixed(1),
-                 lE = EE("studio:approvalReportHoldLabel", {
- ... (17 more removed lines; see GitHub link above)
+             }(ck.nodesep, ck.edgesep, Qk);
+           return mk.forEach((mk => {
+             let Qk;
+             mk.forEach((mk => {
+               let ck = Gk[mk];
+               if (void 0 !== ck) {
+                 if (hk.setNode(ck), void 0 !== Qk) {
+                   let Hk = Gk[Qk];
+                   if (void 0 !== Hk) {
+                     let Gk = hk.edge(Hk, ck);
+                     hk.setEdge(Hk, ck, Math.max(xk(kk, mk, Qk), Gk || 0))
+                   }
+                 }
+                 Qk = mk
```

#### 33. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1675` → after: `L1766-L1779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1766-L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1766-L1779) · [Before (L1675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1675)

```diff
-             }
+             }))
+           })), hk
+         }(kk, mk, Gk, hk),
+         Hk = hk ? "borderLeft" : "borderRight";
+ 
+       function Jk(kk, mk) {
+         let Gk = xk.nodes().slice(),
+           Qk = {},
+           hk = Gk.pop();
+         for (; hk;) {
+           if (Qk[hk]) kk(hk);
+           else {
+             Qk[hk] = !0, Gk.push(hk);
+             for (let kk of mk(hk)) Gk.push(kk)
```

#### 34. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1681-L1682` → after: `L1813-L1967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1813-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1813-L1967) · [Before (L1681-L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1681-L1682)

```diff
-     function UE(EE) {
-       return null === EE.manualOverride && EE.rows.some((EE => "reportHold" === EE.kind && !EE.passed))
+     function jG(kk, mk) {
+       let Gk, Qk = Vk(kk),
+         hk = Object.assign(function(kk, mk) {
+           let Gk = {};
+           return mk.length && mk.reduce((function(mk, Qk) {
+             let hk = 0,
+               ck = 0,
+               xk = mk.length,
+               Hk = Qk[Qk.length - 1];
+             return Qk.forEach(((mk, Jk) => {
+               let dk = function(kk, mk) {
+                   if (kk.node(mk).dummy) {
+                     let Gk = kk.predecessors(mk);
+                     if (Gk) return Gk.find((mk => kk.node(mk).dummy))
+                   }
+                 }(kk, mk),
+ ... (139 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1704-L1735` → after: `L1970-L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1970-L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1970-L1977) · [Before (L1704-L1735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1704-L1735)

```diff
-     function AE(EE, mE) {
-       const XE = !0 === mE.debugResult.gameRefused,
-         pE = XE || mE.code === uE.o.REQUEST_TO_MATCHMAKING ? (0, LE.m)(mE.message) : null;
-       if (null !== pE) return yE(EE, EE((0, LE.p)(pE)), EE(LE.o[pE])), !0;
-       if (XE) return async function(EE) {
-         const {
-           gameNameWithVariation: mE,
-           lobbyName: XE,
-           shownLobbyName: uE
-         } = DE.gameBridge.latest("connectedGame"), OE = "classic" === mE && (0, UE.u)(XE) ? uE : await (0, qE.h)(EE, mE, XE);
-         return "" !== OE ? EE("general:cantJoinGame", {
-           game: OE
-         }) : EE("general:cantJoinThisGame")
-       }(EE).then((XE => {
-         yE(EE, XE, mE.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function MG(kk, mk, Gk) {
+       var Qk;
+       if (!Gk) return !1;
+       let hk = null == (Qk = mk.node(kk)) ? void 0 : Qk.edgeObj;
+       if (!hk || mk.node(kk).edgeLabel.reversed) return !1;
+       let ck = Gk.indexOf(null == hk ? void 0 : hk.v),
+         xk = Gk.indexOf(null == hk ? void 0 : hk.w);
+       return -1 !== ck && -1 !== xk && ck === (xk + 1) % Gk.length || ck === (xk - 1) % Gk.length
```

#### 36. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1739-L1741` → after: `L1981-L2001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1981-L2001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1981-L2001) · [Before (L1739-L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1739-L1741)

```diff
-       !0 !== (null === mE || void 0 === mE ? void 0 : mE.takenDown) ? yE(EE, EE("general:cantJoinThisGame"), OE.e.customGameTakenDown.text) : JE(EE, "lock", EE("studio:gameTakenDownTitle", {
-         game: mE.name
-       }), EE("studio:viewInStudio"), mE.schematicId)
+       (function(kk) {
+         let mk = Vk(kk),
+           Gk = kk.graph(),
+           Qk = Gk.ranksep,
+           hk = Gk.rankalign,
+           ck = 0;
+         mk.forEach((mk => {
+           let Gk = mk.reduce(((mk, Gk) => {
+             var Qk;
+             let hk = null != (Qk = kk.node(Gk).height) ? Qk : 0;
+             return mk > hk ? mk : hk
+           }), 0);
+           mk.forEach((mk => {
+             let Qk = kk.node(mk);
+             Qk.y = "top" === hk ? ck + Qk.height / 2 : "bottom" === hk ? ck + Gk - Qk.height / 2 : ck + Gk / 2
+           })), ck += Gk + Qk
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1744-L1753` → after: `L2005-L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2005-L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2005-L2006) · [Before (L1744-L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1744-L1753)

```diff
-     function oE() {
-       return (0, pE.u)(DE.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function JE(EE, mE, XE, uE, OE) {
-       !0 === await IE.NotificationProvider.showPromptPopup({
-         icon: mE,
-         title: XE,
-         confirmText: uE,
-         cancelText: EE("general:cancel")
-       }).getResult() && (0, ME.navigatePreserveSearch)((0, eE.r)((0, lE.d)(OE), "manage"))
+     function XG(kk) {
+       return gG(kk, rk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), kk
```

#### 38. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1755-L1759` → after: `L2008-L2014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2008-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2008-L2014) · [Before (L1755-L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1755-L1759)

```diff
-     async function TE(EE) {
-       try {
-         return await CE.b.getGame(await cE.userContextManager.getCurrentUserContext(), EE, !0)
-       } catch (mE) {
-         return (0, CE.c)(mE) || console.error(`Failed to get game ${EE}`, mE), null
+ 
+     function UG(kk, mk, Gk) {
+       let Qk = mk;
+       for (; void 0 !== Qk;) {
+         let mk = kk.parent(Qk);
+         if (mk === Gk) return Qk;
+         Qk = mk
```

#### 39. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1764-L1770` → after: `L2019-L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2019-L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2019-L2216) · [Before (L1764-L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1764-L1770)

```diff
-       IE.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: mE,
-         subtitle: XE,
-         confirmText: EE("general:ok"),
-         cancelText: ""
-       })
+       var Qk;
+       let hk = kk.nodes().filter((mk => kk.children(mk).length)),
+         ck = {};
+       hk.forEach((Qk => {
+         let hk = kk.node(Qk);
+         if (hk && hk.rankdir) {
+           let xk = new tk({
+             multigraph: !0,
+             compound: !0
+           });
+           xk.setGraph({
+             rankdir: hk.rankdir
+           });
+           let Hk = kk.children(Qk);
+           Hk.forEach((mk => {
+             let Gk = {
+ ... (182 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1786-L1787` → after: `L2219-L2494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2219-L2494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2219-L2494) · [Before (L1786-L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1786-L1787)

```diff
-     function pE(EE) {
-       return lE(EE) === uE.e.gameOrPluginOnPlayerAuthRejected.code
+     function lG(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       var hk, ck;
+       let xk = !1 !== (null == Gk ? void 0 : Gk.useDynamic),
+         Hk = xk && null != (hk = null == Qk ? void 0 : Qk.graph) ? hk : null,
+         Jk = xk && null != (ck = null == Qk ? void 0 : Qk.rawNodes) ? ck : null;
+       mk("    makeSpaceForEdgeLabels", (() => function(kk) {
+         let mk = kk.graph();
+         mk.ranksep /= 2, kk.edges().forEach((Gk => {
+           var Qk;
+           let hk = kk.edge(Gk);
+           hk.minlen *= 2, "c" !== (null != (Qk = hk.labelpos) ? Qk : "r").toLowerCase() && ("TB" === mk.rankdir || "BT" === mk.rankdir ? hk.width += hk.labeloffset : hk.height += hk.labeloffset)
+         }))
+       }(kk))), mk("    removeSelfEdges", (() => function(kk) {
+         kk.edges().forEach((mk => {
+           if (mk.v === mk.w) {
+ ... (260 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1790-L1791` → after: `L2497-L2506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2497-L2506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2497-L2506) · [Before (L1790-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1790-L1791)

```diff
-     function lE(EE) {
-       return "object" === typeof EE && null !== EE ? EE.code : void 0
+     function pG(kk, mk) {
+       kk.nodes().forEach((Gk => {
+         let Qk = kk.node(Gk),
+           hk = mk.node(Gk);
+         Qk && (Qk.x = hk.x, Qk.y = hk.y, Qk.order = hk.order, Qk.rank = hk.rank, mk.children(Gk).length && (Qk.width = hk.width, Qk.height = hk.height))
+       })), kk.edges().forEach((Gk => {
+         let Qk = kk.edge(Gk),
+           hk = mk.edge(Gk);
+         Qk.points = hk.points, Object.hasOwn(hk, "x") && (Qk.x = hk.x, Qk.y = hk.y)
+       })), kk.graph().width = mk.graph().width, kk.graph().height = mk.graph().height
```

#### 42. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1793` → after: `L2508-L2531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2508-L2531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2508-L2531) · [Before (L1793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1793)

```diff
-     const UE = new Set([uE.e.failedConnectionArgs.code, uE.e.failedConnectionArgs2.code, uE.e.failedConnectionArgs4.code, uE.e.failedConnectionArgs5.code]);
+     var qG = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
+       CG = {
+         ranksep: 50,
+         edgesep: 20,
+         nodesep: 50,
+         rankdir: "TB",
+         rankalign: "center"
+       },
+       oG = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
+       RG = ["width", "height", "rank"],
+       PG = {
+         width: 0,
+         height: 0
+       },
+       LG = ["minlen", "weight", "width", "height", "labeloffset"],
+       iG = {
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1796` → after: `L2534-L2549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2534-L2549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2534-L2549) · [Before (L1796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1796)

```diff
-       return "refused" === (null === EE || void 0 === EE ? void 0 : EE.at) && UE.has(EE.code)
+       let mk = new tk({
+           multigraph: !0,
+           compound: !0
+         }),
+         Gk = SG(kk.graph());
+       return mk.setGraph(Object.assign({}, CG, vG(Gk, qG), Gm(Gk, oG))), kk.nodes().forEach((Gk => {
+         let Qk = vG(SG(kk.node(Gk)), RG);
+         Object.keys(PG).forEach((kk => {
+           void 0 === Qk[kk] && (Qk[kk] = PG[kk])
+         })), mk.setNode(Gk, Qk);
+         let hk = kk.parent(Gk);
+         void 0 !== hk && mk.setParent(Gk, hk)
+       })), kk.edges().forEach((Gk => {
+         let Qk = SG(kk.edge(Gk));
+         mk.setEdge(Gk, Object.assign({}, iG, vG(Qk, LG), Gm(Qk, IG)))
+       })), mk
```

#### 44. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1800-L1801` → after: `L2552-L2553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2552-L2553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2552-L2553) · [Before (L1800-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1800-L1801)

```diff
-     function CE() {
-       return qE++, 1 === qE ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function vG(kk, mk) {
+       return Qm(Gm(kk, mk), Number)
```

#### 45. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1805-L1806` → after: `L2557-L2561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2557-L2561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2557-L2561) · [Before (L1805-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1805-L1806)

```diff
-       var mE;
-       return null !== (mE = Object.keys(OE.c).find((mE => OE.c[mE] === EE))) && void 0 !== mE ? mE : null
+       let mk = {};
+       return kk && Object.entries(kk).forEach((kk => {
+         let [Gk, Qk] = kk;
+         "string" == typeof Gk && (Gk = Gk.toLowerCase()), mk[Gk] = Qk
+       })), mk
```

#### 46. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1810-L1825` → after: `L2565-L2596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2565-L2596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L2565-L2596) · [Before (L1810-L1825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L1810-L1825)

```diff
-       return "notWhitelisted" === EE ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const LE = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   13100: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => OE,
-       d: () => uE
-     });
-     const uE = "skyblockSkills",
-       OE = "skills_test_gym"
+       let mk = Vk(kk),
+         Gk = new tk({
+           compound: !0,
+           multigraph: !0
+         }).setGraph({});
+       return kk.nodes().forEach((mk => {
+         Gk.setNode(mk, {
+           label: mk
+         }), Gk.setParent(mk, "layer" + kk.node(mk).rank)
+       })), kk.edges().forEach((kk => Gk.setEdge(kk.v, kk.w, {}, kk.name))), mk.forEach(((kk, mk) => {
+         let Qk = "layer" + mk;
+         Gk.setNode(Qk, {
+           rank: "same"
+         }), kk.reduce(((kk, mk) => (Gk.setEdge(kk, mk, {
+           style: "invis"
+         }), mk)))
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L37` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L4-L25) · [Before (L4-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L4-L37)

```diff
-   38548: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => DE,
-       h: () => eE,
-       i: () => CE,
-       m: () => UE,
-       p: () => IE,
-       q: () => ME,
-       t: () => lE,
-       x: () => LE
-     });
-     var uE = XE(2391);
-     let OE = !1;
-     const pE = [];
- 
-     function lE(EE) {
- ... (18 more removed lines; see GitHub link above)
+     9559: (kk, mk, Gk) => {
+       Gk.d(mk, {
+         B: () => uk,
+         c: () => Ek,
+         f: () => dk,
+         h: () => Mk,
+         j: () => Ik,
+         m: () => tk,
+         q: () => gk,
+         s: () => jk,
+         w: () => Jk,
+         z: () => Xk
+       });
+       var Qk = Gk(9522),
+         hk = Gk(9562);
+       const ck = {
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L39-L41` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L27-L28) · [Before (L39-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L39-L41)

```diff
-     function IE(EE) {
-       return qE.add(EE), () => {
-         qE.delete(EE)
+       function Hk(kk) {
+         return kk.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L43-L134` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L30-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L30-L44) · [Before (L43-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L43-L134)

```diff
-     }
-     let cE = null;
- 
-     function LE(EE) {
-       cE = EE
-     }
- 
-     function ME() {
-       null !== cE ? cE() : console.warn("Chat button tapped with no chat box mounted")
-     }
- 
-     function eE() {
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return OE || (0, uE.isTextEntry)(EE)
-     }
-   },
- ... (76 more removed lines; see GitHub link above)
+ 
+       function Jk(kk, mk) {
+         const Gk = [];
+         let Qk = 0,
+           hk = null,
+           ck = mk;
+         for (let xk = mk; xk < kk.length; xk++) {
+           const mk = kk[xk];
+           if (null !== hk) "\\" === mk ? xk++ : mk === hk && (hk = null);
+           else if ('"' === mk || "'" === mk || "`" === mk) hk = mk;
+           else if ("([{".includes(mk)) Qk++;
+           else if (")]}".includes(mk)) {
+             if (0 === Qk) return Gk.push(kk.slice(ck, xk).trim()), Gk;
+             Qk--
+           } else "," === mk && 0 === Qk && (Gk.push(kk.slice(ck, xk).trim()), ck = xk + 1)
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L137-L159` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L48-L53) · [Before (L137-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L137-L159)

```diff
-     }
- 
-     function OE(EE) {
-       return EE < 15 ? "<15" : EE < 30 ? "15-30" : EE < 50 ? "30-50" : "50+"
-     }
- 
-     function pE(EE) {
-       return Math.round(10 * EE) / 10
-     }
-   },
-   42403: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => OE
-     });
-     var uE = XE(1700);
- 
- ... (7 more removed lines; see GitHub link above)
+ 
+       function dk(kk, mk) {
+         var Gk, Qk, hk, ck;
+         const xk = null !== (Gk = null !== (Qk = null === (hk = /^\[\s*(.*?)\s*\]$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === hk ? void 0 : hk[1]) && void 0 !== Qk ? Qk : kk) && void 0 !== Gk ? Gk : "",
+           Hk = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(xk);
+         return null !== Hk ? Hk[2] : null !== (ck = mk.get(xk)) && void 0 !== ck ? ck : null
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L161-L165` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L55-L58) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L161-L165)

```diff
-       const mE = EE.reason;
-       if (mE instanceof Error) {
-         var XE;
-         const EE = `${mE.name}: ${mE.message}`;
-         return !(0, uE.q)(null !== (XE = mE.stack) && void 0 !== XE ? XE : "") && !(0, uE.k)(EE) && !(0, uE.n)(EE)
+ 
+       function Zk(kk) {
+         const mk = /\bapi\.\w+\s*\(/.exec(kk);
+         return null === mk ? null : Jk(kk, mk.index + mk[0].length)
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L167-L218` → after: `L60-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L60-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L60-L73) · [Before (L167-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L167-L218)

```diff
-       return "string" === typeof mE && !(0, uE.k)(mE)
-     }
-   },
-   42411: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => RE
-     });
-     var uE = XE(25),
-       OE = XE(2656),
-       pE = XE(41715),
-       lE = XE(33),
-       UE = XE(2200),
-       DE = XE(42420),
-       qE = XE(38548),
-       CE = XE(12572),
-       IE = XE(2288),
- ... (36 more removed lines; see GitHub link above)
+ 
+       function jk(kk, mk, Gk, Qk) {
+         var hk, ck;
+         const xk = null === (hk = Zk(mk)) || void 0 === hk ? void 0 : hk[0];
+         if (void 0 === kk || void 0 === xk) return !1;
+         if (kk.replace(/\s+/g, "") === xk.replace(/\s+/g, "")) return !0;
+         const Hk = null === (ck = Qk.callbacks.find((kk => {
+             let {
+               name: mk
+             } = kk;
+             return mk === Gk
+           }))) || void 0 === ck ? void 0 : ck.params,
+           Jk = (null !== Hk && void 0 !== Hk ? Hk : []).filter((kk => null !== kk && /player|id$|^p$/i.test(kk)));
+         return void 0 !== Hk && 1 === Jk.length
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L220-L221` → after: `L75-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L75-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L75-L127) · [Before (L220-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L220-L221)

```diff
-       onKey(EE) {
-         return zE(this.keyListeners, EE)
+ 
+       function Mk(kk, mk, Gk) {
+         let Zk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === kk || null === mk || null === Gk || void 0 === Gk || kk.length > Qk.s || /\breplace\b/i.test(mk)) return null;
+         const Mk = new Set(Gk.callbacks.map((kk => {
+             let {
+               name: mk
+             } = kk;
+             return mk
+           }))),
+           nk = [...mk.matchAll(hk.e)].map((kk => {
+             let [mk] = kk;
+             return mk
+           })).filter((kk => Mk.has(kk)));
+         if (1 !== new Set(nk).size) return null;
+         const ek = nk[0],
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L223-L226` → after: `L129-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L129-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L129-L151) · [Before (L223-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L223-L226)

```diff
-       onUnboundKey(EE) {
-         return this.onKey(((mE, XE, uE, OE, pE, lE) => {
-           XE && OE && !uE && EE(mE, lE)
-         }))
+       const nk = /^\s*api\.\w+\s*\(/,
+         ek = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function Xk(kk, mk, Gk) {
+         if (null === kk || kk.length > Qk.s) return null;
+         const hk = kk.split("\n"),
+           ck = [],
+           xk = [];
+         let Hk = "";
+         for (const Qk of hk) {
+           const kk = Uk(Qk) && !lk(Hk) ? Mk(Qk, mk, Gk) : null;
+           null !== kk && pk(Qk, kk, Gk) ? ck.push({
+             line: Qk.trim(),
+             done: kk
+           }) : xk.push(Qk), "" === Qk.trim() || /^\s*\/\//.test(Qk) || (Hk = Qk)
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L228-L229` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L153-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L153-L158) · [Before (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L228-L229)

```diff
-       onActions(EE) {
-         return zE(this.actionsListeners, EE)
+ 
+       function Uk(kk) {
+         const mk = nk.exec(kk);
+         if (null === mk) return !1;
+         const Gk = gk(kk, mk[0].length);
+         return null !== Gk && /^\s*;?\s*(?:\/\/.*)?$/.test(kk.slice(Gk + 1))
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L231-L232` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L160-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L160-L174) · [Before (L231-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L231-L232)

```diff
-       onPointerLock(EE) {
-         return zE(this.pointerLockListeners, EE)
+ 
+       function gk(kk, mk) {
+         let Gk = 0,
+           Qk = null;
+         for (let hk = mk; hk < kk.length; hk++) {
+           const mk = kk[hk];
+           if (null !== Qk) "\\" === mk ? hk++ : mk === Qk && (Qk = null);
+           else if ('"' === mk || "'" === mk || "`" === mk) Qk = mk;
+           else if ("([{".includes(mk)) Gk++;
+           else if (")]}".includes(mk)) {
+             if (0 === Gk) return hk;
+             Gk--
+           }
+         }
+         return null
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L234-L235` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L176-L179) · [Before (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L234-L235)

```diff
-       getActionBits() {
-         return this.actionBits
+ 
+       function lk(kk) {
+         const mk = kk.replace(/\/\/.*$/, "").trim();
+         return ek.test(mk) && !/[{;]$/.test(mk)
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L237-L238` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L181-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L181-L187) · [Before (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L237-L238)

```diff
-       isPointerLocked() {
-         return this.pointerLocked
+ 
+       function pk(kk, mk, Gk) {
+         var Qk, hk;
+         if (!xk.has(null !== (Qk = Yk(kk)) && void 0 !== Qk ? Qk : "") || null === mk.line) return !0;
+         const ck = Zk(kk),
+           Hk = Bk(null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.constants) && void 0 !== hk ? hk : []);
+         return null !== ck && qk(ck, mk.line, Hk)
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L240-L245` → after: `L189-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L189-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L189-L205) · [Before (L240-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L240-L245)

```diff
-       isHeld() {
-         if (0 !== this.actionBits) return !0;
-         const EE = this.source.now();
-         for (const [mE, XE] of this.pointersDown) {
-           if (EE - XE < JE.o) return !0;
-           this.pointersDown.delete(mE)
+ 
+       function qk(kk, mk, Gk) {
+         var Qk, hk;
+         let ck = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const xk = Zk(mk);
+         if (null === xk) return !1;
+         const Hk = null !== (Qk = Ck[null !== (hk = Yk(mk)) && void 0 !== hk ? hk : ""]) && void 0 !== Qk ? Qk : [],
+           Jk = kk => {
+             var mk;
+             return null !== (mk = dk(kk, Gk)) && void 0 !== mk ? mk : kk.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let Zk = 1; Zk < Math.max(kk.length, xk.length); Zk++) {
+           var jk, Mk;
+           const mk = null !== (jk = kk[Zk]) && void 0 !== jk ? jk : Hk[Zk],
+             Qk = null !== (Mk = xk[Zk]) && void 0 !== Mk ? Mk : Hk[Zk];
+           if (void 0 === mk || void 0 === Qk) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L247` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L207) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L247)

```diff
-         return !1
+         return !0
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L249-L281` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L209-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L209-L246) · [Before (L249-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L249-L281)

```diff
-       listen(EE, mE) {
-         this.doc = mE, this.typingTarget = mE.activeElement, this.typing = this.source.isTyping(mE.activeElement), this.pointerLocked = null !== mE.pointerLockElement;
-         const XE = {
-           capture: !0,
-           passive: !0
-         };
-         EE.addEventListener("keydown", (EE => {
-           this.updateTyping(jE(EE)), EE.isComposing || this.typing || this.keyDown(EE.code, EE.altKey || EE.ctrlKey || EE.metaKey)
-         }), XE), EE.addEventListener("keyup", (EE => {
-           this.typing || ("MetaLeft" === EE.code || "MetaRight" === EE.code ? this.releaseAll() : this.keyUp((0, oE.c)(EE.code)))
-         }), XE);
-         const uE = EE => {
-           if ("pointerdown" === EE.type ? this.pointersDown.set(EE.pointerId, this.source.now()) : "pointerup" === EE.type && this.pointersDown.delete(EE.pointerId), "mouse" === EE.pointerType && EE.isTrusted) {
-             const mE = ("pointerdown" === EE.type || 0 !== this.gameButtons) && this.source.isOnGame(jE(EE));
-             this.setMouseButtons(EE.buttons, EE.altKey || EE.ctrlKey || EE.metaKey, mE)
-           }
- ... (17 more removed lines; see GitHub link above)
+       const Ck = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         Rk = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         Pk = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         Lk = /`([^`\n]+)`/g,
+         ik = 1e3;
+ 
+       function Ik(kk, mk) {
+         if (null === mk || void 0 === mk || kk.length > ik || !kk.includes("api.")) return null;
+         const Gk = new Set([...kk.matchAll(hk.e)].map((kk => {
+           let [mk] = kk;
+           return mk
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L283-L294` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L248) · [Before (L283-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L283-L294)

```diff
-         }))
-       }
-       keyDown(EE, mE) {
-         const XE = (0, oE.c)(EE);
-         if (0 === this.held[XE]) {
-           const EE = this.source.now();
-           this.press(XE, mE, EE) && this.updateActionBits(EE)
-         }
-       }
-       keyUp(EE) {
-         const mE = this.source.now();
-         this.release(EE, mE) && this.updateActionBits(mE)
+         return null
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L296-L318` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L250-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L250-L278) · [Before (L296-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L296-L318)

```diff
-       setMouseButtons(EE, mE, XE) {
-         const uE = EE ^ this.mouseButtons;
-         if (0 === uE) return;
-         const OE = uE & EE;
-         this.gameButtons = this.gameButtons & ~OE & EE | (XE ? OE : 0), this.mouseButtons = EE, this.mouseShortcut = mE;
-         for (const [pE, lE] of HE) 0 !== (uE & pE) && (0 === (EE & pE) ? this.keyUp((0, oE.c)(lE)) : !this.typing && this.source.isInPlay() && this.keyDown(lE, mE))
-       }
-       reconcile() {
-         const EE = this.playStateChangedAtMs,
-           mE = this.typingTarget;
-         if (this.updateTyping(function(EE) {
-             return !1 === (null === EE || void 0 === EE ? void 0 : EE.isConnected)
-           }(mE) && null !== this.doc ? this.doc.activeElement : mE), this.playStateChangedAtMs = null, this.typing || !this.source.isInPlay()) return;
-         const XE = Math.max(EE, this.lastRecordMs);
-         for (let uE = 0; uE < this.held.length; uE++) {
-           const EE = this.held[uE] - 1;
- ... (7 more removed lines; see GitHub link above)
+       const Tk = 4,
+         vk = 2,
+         Sk = 50;
+ 
+       function uk(kk) {
+         var mk, Gk;
+         if (null === kk || void 0 === kk) return null;
+         const Qk = (null !== (mk = kk.calls) && void 0 !== mk ? mk : []).flatMap((kk => {
+             let {
+               name: mk,
+               strings: Gk,
+               where: Qk
+             } = kk;
+             return "onPlayerJoin" !== (0, hk.h)(Qk) || void 0 === Gk[0] ? [] : "giveItem" === mk ? [Gk[0]] : "applyEffect" === mk ? [`the ${Gk[0]} effect`] : []
+           })),
+           ck = (null !== (Gk = kk.messages) && void 0 !== Gk ? Gk : []).filter((kk => {
+ ... (13 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L320-L325` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L280-L283) · [Before (L320-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L320-L325)

```diff
-       releaseAll() {
-         this.pointersDown.clear();
-         const EE = this.source.now();
-         let mE = !1;
-         for (let XE = 0; this.heldCount > 0 && XE < this.held.length; XE++) mE = this.release(XE, EE) || mE;
-         this.mouseButtons = 0, this.gameButtons = 0, mE && this.updateActionBits(EE)
+ 
+       function Dk(kk) {
+         var mk;
+         return kk.length <= 1 ? null !== (mk = kk[0]) && void 0 !== mk ? mk : "" : `${kk.slice(0,-1).join(", ")} and ${kk[kk.length-1]}`
```

#### 19. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L327-L332` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L285-L288) · [Before (L327-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L327-L332)

```diff
-       press(EE, mE, XE) {
-         const uE = this.source.isInPlay(),
-           OE = uE ? this.getKeyTable() : null,
-           pE = null === OE || mE || 1 === OE.bound[EE],
-           lE = null !== OE && 0 !== OE.actionBits[EE];
-         return this.held[EE] = 1 + (pE ? 1 : 0) + (uE ? 2 : 0) + (lE ? 4 : 0), this.heldCount++, this.emit(EE, !0, pE, uE, lE, XE), lE
+       const ak = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function wk(kk) {
+         return new Set(kk.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((kk => "" === kk || ak.has(kk) ? [] : /^(?:minutes?|mins?)$/.test(kk) ? ["min"] : /^(?:seconds?|secs?)$/.test(kk) ? ["sec"] : [kk.length > 3 && kk … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L334-L337` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L290-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L290-L295) · [Before (L334-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L334-L337)

```diff
-       playStateChanged() {
-         null === this.playStateChangedAtMs && setTimeout((() => {
-           this.reconcile()
-         }), 0), this.playStateChangedAtMs = this.source.now()
+ 
+       function Ek(kk, mk) {
+         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const Qk = wk(kk),
+           hk = wk(mk);
+         return Qk.size >= 2 && Qk.size >= Gk * hk.size && [...Qk].every((kk => hk.has(kk)))
```

#### 21. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L339-L341` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L297-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L297-L300) · [Before (L339-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L339-L341)

```diff
-       release(EE, mE) {
-         const XE = this.held[EE];
-         return 0 !== XE && (this.held[EE] = 0, this.heldCount--, this.emit(EE, !1, 0 !== (XE - 1 & 1), 0 !== (XE - 1 & 2), 0 !== (XE - 1 & 4), mE), 0 !== (XE - 1 & 10))
+ 
+       function Yk(kk) {
+         var mk, Gk;
+         return void 0 === kk ? null : null !== (mk = null === (Gk = /\bapi\.(\w+)/.exec(kk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : null
```

#### 22. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L343-L350` → after: `L302-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L302-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L302-L320) · [Before (L343-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L343-L350)

```diff
-       updateActionBits(EE) {
-         let mE = 0;
-         if (this.heldCount > 0) {
-           const EE = this.getKeyTable().actionBits;
-           for (let XE = 0; XE < this.held.length; XE++) {
-             const uE = this.held[XE];
-             0 !== uE && 0 !== (uE - 1 & 10) && (mE |= EE[XE])
-           }
+       const Ok = .7,
+         Kk = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         bk = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function tk(kk, mk, Gk, xk, Zk) {
+         var jk, nk;
+         if (null === kk || null === mk || null === Zk || void 0 === Zk || kk.length > Qk.s) return null;
+         const ek = (null !== (jk = Zk.messages) && void 0 !== jk ? jk : []).filter((kk => !kk.text.includes("\u2026"))),
+           Xk = Bk(Zk.constants),
+           Uk = [];
+         for (const Qk of kk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const mk = Qk[1],
+             Gk = Object.hasOwn(ck, mk) ? ck[mk] : void 0,
+             hk = void 0 === Gk ? null : Jk(kk, Qk.index + Qk[0].length),
+             xk = null === hk || void 0 === Gk ? null : dk(hk[Gk], Xk);
+           null !== xk && Uk.push({
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L352-L354` → after: `L322-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L322-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L322-L331) · [Before (L352-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L352-L354)

```diff
-         if (mE !== this.actionBits) {
-           this.actionBits = mE, this.lastRecordMs = Math.max(this.lastRecordMs, EE);
-           for (const XE of this.actionsListeners) XE(mE, EE)
+         if (/\breplace\b/i.test(mk)) {
+           var gk, lk, pk;
+           const kk = null === (gk = /`([^`\n]+)`/.exec(mk)) || void 0 === gk || null === (lk = gk[1]) || void 0 === lk ? void 0 : lk.replace(/\s+/g, " ").trim(),
+             Gk = void 0 === kk ? void 0 : ek.find((mk => void 0 !== mk.line && mk.line.replace(/\s+/g, " ").trim() === kk));
+           return void 0 !== Gk && 1 === Uk.length && Yk(Gk.line) === Uk[0].name && Ek(Uk[0].text, Gk.text, Ok) && Hk(Uk[0].text) !== Hk(Gk.text) ? {
+             kind: "sameWords",
+             where: Gk.where,
+             line: null !== (pk = Gk.line) && void 0 !== pk ? pk : null,
+             text: Gk.text
+           } : null
```

#### 24. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L356-L370` → after: `L333-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L333-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L333-L348) · [Before (L356-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L356-L370)

```diff
-       }
-       getKeyTable() {
-         return this.keyTable ??= function(EE, mE) {
-           const XE = new Uint8Array(oE.b.length),
-             uE = new Uint16Array(oE.b.length);
-           XE[0] = 1;
-           for (const OE of yE) XE[(0, oE.c)(OE)] = 1;
-           for (const [OE, pE] of Object.entries(EE)) {
-             if (mE.has(OE)) continue;
-             const EE = bE[OE],
-               lE = void 0 === EE ? 0 : (0, oE.j)(EE);
-             for (const mE of pE) {
-               const EE = (0, oE.c)(mE);
-               XE[EE] = 1, 0 !== EE && (uE[EE] |= lE)
-             }
+         const qk = new Set(Zk.callbacks.map((kk => {
+             let {
+               name: mk
+             } = kk;
+             return mk
+           }))),
+           Ck = new Set([...mk.matchAll(hk.e)].map((kk => {
+             let [mk] = kk;
+             return mk
+           })).filter((kk => qk.has(kk))));
+         if (1 !== Ck.size) return null;
+         const Rk = [...Ck][0],
+           Pk = ek.filter((kk => (0, hk.h)(kk.where) === Rk));
+         for (const {
+             name: Qk,
+             text: hk
```

#### 25. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L372-L374` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L350-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L350-L357) · [Before (L372-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L372-L374)

```diff
-           return {
-             bound: XE,
-             actionBits: uE
+           of Uk) {
+           const kk = Pk.find((kk => Yk(kk.line) === Qk && Ek(hk, kk.text) && Hk(hk) !== Hk(kk.text)));
+           var Lk;
+           if (void 0 !== kk) return {
+             kind: "sameWords",
+             where: kk.where,
+             line: null !== (Lk = kk.line) && void 0 !== Lk ? Lk : null,
+             text: kk.text
```

#### 26. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L376` → after: `L359-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L359-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L359-L393) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L376)

```diff
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+         }
+         const ik = Pk.find((kk => void 0 !== kk.line && /\bapi\.sendMessage\b/.test(kk.line))),
+           Ik = Kk.test(`${null!==Gk&&void 0!==Gk?Gk:""}\n${xk}`);
+         var Tk;
+         if ("onPlayerJoin" === Rk && void 0 !== ik && Ik && Uk.some((kk => {
+             let {
+               name: mk
+             } = kk;
+             return "sendMessage" === mk
+           }))) return {
+           kind: "secondMessage",
+           where: ik.where,
+           line: null !== (Tk = ik.line) && void 0 !== Tk ? Tk : null,
+           text: ik.text
+         };
+         const vk = (null !== (nk = Zk.calls) && void 0 !== nk ? nk : []).filter((kk => "giveItem" === kk.name && (0, hk.h)(kk.where) === Rk && void 0 !== kk.strings[0]));
+ ... (19 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L378-L379` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L395-L408) · [Before (L378-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L378-L379)

```diff
-       updateTyping(EE) {
-         this.typingTarget = EE, this.setTyping(this.source.isTyping(EE))
+     },
+     9562: (kk, mk, Gk) => {
+       Gk.d(mk, {
+         d: () => hk,
+         e: () => Qk,
+         h: () => ck,
+         l: () => xk,
+         p: () => Hk
+       });
+       const Qk = /\b(?:on[A-Z]\w*|tick)\b/g,
+         hk = /tick|loop|update/i;
+ 
+       function ck(kk) {
+         return kk.split(" > ")[0].trim()
```

#### 28. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L381-L382` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L410-L412) · [Before (L381-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L381-L382)

```diff
-       setTyping(EE) {
-         EE && !this.typing ? (this.typing = !0, this.releaseAll()) : !EE && this.typing && this.playStateChanged(), this.typing = EE
+ 
+       function xk(kk) {
+         return kk.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((kk => kk.split(">").map((kk => kk.trim()))))
```

#### 29. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L384-L387` → after: `L414-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L414-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L414-L423) · [Before (L384-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L384-L387)

```diff
-       emit(EE, mE, XE, uE, OE, pE) {
-         const lE = oE.b[EE];
-         this.lastRecordMs = Math.max(this.lastRecordMs, pE);
-         for (const UE of this.keyListeners) UE(lE, mE, XE, uE, OE, pE)
+ 
+       function Hk(kk) {
+         var mk;
+         const Gk = kk.trim(),
+           Qk = null === (mk = /^\((.*)\)$/.exec(Gk)) || void 0 === mk ? void 0 : mk[1];
+         if (void 0 === Qk) return Gk;
+         let hk = 0;
+         for (const ck of Qk)
+           if (hk += "(" === ck ? 1 : ")" === ck ? -1 : 0, hk < 0) return Gk;
+         return Qk.trim()
```

#### 30. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L389` → after: `L425-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L425-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L425-L439) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L389)

```diff
-     }
+     },
+     9554: (kk, mk, Gk) => {
+       Gk.d(mk, {
+         e: () => ik,
+         f: () => Ik
+       });
+       var Qk = Gk(9522),
+         hk = Gk(7858);
+       const ck = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
+         xk = /(<=|>=|<|>)\s*$/,
+         Hk = /^\s*(<=|>=|<|>)(?![<>=])/,
+         Jk = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
+         dk = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
+         Zk = 50,
+         jk = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
```

#### 31. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L391-L394` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L441-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L441-L443) · [Before (L391-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L391-L394)

```diff
-     function jE(EE) {
-       var mE;
-       return null !== (mE = EE.composedPath()[0]) && void 0 !== mE ? mE : EE.target
-     }
+       function Mk(kk) {
+         return ck.test(kk.split(".").pop())
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L396-L398` → after: `L445-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L445-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L445-L463) · [Before (L396-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L396-L398)

```diff
-     function zE(EE, mE) {
-       return EE.push(mE), () => {
-         const XE = EE.indexOf(mE); - 1 !== XE && EE.splice(XE, 1)
+       function nk(kk, mk, Gk) {
+         let Qk = 0,
+           hk = mk;
+         for (; hk >= 0 && hk < kk.length; hk += Gk) {
+           const mk = kk[hk],
+             ck = 1 === Gk ? ")]}" : "([{";
+           if ((1 === Gk ? "([{" : ")]}").includes(mk)) Qk++;
+           else if (ck.includes(mk)) {
+             if (0 === Qk) break;
+             Qk--
+           } else if (0 === Qk) {
+             const Qk = 1 === Gk ? kk.slice(hk, hk + 2) : kk.slice(hk - 1, hk + 1),
+               ck = ">" === mk && "=" === kk[hk - 1];
+             if ("&&" === Qk || "||" === Qk || "?:,;".includes(mk) || "=" === mk && "<=" !== Qk && ">=" !== Qk || ck) break;
+             if ("!" === mk && -1 === Gk && "=" !== kk[hk + 1]) return null
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L400-L424` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L465-L467) · [Before (L400-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L400-L424)

```diff
-     }
-     const QE = "replayInput",
-       SE = new Set([...eE.C, ...eE.k].filter((EE => "replayViewerOpen" !== EE && "toggleFreeCam" !== EE)));
-     let iE = null;
- 
-     function sE() {
-       var EE;
-       return (null !== (EE = OE.d.get("customButtons")) && void 0 !== EE ? EE : []).filter(CE.g).map((EE => EE.keycode))
-     }
- 
-     function RE() {
-       return null === iE && "0" !== String(AE.f.getItem(QE)) && (iE = new hE({
-         isInPlay: () => "inGame" === uE.e.get("gameState") && !(0, UE.v)() && !(0, pE.e)() && ! function() {
-           var EE, mE;
-           return !0 === (null === (EE = (0, LE.d)()) || void 0 === EE || null === (mE = EE.client) || void 0 === mE ? void 0 : mE.isReplayMode()) || (0, ME.b)()
-         }(),
- ... (9 more removed lines; see GitHub link above)
+       const ek = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
```

#### 34. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L426-L427` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L469-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L469-L471) · [Before (L426-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L426-L427)

```diff
-         onPlayStateChanged: EE => {
-           (0, qE.m)(EE), (0, pE.h)(EE), (0, UE.H)(EE), lE.n.subscribe("appManagerUpdated|gameState", EE)
+         Xk = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
```

#### 35. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L429-L492` → after: `L473-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L473-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L473-L480) · [Before (L429-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L429-L492)

```diff
-         isOnGame: EE => EE instanceof Element && (0, IE.n)(EE) && !(0, cE.m)(EE),
-         now: PE.b
-       }), iE.listen(window, document)), iE
-     }
-   },
-   41791: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => lE,
-       h: () => eE,
-       j: () => OE,
-       m: () => UE,
-       q: () => qE,
-       s: () => cE
-     });
-     var uE = XE(41793);
-     const OE = "data-camera-fade",
- ... (48 more removed lines; see GitHub link above)
+         Uk = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         gk = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function lk(kk) {
+         return kk.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
```

#### 36. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L494-L502` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L482-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L482-L491) · [Before (L494-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L494-L502)

```diff
-       setFade(EE, mE) {
-         var XE;
-         if (!this.elements && mE <= 0) return;
-         const {
-           fade: uE
-         } = this.getElements(), OE = null !== (XE = DE) && void 0 !== XE ? XE : this.getContainer();
-         uE.parentElement !== OE && OE.appendChild(uE);
-         const pE = this.markHost(mE > 0 ? DE : null, mE >= 1);
-         (EE !== this.colour || mE !== this.alpha || pE) && (EE !== this.colour && (uE.style.background = EE), uE.style.opacity = String(mE), uE.style.display = mE > 0 ? "" : "none", this.fadeKeeperHosts(mE), this.colour = EE, this.alpha = mE)
+ 
+       function pk(kk) {
+         const mk = lk(kk);
+         return /^(?:cost|price)$/.test(mk.at(-1)) ? {
+           bigger: "bigger = costs more",
+           smaller: "smaller = costs less"
+         } : /^(?:need|needed|required)$/.test(mk[0]) || /^(?:needed|required)$/.test(mk.at(-1)) ? {
+           bigger: "bigger = players need more",
+           smaller: "smaller = players need less"
+         } : null
```

#### 37. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L504` → after: `L493-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L493-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L493-L520) · [Before (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L504)

```diff
-       fadeKeeperHosts(EE) {
+       const qk = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
+       const Ck = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         Rk = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
+ 
+       function Pk(kk, mk, Gk) {
+         let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           xk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (mk.length > Zk) return null;
+         if (Qk) return {
+           hint: `a bigger ${kk} makes \`${mk}\` true later, so it lasts longer`,
+           ...ek
+         };
+         const Hk = `a bigger ${kk} makes \`${mk}\` true ${Gk?"more":"less"} often`,
+           Jk = function(kk, mk, Gk, Qk) {
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L506-L519` → after: `L522-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L522-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L522-L535) · [Before (L506-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L506-L519)

```diff
-         const XE = null === (mE = this.markedHost) || void 0 === mE ? void 0 : mE.parentElement;
-         if (XE)
-           for (const uE of XE.querySelectorAll("[data-camera-keeper-host]")) uE.style.setProperty("--camera-fade-alpha", String(EE))
-       }
-       setLetterbox(EE, mE) {
-         if (EE === this.letterbox) return;
-         if (!this.elements && !EE) return;
-         const {
-           top: XE,
-           bottom: uE
-         } = this.getElements();
-         this.letterbox = EE;
-         const OE = !mE || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
-         XE.style.transition = OE, uE.style.transition = OE, XE.style.transform = EE ? "translateY(0)" : "translateY(-100%)", uE.style.transform = EE ? "translateY(0)" : "translateY(100%)"
+         return null === Jk ? Gk && null !== hk && gk.test(hk) ? {
+           hint: Hk,
+           ...Uk
+         } : {
+           hint: Hk,
+           ...null !== (dk = pk(kk)) && void 0 !== dk ? dk : {
+             bigger: null,
+             smaller: null
+           }
+         } : {
+           hint: `${Hk}: ${Jk.bigger}${Jk.example}`,
+           bigger: Jk.bigger,
+           smaller: Jk.smaller
+         }
```

#### 39. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L521-L525` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L537-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L537-L569) · [Before (L521-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L521-L525)

```diff
-       clear() {
-         const {
-           elements: EE
-         } = this;
-         EE && (this.markHost(null, !1), EE.fade.remove(), EE.top.remove(), EE.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
+ 
+       function Lk(kk, mk) {
+         const Gk = (0, Qk.h)(kk);
+         if (function(kk, mk) {
+             const Gk = new RegExp(`^\\s*${(0,Qk.h)(kk)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...mk.matchAll(/\bsetTimeout\s*\(/g)].some((kk => {
+               const Qk = function(kk, mk) {
+                 let Gk = 0,
+                   Qk = null,
+                   hk = -1;
+                 for (let ck = mk; ck < kk.length; ck++) {
+                   const mk = kk[ck];
+                   if (null !== Qk) "\\" === mk ? ck++ : mk === Qk && (Qk = null);
+                   else if ('"' === mk || "'" === mk || "`" === mk) Qk = mk;
+                   else if ("([{".includes(mk)) Gk++;
+                   else if (")]}".includes(mk)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L527` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L571-L572) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L527)

```diff
-       markHost(EE, mE) {
+ 
+       function ik(kk, mk) {
```

#### 41. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L529-L576` → after: `L574-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L574-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L574-L597) · [Before (L529-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L529-L576)

```diff
-         const uE = EE !== this.markedHost;
-         if (!uE && mE === this.markedCovered) return !1;
-         var pE, lE;
-         uE && (null === (pE = this.markedHost) || void 0 === pE || null === (lE = pE.parentElement) || void 0 === lE || lE.removeAttribute(OE));
-         return null === EE || void 0 === EE || null === (XE = EE.parentElement) || void 0 === XE || XE.setAttribute(OE, mE ? "covered" : ""), this.markedHost = EE, this.markedCovered = mE, uE
-       }
-       getElements() {
-         if (this.elements) return this.elements;
-         const EE = IE("top"),
-           mE = IE("bottom");
-         EE.style.transform = "translateY(-100%)", mE.style.transform = "translateY(100%)";
-         const XE = CE();
-         XE.style.top = "0", XE.style.bottom = "0", XE.style.display = "none", XE.setAttribute(lE, "");
-         const uE = this.getContainer();
-         return uE.appendChild(EE), uE.appendChild(mE), EE.getBoundingClientRect(), this.elements = {
-           fade: XE,
- ... (32 more removed lines; see GitHub link above)
+         return null !== (Gk = function(kk, mk, Gk) {
+           const ck = `${(0,Qk.h)(kk)}(?![\\w$])`,
+             Zk = kk => (0, hk.g)(kk, new RegExp(ck), hk.o).length > 0;
+           for (const Qk of (0, hk.g)(mk, new RegExp(ck, "g"), hk.o)) {
+             const ck = mk.slice(0, Qk.index),
+               ek = mk.slice(Qk.index + kk.length),
+               Xk = (0, hk.g)(ck, xk, (0, hk.m)("<>=!"))[0];
+             if (void 0 !== Xk && Jk.test(ek)) {
+               const Qk = Xk[1],
+                 hk = nk(mk, ck.length - Xk[0].length - 1, -1);
+               if (null !== hk && !Zk(hk)) {
+                 const mk = Qk.startsWith(">") && Mk(kk) && jk.test(hk);
+                 return Pk(kk, `${hk} ${Qk} ${kk}`, Qk.startsWith("<"), mk, hk, Gk, qk.test(ek))
+               }
+             }
+             const Uk = Hk.exec(ek);
+ ... (8 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L578-L643` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L599-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L599-L602) · [Before (L578-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L578-L643)

```diff
-     }
- 
-     function UE() {
-       return [...uE.keys()]
-     }
- 
-     function DE(EE) {
-       OE.push(EE)
-     }
-   },
-   42423: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => eE,
-       c: () => AE,
-       e: () => PE,
-       f: () => CE,
- ... (50 more removed lines; see GitHub link above)
+ 
+       function Ik(kk, mk) {
+         var Gk, Qk;
+         return null !== (Gk = null === (Qk = ik(kk, mk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === Qk ? void 0 : Qk.hint) && void 0 !== Gk ? Gk : null
```

#### 43. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L645-L720` → after: `L604-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L604-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/165.js#L604-L1193) · [Before (L645-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/165.js#L645-L720)

```diff
-     }
- 
-     function PE() {
-       var EE, mE;
-       return AE(null !== (EE = null === (mE = lE) || void 0 === mE ? void 0 : mE.recorder.current) && void 0 !== EE ? EE : null, DE.busy(), DE.memoryBytes())
-     }
-   },
-   41090: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => uE,
-       f: () => OE,
-       h: () => pE
-     });
-     const uE = 1024,
-       OE = 1024 * uE;
- 
- ... (60 more removed lines; see GitHub link above)
+     },
+     9546: (kk, mk, Gk) => {
+         Gk.d(mk, {
+           B: () => Ek,
+           F: () => Xk,
+           J: () => Uk,
+           K: () => Wk,
+           N: () => lk,
+           b: () => ek,
+           d: () => Zk,
+           h: () => Bk,
+           l: () => Ok,
+           o: () => Jk,
+           r: () => Sk,
+           s: () => Dk,
+           v: () => Rk,
+ ... (574 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 287];
+ export const ids = [166];
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L15887` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L4-L15887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/166.js#L4-L15887)

```diff
-   38571: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       EverythingMenu: () => ge
-     });
-     var uE = XE(86),
-       OE = XE(105),
-       pE = XE(1441),
-       lE = XE(1222),
-       UE = XE(4247),
-       DE = XE(129),
-       qE = XE(1530),
-       CE = XE(2630),
-       IE = XE(6951),
-       cE = XE(1922),
-       LE = XE(25),
-       ME = XE(1394),
- ... (15868 more removed lines; see GitHub link above)
+   9539: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L15892-L16607` → after: `L9-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L9-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/166.js#L9-L183) · [Before (L15892-L16607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/166.js#L15892-L16607)

```diff
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
- ... (700 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (159 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L4-L6)

```diff
-   54377: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       onCreatorPurchaseGameMessage: () => Bm
+   10487: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk,
+       f: () => Hk
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L39` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L9-L11) · [Before (L8-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L8-L39)

```diff
-     var uE = XE(2630),
-       OE = XE(3406),
-       pE = XE(1850),
-       lE = XE(2018),
-       UE = XE(4904),
-       DE = XE(3223),
-       qE = XE(5605),
-       CE = (XE(4690), XE(1530)),
-       IE = XE(4636),
-       cE = XE(4216),
-       LE = XE(86),
-       ME = XE(1392),
-       eE = XE.n(ME),
-       AE = XE(1991);
-     class PE {
-       constructor(EE, mE) {
- ... (16 more removed lines; see GitHub link above)
+     var Qk = Gk(110);
+     const hk = "AW-16469618203",
+       ck = !(0, Qk.isMobileApp)();
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L41-L122` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L13-L14) · [Before (L41-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L41-L122)

```diff
-     function oE(EE) {
-       const [mE, XE] = (0, LE.useState)(!1);
-       return (0, LE.useEffect)((() => {
-         EE.open();
-         const mE = setTimeout((() => {
-           XE(!0)
-         }), EE.delayMs);
-         return () => {
-           clearTimeout(mE)
-         }
-       }), [EE]), {
-         ready: mE,
-         wrapperProps: {
-           "data-pad-arming": mE ? void 0 : "",
-           onPointerDownCapture: () => {
-             EE.pressStarted()
- ... (66 more removed lines; see GitHub link above)
+     function xk() {
+       ck && window.gtag("config", hk)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L125-L139` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L17-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L17-L20) · [Before (L125-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L125-L139)

```diff
-     function fE(EE) {
-       let {
-         kind: mE
-       } = EE;
-       const {
-         t: XE
-       } = (0, CE.F)();
-       return (0, JE.jsxs)("div", {
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, JE.jsx)("div", {
-           children: XE("creatorPurchase:testFree")
-         }), "membership" === mE && (0, JE.jsx)("div", {
-           children: XE("creatorPurchase:testMembershipEnds")
-         })]
-       })
+     function Hk() {
+       ck && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${hk}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L142-L155` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L32-L33) · [Before (L142-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L142-L155)

```diff
-     function KE(EE) {
-       let {
-         icon: mE,
-         className: XE
-       } = EE;
-       return (0, JE.jsxs)("div", {
-         className: XE,
-         children: [(0, QE.k)(mE) && (0, JE.jsx)(iE.d, {
-           name: mE
-         }), !(0, QE.k)(mE) && (0, JE.jsx)(sE.e, {
-           itemName: mE,
-           amount: 0
-         })]
-       })
+     function ck() {
+       return Qk
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L159-L179` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L37-L40) · [Before (L159-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L159-L179)

```diff
-       let {
-         prompt: mE,
-         price: XE
-       } = EE;
-       return (0, JE.jsxs)("div", {
-         className: eE()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(XE)
-         }),
-         children: [(0, JE.jsx)(KE, {
-           icon: mE.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
-         }), (0, JE.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, JE.jsx)("b", {
-             children: mE.name
-           }), "" !== mE.description && (0, JE.jsx)("span", {
- ... (5 more removed lines; see GitHub link above)
+       if (Qk === kk) return !1;
+       Qk = kk;
+       for (const mk of hk) mk();
+       return !0
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L183-L196` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L44) · [Before (L183-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L183-L196)

```diff
-       let {
-         hint: mE,
-         label: XE
-       } = EE;
-       return (0, JE.jsxs)(JE.Fragment, {
-         children: [(0, JE.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: mE
-         }), (0, JE.jsx)(AE.o, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: XE
-         })]
-       })
+       hk.push(kk)
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L200-L211` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L58-L64) · [Before (L200-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L200-L211)

```diff
-       let {
-         messageKey: mE,
-         onRetry: XE
-       } = EE;
-       return (0, JE.jsx)(jE.i, {
-         messageKey: mE,
-         retry: XE,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
+       hk++;
+       const mk = (0, Qk.h)(),
+         Gk = () => {
+           if (mk(), hk--, 0 === hk)
+             for (const kk of [...ck]) kk()
+         };
+       return kk.then(Gk, Gk), kk
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L215-L218` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L68) · [Before (L215-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L215-L218)

```diff
-       return (0, JE.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, JE.jsx)(RE.b, {})
-       })
+       return hk > 0
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L222-L239` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L72-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L72-L79) · [Before (L222-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L222-L239)

```diff
-       let {
-         ending: {
-           messageKey: mE,
-           tone: XE
-         },
-         item: uE
-       } = EE;
-       const {
-         t: OE
-       } = (0, CE.F)();
-       return (0, JE.jsx)("div", {
-         className: eE()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === XE
-         }),
-         children: OE(mE, {
-           item: uE
- ... (2 more removed lines; see GitHub link above)
+       return new Promise((mk => {
+         let Gk = !1;
+         const Qk = () => {
+             Gk || (Gk = !0, clearTimeout(xk), ck.delete(Qk), setTimeout(mk, 0))
+           },
+           xk = setTimeout(Qk, kk);
+         0 !== hk ? ck.add(Qk) : Qk()
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L244-L335` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L91) · [Before (L244-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L244-L335)

```diff
-       let {
-         shortBy: XE,
-         source: uE,
-         onPaid: OE,
-         onLogIn: pE,
-         onOpenStore: lE
-       } = EE;
-       const {
-         t: UE
-       } = (0, CE.F)(), {
-         bundles: DE,
-         loadFailed: qE,
-         retry: IE,
-         purchaseUnderWay: ME,
-         notice: AE,
-         buyBundle: PE
- ... (76 more removed lines; see GitHub link above)
+       return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== mk ? mk : "")
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L341-L436` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L94-L95) · [Before (L341-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L341-L436)

```diff
-     function VE(EE) {
-       let {
-         prompt: mE,
-         buy: XE,
-         store: uE,
-         data: OE,
-         spendable: pE,
-         shortOutcome: lE,
-         endings: UE,
-         gaveUp: DE,
-         onShort: qE
-       } = EE;
-       const CE = (0, GE.c)(),
-         [IE, cE] = (0, LE.useState)({
-           kind: "choose"
-         }),
- ... (80 more removed lines; see GitHub link above)
+     function ck() {
+       return hk(navigator.connection)
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L440-L454` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L99-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L99-L101) · [Before (L440-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L440-L454)

```diff
-       let {
-         skip: mE = !1,
-         watch: XE
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const uE = (0, GE.c)(),
-         [OE, pE] = (0, LE.useState)(!mE),
-         lE = (0, LE.useCallback)((async () => {
-           pE(!0), await EE.refresh(), uE.current && pE(!1)
-         }), [uE, EE]);
-       return (0, LE.useEffect)((() => {
-         mE || lE()
-       }), [lE, mE]), (0, LE.useEffect)((() => mE || null === XE || void 0 === XE ? void 0 : XE()), [mE, XE]), {
-         reading: OE,
-         read: lE
-       }
+       return function(kk, mk, Gk) {
+         return void 0 !== kk && hk(kk) && "cellular" !== kk.type && (Gk || void 0 !== mk && mk > 0 && mk <= Qk)
+       }(navigator.connection, navigator.hardwareConcurrency, kk)
```

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L457-L459` → after: `L159-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L159-L167) · [Before (L457-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L457-L459)

```diff
-         priceChanged: {
-           messageKey: "creatorPurchase:priceChanged",
-           tone: "failed"
+         timeout: {
+           ok: "retry_ok:timeout",
+           failed: "retry_failed:timeout",
+           unreadable: "retry_skipped_flag_unreadable:timeout"
+         },
+         network: {
+           ok: "retry_ok:network",
+           failed: "retry_failed:network",
+           unreadable: "retry_skipped_flag_unreadable:network"
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L461-L463` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L169-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L169-L172) · [Before (L461-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L461-L463)

```diff
-         unavailable: {
-           messageKey: "creatorPurchase:notForSale",
-           tone: "failed"
+         matchmake: {
+           ok: "retry_ok:matchmake",
+           failed: "retry_failed:matchmake",
+           unreadable: "retry_skipped_flag_unreadable:matchmake"
```

#### 16. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L465-L467` → after: `L174-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L174-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L174-L177) · [Before (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L465-L467)

```diff
-         failed: {
-           messageKey: "creatorPurchase:failed",
-           tone: "failed"
+         place_gone: {
+           ok: "retry_ok:place_gone",
+           failed: "retry_failed:place_gone",
+           unreadable: "retry_skipped_flag_unreadable:place_gone"
```

#### 17. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L470-L477` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L180) · [Before (L470-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L470-L477)

```diff
-       rE = {
-         messageKey: "creatorPurchase:gemsOnTheWay",
-         tone: "info"
-       };
- 
-     function ZE() {
-       return IE.premiumCurrencyWalletStore.refresh()
-     }
+       rk = new Set([...Ok.b, "seat_timeout"]);
```

#### 18. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L479-L581` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L182-L183) · [Before (L479-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L479-L581)

```diff
-     function dE(EE) {
-       var mE, XE;
-       let {
-         prompt: uE,
-         buy: OE,
-         onLogIn: pE,
-         onOpenStore: lE
-       } = EE;
-       const {
-         t: UE
-       } = (0, CE.F)(), DE = (0, IE.usePremiumCurrencyWalletState)(), qE = null !== (mE = null === (XE = DE.data) || void 0 === XE ? void 0 : XE.balance) && void 0 !== mE ? mE : null, LE = YE(IE.premiumCurrencyWalletStore, {
-         skip: uE.isTest
-       }), {
-         step: ME,
-         purchase: eE,
-         onPaid: AE
- ... (87 more removed lines; see GitHub link above)
+     function sk(kk, mk) {
+       if (!kk.isError() || mk.direct || mk.review) return null;
```

#### 19. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L583-L654` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L185-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L185-L193) · [Before (L583-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L583-L654)

```diff
-         t: UE
-       } = (0, CE.F)(), {
-         plans: DE,
-         loadFailed: qE,
-         retry: IE,
-         purchaseUnderWay: cE,
-         notice: LE,
-         subscribePlan: ME,
-         changePlan: eE
-       } = (0, pm.e)(lE);
-       if (qE) return (0, JE.jsx)(xE, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: IE
-       });
-       if (null === DE) return (0, JE.jsx)(NE, {});
-       const AE = null === OE ? (0, Om.p)(DE, XE) : (0, Om.p)((0, Om.h)(DE, OE.from.levels), OE.cores);
- ... (56 more removed lines; see GitHub link above)
+         code: Gk,
+         debugResult: Qk
+       } = kk.asError(), {
+         Nm: ck,
+         gameRefused: xk,
+         rematch: Hk,
+         gameServerUnreachable: Jk,
+         joinFailure: dk,
+         error: Zk
```

#### 20. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L656-L667` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L195) · [Before (L656-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L656-L667)

```diff
-       const uE = (0, lm.f)(Om.m, !0),
-         OE = (0, pm.m)(uE);
-       return uE.loading ? (0, JE.jsx)(NE, {}) : uE.loadFailed && !uE.loaded ? (0, JE.jsx)(xE, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: uE.reload
-       }) : null === OE ? null : (0, JE.jsx)(Dm, {
-         ...XE,
-         upgrading: {
-           from: OE,
-           cores: mE
-         }
-       })
+       return !0 === ck || !0 === xk || !0 === Hk ? null : Gk === hk.i.REQUEST_TO_MATCHMAKING ? (0, Fk.c)(Zk) && !mk.updateRejoin && !0 !== Qk.serverWaitEnded ? "matchmake" : null : Gk !== hk.i.CONNECT_TO_GAME_SERVER || void 0 === dk ? null : "refused" === dk.at ? dk.code === Vk.c … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L670-L681` → after: `L198-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L198-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L198-L206) · [Before (L670-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L670-L681)

```diff
-       more: {
-         one: "creatorPurchase:shortByCores_one",
-         other: "creatorPurchase:shortByCores_other"
-       },
-       free: {
-         one: "creatorPurchase:shortByFreeCores_one",
-         other: "creatorPurchase:shortByFreeCores_other"
-       },
-       freeHint: {
-         one: "creatorPurchase:freeCoresHint_one",
-         other: "creatorPurchase:freeCoresHint_other"
-       }
+       readFlag: () => (0, yk.o)(zk.e, {
+         timeoutMs: 2e3,
+         maxAgeMs: 3e4
+       }),
+       pageHidden: () => "hidden" === document.visibilityState,
+       route: Ok.d,
+       reportFailure: Ak.d,
+       reportOutcome: Tk.x,
+       now: () => performance.now()
```

#### 22. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L685-L744` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L241) · [Before (L685-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L685-L744)

```diff
-       let {
-         shortfall: mE,
-         price: XE,
-         item: uE,
-         sku: OE,
-         onOpenMemberCores: pE,
-         onPaid: lE,
-         onLogIn: UE
-       } = EE;
-       const {
-         t: DE,
-         selectedLanguage: qE
-       } = (0, CE.F)();
-       if (function(EE) {
-           return "ownTooFew" === (null === EE || void 0 === EE ? void 0 : EE.kind) && 0 === EE.owned && 0 === EE.delegated
-         }(mE)) return (0, JE.jsx)(Dm, {
- ... (44 more removed lines; see GitHub link above)
+       null !== kk && Ok.d.afterAliasJoinLeft(performance.now() - kk)
```

#### 23. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L774-L792` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L245-L247) · [Before (L774-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L774-L792)

```diff
-       return tE.e.refetchWhileShown()
-     }
- 
-     function Am(EE) {
-       let {
-         price: mE,
-         item: XE
-       } = EE;
-       const {
-         t: uE,
-         selectedLanguage: OE
-       } = (0, CE.F)(), pE = (0, mm.b)(6e4), lE = 1 === mE ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
-       return (0, JE.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: uE(lE, {
-           count: mE,
- ... (3 more removed lines; see GitHub link above)
+       return Qk.d.errorWithCode("Left the game while it loaded", hk.i.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         Nm: !0
```

#### 24. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L796-L801` → after: `L251-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L251-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L251-L257) · [Before (L796-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L796-L801)

```diff
-     function Pm(EE) {
-       return EE.prompt.isTest || aE.e ? (0, JE.jsx)(Jm, {
-         ...EE
-       }) : (0, JE.jsx)(om, {
-         prompt: EE.prompt
-       })
+     function hm(kk, mk, Gk, Qk, hk) {
+       const ck = cm(kk);
+       !(0, qk.F)(ck) && (0, tk.g)() && wk.b.getLobbyKnownPlayers(Gk, mk, ck).then((kk => {
+         !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, tk.h)(kk.knownPlayers, hk)
+       })).catch((kk => {
+         console.warn("Couldn't read the lobby's friends and network players", kk), !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, tk.h)([], hk)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L805-L825` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L261) · [Before (L805-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L805-L825)

```diff
-       let {
-         prompt: mE
-       } = EE;
-       const {
-         t: XE
-       } = (0, CE.F)();
-       return (0, JE.jsxs)("div", {
-         className: "PremiumCurrencyPurchase CreatorPurchase",
-         children: [(0, JE.jsx)(BE, {
-           title: XE("creatorPurchase:titleJoin", {
-             item: mE.name
-           }),
-           aside: null
-         }), (0, JE.jsx)(gE, {
-           prompt: mE,
-           price: !1
- ... (5 more removed lines; see GitHub link above)
+       return kk instanceof Ck.e ? kk.getLobbyName() : kk
```

#### 26. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L828-L879` → after: `L268-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L268-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L268-L285) · [Before (L828-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L828-L879)

```diff
-     function Jm(EE) {
-       var mE;
-       let {
-         prompt: XE,
-         buy: uE,
-         onOpenMemberCores: OE,
-         onLogIn: pE
-       } = EE;
-       const {
-         t: lE
-       } = (0, CE.F)(), UE = (0, Em.h)(tE.e, !1), {
-         reading: DE,
-         read: qE
-       } = YE(tE.e, {
-         skip: XE.isTest,
-         watch: em
- ... (36 more removed lines; see GitHub link above)
+     function Hm(kk, mk, Gk, ck) {
+       let xk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Hk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xk,
+         Jk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         dk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, vk.k)();
+       const Zk = performance.now();
+       return (0, Nk.h)(async function(kk, mk, Gk, ck) {
+         let xk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Hk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Jk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           dk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         if (!(0, qk.F)(kk) && !(kk instanceof Ck.e) && kk.length > Pk.w) return console.error("Invalid lobby ID:", kk), Qk.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", hk.i.REQUEST_TO_MATCHMAKING, {
+           severity: "low"
+         });
+         let Zk = (0, tk.b)(xk);
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L881-L915` → after: `L287-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L287-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L287-L299) · [Before (L881-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L881-L915)

```diff
-         lE.sort(((EE, mE) => EE.lockedUntil - mE.lockedUntil));
-         let UE = XE;
-         for (const DE of lE)
-           if (UE = DE.lockedUntil, pE += DE.cores, pE >= OE) break;
-         return {
-           shortBy: uE,
-           kind: "locked",
-           until: UE
-         }
-       }(PE, XE.price, Date.now()), bE = "choose" === ME.kind && oE && UE.failed && !DE, HE = XE.name, hE = !XE.isTest && (DE || !UE.failed) && "ended" !== ME.kind, jE = "choose" === ME.kind && null === TE && !bE, zE = ("choose" === ME.kind || "awaiting" === ME.kind) && !jE;
-       return (0, JE.jsxs)("div", {
-         className: "PremiumCurrencyPurchase CreatorPurchase",
-         children: [(0, JE.jsx)(BE, {
-           title: lE("creatorPurchase:titleJoin", {
-             item: HE
-           }),
- ... (19 more removed lines; see GitHub link above)
+         Jk && hm(kk, mk, Gk, ck, Zk);
+         return await wk.b.matchmakePlayer(Gk, kk, mk, (0, Yk.b)(), dk, (0, ak.l)()).then((hk => {
+           if (!1 === hk.succeeded) return jk(), (0, Wk.h)(hk.failReason, hk.retryAfterMs);
+           const {
+             gameServerHost: xk,
+             lobbyName: Hk,
+             gameNameWithVariation: dk
+           } = hk, Mk = cm(kk);
+           if (void 0 !== hk.knownPlayers || (0, qk.F)(Mk)) {
+             var nk;
+             (0, tk.h)(null !== (nk = hk.knownPlayers) && void 0 !== nk ? nk : [], Zk)
+           } else {
+             ((0, Pk.W)(Mk) !== (0, Pk.W)(Hk) || !(0, Pk.r)(Hk) && (0, Lk.c)(dk) !== (0, Lk.c)(mk)) && !0 !== (null === ck || void 0 === ck ? void 0 : ck.aborted) && (0, tk.e)(Zk) ? (Zk = (0, tk.b)(), hm(Hk, dk, Gk, ck, Zk)) : !Jk && !0 !== (null === ck || void 0 === ck ? void 0 : … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L917-L955` → after: `L301-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L301-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L301-L312) · [Before (L917-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L917-L955)

```diff
-         }), "choose" === ME.kind && null !== TE && (0, JE.jsx)(Im, {
-           shortfall: TE,
-           price: XE.price,
-           item: HE,
-           sku: XE.sku,
-           onOpenMemberCores: OE,
-           onPaid: AE,
-           onLogIn: pE
-         }), jE && (0, JE.jsxs)(JE.Fragment, {
-           children: [!XE.isTest && (0, JE.jsx)(Am, {
-             price: XE.price,
-             item: HE
-           }), (0, JE.jsx)(yE, {
-             disabled: oE,
-             loading: oE,
-             analyticsClick: {
- ... (23 more removed lines; see GitHub link above)
+           const ek = Jm(Ok.d.hostFor(xk));
+           return ek.isError() ? (jk(), ek.asError().forward()) : Qk.d.value({
+             endpoint: ek.getValue(),
+             gameNameWithVariation: dk,
+             lobbyName: Hk
+           })
+         })).catch((kk => (console.error("Bad response from the matchmaking server:", kk), jk(), (0, Wk.i)(kk))))
+       }(kk, mk, Gk, ck, Hk, xk, Jk, dk).then((kk => ({
+         result: kk,
+         at: performance.now(),
+         askedAt: Zk
+       }))))
```

#### 29. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1073-L1149` → after: `L316-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L316-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L316-L319) · [Before (L1073-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1073-L1149)

```diff
-       let {
-         prompt: mE,
-         gate: XE,
-         close: uE
-       } = EE;
-       const {
-         t: OE
-       } = (0, CE.F)(), {
-         wrapperProps: pE
-       } = oE(XE);
-       return (0, JE.jsxs)("div", {
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${Tm}ms`
-         },
-         children: [(0, JE.jsx)(BE, {
- ... (61 more removed lines; see GitHub link above)
+       const mk = Ek.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(kk);
+       return mk.isError() ? Qk.d.errorWithCode(mk.asError().message, hk.i.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : Qk.d.value(mk.getValue())
```

#### 30. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1152-L1182` → after: `L331-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L331-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L331-L342) · [Before (L1152-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1152-L1182)

```diff
-     function Hm(EE) {
-       const {
-         prompt: mE
-       } = EE;
-       let XE = !1,
-         uE = !1,
-         OE = () => {},
-         CE = null;
-       const IE = () => {
-           CE ??= function(EE) {
-             const mE = new PE(Tm, (() => performance.now())),
-               XE = pE.NotificationProvider.showCustomPopup({
-                 body: XE => (0, JE.jsx)(bm, {
-                   prompt: EE,
-                   gate: mE,
-                   close: XE
- ... (15 more removed lines; see GitHub link above)
+     function Xm() {
+       return !1 !== dm.c.get("canCustomiseChar")
+     }
+     let Um = !1;
+     var gm = Gk(7229),
+       lm = Gk(1480),
+       pm = Gk(932),
+       qm = Gk(42107),
+       Cm = Gk(1610),
+       om = Gk(6511),
+       Rm = Gk(13108);
+     let Pm = !1;
```

#### 31. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1184-L1224` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L344) · [Before (L1184-L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1184-L1224)

```diff
-       function LE(EE) {
-         return async mE => {
-           uE = !0;
-           try {
-             const uE = await EE(mE);
-             return "purchased" === uE && (XE = !0, IE(), OE()), uE
-           } finally {
-             uE = !1
-           }
-         }
-       }
-       const ME = pE.NotificationProvider.showCustomPopup({
-         body: mE => {
-           OE = mE;
-           const XE = () => {
-             mE(), (0, UE.b)()
- ... (25 more removed lines; see GitHub link above)
+     function Lm() {
```

#### 32. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1226-L1234` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L346-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L346-L347) · [Before (L1226-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1226-L1234)

```diff
-         result: ME.getResult().then((() => (XE || (0, lE.reportAnalyticsClick)({
-           id: "creator_purchase.decline",
-           value: mE.sku
-         }), XE ? "purchased" : "declined"))),
-         showSuccess: IE,
-         close: () => {
-           var EE;
-           ME.tearDownNotification(), null === (EE = CE) || void 0 === EE || EE()
-         }
+         joinStarted: xk.c,
+         language: lm.e.get().getCurrentLanguageCode()
```

#### 33. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1240-L1242` → after: `L351-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L351-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L351-L354) · [Before (L1240-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1240-L1242)

```diff
-     function zm(EE, mE) {
-       const XE = EE.waitingBuy;
-       EE.waitingBuy = null, null === XE || void 0 === XE || XE.settle(mE)
+     function im() {
+       return new Promise((kk => {
+         (0, gm.n)(kk)
+       }))
```

#### 34. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1245-L1250` → after: `L357-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L357-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L357-L360) · [Before (L1245-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1245-L1250)

```diff
-     function Qm(EE, mE) {
-       uE.gameBridge.send("answerCreatorPurchase", {
-         mC: EE,
-         accepted: !0,
-         XC: mE
-       })
+     function Im() {
+       (0, xk.c)() || (0, Rm.loadWasmPlayAhead)().catch((kk => {
+         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", kk)
+       }))
```

#### 35. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1254-L1257` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L364-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L364-L366) · [Before (L1254-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1254-L1257)

```diff
-       uE.gameBridge.send("answerCreatorPurchase", {
-         mC: EE,
-         accepted: !1,
-         XC: 0
+       (0, om.b)(), Pm || (0, qm.e)({
+         step: "skip",
+         reason: kk
```

#### 36. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1261-L1262` → after: `L370-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L370-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L370-L380) · [Before (L1261-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1261-L1262)

```diff
-     function im(EE) {
-       return "notEnoughCores" === EE || "alreadyMember" === EE ? (console.warn(`Creator purchase: a product prompt got the membership state ${EE}`), "failed") : EE
+     function Sm() {
+       (0, xk.c)() ? Tm("join_first"): (0, Rm.importClientLoad)().then((async kk => {
+         if ((0, xk.c)()) return void Tm("join_first");
+         Pm = !0, (0, Cm.p)("prefetch");
+         const mk = kk.startLoadAheadOfJoin(Lm());
+         (0, pm.h)((() => {
+           (0, xk.c)() || kk.probeWebgl2AheadOfJoin()
+         })), await mk, (0, om.b)(), (0, pm.h)(Im)
+       }), (kk => {
+         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", kk), Tm("chunk_failed")
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1265-L1266` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L386-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L386-L389) · [Before (L1265-L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1265-L1266)

```diff
-     function sm(EE) {
-       return "notEnough" === EE ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : EE
+     function wm() {
+       am.userContextManager.getCurrentUserContext().then((kk => {
+         kk.markTrafficCodeWanted()
+       }), (() => {}))
```

#### 38. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1270-L1300` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L394-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L394-L398) · [Before (L1270-L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1270-L1300)

```diff
-       const XE = {
-           sku: EE.cpSku,
-           name: EE.cpName,
-           description: EE.cpDescription,
-           icon: EE.cpIcon,
-           price: EE.cpPrice,
-           gameName: EE.cpGameName,
-           isTest: EE.cpIsTest
-         },
-         uE = EE => XE => function(EE, mE, XE) {
-           return new Promise((uE => {
-             const OE = setTimeout((() => {
-               console.warn(`Creator purchase: no answer to Buy on prompt ${EE.mC}`), zm(EE, "failed")
-             }), hm);
-             EE.waitingBuy = {
-               XC: mE,
- ... (15 more removed lines; see GitHub link above)
+       (Em ??= (0, yk.o)(zk.D).then((kk => !0 === kk), (() => !1)), Em).then((async Gk => {
+         if (!Gk || !mk()) return;
+         const Qk = await (0, Rm.loadWasmPlay)();
+         mk() && Qk.loadGameAheadOfCode(kk, mk)
+       })).catch((() => {}))
```

#### 39. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1303-L1320` → after: `L401-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L401-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L401-L444) · [Before (L1303-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1303-L1320)

```diff
-     function Bm(EE) {
-       const mE = EE;
-       "prompt" === mE.cpMsg ? function(EE) {
-         var mE;
-         if ((null === (mE = jm) || void 0 === mE ? void 0 : mE.mC) === EE.cpPromptId) return void(jm.declined ? Sm(jm.mC) : null !== jm.waitingBuy && Qm(jm.mC, jm.waitingBuy.XC));
-         const XE = {
-             mC: EE.cpPromptId,
-             close: () => {},
-             showSuccess: () => {},
-             ended: !1,
-             declined: !1,
-             waitingBuy: null
-           },
-           uE = Hm(Rm(EE, XE));
-         XE.close = uE.close, XE.showSuccess = uE.showSuccess, jm = XE, (0, OE.e)((() => {
-           XE.ended = !0, uE.close(), zm(XE, "failed"), jm === XE && (jm = null)
- ... (2 more removed lines; see GitHub link above)
+     function Om() {
+       return Promise.all([Gk.e(269), Gk.e(272)]).then((() => Gk(54518)))
+     }
+ 
+     function Km() {
+       return Gk.e(269).then((() => Gk(54524)))
+     }
+     async function bm() {
+       return await async function() {
+         if ((0, gm.c)()) {
+           if ((0, Hk.e)()) try {
+             await (0, gm.l)("wasm loads ahead");
+             const kk = await (0, Rm.importClientLoad)();
+             Pm = !0, (0, Cm.p)("prefetch"), await Promise.race([kk.startLoadAheadOfJoin(Lm()), im()]), await (0, gm.l)("wasm previews");
+             const {
+               pagePreviews: mk
+ ... (28 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1322` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L446-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L446-L447) · [Before (L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1322)

```diff
-       }(mE) : "state" === mE.cpMsg ? function(EE) {
+       }(tm),
+       function() {
```

#### 41. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1324-L1328` → after: `L449-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L449-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L449-L665) · [Before (L1324-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1324-L1328)

```diff
-           cpPromptId: mE,
-           cpState: XE
-         } = EE, uE = jm, OE = "notEnough" === XE || "notEnoughCores" === XE;
-         (null === uE || void 0 === uE ? void 0 : uE.mC) !== mE || uE.ended || OE && null === uE.waitingBuy || (OE || (uE.ended = !0), "closed" === XE || null === uE.waitingBuy ? uE.close() : "purchased" === XE && uE.showSuccess(), zm(uE, "closed" === XE ? "failed" : XE))
-       }(mE) : console.warn("Creator purchase: unknown game message", EE)
+           canUseShaderPacks: kk
+         } = Xk.featureFlags.settings;
+         var mk, Qk;
+         (0, jk.m)(kk) && !(0, jk.i)(kk) && (mk = Uk.j.getItem(lk), Qk = Date.now(), "number" !== typeof mk || Qk < mk || Qk - mk >= pk) && (0, dk.e)((() => {
+           (async function() {
+             if ("landingPage" !== ck.b.get("gameState")) return;
+             const kk = await (0, gk.g)();
+             if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.listing)) return;
+             Uk.j.setItem(lk, Date.now());
+             const {
+               followListingUpdates: mk
+             } = await Promise.all([Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(138)]).then((() => Gk(54542)));
+             await mk(kk, kk.listing) || Uk.j.removeItem(lk)
+           })().catch((kk => {
+             console.error("Failed to check the shader pack listing for an update", kk)
+           }))
+ ... (201 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1331` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L668) · [Before (L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1331)

```diff
-   9980: (EE, mE, XE) => {
+   9598: (kk, mk, Gk) => {
```

#### 43. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1335-L1343` → after: `L673-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L673-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L673-L688) · [Before (L1335-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1335-L1343)

```diff
-     var uE = XE(1530);
- 
-     function OE(EE, mE, XE) {
-       return (0, uE.e)(EE, mE, function(EE) {
-         return 6e4 * Math.ceil(EE / 6e4)
-       }(XE), {
-         month: "short",
-         day: "numeric"
-       })
+     var Qk = Gk(9613),
+       hk = Gk(39),
+       ck = Gk(822),
+       xk = Gk(1450),
+       Hk = Gk(2449),
+       Jk = Gk(9605),
+       dk = Gk(2389);
+     const Zk = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       jk = "gameServerRoute";
+     async function Mk(kk) {
+       if (!kk.ok) {
+         const mk = await kk.text().catch((() => ""));
+         return 403 === kk.status && mk === Qk.c ? "ipv6Refused" : "other"
+       }
+       const mk = await kk.json().catch((() => null));
+       return "object" === typeof mk && null !== mk && Number.isFinite(mk.version) ? "ours" : "other"
```

#### 44. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1345-L1363` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L690-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L690-L692) · [Before (L1345-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1345-L1363)

```diff
-   },
-   9945: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => CE,
-       i: () => cE,
-       j: () => IE
-     });
-     var uE = XE(86),
-       OE = XE(4642),
-       pE = XE(2032),
-       lE = XE(2210),
-       UE = XE(1441),
-       DE = XE(1448);
-     class qE extends OE.e {
-       constructor() {
-         super("MemberCore delegations", ((EE, mE) => pE.b.makeSocialApiRequest("/social/membercores/mine", EE, {}, {
- ... (3 more removed lines; see GitHub link above)
+     const nk = new class {
+       constructor(kk) {
+         this.deps = kk, this.autoRetriesLeft = 1, this.aliasFailedAt = null
```

#### 45. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1365-L1366` → after: `L694-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L694-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L694-L695) · [Before (L1365-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1365-L1366)

```diff
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(lE.e, "memberships")
+       hostFor(kk) {
+         return (0, Qk.n)(kk) && this.holdsAlias() ? (0, Qk.g)(kk) : kk
```

#### 46. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1368-L1373` → after: `L697-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L697-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L697-L728) · [Before (L1368-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1368-L1373)

```diff
-       async end(EE) {
-         const mE = {
-             delegationId: EE
-           },
-           XE = await this.send("/social/membercores/end", mE);
-         return "ended" === XE.outcome && this.refresh(), XE
+       async afterJoinFailed(kk, mk) {
+         let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!this.deps.enabled) return null;
+         const hk = new URL(kk).hostname;
+         return (0, Qk.m)(hk) ? await this.afterAliasJoinFailed(hk, mk, Gk) : void 0 !== mk.gameServerUnreachable && this.checksJoinsTo(hk) && this.settle(await this.check(hk)) ? "reroute" : null
+       }
+       holdsAlias() {
+         return this.deps.enabled && "cloudflare" === this.heldRoute()
+       }
+       aliasFailurePending() {
+         return null !== this.aliasFailedAt
+       }
+       hasAutoRetry() {
+         return this.autoRetriesLeft > 0
+       }
+       takeAutoRetry() {
+ ... (16 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1375-L1377` → after: `L730-L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L730-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L730-L785) · [Before (L1375-L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1375-L1377)

```diff
-       async endLockNow(EE) {
-         const mE = {
-           delegationId: EE
+       afterMatchmade(kk) {
+         if (!this.deps.enabled || null === this.aliasFailedAt) return;
+         const mk = (0, Qk.m)(new URL(kk).hostname);
+         this.deps.Ej("game_server_route", mk ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+       }
+       async checkStalledJoin(kk, mk, Gk) {
+         const Qk = new URL(kk).hostname;
+         if (!this.deps.enabled || !this.checksJoinsTo(Qk) || !await this.deps.seatLegs.whenSlow(mk)) return null;
+         const hk = this.deps.seatLegs.answered,
+           ck = await this.check(Qk);
+         return Gk() ? this.settle(ck) ? "blocked" : "reported" : "blocked" !== ck.outcome || mk.aborted || this.deps.seatLegs.answered !== hk ? null : (this.settle(ck), "blocked")
+       }
+       afterAliasJoinLeft(kk) {
+         this.deps.enabled && this.deps.Ej("game_server_route", "cf_join_left", kk)
+       }
+       afterJoined(kk) {
+ ... (40 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1379` → after: `L787-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L787-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L787-L800) · [Before (L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1379)

```diff
-         await this.send("/social/membercores/end-lock-now", mE), this.refresh()
+         const {
+           answer: Gk,
+           ms: hk
+         } = await mk;
+         return "ours" !== Gk && "ipv6Refused" !== Gk ? {
+           outcome: "cf_unreachable",
+           cfMs: 0
+         } : "none" !== (await this.probeHost(kk)).answer ? {
+           outcome: "direct_reachable",
+           cfMs: hk
+         } : {
+           outcome: "ipv6Refused" === Gk ? "blocked_ipv6" : "blocked",
+           cfMs: hk
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1381-L1385` → after: `L802-L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L802-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L802-L804) · [Before (L1381-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1381-L1385)

```diff
-       async send(EE, mE) {
-         return await pE.b.makeSocialApiRequest(EE, await DE.userContextManager.getCurrentUserContext(), mE, {
-           retries: 0,
-           minTimeout: 3e3
-         })
+       async reportRtt(kk, mk, Gk) {
+         const Qk = "ours" === (await this.probeHost(kk)).answer ? await this.probeHost(kk) : null;
+         "ours" === (null === Qk || void 0 === Qk ? void 0 : Qk.answer) ? this.deps.Ej("game_server_rtt", mk, Qk.ms): this.deps.Ej("game_server_rtt", Gk, 0)
```

#### 50. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1387-L1398` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L806-L807) · [Before (L1387-L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1387-L1398)

```diff
-     }
-     const CE = new qE;
- 
-     function IE() {
-       const {
-         userContext: EE
-       } = (0, UE.d)();
-       (0, uE.useEffect)((() => CE.refetchWhileShown()), []);
-       const mE = (0, OE.h)(CE, !0);
-       return mE.accountId === EE.whamm ? mE : {
-         ...mE,
-         data: null
+       probeHost(kk) {
+         return this.deps.probe(`https://${kk}/version`, 8e3)
```

#### 51. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1400-L1404` → after: `L809-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L809-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L809-L856) · [Before (L1400-L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1400-L1404)

```diff
-     }
- 
-     function cE(EE, mE) {
-       return null !== EE && 0 === EE.ownedCores && mE.loaded && null === mE.subscription
-     }
+       stored() {
+         return function(kk) {
+           if ("object" !== typeof kk || null === kk) return null;
+           const {
+             route: mk,
+             until: Gk
+           } = kk;
+           return "cloudflare" !== mk && "direct" !== mk || "number" !== typeof Gk ? null : {
+             route: mk,
+             until: Gk
+           }
+         }(this.deps.storage.getItem(jk))
+       }
+       heldRoute() {
+         const kk = this.stored();
+         return null !== kk && kk.until > this.deps.now() ? kk.route : null
+ ... (32 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1406` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L858) · [Before (L1406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1406)

```diff
-   9950: (EE, mE, XE) => {
+   42077: (kk, mk, Gk) => {
```

#### 53. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1410-L1412` → after: `L862-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L862-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L862-L863) · [Before (L1410-L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1410-L1412)

```diff
-       j: () => pE,
-       m: () => lE,
-       p: () => OE
+       k: () => nk,
+       n: () => jk
```

#### 54. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1414-L1429` → after: `L865-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L865-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L865-L868) · [Before (L1414-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1414-L1429)

```diff
-     var uE = XE(2742);
- 
-     function OE(EE, mE) {
-       var XE;
-       return null !== (XE = EE.find((EE => EE.cores >= mE))) && void 0 !== XE ? XE : null
-     }
- 
-     function pE(EE) {
-       return EE.flatMap((EE => {
-         const mE = (0, uE.K)(EE.productId);
-         return null === mE ? (console.warn(`Billing: the MemberCores placement sells ${EE.productId}, which is no MemberCore plan`), []) : [{
-           cores: mE,
-           pkg: EE
-         }]
-       })).sort(((EE, mE) => EE.cores - mE.cores))
-     }
+     var Qk = Gk(450),
+       hk = Gk(1098),
+       ck = Gk(1173),
+       xk = Gk(39);
```

#### 55. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1431-L1460` → after: `L870-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L870-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L870-L875) · [Before (L1431-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1431-L1460)

```diff
-       entitlementId: uE.F,
-       placementId: uE.N
-     };
- 
-     function UE(EE) {
-       return EE.flatMap((EE => {
-         const mE = (0, uE.K)(EE);
-         return null === mE ? (console.warn(`Billing: a MemberCore subscription can change to ${EE}, which is no MemberCore plan`), []) : [mE]
-       }))
-     }
- 
-     function DE(EE, mE) {
-       return EE.filter((EE => mE.includes(EE.cores)))
-     }
-   },
-   9956: (EE, mE, XE) => {
- ... (14 more removed lines; see GitHub link above)
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Jk = "playSessionGameNameWithVariation",
+       dk = "wasMatchmakePlayer";
```

#### 56. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1462-L1463` → after: `L877-L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L877-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L877-L879) · [Before (L1462-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1462-L1463)

```diff
-     function qE(EE) {
-       return (0, uE.useMemo)((() => null === EE ? [] : (0, lE.d)(EE)), [EE])
+     function Zk() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
+       (0, ck.h)(kk, Hk)
```

#### 57. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1466-L1476` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L882-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L882-L883) · [Before (L1466-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1466-L1476)

```diff
-     function CE(EE) {
-       let {
-         subscription: mE,
-         reload: XE
-       } = EE;
-       const uE = qE(DE(mE) ? mE.actions.changeTo : null);
-       return null === mE || 0 === uE.length ? null : {
-         subscription: mE,
-         levels: uE,
-         reload: XE
-       }
+     function jk() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).setItem(dk, !0)
```

#### 58. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1479-L1492` → after: `L886-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L886-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L886-L888) · [Before (L1479-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1479-L1492)

```diff
-     function IE(EE) {
-       var mE;
-       let {
-         subscription: XE
-       } = EE;
-       const uE = DE(XE),
-         pE = qE(uE ? XE.actions.changeAtRenewalTo : null),
-         lE = uE ? XE.info.pendingProductId : null,
-         UE = null === lE ? null : null !== (mE = (0, OE.K)(lE)) && void 0 !== mE ? mE : null;
-       return null === XE || 0 === pE.length && null === UE ? null : {
-         subscription: XE,
-         levels: pE,
-         movingTo: UE
-       }
+     function Mk() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l;
+       return (0, ck.c)(kk, Hk)
```

#### 59. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1503-L1527` → after: `L892-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L892-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L892-L911) · [Before (L1503-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1503-L1527)

```diff
-       const mE = (0, pE.useMemberCorePlansSold)(),
-         {
-           offer: XE,
-           purchaseUnderWay: uE,
-           notice: OE,
-           subscribeHeld: DE,
-           mountedRef: qE,
-           checkOut: CE,
-           retry: IE
-         } = (0, UE.h)(cE, EE);
-       let LE = null;
-       return mE && "unavailable" !== (null === XE || void 0 === XE ? void 0 : XE.kind) ? "loaded" === (null === XE || void 0 === XE ? void 0 : XE.kind) && (LE = (0, lE.j)(XE.packages)) : LE = [], {
-         plans: LE,
-         loadFailed: mE && "loadFailed" === (null === XE || void 0 === XE ? void 0 : XE.kind),
-         retry: IE,
-         purchaseUnderWay: uE || DE,
- ... (9 more removed lines; see GitHub link above)
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xk.l;
+       const Gk = (0, ck.c)(mk, Hk),
+         Zk = function(kk) {
+           const mk = kk.getItem(Jk);
+           return "string" !== typeof mk ? null : mk
+         }(mk),
+         jk = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk.l).getItem(dk)
+         }(mk);
+       let Mk;
+       return Mk = null !== Gk && null !== Zk && (0, ck.d)(mk, Hk) && function(kk, mk, Gk) {
+           const hk = (0, Qk.Cb)(kk),
+             ck = (0, Qk.Cb)(mk),
+             xk = (0, Qk.wb)(kk),
+             Hk = (0, Qk.wb)(mk);
+           return !(hk !== ck || !Gk) || hk === ck && xk === Hk
+ ... (4 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1530` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L914) · [Before (L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1530)

```diff
-   9958: (EE, mE, XE) => {
+   42074: (kk, mk, Gk) => {
```

#### 61. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1532` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L916) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1532)

```diff
-       e: () => PE,
+       b: () => Tk,
```

#### 62. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1535-L1558` → after: `L919-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L919-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L919-L942) · [Before (L1535-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1535-L1558)

```diff
-     var uE = XE(86),
-       OE = XE(4753),
-       pE = XE(4745),
-       lE = XE(170),
-       UE = XE(1441),
-       DE = XE(2210),
-       qE = XE(2714),
-       CE = XE(4803),
-       IE = XE(5088),
-       cE = XE(5096),
-       LE = XE(5080),
-       ME = XE(4731),
-       eE = XE(4735);
- 
-     function AE(EE, mE) {
-       let {
- ... (8 more removed lines; see GitHub link above)
+     var Qk = Gk(757),
+       hk = Gk(151),
+       ck = Gk(1001),
+       xk = Gk(5656),
+       Hk = Gk(749),
+       Jk = Gk(3889),
+       dk = Gk(450),
+       Zk = Gk(760),
+       jk = Gk(2418),
+       Mk = Gk(1567),
+       nk = Gk(6937),
+       ek = Gk(110),
+       Xk = Gk(822),
+       Uk = Gk(2300),
+       gk = Gk(780),
+       lk = Gk(42077),
+ ... (8 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1560-L1562` → after: `L944-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L944-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L944-L946) · [Before (L1560-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1560-L1562)

```diff
-     function PE(EE) {
-       var mE;
-       return null !== (mE = EE.pendingProductId) && void 0 !== mE ? mE : EE.productId
+     function Tk() {
+       var kk, mk;
+       return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (mk = navigator.language) && void 0 !== mk ? mk : "none"], "En-Gb"]
```

#### 64. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1565-L1658` → after: `L949-L994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L949-L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L949-L994) · [Before (L1565-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1565-L1658)

```diff
-     function oE(EE, mE) {
-       var XE;
-       const {
-         userContext: OE
-       } = (0, UE.d)(), oE = (0, qE.usePurchasesAllowed)(), JE = mE && oE, TE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.placementId) && void 0 !== XE ? XE : null, yE = (0, uE.useRef)(EE);
-       yE.current = EE;
-       const [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(!1), [zE, QE] = (0, uE.useState)(!1), [SE, iE] = (0, uE.useState)(null), [sE, RE] = (0, uE.useState)(0);
-       (0, uE.useEffect)((() => {
-         if (!JE) return;
-         let EE = !1;
-         const mE = () => {
-           (async function(EE) {
-             var mE, XE;
-             const [uE, OE] = await Promise.all([(0, eE.getBillingClient)().getSubscriptions(), null === EE ? [] : (0, ME.h)(EE.placementId)]), pE = void 0 === (null === EE || void 0 === EE ? void 0 : EE.renewalPlacementIdOf) ? void 0 : AE(uE, EE.entitlementId), lE = void 0 === pE … [truncated]
-             return [uE, null === lE ? OE : await (0, ME.h)(lE)]
-           })(yE.current).then((mE => {
- ... (78 more removed lines; see GitHub link above)
+     function vk(kk, mk, Gk, vk, Sk) {
+       const uk = (0, Qk.j)(mk) ? (0, Qk.t)(mk) : null,
+         Dk = kk.isLoggedIn() && void 0 !== (0, hk.e)(ck.l, Xk.siteUsed) ? (0, Rk.i)() : null,
+         {
+           review: ak
+         } = (0, Lk.c)(),
+         wk = {
+           cookies: (0, Uk.getAllCookiesForGameNameWithVariation)(mk),
+           isMobile: (0, ek.isMobile)(),
+           isUsingCustomGameTexturePack: null !== uk && Sk(uk),
+           generalCookies: {
+             joinDiscord: !!pk.j.getItem("DiscordPressed"),
+             newGo: nk.d,
+             ...(0, Ck.h)(kk.getMetricsCookies()),
+             trafficCode: vk,
+             compliance: ek.compliance,
+ ... (30 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1660-L1674` → after: `L996-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L996-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L996-L1002) · [Before (L1660-L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1660-L1674)

```diff
-         },
-         reload: function() {
-           jE(!1), RE((EE => EE + 1))
-         }
-       }
-     }
-   },
-   9696: (EE, mE, XE) => {
-     function uE(EE) {
-       let mE = pE[EE];
-       const XE = EE.split(" ");
-       if (XE.splice(XE.length - 2, 2), XE.length > 0) {
-         const EE = XE.join(" "),
-           uE = OE[EE];
-         uE && (mE = uE)
+         };
+       return null !== uk && (0, dk.rc)(uk) ? (wk.lobbyName = (0, Qk.i)(uk, (0, Qk.r)(mk), Gk), {
+         roomName: `classic_${Zk.f}`,
+         joinOptions: wk
+       }) : {
+         roomName: mk,
+         joinOptions: wk
```

#### 66. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1708` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1006) · [Before (L1708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1708)

```diff
-   9835: (EE, mE, XE) => {
+   42107: (kk, mk, Gk) => {
```

#### 67. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1710` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1008) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1710)

```diff
-       c: () => uE
+       e: () => hk
```

#### 68. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1712-L1869` → after: `L1010-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1010-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1010-L1025) · [Before (L1712-L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1712-L1869)

```diff
-     const uE = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (142 more removed lines; see GitHub link above)
+     var Qk = Gk(1561);
+ 
+     function hk(kk) {
+       const mk = Math.round(performance.now());
+       if ("finish" === kk.step) {
+         const {
+           tookMs: Gk,
+           ...hk
+         } = kk;
+         (0, Qk.logClientMeasurement)("wasm_load_ahead", {
+           ms: mk,
+           took: Math.round(Gk)
+         }, hk)
+       } else(0, Qk.logClientMeasurement)("wasm_load_ahead", {
+         ms: mk
+       }, kk)
```

#### 69. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1872` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1028) · [Before (L1872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1872)

```diff
-   9682: (EE, mE, XE) => {
+   9613: (kk, mk, Gk) => {
```

#### 70. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1874-L1876` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1030-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1030-L1031) · [Before (L1874-L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1874-L1876)

```diff
-       b: () => AE,
-       f: () => PE,
-       h: () => ME,
+       c: () => Jk,
+       g: () => hk,
```

#### 71. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1878` → after: `L1033-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1033-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1033-L1034) · [Before (L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1878)

```diff
-       l: () => cE
+       m: () => xk,
+       n: () => Hk
```

#### 72. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1880-L1886` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1036) · [Before (L1880-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1880-L1886)

```diff
-     var uE = XE(9691),
-       OE = XE(9701),
-       pE = XE(9696),
-       lE = XE(170);
-     const UE = new Set(["Air", "Unloaded", "temp"]),
-       DE = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       qE = new Set(uE.f);
+     const Qk = "cf-";
```

#### 73. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1889-L1890` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1039) · [Before (L1889-L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1889-L1890)

```diff
-       var mE;
-       return !UE.has(EE) && !DE.test(EE) && (null === (mE = (0, lE.e)(OE.f, EE)) || void 0 === mE ? void 0 : mE.name) === EE
+       return `${Qk}${kk}`
```

#### 74. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1894` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1043) · [Before (L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1894)

```diff
-       return qE.has(EE)
+       return kk.slice(Qk.length)
```

#### 75. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1898` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1047) · [Before (L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1898)

```diff
-       return CE(EE) || IE(EE)
+       return kk.startsWith(hk("game-server-"))
```

#### 76. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1903-L1908` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1051) · [Before (L1903-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1903-L1908)

```diff
-       return LE.includes(EE)
-     }
-     let eE = null;
- 
-     function AE() {
-       return eE ??= Object.keys(OE.f).filter(CE).sort(((EE, mE) => Number(void 0 === OE.f[EE].type) - Number(void 0 === OE.f[mE].type))), eE
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(kk)
```

#### 77. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1913` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/167.js#L1063) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/167.js#L1913)

```diff
-       return ("GrayscaleArmour" === (null === (mE = (0, lE.e)(OE.f, EE)) || void 0 === mE ? void 0 : mE.type) || Object.hasOwn(pE.d, EE)) && null !== (XE = (0, pE.f)(EE)) && void 0 !== XE ? XE : null
+       return null !== (mk = null === (Gk = (0, Qk.q)(kk)) || void 0 === Gk ? void 0 : Gk.defaultListedVariation) && void 0 !== mk ? mk : kk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/168.js#L4) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/168.js#L4-L13)

```diff
-   38503: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       FORMER_BLOCK_IMAGE_NAMES: () => uE,
-       textureAnimationData: () => OE.p,
-       textureNameToIndex: () => OE.t
-     });
-     const uE = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((EE => [EE, `${EE}_block`])));
-     var OE = XE(9704)
-   },
-   9813: (EE, mE, XE) => {
+   9605: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L16` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/168.js#L7-L8) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/168.js#L16)

```diff
-       g: () => pE
+       e: () => hk,
+       i: () => ck
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L18-L20` → after: `L10-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L10-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/168.js#L10-L417) · [Before (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/168.js#L18-L20)

```diff
-     var uE = XE(9741);
-     const OE = "Air",
-       pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+     var Qk = Gk(1104);
+     class hk extends Error {
+       constructor(kk) {
+         super("The game server didn't answer in time"), this.leg = kk, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const ck = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (392 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L5` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L4-L9) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L4-L5)

```diff
-   42844: (EE, mE, XE) => {
-     var uE = XE(42849);
+   43027: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       getShaderKitDownloads: () => Zk
+     });
+     var Qk = Gk(9621);
+     const hk = "low high ultra".split(" ");
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L7-L32` → after: `L11-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L11-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L11-L20) · [Before (L7-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L7-L32)

```diff
-     function OE(EE) {
-       for (var mE, XE, OE = 0, pE = EE.length, lE = 0; lE < EE.length;) {
-         for (mE = EE[lE], XE = 0; lE < pE && EE[lE] === mE;) ++lE, ++XE;
-         OE += uE.log2(XE) / 7 | 0, OE += uE.log2(mE >>> 0) / 7 | 0, OE += 2
-       }
-       return OE
-     }
-     mE.size = OE, mE.encode = function(EE, mE) {
-       mE || (mE = new Uint8Array(OE(EE)));
-       for (var XE, uE, pE = 0, lE = mE.length, UE = 0; UE < EE.length;) {
-         for (XE = EE[UE], uE = 0; UE < EE.length && EE[UE] === XE;) ++UE, ++uE;
-         for (; pE < lE && uE >= 128;) mE[pE++] = 128 + (127 & uE), uE >>>= 7;
-         if (pE >= lE) throw new Error("RLE buffer overflow");
-         for (mE[pE++] = uE, XE >>>= 0; pE < lE && XE >= 128;) mE[pE++] = 128 + (127 & XE), XE >>>= 7;
-         if (pE >= lE) throw new Error("RLE buffer overflow");
-         mE[pE++] = XE
- ... (10 more removed lines; see GitHub link above)
+     function ck(kk, mk) {
+       var Gk, Qk;
+       const hk = null !== (Gk = null === (Qk = /^\/\/ ?(.*)$/m.exec(mk)) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== Gk ? Gk : "";
+       return {
+         name: kk,
+         fileName: kk,
+         detail: /^[^.]*\.?/.exec(hk)[0],
+         blob: () => new Blob([mk], {
+           type: "text/plain"
+         })
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L36-L37` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L23) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L36-L37)

```diff
-   },
-   42849: (EE, mE) => {
+ 
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L39-L40` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L25-L26) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L39-L40)

```diff
-       var mE = 32;
-       return (EE &= -EE) && mE--, 65535 & EE && (mE -= 16), 16711935 & EE && (mE -= 8), 252645135 & EE && (mE -= 4), 858993459 & EE && (mE -= 2), 1431655765 & EE && (mE -= 1), mE
+       const mk = hk.indexOf(kk.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === mk ? hk.length : mk
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L42-L88` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L28-L30) · [Before (L42-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L42-L88)

```diff
-     mE.INT_BITS = 32, mE.INT_MAX = 2147483647, mE.INT_MIN = -1 << 31, mE.sign = function(EE) {
-       return (EE > 0) - (EE < 0)
-     }, mE.abs = function(EE) {
-       var mE = EE >> 31;
-       return (EE ^ mE) - mE
-     }, mE.min = function(EE, mE) {
-       return mE ^ (EE ^ mE) & -(EE < mE)
-     }, mE.max = function(EE, mE) {
-       return EE ^ (EE ^ mE) & -(EE < mE)
-     }, mE.isPow2 = function(EE) {
-       return !(EE & EE - 1) && !!EE
-     }, mE.log2 = function(EE) {
-       var mE, XE;
-       return mE = (EE > 65535) << 4, mE |= XE = ((EE >>>= mE) > 255) << 3, mE |= XE = ((EE >>>= XE) > 15) << 2, (mE |= XE = ((EE >>>= XE) > 3) << 1) | (EE >>>= XE) >> 1
-     }, mE.log10 = function(EE) {
-       return EE >= 1e9 ? 9 : EE >= 1e8 ? 8 : EE >= 1e7 ? 7 : EE >= 1e6 ? 6 : EE >= 1e5 ? 5 : EE >= 1e4 ? 4 : EE >= 1e3 ? 3 : EE >= 100 ? 2 : EE >= 10 ? 1 : 0
- ... (31 more removed lines; see GitHub link above)
+ 
+     function Hk(kk, mk) {
+       return kk.name.localeCompare(mk.name)
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L90-L139` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L32-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L32-L41) · [Before (L90-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L90-L139)

```diff
-   },
-   42839: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       emptyColumnHeight: () => JE,
-       loadHeatmapSchematic: () => TE,
-       readSchematicBlocks: () => yE
-     });
-     var uE = XE(3453),
-       OE = XE.n(uE),
-       pE = XE(3414),
-       lE = XE(42844),
-       UE = XE(939),
-       DE = XE(9704),
-       qE = XE(42851);
-     const CE = [{
-         name: "x",
- ... (34 more removed lines; see GitHub link above)
+ 
+     function Jk(kk) {
+       const mk = new Map,
+         Gk = [];
+       for (const [Qk, xk] of kk) {
+         var hk;
+         const kk = Qk.indexOf("/");
+         if (-1 === kk) {
+           Qk.endsWith(".wgsl") && Gk.push(ck(Qk, xk));
+           continue
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L141-L157` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L43-L67) · [Before (L141-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L141-L157)

```diff
-       }],
-       cE = OE().Type.forSchema({
-         type: "record",
-         fields: IE
-       }),
-       LE = OE().Type.forSchema({
-         type: "record",
-         fields: [...IE, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...CE, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+         const Hk = Qk.slice(0, kk),
+           Jk = null !== (hk = mk.get(Hk)) && void 0 !== hk ? hk : new Map;
+         Jk.set(Qk.slice(kk + 1), xk), mk.set(Hk, Jk)
+       }
+       const Jk = [...mk].map((kk => {
+           let [mk, Gk] = kk;
+           return function(kk, mk) {
+             var Gk;
+             const hk = mk.get("pack.json");
+             return {
+               name: hk && null !== (Gk = JSON.parse(hk).name) && void 0 !== Gk ? Gk : kk,
+               fileName: `${kk}.zip`,
+               detail: [...mk.keys()].join(", "),
+               blob: () => {
+                 const Gk = (0, Qk.b)([...mk].map((mk => {
+                   let [Gk, Qk] = mk;
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L159-L176` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L69-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L69-L72) · [Before (L159-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L159-L176)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: CE
-           }
-         }]
-       }),
-       ME = 2,
-       eE = 6,
-       AE = 16,
-       PE = 4096,
-       oE = UE.f.hI,
-       JE = -2147483648;
-     async function TE(EE) {
- ... (2 more removed lines; see GitHub link above)
+           }(mk, Gk)
+         })),
+         dk = kk => /^preset_/.test(kk.fileName),
+         Zk = kk => Number(/^default\.zip$/.test(kk.fileName));
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L178-L179` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L74-L76) · [Before (L178-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L178-L179)

```diff
-         surface: XE.surface,
-         topDown: HE(XE.columnTops)
+         packs: Jk.filter((kk => !dk(kk))).sort(((kk, mk) => Zk(mk) - Zk(kk) || Hk(kk, mk))),
+         presets: Jk.filter(dk).sort(((kk, mk) => xk(kk) - xk(mk) || Hk(kk, mk))),
+         apiFiles: Gk
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L182` → after: `L79-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L79-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L79-L109) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L182)

```diff
-     async function yE(EE, mE) {
+     const dk = Gk(43031);
+ 
+     function Zk() {
+       return Jk(new Map(dk.keys().filter((kk => kk.startsWith("./"))).sort().map((kk => [kk.slice(2), dk(kk)]))))
+     }
+   },
+   9621: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => ck
+     });
+     const Qk = Array.from({
+       length: 256
+     }, ((kk, mk) => {
+       let Gk = mk;
+       for (let Qk = 0; Qk < 8; Qk++) Gk = 1 & Gk ? 3988292384 ^ Gk >>> 1 : Gk >>> 1;
+       return Gk >>> 0
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L184-L216` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L111) · [Before (L184-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L184-L216)

```diff
-       if (EE.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const uE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength).getUint32(0, !0);
-       if (uE > eE) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const OE = (uE >= ME ? LE : cE).decode(pE.qI.from(EE.subarray(4)), 0).value;
-       if (!OE) throw new Error("The file isn't a schematic.");
-       if (0 === OE.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const UE = null !== (XE = OE.pasteOffset) && void 0 !== XE ? XE : {
-           x: 0,
-           y: 0,
-           z: 0
-         },
-         DE = [UE.x, UE.y, UE.z].map((EE => Math.floor(EE / oE))),
-         qE = OE.chunkData.map((EE => ({
-           x: EE.x + DE[0],
-           y: EE.y + DE[1],
-           z: EE.z + DE[2],
- ... (17 more removed lines; see GitHub link above)
+       const xk = [],
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L218-L254` → after: `L113-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L113-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L113-L121) · [Before (L218-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L218-L254)

```diff
-       for (const [pE, lE] of qE.entries()) {
-         const EE = CE.get(`${lE.x},${lE.y},${lE.z}`),
-           XE = [lE.x * oE, lE.y * oE, lE.z * oE],
-           uE = (mE, uE, OE) => mE < 0 || uE < 0 || OE < 0 || mE >= oE || uE >= oE || OE >= oE ? PE(XE[0] + mE, XE[1] + uE, XE[2] + OE) : EE[IE(mE, uE, OE)],
-           OE = `${lE.x},${lE.z}`;
-         let UE = TE.get(OE);
-         void 0 === UE && (UE = {
-           chunkX: lE.x,
-           chunkZ: lE.z,
-           heights: new Int32Array(oE * oE).fill(JE),
-           colours: new Uint8Array(oE * oE * 3)
-         }, TE.set(OE, UE));
-         for (let pE = 0; pE < oE; pE++)
-           for (let OE = 0; OE < oE; OE++)
-             for (let lE = 0; lE < oE; lE++) {
-               const DE = EE[IE(pE, OE, lE)];
- ... (21 more removed lines; see GitHub link above)
+       let Jk = 0;
+       for (const nk of kk) {
+         const kk = Gk.encode(nk.name),
+           mk = Gk.encode(nk.text),
+           ck = hk(mk),
+           dk = new DataView(new ArrayBuffer(30));
+         dk.setUint32(0, 67324752, !0), dk.setUint16(4, 20, !0), dk.setUint16(6, 2048, !0), dk.setUint16(8, 0, !0), dk.setUint16(10, Qk.time, !0), dk.setUint16(12, Qk.date, !0), dk.setUint32(14, ck, !0), dk.setUint32(18, mk.length, !0), dk.setUint32(22, mk.length, !0), dk.setUint1 … [truncated]
+         const Zk = new DataView(new ArrayBuffer(46));
+         Zk.setUint32(0, 33639248, !0), Zk.setUint16(4, 20, !0), Zk.setUint16(6, 20, !0), Zk.setUint16(8, 2048, !0), Zk.setUint16(10, 0, !0), Zk.setUint16(12, Qk.time, !0), Zk.setUint16(14, Qk.date, !0), Zk.setUint32(16, ck, !0), Zk.setUint32(20, mk.length, !0), Zk.setUint32(24, m … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L259-L261` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L184-L185) · [Before (L259-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L259-L261)

```diff
-       if (0 === EE) return !0;
-       const mE = DE.f[EE];
-       return void 0 === mE || mE.Oc || mE.transTex || !1 === mE.solid
+       var mk = ck(kk);
+       return Gk(mk)
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L265-L308` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L189-L191) · [Before (L265-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L265-L308)

```diff
-       let mE = 1 / 0,
-         XE = -1 / 0,
-         uE = 1 / 0,
-         OE = -1 / 0;
-       for (const {
-           chunkX: ME,
-           chunkZ: eE,
-           heights: AE
-         }
-         of EE) AE.forEach(((EE, pE) => {
-         if (EE === JE) return;
-         const lE = ME * oE + pE % oE,
-           UE = eE * oE + Math.floor(pE / oE);
-         mE = Math.min(mE, lE), XE = Math.max(XE, lE), uE = Math.min(uE, UE), OE = Math.max(OE, UE)
-       }));
-       const pE = XE - mE + 1,
- ... (28 more removed lines; see GitHub link above)
+       if (!Gk.o(Qk, kk)) {
+         var mk = new Error("Cannot find module '" + kk + "'");
+         throw mk.code = "MODULE_NOT_FOUND", mk
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L311-L316` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L195-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L195-L197) · [Before (L311-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L311-L316)

```diff
- 
-     function hE() {
-       return new Promise((EE => {
-         setTimeout(EE, 0)
-       }))
-     }
+     hk.keys = function() {
+       return Object.keys(Qk)
+     }, hk.resolve = ck, kk.exports = hk, hk.id = 43031
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L318-L328` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L199-L200) · [Before (L318-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L318-L328)

```diff
-   42851: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => OE
-     });
-     var uE = XE(42857);
-     async function OE() {
-       const {
-         averageColors: EE
-       } = await XE.e(9).then((() => XE(39106)));
-       return new uE.b(EE)
-     }
+   43040: kk => {
+     kk.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L330-L369` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L202-L203) · [Before (L330-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L330-L369)

```diff
-   42857: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => UE,
-       f: () => lE
-     });
-     var uE = XE(9704);
-     const OE = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       pE = [150, 150, 150],
-       lE = -2147483648;
-     class UE {
-       constructor(EE) {
-         this.averages = EE, this.byId = new Map
-       }
- ... (24 more removed lines; see GitHub link above)
+   43043: kk => {
+     kk.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L371-L378` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L205-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/169.js#L205-L329) · [Before (L371-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/169.js#L371-L378)

```diff
-   9813: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => OE,
-       g: () => pE
-     });
-     var uE = XE(9741);
-     const OE = "Air",
-       pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   43045: kk => {
+     kk.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43054: kk => {
+     kk.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43063: kk => {
+     kk.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43072: kk => {
+     kk.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43080: kk => {
+     kk.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43084: kk => {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L4-L293) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   42588: (EE, mE, XE) => {
+   13320: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => qk
+     });
+     var Qk = Gk(1500),
+       hk = Gk(1288),
+       ck = Gk(1291),
+       xk = Gk.n(ck),
+       Hk = Gk(68),
+       Jk = Gk(1958),
+       dk = Gk(4999),
+       Zk = Gk(1424),
+       jk = Gk(4002),
+       Mk = Gk(1922),
+       nk = Gk(4925),
+       ek = Gk(4639),
+ ... (274 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L11` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L295) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L6-L11)

```diff
-       getBlockFaces: () => cE,
-       getBlockTextureUrl: () => LE,
-       getIngameIconUrl: () => AE,
-       getItemIconUrl: () => eE,
-       getItemTextureUrl: () => ME,
-       getParticleTextureUrl: () => PE
+       default: () => tm
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L13-L19` → after: `L297-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L297-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L297-L329) · [Before (L13-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L13-L19)

```diff
-     var uE = XE(9778),
-       OE = XE(9701),
-       pE = XE(13280),
-       lE = XE(6188);
-     const UE = new Set,
-       DE = new Set;
-     let qE = null;
+     var Qk = Gk(1500),
+       hk = Gk(439),
+       ck = Gk(5240),
+       xk = Gk(5189),
+       Hk = Gk(5259),
+       Jk = Gk(6507),
+       dk = Gk(1424),
+       Zk = Gk(39),
+       jk = Gk(2300),
+       Mk = Gk(1770),
+       nk = Gk(1913),
+       ek = Gk(1291),
+       Xk = Gk.n(ek),
+       Uk = Gk(2214),
+       gk = Gk(68),
+       lk = Gk(87),
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L22-L24` → after: `L332-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L332-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L332-L426) · [Before (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L22-L24)

```diff
-       UE.has(EE) || (UE.add(EE), DE.add(EE), qE ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${DE.size} names`, [...DE]), DE.clear(), qE = null
-       }), 1e3))
+       let {
+         gameNameWithVariation: mk
+       } = kk;
+       const Gk = (0, Sk.C)(mk),
+         [Qk, hk] = (0, gk.useState)(null);
+       if ((0, gk.useEffect)((() => {
+           if (!Gk) return;
+           let kk = !0;
+           return Promise.all([(0, uk.h)(Gk), (0, ak.d)()]).then((mk => {
+             let [Gk] = mk;
+             kk && hk(Gk)
+           })).catch((kk => {
+             console.error(`Failed to load the page copy for ${Gk.name}`, kk)
+           })), () => {
+             kk = !1
+           }
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L28-L31` → after: `L656-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L656-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L656-L672) · [Before (L28-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L28-L31)

```diff
-       try {
-         return (0, pE.getDefaultTexture)(EE, mE).url
-       } catch {
-         return CE(EE), null
+       const Gk = Zm.i[kk.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, xk.c)(kk, "large"),
+         badges: [],
+         category: kk.gameCategory,
+         title: void 0 !== (null === Gk || void 0 === Gk ? void 0 : Gk.title) ? mk(Gk.title) : kk.name,
+         variationTitle: null,
+         description: void 0 !== (null === Gk || void 0 === Gk ? void 0 : Gk.description) ? mk(Gk.description) : kk.description,
+         ownerSocialPreviewWithoutLocation: "owner" in kk ? kk.owner : null,
+         ccu: kk.ccu,
+         favourites: kk.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in kk ? kk.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L36-L38` → after: `L677-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L677-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L677-L688) · [Before (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L36-L38)

```diff
-       var mE, XE;
-       const pE = OE.f[EE];
-       if (!pE || pE.itemTexture || !pE.textureInfo) return null;
+       var mk, Gk, Qk;
+       return null !== (mk = null !== (Gk = (0, am.k)() ? function(kk) {
+         for (const [mk, Gk] of Object.entries(wm)) {
+           const Qk = [mk, ...Gk.map((kk => (0, Gm.Ab)(mk, kk)))];
+           if (Qk.includes(kk)) return Qk
+         }
+         return null
+       }(kk) : null) && void 0 !== Gk ? Gk : null === (Qk = Zm.e[kk]) || void 0 === Qk ? void 0 : Qk.listedVariations) && void 0 !== mk ? mk : null
+     }
+     const bm = (0, jm.e)() ? (0, gk.lazy)((() => Promise.all([Gk.e(314), Gk.e(308), Gk.e(312), Gk.e(316), Gk.e(295)]).then((() => Gk(44382))))) : null;
+ 
+     function tm() {
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L40-L50` → after: `L690-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L690-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L690-L696) · [Before (L40-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L40-L50)

```diff
-         textureInfo: UE,
-         texturePerSide: DE
-       } = pE, qE = EE => {
-         return "string" === typeof(mE = DE && Array.isArray(UE) ? UE[DE[EE]] : UE) ? IE(mE, lE.f.BLOCK) : mE && "object" === typeof mE && "animTextures" in mE ? IE((0, uE.f)(mE), lE.f.BLOCK) : null;
-         var mE
-       }, CE = qE(2);
-       return CE ? {
-         top: CE,
-         left: null !== (mE = qE(4)) && void 0 !== mE ? mE : CE,
-         right: null !== (XE = qE(0)) && void 0 !== XE ? XE : CE
-       } : null
+         gameNameWithVariation: kk
+       } = (0, zk.v)();
+       if ((0, gk.useEffect)(im.m, []), kk && (0, km.o)(kk)) return (0, Yk.jsx)(Bm, {
+         urlId: kk
+       }, kk);
+       const mk = kk && (0, mm.j)(kk) ? kk : "firstParty";
+       return (0, Yk.jsx)(Wm, {}, mk)
```

#### 8. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L54` → after: `L700-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L700-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L700-L740) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L54)

```diff
-       return IE(EE.replace(/\.png$/, ""), lE.f.BLOCK)
+       let {
+         urlId: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, dk.F)(), {
+         userContext: Qk,
+         isUserContextUpdating: hk
+       } = (0, Rk.b)(), ck = (0, gk.useMemo)((() => (0, Vk.g)(mk)), [mk]);
+       (0, gk.useMemo)((() => {
+         if (null === ck) return;
+         const kk = Nk.userContextManager.peekCurrentUserContext();
+         (null !== kk ? Bk.b.getGame(kk, ck.schematicId) : Nk.userContextManager.getCurrentUserContext().then((kk => Bk.b.getGame(kk, ck.schematicId)))).catch((kk => {
+           null === (0, Bk.g)(kk) && console.error(`Failed to get the custom game ${ck.schematicId}`, kk), (0, Vk.c)(mk)
+         }))
+       }), [ck, mk]);
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L59-L60` → after: `L790-L1393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L790-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L790-L1393) · [Before (L59-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L59-L60)

```diff
-       const XE = OE.f[EE];
-       return IE(null !== (mE = null === XE || void 0 === XE ? void 0 : XE.itemTexture) && void 0 !== mE ? mE : "string" === typeof(null === XE || void 0 === XE ? void 0 : XE.textureInfo) ? XE.textureInfo : EE, lE.f.ITEM)
+       im = Um.gameNameWithVariation, (0, gk.useEffect)((() => {
+         if (!Sm.e.has(im)) return um.d.setViewingGame(im), () => {
+           um.d.setViewingGame(null)
+         }
+       }), [im]);
+       const [Dm, am] = (0, gk.useState)(""), wm = gk.useRef(null), [tm, Bm] = (0, gk.useState)(), Wm = (0, mm.j)(qm.gameNameWithVariation), zm = (0, gk.useMemo)((() => Wm ? null : function(kk, mk, Gk) {
+         var Qk, hk;
+         const ck = Zm.e[kk];
+         return (0, Em.F)(ck) ? null : {
+           listedVariations: Km(kk),
+           backgroundImage: (0, xk.i)(kk, (0, xk.b)(ck)),
+           badges: (0, jk.filterBadges)(ck.badges),
+           category: ck.type,
+           title: Gk(ck.title),
+           variationTitle: ck.variationTitle ? Gk(ck.variationTitle) : null,
+           description: Gk(ck.description),
+ ... (588 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L64-L65` → after: `L1397-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1397-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L1397-L1430) · [Before (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L64-L65)

```diff
-       var mE, XE;
-       return OE.f[EE] ? null !== (mE = null === (XE = cE(EE)) || void 0 === XE ? void 0 : XE.top) && void 0 !== mE ? mE : ME(EE) : null
+       let {
+         variation: mk,
+         isSelected: Gk,
+         children: hk
+       } = kk;
+       const dk = Zm.e[mk],
+         jk = (0, xk.i)(mk, (0, xk.l)(dk)),
+         Mk = (0, ck.e)(jk),
+         nk = (0, Hk.g)([(0, xk.e)(mk, (0, xk.b)(dk))]);
+       return (0, Yk.jsxs)(Qk.c, {
+         as: Ak.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, Sk.w)(mk),
+         replace: !0,
+         className: Xk()("GameInformationVariation", Jk.f, {
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L69` → after: `L1451-L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1451-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L1451-L1492) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L69)

```diff
-       return IE(EE, lE.f.ICON)
+       let {
+         info: mk,
+         className: Gk
+       } = kk;
+       const {
+         statusText: Qk,
+         rowText: hk
+       } = (0, nk.e)();
+       return (0, ek.jsxs)("div", {
+         className: Mk()("GameApprovalInfoDetails", Gk),
+         children: [(0, ek.jsxs)("div", {
+           className: Mk()("GameApprovalInfoSummary", mk.overallPassed ? "Passed" : "Failed"),
+           children: [(0, ek.jsx)(Zk.c, {
+             name: mk.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, ek.jsx)("span", {
+             children: Qk(mk.status)
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L73-L80` → after: `L1499-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1499-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L1499-L1600) · [Before (L73-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L73-L80)

```diff
-       try {
-         return Object(function() {
-           var EE = new Error("Cannot find module 'undefined'");
-           throw EE.code = "MODULE_NOT_FOUND", EE
-         }())
-       } catch {
-         return CE(EE), null
-       }
+       gk.NotificationProvider.showCustomPopup({
+         body: () => (0, ek.jsx)(qk, {
+           ...kk
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function qk(kk) {
+       let {
+         schematicId: mk,
+         canOverride: Gk,
+         onApprovalChanged: jk
+       } = kk;
+ ... (86 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L83` → after: `L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L1603) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L83)

```diff
-   9835: (EE, mE, XE) => {
+   9629: (kk, mk, Gk) => {
```

#### 14. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L85` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L1605-L1606) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L85)

```diff
-       c: () => uE
+       b: () => Hk,
+       e: () => xk
```

#### 15. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L88-L214` → after: `L1611-L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1611-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/170.js#L1611-L1676) · [Before (L88-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/170.js#L88-L214)

```diff
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
- ... (111 more removed lines; see GitHub link above)
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
+     };
+ 
+     function xk() {
+       const {
+         t: kk,
+         selectedLanguage: mk
+       } = (0, hk.F)();
+       return {
+         statusText: mk => kk(ck[mk]),
+         rowText: Gk => {
+ ... (50 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/171.js#L4-L584) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   9924: (EE, mE, XE) => {
+   42183: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Jk,
+       f: () => Xk,
+       g: () => Zk,
+       h: () => Hk,
+       i: () => jk,
+       m: () => ek,
+       o: () => xk,
+       p: () => nk
+     });
+     var Qk = Gk(2300);
+     let hk = !1;
+     const ck = [];
+ 
+     function xk(kk) {
+ ... (565 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L7-L43` → after: `L587-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L587-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/171.js#L587-L676) · [Before (L7-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/171.js#L7-L43)

```diff
-       e: () => DE
-     });
-     var uE = XE(4976),
-       OE = XE(4016),
-       pE = XE(5193),
-       lE = XE(1412);
- 
-     function UE(EE) {
-       let {
-         item: mE
-       } = EE;
-       if ("giftVoucher" === mE.kind) {
-         const EE = (0, uE.c)(mE.pack);
-         return null === EE ? null : (0, lE.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: EE,
- ... (21 more removed lines; see GitHub link above)
+       c: () => Uk,
+       f: () => gk,
+       g: () => Zk,
+       h: () => ek,
+       k: () => Mk,
+       m: () => dk,
+       o: () => nk,
+       s: () => jk
+     });
+     var Qk = Gk(41412);
+     const hk = {
+       memoryBytes: () => 0,
+       busy: () => !1
+     };
+     let ck = null,
+       xk = null,
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L47-L549` → after: `L680-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L680-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/171.js#L680-L713) · [Before (L47-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/171.js#L47-L549)

```diff
-       switch (EE.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, OE.e)(EE.pack), detail: mE("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: mE("metaInventory:xpBoostTitle", {
-               multiplier: EE.multiplier
-             }), detail: mE("metaInventory:xpBoostDetail", {
-               minutes: EE.minutes
-             })
-           };
-         case "gameGold":
-           return {
-             title: mE(`metaInventory:goldTitle_${EE.currency}`, {
- ... (487 more removed lines; see GitHub link above)
+       return Hk(mk) > Hk(kk) ? mk : kk
+     }
+   },
+   9655: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Qk,
+       h: () => ck,
+       k: () => Hk,
+       n: () => dk
+     });
+     const Qk = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((kk => `Key${kk}`)), ...Array.from({
+         length: 10
+       }, ((kk, mk) => `Digit${mk}`)), ...Array.from({
+         length: 12
+       }, ((kk, mk) => `F${mk+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L4-L7)

```diff
-   9924: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => UE,
-       e: () => DE
+   43895: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => gm
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L9-L12` → after: `L8-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L8-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L8-L60) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L9-L12)

```diff
-     var uE = XE(4976),
-       OE = XE(4016),
-       pE = XE(5193),
-       lE = XE(1412);
+     Gk(7901), Gk(9701), Gk(9657);
+     var Qk = Gk(68),
+       hk = Gk(7888),
+       ck = Gk(1424),
+       xk = Gk(7810),
+       Hk = Gk(1807),
+       Jk = Gk(1922),
+       dk = Gk(1976),
+       Zk = Gk(1913),
+       jk = Gk(2005),
+       Mk = Gk(9685),
+       nk = Gk(9692),
+       ek = Gk(7884),
+       Xk = Gk(9720),
+       Uk = Gk(1500),
+       gk = Gk(1762),
+ ... (37 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L16` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L64-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L64-L67) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L16)

```diff
-         item: mE
+         names: mk,
+         assets: Gk,
+         picked: Qk,
+         onPick: hk
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L18-L42` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L69-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L69-L77) · [Before (L18-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L18-L42)

```diff
-       if ("giftVoucher" === mE.kind) {
-         const EE = (0, uE.c)(mE.pack);
-         return null === EE ? null : (0, lE.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: EE,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const XE = function(EE) {
-         switch (EE.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: EE.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       const ck = (0, ik.b)();
+       return (0, vk.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (ck ? mk : mk.slice(0, Sk)).map((kk => (0, vk.jsx)(uk, {
+           name: kk,
+           assets: Gk,
+           picked: kk === Qk,
+           onPick: hk
+         }, kk)))
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L82-L97` → after: `L82-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L82-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L82-L129) · [Before (L82-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L82-L97)

```diff
-       const mE = new Map;
-       for (const OE of EE) {
-         var XE;
-         const EE = uE(OE);
-         mE.set(EE, [...null !== (XE = mE.get(EE)) && void 0 !== XE ? XE : [], OE])
-       }
-       return [...mE.entries()].map((EE => {
-         let [mE, XE] = EE;
-         return {
-           key: mE,
-           items: [...XE].sort(((EE, mE) => {
-             var XE, uE;
-             return (null !== (XE = EE.expiresAt) && void 0 !== XE ? XE : 1 / 0) - (null !== (uE = mE.expiresAt) && void 0 !== uE ? uE : 1 / 0) || EE.createdAt - mE.createdAt
-           }))
-         }
-       }))
+       let {
+         picked: mk,
+         assets: Gk,
+         onPick: hk
+       } = kk;
+       const {
+         t: xk
+       } = (0, ck.F)(), [Hk, Jk] = (0, Qk.useState)((() => (0, Rk.j)(mk) ? "symbols" : "items")), [dk, Zk] = (0, Qk.useState)(""), jk = (0, Tk.m)(dk), Mk = "" !== jk, {
+         shown: nk,
+         total: ek
+       } = (0, Qk.useMemo)((() => (0, Tk.c)(Hk, jk)), [Hk, jk]), Xk = (0, Qk.useMemo)((() => [{
+         value: "items",
+         label: xk("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: xk("creatorMonetise:iconKind_symbols")
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L99-L116` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L131-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L131-L136) · [Before (L99-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L99-L116)

```diff
-     XE.d(mE, {
-       d: () => OE
-     })
-   },
-   38364: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => LE
-     });
-     var uE = XE(86),
-       OE = XE(1595),
-       pE = XE(1530),
-       lE = XE(129),
-       UE = XE(38366),
-       DE = XE(1441),
-       qE = XE(1991),
-       CE = XE(2306),
- ... (2 more removed lines; see GitHub link above)
+     var wk = Gk(9729),
+       Ek = Gk(7939),
+       Yk = Gk(771),
+       Ok = Gk(4156),
+       Kk = Gk(5436),
+       bk = Gk(5482);
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L121-L123` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L140) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L121-L123)

```diff
-         onRenamed: XE,
-         passEscape: LE = !1,
-         autoFocus: ME = !1
+         code: mk
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L127-L192` → after: `L144-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L144-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L144-L149) · [Before (L127-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L127-L192)

```diff
-       } = (0, pE.F)(), {
-         userContext: AE
-       } = (0, DE.d)(), [PE, oE] = (0, uE.useState)(null !== (mE = AE.getPlayerName()) && void 0 !== mE ? mE : ""), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(!1), HE = (0, uE.useRef)(null), hE = (0, uE.useRef)(XE);
-       hE.current = XE;
-       const jE = (0, uE.useRef)(!0);
- 
-       function zE(EE) {
-         EE !== PE && ((0, OE.l)(EE) ? (EE = (0, OE.p)(EE), TE(eE("homePage:nameCharacters"))) : TE(null), HE.current && (HE.current.value = EE), oE(EE))
-       }
-       return (0, uE.useEffect)((() => (jE.current = !0, () => {
-         jE.current = !1
-       })), []), (0, uE.useEffect)((() => {
-         var EE;
-         oE(null !== (EE = AE.getPlayerName()) && void 0 !== EE ? EE : "")
-       }), [AE]), (0, uE.useEffect)((() => {
-         const EE = HE.current;
- ... (50 more removed lines; see GitHub link above)
+       } = (0, ck.F)(), [hk, xk] = (0, bk.m)(), Jk = (0, Qk.useRef)(null), dk = Gk(hk ? "general:copied" : "general:copy");
+       return (0, vk.jsxs)("div", {
+         className: "CodeSnippet",
+         children: [(0, vk.jsx)("pre", {
+           ref: Jk,
+           className: "CodeSnippetText",
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L197-L209` → after: `L169-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L169-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L169-L181) · [Before (L197-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L197-L209)

```diff
-   },
-   38382: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => IE,
-       e: () => CE
-     });
-     var uE = XE(1530),
-       OE = XE(129),
-       pE = XE(7252),
-       lE = XE(1441),
-       UE = XE(1991),
-       DE = XE(1897),
-       qE = XE(1412);
+     var Bk = Gk(9920);
+     const Nk = {
+       product: {
+         promptMethod: "api.promptProductPurchase",
+         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
+         idParam: "productId"
+       },
+       membership: {
+         promptMethod: "api.promptMembershipPurchase",
+         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
+         idParam: "membershipId"
+       }
+     };
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L211-L212` → after: `L183-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L183-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L183-L190) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L211-L212)

```diff
-     function CE(EE) {
-       return OE.featureFlags.useLogin && (null !== EE.loggedInInfo || EE.isLoggedIn())
+     function Wk(kk, mk, Gk) {
+       const Qk = JSON.stringify(mk),
+         {
+           promptMethod: hk,
+           callback: ck,
+           idParam: xk
+         } = Nk[kk];
+       return [`// ${Gk.prompt}`, `// ${hk}(playerId, ${Qk})`, "", ck, `\tif (${xk} === ${Qk}) {`, `\t\t// ${Gk.grant}`, "\t}", "}"].join("\n")
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L217` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L195-L196) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L217)

```diff
-         className: mE
+         kind: mk,
+         sku: Gk
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L236` → after: `L200-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L200-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L200-L219) · [Before (L221-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L221-L236)

```diff
-       } = (0, uE.F)(), {
-         userContext: OE
-       } = (0, lE.d)();
-       return CE(OE) ? (0, qE.jsxs)(UE.P, {
-         onClick: () => {
-           (0, pE.d)(OE.whamm)
-         },
-         analyticsClick: {
-           id: "auth.sign_out",
-           value: OE.type
-         },
-         className: mE,
-         children: [(0, qE.jsx)(DE.d, {
-           name: "right-from-bracket"
-         }), XE("auth:signOut")]
-       }) : null
+       } = (0, ck.F)();
+       return (0, vk.jsxs)(vk.Fragment, {
+         children: [(0, vk.jsx)(tk, {
+           code: Wk(mk, Gk, {
+             prompt: Qk(`creatorMonetise:codePrompt_${mk}`),
+             grant: Qk(`creatorMonetise:codeGrant_${mk}`)
+           })
+         }), (0, vk.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: Bk.h,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: kk => {
+             (0, Ok.f)(kk, `${Yk.e}${Bk.h}`)
+           },
+           children: [Qk("creatorMonetise:codeExample"), (0, vk.jsx)(Hk.c, {
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L238-L266` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L221-L222) · [Before (L238-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L238-L266)

```diff
-   },
-   38347: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => XX
-     });
-     var uE = XE(86),
-       OE = XE(2059),
-       pE = XE(780),
-       lE = XE(2164),
-       UE = XE(4531),
-       DE = XE(4485),
-       qE = XE(1433),
-       CE = XE(2158),
-       IE = XE(38355),
-       cE = XE(9916),
-       LE = XE(1441),
- ... (13 more removed lines; see GitHub link above)
+     var zk = Gk(9957),
+       Ak = Gk(9954);
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L270-L272` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L226-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L226-L238) · [Before (L270-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L270-L272)

```diff
-         status: mE,
-         shownName: XE,
-         onRetry: uE
+         kind: mk,
+         product: Gk,
+         statusAction: hk,
+         form: xk,
+         assets: Jk,
+         skuFollowsName: dk,
+         iconFollowsName: jk,
+         showCode: Mk,
+         problemOf: nk,
+         update: ek,
+         showProblem: Uk,
+         onSkuTyped: gk,
+         onPickIcon: lk
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L276` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L242) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L276)

```diff
-       } = (0, HE.F)();
+       } = (0, ck.F)(), qk = (0, Qk.useRef)(null), Ck = null === Gk, Rk = "membership" === mk && null != (null === Gk || void 0 === Gk ? void 0 : Gk.live), Pk = nk("icon");
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L278-L288` → after: `L244-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L244-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L244-L355) · [Before (L278-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L278-L288)

```diff
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, zE.jsx)(hE.d, {
-           name: "face-dizzy"
-         }), (0, zE.jsx)("div", {
-           className: "PlayerProfileErrorText",
-           children: "notFound" === mE ? OE("socialBar:playerNotFound", {
-             playerName: XE
-           }) : OE("playerProfile:loadFailed")
-         }), "failed" === mE && (0, zE.jsx)(jE.f, {
-           onClick: uE,
-           children: OE("general:tryAgain")
+         className: "CreatorProductEditorForm",
+         children: [null !== Gk && (0, vk.jsx)(zk.k, {
+           product: Gk,
+           action: hk
+         }), (0, vk.jsxs)("div", {
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, vk.jsxs)(Zk.ab, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: pk("creatorMonetise:iconChange"),
+             onClick: lk,
+             children: [(0, vk.jsx)(Ik.d, {
+               name: xk.icon,
+               assets: Jk
+             }), (0, vk.jsx)("span", {
+               className: "CreatorProductEditorIconLabel",
+ ... (96 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L308-L312` → after: `L362-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L362-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L362-L367) · [Before (L308-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L308-L312)

```diff
-         player: mE,
-         isEditing: XE,
-         onEdit: uE,
-         onClose: OE,
-         onRenamed: pE
+         kind: mk,
+         price: Gk,
+         locked: Qk,
+         problem: hk,
+         onChange: xk,
+         onBlur: Hk
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L317-L343` → after: `L372-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L372-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L372-L392) · [Before (L317-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L317-L343)

```diff
-       if (XE) return (0, zE.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, zE.jsx)(xE.d, {
-           onRenamed: pE,
-           passEscape: !0,
-           autoFocus: !0
-         }), (0, zE.jsx)(jE.V, {
-           className: "PlayerProfileNameEditorCancel",
-           onClick: OE,
-           children: lE("general:cancel")
-         })]
-       });
-       const UE = (0, zE.jsx)(ME.c, {
-         text: (0, eE.q)(mE.ranks, mE.name, mE.nameColour)
-       });
-       return uE ? (0, zE.jsxs)("button", {
- ... (11 more removed lines; see GitHub link above)
+       return (0, vk.jsx)(Ek.f, {
+         label: Jk(`creatorMonetise:priceLabel_${mk}`),
+         caption: Jk(Qk ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${mk}`, wk.g),
+         problem: hk,
+         children: (0, vk.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, vk.jsx)(Ak.b, {
+             kind: mk
+           }), Qk && (0, vk.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: Gk
+           }), !Qk && (0, vk.jsx)(Lk.d, {
+             className: "CreatorProductEditorInput",
+             defaultValue: Gk,
+             inputMode: "numeric",
+             maxLength: Xk.t[mk].max.toLocaleString("en").length + 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L346-L349` → after: `L395-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L395-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L395-L397) · [Before (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L346-L349)

```diff
-     var FE = XE(1394),
-       wE = XE(4124),
-       GE = XE(38375),
-       vE = XE(2219);
+     var fk = Gk(9933),
+       rk = Gk(9913),
+       sk = Gk(9708);
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L353-L354` → after: `L401-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L401-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L401-L406) · [Before (L353-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L353-L354)

```diff
-         previewRef: mE,
-         onClosed: XE
+         kind: mk,
+         game: Gk,
+         product: hk,
+         assets: xk,
+         onSaved: Hk,
+         close: Jk
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L360-L372` → after: `L412-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L412-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L412-L425) · [Before (L360-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L360-L372)

```diff
-       } = (0, LE.d)(), lE = (0, FE.i)(), UE = (0, uE.useRef)(null);
-       return (0, uE.useEffect)((() => {
-         var EE;
-         const uE = UE.current;
-         !lE && uE && (UE.current = null, null !== (EE = mE.current) && void 0 !== EE && EE.isReady() && mE.current.setAllCosmetics(pE.getPlayerCosmetics()), uE.whenSaved().then((EE => {
-           "saved" === EE ? XE() : "failed" === EE && vE.g.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
-           })
-         })))
-       }), [lE]), (0, zE.jsxs)(jE.f, {
-         className: "PlayerProfileCustomise",
-         onClick: () => {
-           UE.current = (0, GE.g)(), (0, wE.d)("profile")
+       } = (0, lk.b)(), Mk = null === hk, [nk, ek] = (0, Qk.useState)((() => null === hk ? (0, wk.x)(mk) : (0, wk.d)(hk))), [Xk, Uk] = (0, Qk.useState)(new Set), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(!1), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Sk] = (0, Qk.us … [truncated]
+       (0, Qk.useEffect)((() => {
+         if (Mk) return (0, pk.h)((() => {
+           (0, Tk.g)()
+         }))
+       }), [Mk]);
+       const Ok = (0, wk.i)(mk, nk, Mk ? Gk.products : null),
+         Kk = Object.keys(Ok).length > 0,
+         bk = (0, wk.v)(hk, nk),
+         tk = kk => {
+           Yk(null), ek((mk => ({
+             ...mk,
+             ...kk
+           })))
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L374-L376` → after: `L427-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L427-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L427-L557) · [Before (L374-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L374-L376)

```diff
-         children: [(0, zE.jsx)(hE.d, {
-           name: "shirt"
-         }), OE("general:customize")]
+         Bk = kk => {
+           Hk(kk), Jk()
+         },
+         Nk = kk => {
+           Dk(!0), Yk(null), (0, sk.l)(jk, {
+             schematicId: Gk.schematicId,
+             sku: nk.sku,
+             kind: mk,
+             listing: kk,
+             ...null === hk ? {} : {
+               expectedVersion: hk.version
+             }
+           }).then((Gk => {
+             if ("saved" !== Gk.outcome) {
+               if ("conflict" === Gk.outcome && null !== Gk.product) {
+                 if (Gk.product.kind === mk && (0, wk.w)(Gk.product, kk) && null === Gk.product.rejectionReason) return void Bk(Gk.product);
+ ... (115 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L379-L382` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L560-L561) · [Before (L379-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L379-L382)

```diff
-     var VE = XE(2823),
-       YE = XE(2930),
-       kE = XE(38382),
-       rE = XE(1607);
+     var mm = Gk(9930);
+     const Gm = ["emptyStepAdd_product", "emptyStepSell_product", "emptyStepReview_product"];
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L386` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L565) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L386)

```diff
-         mode: mE
+         rD: mk
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L390-L428` → after: `L569-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L569-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L569-L576) · [Before (L390-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L390-L428)

```diff
-       } = (0, HE.F)(), [OE, pE] = (0, uE.useState)(!1);
-       return "prominent" === mE ? (0, zE.jsxs)(rE.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, zE.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, zE.jsx)(hE.d, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), XE("socialBar:logInToSaveProgress")]
-         }), (0, zE.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: XE("savePrompt:popupBodyNoMinutes")
-         }), (0, zE.jsx)(YE.e, {
- ... (23 more removed lines; see GitHub link above)
+       } = (0, ck.F)();
+       return (0, vk.jsxs)(Uk.c, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, vk.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: Gm.map(((kk, mk) => (0, vk.jsxs)("li", {
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L430-L446` → after: `L578-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L578-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L578-L587) · [Before (L430-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L430-L446)

```diff
-               className: "PlayerProfileLoginRowTitle SmallTextBold",
-               children: XE("homePage:account")
-             }), (0, zE.jsx)("span", {
-               className: "PlayerProfileLoginRowSubtitle SmallTextLight",
-               children: XE("quietSignOutOnly" === mE ? "auth:signOut" : gE.featureFlags.useLogin ? "playerProfile:accountRowSubtitle" : "playerProfile:accountRowSubtitleNoSignOut")
-             })]
-           }), (0, zE.jsx)(hE.d, {
-             name: "angle-down",
-             className: "PlayerProfileLoginRowArrow"
-           })]
-         }), OE && (0, zE.jsxs)("div", {
-           className: "PlayerProfileLoginOptions",
-           children: ["quietSignOutOnly" !== mE && (0, zE.jsx)(YE.e, {
-             showProgressUpdateMessage: !0
-           }), (0, zE.jsx)(kE.b, {
-             className: "PlayerProfileLoginSignOut"
- ... (1 more removed lines; see GitHub link above)
+               className: "CreatorProductEmptyStepNumber",
+               children: mk + 1
+             }), Gk(`creatorMonetise:${kk}`)]
+           }, kk)))
+         }), (0, vk.jsxs)(Zk.k, {
+           className: "CreatorProductEmptyAdd",
+           onClick: mk,
+           children: [(0, vk.jsx)(Hk.c, {
+             name: "plus"
+           }), Gk("creatorMonetise:add_product")]
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L472` → after: `L592-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L592-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L592-L603) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L472)

```diff
-     function Dm() {
+     function hm(kk) {
+       var mk;
+       let {
+         kind: Gk,
+         game: hk,
+         countBySku: xk,
+         assets: Jk,
+         canEdit: dk,
+         isDeveloper: jk,
+         onProduct: Mk,
+         onDeleted: nk
+       } = kk;
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L475-L482` → after: `L606-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L606-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L606-L612) · [Before (L475-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L475-L482)

```diff
-       } = (0, HE.F)(), {
-         userContext: mE
-       } = (0, LE.d)(), XE = (0, lm.I)(mE);
-       if (null === XE || 0 === XE.items.length) return null;
-       const uE = (0, Om.d)(XE.items),
-         OE = function(EE) {
-           return EE.items.filter((EE => EE.isNew)).length
-         }(XE) > 0;
+       } = (0, ck.F)(), [Uk, gk] = (0, Qk.useState)(void 0), lk = (0, Qk.useMemo)((() => (0, rk.D)(hk.products.filter((kk => kk.kind === Gk)))), [hk.products, Gk]), pk = lk.filter((kk => "approved" === kk.status || "pendingReview" === kk.status)).length >= Xk.h[Gk], qk = dk && "pr … [truncated]
+         gk(kk)
+       }), []), Rk = (0, Qk.useCallback)((() => {
+         gk(null)
+       }), []), Pk = (0, Qk.useCallback)((() => {
+         gk(void 0)
+       }), []), Lk = void 0 === Uk || null === Uk ? null : null !== (mk = lk.find((kk => kk.sku === Uk))) && void 0 !== mk ? mk : null;
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L484-L496` → after: `L614-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L614-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L614-L620) · [Before (L484-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L484-L496)

```diff
-         className: "MetaInventoryProfileRow",
-         children: [(0, zE.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, zE.jsx)(Xm.d, {}), EE("metaInventory:title")]
-         }), (0, zE.jsxs)(mm.LinkPreserveSearch, {
-           className: "MetaInventoryProfileRowLink",
-           to: pm.d,
-           "data-meta-inventory-row": !0,
-           showPress: !0,
-           children: [(0, zE.jsx)("span", {
-             className: "MetaInventoryProfileRowItems",
-             children: uE.slice(0, Um).map((EE => (0, zE.jsxs)("span", {
-               className: "MetaInventoryItemArt",
+         className: "StudioMonetiseSection",
+         children: [(0, vk.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, vk.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, vk.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L498-L510` → after: `L622-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L622-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L622-L629) · [Before (L498-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L498-L510)

```diff
-                 item: EE.items[0]
-               }), EE.items.length > 1 && (0, zE.jsxs)("span", {
-                 className: "MetaInventoryItemCount SmallTextBold",
-                 children: ["\xd7", EE.items.length]
-               })]
-             }, EE.key)))
-           }), (0, zE.jsxs)("span", {
-             className: "MetaInventoryProfileRowMore SmallTextBold",
-             children: [OE && (0, zE.jsx)("span", {
-               className: "MetaInventoryProfileRowNew",
-               children: EE("metaInventory:new")
-             }), EE("metaInventory:seeAll"), (0, zE.jsx)(hE.d, {
-               name: "arrow-right"
+                 kind: Gk
+               }), ek(`creatorMonetise:${Gk}sTitle`)]
+             }), 0 === lk.length && (0, vk.jsx)("p", {
+               className: "StudioMonetiseSectionIntro",
+               children: ek(`creatorMonetise:${Gk}sBody`)
+             }), "membership" === Gk && dk && (0, vk.jsx)("p", {
+               className: "StudioMonetiseSectionIntro",
+               children: ek("creatorMonetise:membershipsBarSoon")
```

#### 31. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L522` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L702) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L522)

```diff
-         tone: OE
+         lead: hk
```

#### 32. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L524-L538` → after: `L704-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L704-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L704-L716) · [Before (L524-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L524-L538)

```diff
-       return (0, zE.jsxs)(rE.e, {
-         level: 3,
-         className: `PlayerProfileStat PlayerProfileStat--${OE}`,
-         children: [(0, zE.jsx)(hE.d, {
-           name: mE,
-           className: "PlayerProfileStatIcon"
-         }), (0, zE.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, zE.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
-             children: XE
-           }), (0, zE.jsx)("div", {
-             className: "PlayerProfileStatValue",
-             children: uE
-           })]
+       return (0, vk.jsxs)(Uk.c, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: Ck()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: hk
+         }),
+         children: [(0, vk.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [Gk, mk]
+         }), (0, vk.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: Qk
```

#### 33. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L547` → after: `L723-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L723-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L723-L725) · [Before (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L547)

```diff
-         profile: XE
+         state: mk,
+         hasApproved: Gk,
+         earnings: Qk
```

#### 34. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L550-L588` → after: `L728-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L728-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L728-L781) · [Before (L550-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L550-L588)

```diff
-         t: uE,
-         selectedLanguage: OE
-       } = (0, HE.F)();
-       let pE = uE("homePage:profileUnknown");
-       if (XE.lastOnline) {
-         const EE = (0, HE.q)(OE.code, "homePage:profileTimeAgo");
-         pE = uE("homePage:profileTimeAgo", {
-           time: (0, aE.O)(EE, XE.lastOnline, Date.now())
-         })
-       }
-       let lE = uE("homePage:profileUnknown");
-       XE.accountCreatedAt && (lE = new Date(XE.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
- ... (23 more removed lines; see GitHub link above)
+         t: hk
+       } = (0, ck.F)(), xk = "loaded" === mk.status && (mk.data.superGems > 0 || mk.data.bySku.length > 0);
+       return Gk || xk || "error" === mk.status ? (0, vk.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, vk.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, vk.jsx)(Hk.c, {
+             name: "coins"
+           }), hk("creatorMonetise:salesTitle")]
+         }), (0, vk.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: Jm.map((kk => {
+             let {
+               id: Gk,
+               icon: Qk,
+               lead: ck
+ ... (38 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L590` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L783) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L590)

```diff
-       })
+       }) : null
```

#### 36. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L592` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L785) · [Before (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L592)

```diff
-     var cm = XE(6525);
+     const Mm = [];
```

#### 37. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L596` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L789) · [Before (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L596)

```diff
-         releasedGames: mE
+         status: mk
```

#### 38. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L600` → after: `L793-L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L793-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L793-L797) · [Before (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L600)

```diff
-       } = (0, HE.F)();
+       } = (0, ck.F)(), [xk, Jk] = (0, Qk.useState)(!1), dk = (0, ek.o)(mk, !0).canAccept && hk.e, nk = (0, vk.jsxs)(vk.Fragment, {
+         children: [(0, vk.jsx)(Hk.c, {
+           name: ek.n.icon
+         }), Gk(ek.n.labelKey)]
+       });
```

#### 39. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L602-L1064` → after: `L799-L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L799-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L799-L805) · [Before (L602-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L602-L1064)

```diff
-         className: "PlayerProfileGames",
-         children: [(0, zE.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: XE("homePage:profileReleasedGames")
-         }), 0 === mE.length && (0, zE.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: XE("homePage:profileNoReleasedGames")
-         }), mE.length > 0 && (0, zE.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: mE.map((EE => (0, zE.jsx)(cm.f, {
-             source: {
-               type: "preview",
-               preview: EE
-             },
-             gameWidth: "100%",
-             useLongRatio: !0,
- ... (447 more removed lines; see GitHub link above)
+         className: "StudioGameMonetiseEnable",
+         children: [(0, vk.jsx)("p", {
+           children: Gk(null !== mk.agreement ? "creatorMonetise:reacceptLine" : ek.n.lineKey)
+         }), dk && (0, vk.jsx)(Zk.k, {
+           onClick: () => {
+             Jk(!0)
+           },
```

#### 40. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1066-L1067` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L807-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L807-L808) · [Before (L1066-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1066-L1067)

```diff
-         }), null !== qE && (0, zE.jsx)("div", {
-           className: "PlayerProfileTagDetailHolders",
+         }), !dk && (0, vk.jsx)(Zk.k, {
+           to: jk.u.monetise,
```

#### 41. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1069-L1117` → after: `L810-L816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L810-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L810-L816) · [Before (L1069-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1069-L1117)

```diff
-         })]
-       })
-     }
-     var xm = XE(9999);
-     const Nm = ["playDays", "timePlayed", "matchesPlayed"],
-       Fm = em.x;
-     var wm = XE(6676),
-       Gm = XE(5044),
-       nm = XE(1640);
-     const Vm = {
-         playDays: "homePage:profileDaysPlayed",
-         timePlayed: "homePage:profileTimePlayed",
-         matchesPlayed: "homePage:profileMatchesPlayed"
-       },
-       Ym = {
-         gameAndTime: "friendsFeed:playsGameAndTime",
- ... (33 more removed lines; see GitHub link above)
+         }), xk && (0, vk.jsx)(Mk.b, {
+           close: () => {
+             Jk(!1)
+           },
+           mode: {
+             kind: "accept"
+           }
```

#### 42. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1124-L1125` → after: `L823-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L823-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L823-L828) · [Before (L1124-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1124-L1125)

```diff
-         privacy: mE,
-         setPrivacy: XE
+         schematicId: mk,
+         gameName: Gk,
+         published: hk,
+         earnings: dk,
+         isOwner: Zk,
+         isDeveloper: jk
```

#### 43. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1129` → after: `L832-L857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L832-L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L832-L857) · [Before (L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1129)

```diff
-       } = (0, HE.F)();
+       } = (0, ck.F)(), {
+         state: nk,
+         onProduct: ek,
+         onDeleted: Xk
+       } = (0, sk.m)(mk), Uk = (0, sk.s)(mk), gk = (0, Qk.useMemo)((() => "loaded" === Uk.status ? new Map(Uk.data.bySku.map((kk => {
+         let {
+           sku: mk,
+           count: Gk
+         } = kk;
+         return [mk, Gk]
+       }))) : null), [Uk]), lk = (0, xk.e)(), pk = "loaded" === nk.status ? nk.data.products : Mm, qk = (0, Qk.useMemo)((() => ({
+         schematicId: mk,
+         name: Gk,
+         published: hk,
+         products: pk
+       })), [mk, Gk, hk, pk]);
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1131-L1139` → after: `L859-L866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L859-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L859-L866) · [Before (L1131-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1131-L1139)

```diff
-         children: [(0, zE.jsxs)("div", {
-           className: "PlayerProfilePrivacyHeading",
-           children: [(0, zE.jsx)("div", {
-             className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-             children: uE("friendsFeed:privacyTitle")
-           }), (0, zE.jsx)("div", {
-             className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
-             children: uE("friendsFeed:privacySubtitle")
-           })]
+         children: [Rk && (0, vk.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: Mk("creatorMonetise:devOnly")
+         }), Ck && !hk && (0, vk.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, vk.jsx)(Hk.c, {
+             name: "lock"
+           }), Mk("creatorMonetise:gameUnpublished")]
```

#### 45. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1141-L1148` → after: `L868-L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L868-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L868-L870) · [Before (L1141-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1141-L1148)

```diff
-           labelKey: "friendsFeed:privacyPlays",
-           className: "PlayerProfilePrivacySectionLongOptions",
-           values: xm.d,
-           valueLabelKeys: Ym,
-           value: mE.ffPlays,
-           onChange: EE => {
-             XE("ffPlays", EE)
-           }
+           state: Uk,
+           hasApproved: Ck,
+           earnings: dk
```

#### 46. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1150-L1156` → after: `L872-L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L872-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L872-L890) · [Before (L1150-L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1150-L1156)

```diff
-           labelKey: "friendsFeed:privacyStreaks",
-           values: xm.e,
-           valueLabelKeys: km,
-           value: mE.ffStreaks,
-           onChange: EE => {
-             XE("ffStreaks", EE)
-           }
+           kind: "product",
+           game: qk,
+           countBySku: gk,
+           assets: lk,
+           canEdit: Zk,
+           isDeveloper: jk,
+           onProduct: ek,
+           onDeleted: Xk
+         }), (0, vk.jsx)(hm, {
+           kind: "membership",
+           game: qk,
+           countBySku: gk,
+           assets: lk,
+           canEdit: Zk,
+           isDeveloper: jk,
+           onProduct: ek,
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1164-L1166` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L897) · [Before (L1164-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1164-L1166)

```diff
-         privacy: XE,
-         setVisibility: uE,
-         setFeedPrivacy: OE
+         ownerDbId: mk
```

#### 48. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1170-L1191` → after: `L901-L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L901-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L901-L906) · [Before (L1170-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1170-L1191)

```diff
-       } = (0, HE.F)(), lE = (0, wm.d)(XE), UE = null === lE || void 0 === lE ? void 0 : lE.profile, DE = null !== (mE = null === lE || void 0 === lE ? void 0 : lE.feed) && void 0 !== mE ? mE : null;
-       return (0, zE.jsxs)("div", {
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, zE.jsx)(nm.b, {
-           children: pE("homePage:profilePrivacy")
-         }), (0, zE.jsxs)("div", {
-           className: "PlayerProfilePrivacySections",
-           children: [Nm.map((EE => {
-             var mE;
-             return (0, zE.jsx)(rm, {
-               labelKey: Vm[EE],
-               values: Fm,
-               valueLabelKeys: ym,
-               value: null !== (mE = null === UE || void 0 === UE ? void 0 : UE[EE]) && void 0 !== mE ? mE : null,
-               onChange: mE => {
-                 uE(EE, mE)
- ... (6 more removed lines; see GitHub link above)
+       } = (0, ck.F)();
+       return (0, vk.jsxs)(dk.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, Bk.c)(mk),
+         children: [Gk("creatorMonetise:creatorDashboard"), (0, vk.jsx)(Hk.c, {
+           name: "arrow-right"
```

#### 49. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1198-L1201` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L913-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L913-L914) · [Before (L1198-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1198-L1201)

```diff
-         privacy: mE,
-         setVisibility: XE,
-         feedPrivacy: OE,
-         setFeedPrivacy: pE
+         isDeveloper: mk,
+         ...Gk
```

#### 50. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1205-L1256` → after: `L918-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L918-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L918-L943) · [Before (L1205-L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1205-L1256)

```diff
-       } = (0, HE.F)(), UE = (0, uE.useMemo)((() => new wm.b), []);
-       (0, uE.useEffect)((() => {
-         UE.set({
-           profile: mE,
-           feed: OE
-         })
-       }), [UE, mE, OE]);
-       const DE = (0, uE.useRef)(XE);
-       DE.current = XE;
-       const qE = (0, uE.useRef)(pE);
-       qE.current = pE;
-       const CE = (0, uE.useRef)(null);
-       return (0, uE.useEffect)((() => () => {
-         var EE;
-         null === (EE = CE.current) || void 0 === EE || EE.tearDownNotification()
-       }), []), (0, zE.jsxs)(rE.e, {
- ... (36 more removed lines; see GitHub link above)
+       } = (0, ck.F)(), hk = (0, ek.r)(void 0, {
+         refresh: !0
+       });
+       if ("loading" === hk.kind) return (0, vk.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, vk.jsx)(Jk.b, {})
+       });
+       if ("error" === hk.kind) return (0, vk.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Qk("creatorMonetise:failedToLoad")
+       });
+       const {
+         tab: xk
+       } = hk.status;
+       return (0, vk.jsxs)(vk.Fragment, {
+         children: ["monetiseManage" === xk && (0, vk.jsx)(em, {
+ ... (10 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1265-L1275` → after: `L950-L952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L950-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L950-L952) · [Before (L1265-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1265-L1275)

```diff
-         profile: OE,
-         isOwnProfile: pE,
-         userContext: lE,
-         loginMode: UE,
-         ownPrivacy: {
-           privacy: DE,
-           setVisibility: qE
-         },
-         friendsFeed: CE,
-         ownAchievementsPlayer: IE,
-         refetchProfile: cE
+         isOwner: mk,
+         isDeveloper: Gk,
+         ...Qk
```

#### 52. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1578-L1648` → after: `L955-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L955-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L955-L962) · [Before (L1578-L1648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1578-L1648)

```diff
-         className: bE()("PlayerProfile", {
-           PlayerProfilePortrait: HE,
-           PlayerProfileContinued: lm
-         }),
-         children: [cm && (0, zE.jsx)(lE.d, {
-           meta: cm
-         }), (0, zE.jsx)(JE.c, {
-           effect: Mm && (0, zE.jsx)(Mm, {}),
-           children: Im && !vE && !em && gE.featureFlags.useSocialFeatures && (0, zE.jsx)("div", {
-             className: "PlayerProfileExclusionActions",
-             children: (0, zE.jsx)(KE.b, {
-               playerName: Im.player.name,
-               className: "SmallTextLight"
-             })
-           })
-         }), "loading" === Cm.status && !Rm && (0, zE.jsx)("div", {
- ... (55 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [mk && (0, vk.jsx)(Um, {
+           ...Qk,
+           isDeveloper: Gk
+         }), !mk && (0, vk.jsx)(em, {
+           ...Qk,
+           isOwner: !1,
+           isDeveloper: Gk
```

#### 53. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1653` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L967) · [Before (L1653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1653)

```diff
-   38386: (EE, mE, XE) => {
+   9672: (kk, mk, Gk) => {
```

#### 54. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1655` → after: `L969-L971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L969-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L969-L971) · [Before (L1655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1655)

```diff
-       e: () => PE
+       d: () => jk,
+       f: () => Zk,
+       g: () => dk
```

#### 55. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1657-L1694` → after: `L973-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L973-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L973-L978) · [Before (L1657-L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1657-L1694)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(7103),
-       lE = XE(1530),
-       UE = XE(1897),
-       DE = XE(1991),
-       qE = XE(2032),
-       CE = XE(1850),
-       IE = XE(4416),
-       cE = XE(1607),
-       LE = XE(1412);
-     const ME = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
- ... (22 more removed lines; see GitHub link above)
+     var Qk = Gk(9661),
+       hk = Gk(434),
+       ck = Gk(1424),
+       xk = Gk(4204),
+       Hk = Gk(1770),
+       Jk = Gk(1322);
```

#### 56. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1697-L1710` → after: `L981-L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L981-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L981-L984) · [Before (L1697-L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1697-L1710)

```diff
-       let {
-         platform: mE
-       } = EE;
-       const XE = "youtube" === mE;
-       return (0, LE.jsxs)("span", {
-         className: OE()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: XE
-         }),
-         children: [XE && (0, LE.jsx)(IE.d, {
-           variant: "white"
-         }), !XE && (0, LE.jsx)(UE.d, {
-           name: ME[mE].icon,
-           kit: "brands"
-         })]
+       const mk = (0, Qk.b)(kk);
+       return 0 === mk ? (0, hk.x)(Math.round(kk)) : kk.toLocaleString(void 0, {
+         minimumFractionDigits: mk,
+         maximumFractionDigits: mk
```

#### 57. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1716-L1720` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L997) · [Before (L1716-L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1716-L1720)

```diff
-         platform: mE,
-         link: XE,
-         editable: uE,
-         userContext: OE,
-         onLinksUpdated: IE
+         earnings: mk
```

#### 58. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1724-L1775` → after: `L1001-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1001-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L1001-L1025) · [Before (L1724-L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1724-L1775)

```diff
-       } = (0, lE.F)(), PE = ME[mE];
-       if (!XE && !uE) return null;
- 
-       function oE() {
-         var EE;
-         if (!OE || !IE) return;
-         CE.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: PE.name
-             }
-           },
-           prefixText: pE.r[mE],
-           placeholderText: "playBloxd",
-           initialValue: null !== (EE = null === XE || void 0 === XE ? void 0 : XE.handle) && void 0 !== EE ? EE : "",
- ... (36 more removed lines; see GitHub link above)
+       } = (0, ck.F)();
+       return null === mk ? (0, Jk.jsx)("td", {
+         children: "-"
+       }) : (0, Jk.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Jk.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: dk(mk.total)
+         }), (0, Jk.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: Zk.map((kk => {
+             let {
+               id: Qk,
+               icon: hk
+             } = kk;
+             const ck = Gk(`creatorMonetise:earningsPerPlayer_${Qk}`),
+ ... (9 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L1777-L2015` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L1027) · [Before (L1777-L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L1777-L2015)

```diff
-             })]
-           }), uE && (0, LE.jsx)(cE.e, {
-             as: "button",
-             level: 3,
-             type: "button",
-             className: "PlayerProfileSocialLinkEditButton",
-             ...(0, DE.db)({
-               stopPropagation: !0
-             }),
-             onClick: EE => {
-               EE.stopPropagation(), EE.preventDefault(), oE()
-             },
-             children: (0, LE.jsx)(UE.d, {
-               name: "pen-to-square"
-             })
-           }), !uE && (0, LE.jsx)("span", {
- ... (223 more removed lines; see GitHub link above)
+             }, Qk)
```

#### 60. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L2017-L2202` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L1029) · [Before (L2017-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L2017-L2202)

```diff
-         }), [EE, XE, lE, UE, PE]);
-       return {
-         picks: (0, uE.useMemo)((() => {
-           const mE = {},
-             XE = (null === DE || void 0 === DE ? void 0 : DE.userContext) === EE ? DE.bySection : {};
-           for (const EE of Object.keys(XE)) {
-             const uE = XE[EE];
-             void 0 !== uE && (mE[EE] = uE)
-           }
-           return mE
-         }), [DE, EE]),
-         setPick: oE
-       }
-     }
-   },
-   9916: (EE, mE, XE) => {
- ... (170 more removed lines; see GitHub link above)
+         })]
```

#### 61. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L2205-L2236` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/172.js#L1032) · [Before (L2205-L2236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/172.js#L2205-L2236)

```diff
- 
-     function AE(EE, mE) {
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const uE = 1 === mE ? 1 : 10 ** (mE - 1),
-         pE = String(uE + Math.floor(XE() * (10 ** mE - uE)));
-       return `${EE.slice(0,OE.j-mE)}${pE}`
-     }
-     const PE = [1, 2, 3, 4];
-     async function oE(EE, mE) {
-       const XE = await eE(EE, mE);
-       if ("taken" !== XE.outcome) return XE;
-       for (const uE of PE) {
-         const XE = AE(mE, uE),
-           OE = await eE(EE, XE);
-         if ("taken" !== OE.outcome) return OE
-       }
- ... (16 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L4)

```diff
-   38557: (EE, mE, XE) => {
+   54944: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L6)

```diff
-       MetaInventoryTutorial: () => BE
+       onCreatorPurchaseGameMessage: () => Vm
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L67` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L8-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L8-L38) · [Before (L8-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L8-L67)

```diff
-     XE(9902);
-     var uE = XE(86),
-       OE = XE(105),
-       pE = XE(2059),
-       lE = XE(25),
-       UE = XE(12544),
-       DE = XE(1530),
-       qE = XE(1991),
-       CE = XE(1865),
-       IE = XE(38560),
-       cE = XE(1441),
-       LE = XE(6682),
-       ME = XE(452),
-       eE = XE(1394),
-       AE = XE(1401),
-       PE = XE(1850),
- ... (44 more removed lines; see GitHub link above)
+     var Qk = Gk(2579),
+       hk = Gk(42122),
+       ck = Gk(1757),
+       xk = Gk(1935),
+       Hk = Gk(4915),
+       Jk = Gk(3231),
+       dk = Gk(5684);
+     Gk(4692);
+     var Zk = Gk(1424),
+       jk = Gk(4650),
+       Mk = Gk(4204),
+       nk = Gk(68),
+       ek = Gk(1291),
+       Xk = Gk.n(ek),
+       Uk = Gk(1913);
+     class gk {
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L72-L129` → after: `L42-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L42-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L42-L48) · [Before (L72-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L72-L129)

```diff
-     function BE() {
-       var EE;
-       const {
-         t: mE
-       } = (0, DE.F)(), {
-         userContext: XE
-       } = (0, cE.d)(), ME = (0, oE.I)(XE), {
-         pathname: eE
-       } = (0, pE.w)(), {
-         gameState: AE
-       } = (0, lE.m)(["gameState"]), PE = JE(), [BE, fE] = (0, uE.useState)(null), [KE, gE] = (0, uE.useState)(!1), WE = (0, uE.useRef)(null), [xE, NE] = (0, uE.useState)(sE), FE = null !== (EE = null === ME || void 0 === ME ? void 0 : ME.items[ME.items.length - 1]) && void 0 !==  … [truncated]
-       (0, uE.useEffect)((() => {
-         if (fE(null), gE(!1), !wE) return;
-         let EE = 0;
-         const mE = () => {
-           const mE = function(EE) {
- ... (42 more removed lines; see GitHub link above)
+     function lk(kk) {
+       const [mk, Gk] = (0, nk.useState)(!1);
+       return (0, nk.useEffect)((() => {
+         kk.open();
+         const mk = setTimeout((() => {
+           Gk(!0)
+         }), kk.delayMs);
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L131` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L50) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L131)

```diff
-           clearInterval(XE)
+           clearTimeout(mk)
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L133-L150` → after: `L52-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L52-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L52-L92) · [Before (L133-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L133-L150)

```diff
-       }), [wE, PE, eE]);
-       const GE = wE && null !== FE && (null !== BE || null === BE && KE && null === PE),
-         vE = null === BE || "row" === BE.step,
-         nE = vE ? () => {
-           (0, oE.o)(XE, !0)
-         } : () => {
-           sE = !0, NE(!0)
-         },
-         VE = null !== BE && "blockPassExit" === BE.step;
-       if ((0, UE.m)("popup", WE, nE, GE && !VE), !GE) return null;
-       let YE;
-       YE = null === BE ? `${mE(bE[FE.kind])} ${mE("metaInventory:tutorialWhere")}` : "opener" === BE.step ? `${mE(bE[FE.kind])} ${mE("metaInventory:tutorialOpener")}` : "blockPassExit" === BE.step ? `${mE(bE.xpBoost)} ${mE("metaInventory:tutorialOpener")}` : "hubSettings" === BE. … [truncated]
-       const kE = (0, yE.jsxs)(yE.Fragment, {
-         children: [(0, yE.jsxs)("div", {
-           className: "TutorialStepText MetaInventoryTutorialText",
-           children: [null !== BE && (0, yE.jsx)(LE.d, {}), (0, yE.jsx)("span", {
- ... (2 more removed lines; see GitHub link above)
+       }), [kk]), {
+         ready: mk,
+         wrapperProps: {
+           "data-pad-arming": mk ? void 0 : "",
+           onPointerDownCapture: () => {
+             kk.pressStarted()
+           },
+           onKeyDownCapture: mk => {
+             if ("Enter" === mk.key || " " === mk.key) return mk.repeat || !kk.isReady() ? (mk.preventDefault(), void mk.stopPropagation()) : void kk.pressStarted()
+           }
+         }
+       }
+     }
+     var pk = Gk(1322);
+     const qk = 3e3;
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L152-L158` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L94-L97) · [Before (L152-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L152-L158)

```diff
-           className: "TutorialStepButtons",
-           children: (0, yE.jsx)(qE.j, {
-             className: "TutorialStepButton",
-             padDefaultFocus: !0,
-             onClick: nE,
-             children: mE(vE ? "tutorial:done" : "metaInventory:later")
-           })
+           className: "CreatorPurchaseBuyBar",
+           style: {
+             animationDuration: `${qk}ms`
+           }
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L178-L196` → after: `L101-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L101-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L101-L110) · [Before (L178-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L178-L196)

```diff
-   },
-   38560: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => hE,
-       d: () => bE,
-       f: () => HE,
-       j: () => ME
-     });
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(86),
-       lE = XE(105),
-       UE = XE(1870),
-       DE = XE(1991),
-       qE = XE(1865),
-       CE = XE(1623),
- ... (3 more removed lines; see GitHub link above)
+     var Rk = Gk(4728),
+       Pk = Gk(4878),
+       Lk = Gk(5012),
+       ik = Gk(5044),
+       Ik = Gk(2948),
+       Tk = Gk(9736),
+       vk = Gk(1533),
+       Sk = Gk(1807),
+       uk = Gk(2748),
+       Dk = Gk(1922);
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L199-L206` → after: `L113-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L113-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L113-L123) · [Before (L199-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L199-L206)

```diff
-       const [mE, XE] = (0, pE.useState)((() => (0, cE.p)(EE)));
-       return (0, pE.useEffect)((() => (XE((0, cE.p)(EE)), (0, cE.H)((() => {
-         XE((0, cE.p)(EE))
-       })))), [EE]), mE
-     }
- 
-     function eE(EE, mE) {
-       "function" === typeof EE ? EE(mE) : EE && (EE.current = mE)
+       let {
+         title: mk,
+         aside: Gk
+       } = kk;
+       return (0, pk.jsxs)(vk.d, {
+         className: "CreatorPurchaseHeader",
+         children: [(0, pk.jsx)("span", {
+           className: "CreatorPurchaseTitle",
+           children: mk
+         }), Gk]
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L211-L213` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L128) · [Before (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L211-L213)

```diff
-         tutorial: mE,
-         step: XE,
-         enabled: uE = !0
+         kind: mk
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L215-L216` → after: `L130-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L130-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L130-L140) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L215-L216)

```diff
-       const OE = ME(mE);
-       return uE && OE === XE
+       const {
+         t: Gk
+       } = (0, Zk.F)();
+       return (0, pk.jsxs)("div", {
+         className: "CreatorPurchaseTestNotice",
+         children: [(0, pk.jsx)("div", {
+           children: Gk("creatorPurchase:testFree")
+         }), "membership" === mk && (0, pk.jsx)("div", {
+           children: Gk("creatorPurchase:testMembershipEnds")
+         })]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L219-L222` → after: `L143-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L143-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L143-L156) · [Before (L219-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L219-L222)

```diff
-     function PE(EE, mE) {
-       const XE = (0, cE.s)(EE),
-         uE = XE.indexOf(mE);
-       return !XE.slice(uE + 1).some((mE => (0, cE.y)(EE, mE)))
+     function Ek(kk) {
+       let {
+         icon: mk,
+         className: Gk
+       } = kk;
+       return (0, pk.jsxs)("div", {
+         className: Gk,
+         children: [(0, Tk.j)(mk) && (0, pk.jsx)(Sk.c, {
+           name: mk
+         }), !(0, Tk.j)(mk) && (0, pk.jsx)(uk.b, {
+           itemName: mk,
+           amount: 0
+         })]
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L225` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L159) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L225)

```diff
-     function oE(EE, mE, XE, uE) {
+     function Yk(kk) {
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L227-L230` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L161-L162) · [Before (L227-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L227-L230)

```diff
-         tutorial: OE,
-         step: pE,
-         waitForClick: lE = !1,
-         onPrevious: UE
+         prompt: mk,
+         price: Gk
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L232-L240` → after: `L164-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L164-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L164-L180) · [Before (L232-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L232-L240)

```diff
-       const DE = mE && (0, cE.v)(OE, pE),
-         qE = mE && !PE(OE, pE),
-         IE = lE ? uE : XE;
-       let LE = null;
-       DE ? LE = () => {
-         null === UE || void 0 === UE || UE(), (0, cE.t)(OE, pE)
-       } : qE && (LE = () => {
-         (0, cE.l)(OE)
-       }), (0, CE.q)("popup", null !== IE && void 0 !== IE ? IE : XE, LE, mE && null !== IE, null, DE ? void 0 : "controller:menusSkipTutorial")
+       return (0, pk.jsxs)("div", {
+         className: Xk()("PremiumCurrencyPurchaseCard", {
+           CreatorPurchaseCardPriced: Boolean(Gk)
+         }),
+         children: [(0, pk.jsx)(Ek, {
+           icon: mk.icon,
+           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
+         }), (0, pk.jsxs)("div", {
+           className: "PremiumCurrencyPurchaseCardText",
+           children: [(0, pk.jsx)("b", {
+             children: mk.name
+           }), "" !== mk.description && (0, pk.jsx)("span", {
+             className: "CreatorPurchaseDescription",
+             children: mk.description
+           })]
+         }), Gk]
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L245-L249` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L185-L186) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L245-L249)

```diff
-         tutorial: mE,
-         step: XE,
-         text: uE,
-         waitForClick: OE = !1,
-         onPrevious: pE
+         hint: mk,
+         label: Gk
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L256` → after: `L190-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L190-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L190-L194) · [Before (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L256)

```diff
-           className: "TutorialStepText",
+           className: "CreatorPurchaseHint",
+           children: mk
+         }), (0, pk.jsx)(Uk.k, {
+           loading: !0,
+           className: "CreatorPurchaseWait",
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L287-L288` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L202-L203) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L287-L288)

```diff
-         rect: mE,
-         margin: XE
+         messageKey: mk,
+         onRetry: Gk
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L290-L327` → after: `L205-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L205-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L205-L218) · [Before (L290-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L290-L327)

```diff
-       const uE = Math.max(0, mE.top - XE),
-         OE = mE.bottom + XE,
-         pE = Math.max(0, mE.left - XE),
-         lE = mE.right + XE;
-       return (0, LE.jsxs)(LE.Fragment, {
-         children: [(0, LE.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: 0,
-             left: 0,
-             right: 0,
-             height: uE
-           }
-         }), (0, LE.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
- ... (22 more removed lines; see GitHub link above)
+       return (0, pk.jsx)(ik.f, {
+         messageKey: mk,
+         retry: Gk,
+         unwrapped: !0,
+         noticeClassName: "CreatorPurchaseNotice",
+         buttonClassName: "CreatorPurchaseRetry",
+         padDefaultFocus: !0
+       })
+     }
+ 
+     function bk() {
+       return (0, pk.jsx)("div", {
+         className: "CreatorPurchaseBundlesLoading",
+         children: (0, pk.jsx)(Dk.b, {})
```

#### 20. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L333-L339` → after: `L224-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L224-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L224-L228) · [Before (L333-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L333-L339)

```diff
-         target: mE,
-         placement: XE,
-         boxRef: uE,
-         className: DE,
-         spotlight: CE = !0,
-         spotlightMargin: IE = TE,
-         children: cE
+         ending: {
+           messageKey: mk,
+           tone: Gk
+         },
+         item: Qk
```

#### 21. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L342-L407` → after: `L231-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L231-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L231-L240) · [Before (L342-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L342-L407)

```diff
-         getArrowProps: ME,
-         getTooltipProps: eE,
-         setTooltipRef: AE,
-         setTriggerRef: PE,
-         update: oE
-       } = (0, UE.c)({
-         placement: XE,
-         trigger: null,
-         visible: !0,
-         interactive: !0,
-         closeOnOutsideClick: !1,
-         offset: [0, IE]
-       });
-       (0, pE.useLayoutEffect)((() => {
-         PE(mE)
-       }), [mE, PE]);
- ... (50 more removed lines; see GitHub link above)
+         t: hk
+       } = (0, Zk.F)();
+       return (0, pk.jsx)("div", {
+         className: Xk()("CreatorPurchaseNotice", {
+           CreatorPurchaseFailed: "failed" === Gk
+         }),
+         children: hk(mk, {
+           item: Qk
+         })
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L409` → after: `L242-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L242-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L242-L244) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L409)

```diff
-     const HE = (0, pE.forwardRef)((function(EE, mE) {
+ 
+     function Bk(kk) {
+       var mk;
```

#### 23. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L411-L413` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L246-L250) · [Before (L411-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L411-L413)

```diff
-         placement: XE = "right",
-         children: uE,
-         ...OE
+         shortBy: Gk,
+         source: Qk,
+         onPaid: hk,
+         onLogIn: ck,
+         onOpenStore: xk
```

#### 24. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L415-L421` → after: `L252-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L252-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L252-L279) · [Before (L415-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L415-L421)

```diff
-       const lE = AE(OE),
-         UE = (0, pE.useRef)(null),
-         DE = (0, pE.useRef)(null);
-       oE(OE, lE, UE, DE);
-       const [qE, CE] = (0, pE.useState)(null), IE = uE.ref, cE = (0, pE.useCallback)((EE => {
-         DE.current = EE, CE(EE), eE(mE, EE), eE(IE, EE)
-       }), [mE, IE]);
+       const {
+         t: Hk
+       } = (0, Zk.F)(), {
+         bundles: Jk,
+         loadFailed: dk,
+         retry: jk,
+         purchaseUnderWay: ek,
+         notice: Uk,
+         buyBundle: gk
+       } = (0, Rk.e)(ck), [lk, qk] = (0, nk.useState)(null), Tk = (0, pk.jsx)("div", {
+         className: "CreatorPurchaseShort SmallTextBold",
+         children: Hk("creatorPurchase:shortBy", {
+           amount: Gk.toLocaleString()
+         })
+       });
+       if (dk) return (0, pk.jsxs)(pk.Fragment, {
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L423-L430` → after: `L281-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L281-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L281-L313) · [Before (L423-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L423-L430)

```diff
-         children: [(0, pE.cloneElement)(uE, {
-           ref: cE
-         }), lE && (0, LE.jsx)(bE, {
-           target: qE,
-           placement: XE,
-           boxRef: UE,
-           children: (0, LE.jsx)(JE, {
-             ...OE
+         children: [Tk, (0, pk.jsx)("div", {
+           className: "CreatorPurchaseBundles",
+           children: vk.map((kk => {
+             const mk = kk === uk;
+             return (0, pk.jsxs)("button", {
+               type: "button",
+               className: Xk()("CreatorPurchaseBundle", {
+                 Selected: mk
+               }),
+               "aria-pressed": mk,
+               disabled: ek,
+               onClick: () => {
+                 qk(kk.sku)
+               },
+               children: [(0, pk.jsxs)("span", {
+                 className: "CreatorPurchaseBundleGems",
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L434` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L337-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L337-L339) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L434)

```diff
-     }));
+     }
+     var Nk = Gk(2983),
+       Wk = Gk(39232);
```

#### 27. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L437-L445` → after: `L342-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L342-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L342-L387) · [Before (L437-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L437-L445)

```diff
-       const mE = AE(EE),
-         XE = (0, pE.useRef)(null);
-       return oE(EE, mE, XE, null), mE ? (0, lE.createPortal)((0, LE.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, LE.jsx)("div", {
-           ref: XE,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, LE.jsx)(JE, {
-             ...EE
+       let {
+         prompt: mk,
+         buy: Gk,
+         store: Qk,
+         data: hk,
+         spendable: ck,
+         shortOutcome: xk,
+         endings: Hk,
+         gaveUp: Jk,
+         onShort: dk
+       } = kk;
+       const Zk = (0, Nk.b)(),
+         [jk, Mk] = (0, nk.useState)({
+           kind: "choose"
+         }),
+         ek = (0, nk.useCallback)((() => {
+ ... (30 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L514-L520` → after: `L390-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L390-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L390-L399) · [Before (L514-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L514-L520)

```diff
-         qE = pE, CE = XE, IE = (0, OE.e)();
-         for (const uE of lE)(0, OE.j)(uE);
-         return qE
-       },
-       LE = () => {
-         const EE = cE();
-         return !(null === EE || void 0 === EE || !EE.layer.close) && (EE.layer.close(), CE = null, !0)
+       });
+       const Xk = (0, nk.useCallback)((() => {
+         Mk((kk => "choose" === kk.kind ? {
+           kind: "awaiting"
+         } : kk))
+       }), []);
+       return {
+         step: jk,
+         purchase: ek,
+         onPaid: Xk
```

#### 29. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L522-L540` → after: `L401-L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L401-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L401-L419) · [Before (L522-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L522-L540)

```diff
-   },
-   38564: (EE, mE, XE) => {
-     XE.d(mE, {
-       A: () => KE,
-       D: () => gE,
-       F: () => WE,
-       G: () => fE,
-       H: () => xE,
-       b: () => DE,
-       f: () => SE,
-       i: () => UE,
-       l: () => BE,
-       p: () => zE,
-       s: () => bE,
-       t: () => RE,
-       v: () => sE,
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function zk(kk) {
+       let {
+         skip: mk = !1,
+         watch: Gk
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Qk = (0, Nk.b)(),
+         [hk, ck] = (0, nk.useState)(!mk),
+         xk = (0, nk.useCallback)((async () => {
+           ck(!0), await kk.refresh(), Qk.current && ck(!1)
+         }), [Qk, kk]);
+       return (0, nk.useEffect)((() => {
+         mk || xk()
+       }), [xk, mk]), (0, nk.useEffect)((() => mk || null === Gk || void 0 === Gk ? void 0 : Gk()), [mk, Gk]), {
+         reading: hk,
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L542-L552` → after: `L421-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L421-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L421-L432) · [Before (L542-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L542-L552)

```diff
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       pE = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       lE = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       UE = pE.filter((EE => "docsButton" !== EE)),
-       DE = lE.filter((EE => "aiHelperButton" !== EE)),
-       qE = "codeEditorTutorials",
-       CE = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
+         priceChanged: {
+           messageKey: "creatorPurchase:priceChanged",
+           tone: "failed"
+         },
+         unavailable: {
+           messageKey: "creatorPurchase:notForSale",
+           tone: "failed"
+         },
+         failed: {
+           messageKey: "creatorPurchase:failed",
+           tone: "failed"
+         }
```

#### 31. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L555-L557` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L435-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L435-L436) · [Before (L555-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L555-L557)

```diff
-         welcome: "welcomeComplete",
-         docsOverview: "docsOverviewComplete",
-         aiHelperOverview: "aiHelperOverviewComplete"
+         messageKey: "creatorPurchase:gemsOnTheWay",
+         tone: "info"
```

#### 32. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L574-L585` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L440) · [Before (L574-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L574-L585)

```diff
-       if (!cE) {
-         const EE = uE.f.getItem(qE);
-         cE = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof EE && null !== EE ? EE : {}
-         }
-       }
-       return cE
+       return jk.premiumCurrencyWalletStore.refresh()
```

#### 33. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L589-L593` → after: `L444-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L444-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L444-L528) · [Before (L589-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L589-L593)

```diff
-       const mE = TE();
-       mE[EE] || (cE = {
-         ...mE,
-         [EE]: !0
-       }, uE.f.setItem(qE, cE))
+       var mk, Gk;
+       let {
+         prompt: Qk,
+         buy: hk,
+         onLogIn: ck,
+         onOpenStore: xk
+       } = kk;
+       const {
+         t: Hk
+       } = (0, Zk.F)(), Jk = (0, jk.usePremiumCurrencyWalletState)(), dk = null !== (mk = null === (Gk = Jk.data) || void 0 === Gk ? void 0 : Gk.balance) && void 0 !== mk ? mk : null, nk = zk(jk.premiumCurrencyWalletStore, {
+         skip: Qk.isTest
+       }), {
+         step: ek,
+         purchase: Xk,
+         onPaid: Uk
+       } = Vk({
+ ... (69 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L597` → after: `L550-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L550-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L550-L622) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L597)

```diff
-       return "docsOverview" === EE ? pE : "aiHelperOverview" === EE ? lE : LE ? OE[LE] : []
+       let {
+         item: mk,
+         coresNeeded: Gk,
+         sku: Qk,
+         upgrading: hk,
+         heldPlan: ck,
+         noPlan: xk,
+         tooFewSold: Hk,
+         onPaid: Jk,
+         onLogIn: dk
+       } = kk;
+       const {
+         t: jk
+       } = (0, Zk.F)(), {
+         plans: Mk,
+         loadFailed: nk,
+ ... (57 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L601` → after: `L626-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L626-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L626-L658) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L601)

```diff
-       return ("worldCodeButton" !== EE || !TE().worldCodeIntroShown) && !PE.has(EE)
+       var mk, Gk;
+       let {
+         cores: Qk,
+         appStorePlanChange: hk,
+         tooFewSold: ck,
+         ...xk
+       } = kk;
+       const Hk = (0, Mm.e)(Zm.o, !0),
+         Jk = (0, jm.h)(Hk),
+         dk = null !== (mk = null === (Gk = Hk.subscription) || void 0 === Gk ? void 0 : Gk.storePage) && void 0 !== mk ? mk : null;
+       if (Hk.loading) return (0, pk.jsx)(bk, {});
+       if (Hk.loadFailed && !Hk.loaded) return (0, pk.jsx)(Kk, {
+         messageKey: "creatorPurchase:planLoadFailed",
+         onRetry: Hk.reload
+       });
+       if (null === Jk) {
+ ... (17 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L605-L615` → after: `L662-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L662-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L662-L692) · [Before (L605-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L605-L615)

```diff
-       var mE;
-       return (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE ? AE.stepsDone : ME
-     }
- 
-     function jE(EE, mE) {
-       if (! function(EE) {
-           return AE ? AE.name === EE : "welcome" === EE
-         }(EE) || !HE(mE) || hE(EE).has(mE)) return !1;
-       if (AE) return !0;
-       const XE = CE[mE];
-       return XE ? !TE()[XE] || eE.has(mE) : !TE()[IE[EE]]
+       let {
+         url: mk,
+         cores: Gk,
+         sku: Qk,
+         tooFewSold: hk
+       } = kk;
+       const {
+         t: ck
+       } = (0, Zk.F)(), {
+         plans: xk,
+         loadFailed: Jk,
+         retry: dk
+       } = (0, jm.d)(Hk.d, {
+         inPopup: !0
+       });
+       return Jk ? (0, pk.jsx)(Kk, {
+ ... (15 more added lines; see GitHub link above)
```
