# Changed — Bundle Modifications Report (Part 024 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `24 / 91` (**287** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 37. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L619-L620` → after: `L715-L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L715-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L715-L729) · [Before (L619-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L619-L620)

```diff
-       var mE;
-       return null !== (mE = bE(EE).find((mE => jE(EE, mE)))) && void 0 !== mE ? mE : null
+       let {
+         shortfall: mk,
+         plural: Gk
+       } = kk;
+       const {
+         t: Qk,
+         selectedLanguage: hk
+       } = (0, Zk.F)(), ck = qm.freeFrom[Gk];
+       return (0, pk.jsx)("div", {
+         className: "CreatorPurchaseHint",
+         children: Qk(ck, {
+           memberships: (0, xm.b)(hk.code, ck, mk.toEnd),
+           date: (0, Gm.c)(hk.code, ck, mk.until)
+         })
+       })
```

#### 38. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L624-L626` → after: `L733-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L733-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L733-L862) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L624-L626)

```diff
-       var mE;
-       yE(IE[EE]), (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE && (AE = null)
-     }
+       let {
+         shortfall: mk,
+         price: Gk,
+         item: Qk,
+         sku: hk,
+         onOpenMemberCores: ck,
+         onPaid: xk,
+         onLogIn: Hk
+       } = kk;
+       const {
+         t: Jk
+       } = (0, Zk.F)(), dk = (0, hm.useMemberCorePlansSold)(), jk = 1 === mk.shortBy ? "one" : "other", Mk = qm["ownTooFew" === mk.kind ? "more" : "free"][jk], nk = (0, pk.jsx)("div", {
+         className: "CreatorPurchaseShort SmallTextBold",
+         children: Jk(Mk, {
+           count: mk.shortBy
+         })
+ ... (114 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L629-L633` → after: `L865-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L865-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L865-L1273) · [Before (L629-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L629-L633)

```diff
-       const mE = (AE ? [AE.name] : ["welcome", "docsOverview"]).find((mE => zE(mE) === EE));
-       if (!mE) return;
-       hE(mE).add(EE);
-       const XE = CE[EE];
-       XE && (yE(XE), AE || eE.add(EE)), null === zE(mE) && QE(mE), JE()
+       return kk.prompt.isTest || rk.h ? (0, pk.jsx)(um, {
+         ...kk
+       }) : (0, pk.jsx)(Sm, {
+         prompt: kk.prompt
+       })
+     }
+ 
+     function Sm(kk) {
+       let {
+         prompt: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, Zk.F)();
+       return (0, pk.jsxs)("div", {
+         className: "PremiumCurrencyPurchase CreatorPurchase",
+ ... (393 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L637-L641` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1279-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L1279-L1280) · [Before (L637-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L637-L641)

```diff
-       const XE = bE(EE),
-         uE = hE(EE);
-       for (let OE = XE.indexOf(mE) - 1; OE >= 0; OE--)
-         if (uE.has(XE[OE]) && HE(XE[OE])) return XE[OE];
-       return null
+       const Gk = kk.waitingBuy;
+       kk.waitingBuy = null, null === Gk || void 0 === Gk || Gk.settle(mk)
```

#### 41. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L645` → after: `L1284-L1304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1284-L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L1284-L1304) · [Before (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L645)

```diff
-       return null !== iE(EE, mE)
+       Qk.gameBridge.send("answerCreatorPurchase", {
+         VH: kk,
+         accepted: !0,
+         zH: mk
+       })
+     }
+ 
+     function tm(kk) {
+       Qk.gameBridge.send("answerCreatorPurchase", {
+         VH: kk,
+         accepted: !1,
+         zH: 0
+       })
+     }
+ 
+     function Bm(kk) {
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L650` → after: `L1378-L1421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1378-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L1378-L1421) · [Before (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L650)

```diff
-       XE && (hE(EE).delete(XE), JE())
+       if (kk.ownedCores < mk) return {
+         shortBy: hk,
+         kind: "ownTooFew",
+         owned: kk.ownedCores,
+         delegated: ck - mk,
+         upgradeTo: ck
+       };
+       const xk = ck - kk.ownedCores;
+       let Hk = 0;
+       const Jk = [],
+         dk = [];
+       for (const Qk of kk.active) Qk.unlocked || Qk.lockedUntil <= Gk ? (Hk += Qk.cores, Jk.push(Qk)) : dk.push(Qk);
+       if (Hk >= xk) return {
+         shortBy: hk,
+         kind: "freeable",
+         upgradeTo: ck
+ ... (28 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L654-L657` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L1425) · [Before (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L654-L657)

```diff
-       QE(EE), "welcome" === EE && bE("welcome").forEach((EE => {
-         const mE = CE[EE];
-         mE && yE(mE)
-       })), JE()
+       return "ownTooFew" === kk.kind && 0 === kk.owned && kk.delegated > 0
```

#### 44. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L661-L664` → after: `L1443-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1443-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L1443-L1558) · [Before (L661-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L661-L664)

```diff
-       AE = {
-         name: EE,
-         stepsDone: new Set
-       }, JE()
+       let {
+         waiting: mk,
+         store: Gk,
+         data: xk,
+         arrived: Hk,
+         onArrived: Jk,
+         onGaveUp: dk
+       } = kk;
+       const Zk = (0, Qk.useRef)({
+         arrived: Hk,
+         onArrived: Jk,
+         onGaveUp: dk
+       });
+       Zk.current = {
+         arrived: Hk,
+         onArrived: Jk,
+ ... (100 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L668` → after: `L1563-L1571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1563-L1571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L1563-L1571) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L668)

```diff
-       (AE || 0 !== ME.size || 0 !== eE.size) && (AE = null, ME.clear(), eE.clear(), JE())
+       const {
+         userContext: kk
+       } = (0, Hk.b)();
+       (0, Qk.useEffect)((() => Zk.refetchWhileShown()), []);
+       const mk = (0, hk.h)(Zk, !0);
+       return mk.accountId === kk.whamm ? mk : {
+         ...mk,
+         data: null
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L672-L673` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L1575) · [Before (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L672-L673)

```diff
-       const XE = mE ? EE : LE === EE ? null : LE;
-       XE !== LE && (LE = XE, JE())
+       return null !== kk && 0 === kk.ownedCores && mk.loaded && null === mk.subscription
```

#### 47. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L677` → after: `L1591-L2092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1591-L2092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L1591-L2092) · [Before (L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L677)

```diff
-       PE.has(EE) === mE && (mE ? PE.delete(EE) : PE.add(EE), JE())
+       var Gk;
+       return null !== (Gk = kk.find((kk => kk.cores >= mk))) && void 0 !== Gk ? Gk : null
+     }
+ 
+     function xk(kk) {
+       return kk.flatMap((kk => {
+         const mk = (0, Qk.G)(kk.productId);
+         return null === mk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
+           cores: mk,
+           pkg: kk
+         }]
+       })).sort(((kk, mk) => kk.cores - mk.cores))
+     }
+     const Hk = {
+       entitlementId: Qk.y,
+       placementId: Qk.J
+ ... (486 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L681-L682` → after: `L2096-L2128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR2096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L2096-L2128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L2096-L2128) · [Before (L681-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L681-L682)

```diff
-       return oE.add(EE), () => {
-         oE.delete(EE)
+       return Zk(kk) || jk(kk)
+     }
+     const nk = ["SuperGem", "MemberCore"];
+ 
+     function ek(kk) {
+       return nk.includes(kk)
+     }
+     let Xk = null;
+ 
+     function Uk() {
+       return Xk ??= Object.keys(hk.f).filter(Zk).sort(((kk, mk) => Number(void 0 === hk.f[kk].type) - Number(void 0 === hk.f[mk].type))), Xk
+     }
+ 
+     function gk(kk) {
+       var mk, Gk;
+       return ("GrayscaleArmour" === (null === (mk = (0, xk.e)(hk.f, kk)) || void 0 === mk ? void 0 : mk.type) || Object.hasOwn(ck.b, kk)) && null !== (Gk = (0, ck.f)(kk)) && void 0 !== Gk ? Gk : null
+ ... (17 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L686` → after: `L2136-L2143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR2136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L2136-L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/173.js#L2136-L2143) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/173.js#L686)

```diff
-   9902: () => {}
+   9740: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Qk,
+       e: () => hk
+     });
+     const Qk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       hk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L4-L8) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L4-L6)

```diff
-   9977: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => PE
+   43293: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       emptyColumnHeight: () => pk,
+       loadHeatmapSchematic: () => qk,
+       readSchematicBlocks: () => Ck
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L8` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L10) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L8)

```diff
-     var uE = XE(1392),
+     var Qk = Gk(3436),
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L10-L22` → after: `L12-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L12-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L12-L95) · [Before (L10-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L10-L22)

```diff
-       pE = XE(86),
-       lE = XE(2742),
-       UE = XE(769),
-       DE = XE(2078),
-       qE = XE(9945),
-       CE = XE(1530),
-       IE = XE(1850),
-       cE = XE(2050),
-       LE = XE(7961),
-       ME = XE(1991),
-       eE = XE(9980),
-       AE = XE(1412);
-     const PE = (0, pE.memo)((function(EE) {
+       ck = Gk(3398),
+       xk = Gk(43300),
+       Hk = Gk(906),
+       Jk = Gk(9761),
+       dk = Gk(43317);
+     const Zk = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+       }],
+       jk = [{
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L24-L135` → after: `L97-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L97-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L97-L169) · [Before (L24-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L24-L135)

```diff
-       let {
-         delegation: XE,
-         compact: uE = !1
-       } = EE;
-       const {
-         t: PE,
-         selectedLanguage: oE
-       } = (0, CE.F)(), [JE, TE] = (0, pE.useState)(!1), [yE, bE] = (0, pE.useState)(null), {
-         delegationId: HE,
-         game: hE,
-         membershipName: jE,
-         cores: zE,
-         lockedUntil: QE,
-         unlocked: SE
-       } = XE, iE = null !== (mE = null === hE || void 0 === hE ? void 0 : hE.name) && void 0 !== mE ? mE : PE("memberCores:unavailableGame"), sE = (0, lE.I)(zE), RE = SE || Date.now() >= QE, BE = EE => PE("memberCores:lockedUntil", {
-         date: (0, eE.d)(oE.code, "memberCores:lockedUntil", EE)
- ... (96 more removed lines; see GitHub link above)
+       if (kk.byteLength < 4) throw new Error("The file is too short to be a schematic.");
+       const Qk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength).getUint32(0, !0);
+       if (Qk > Xk) throw new Error("The file isn't a schematic this version of Bloxd can read.");
+       const hk = (Qk >= ek ? nk : Mk).decode(ck.Tj.from(kk.subarray(4)), 0).value;
+       if (!hk) throw new Error("The file isn't a schematic.");
+       if (0 === hk.chunkData.length) throw new Error("The schematic has no blocks in it.");
+       const Hk = null !== (Gk = hk.pasteOffset) && void 0 !== Gk ? Gk : {
+           x: 0,
+           y: 0,
+           z: 0
+         },
+         Jk = [Hk.x, Hk.y, Hk.z].map((kk => Math.floor(kk / lk))),
+         dk = hk.chunkData.map((kk => ({
+           x: kk.x + Jk[0],
+           y: kk.y + Jk[1],
+           z: kk.z + Jk[2],
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L138-L156` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L172-L175) · [Before (L138-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L138-L156)

```diff
-       let {
-         management: mE,
-         backsMemberships: XE
-       } = EE;
-       const {
-         t: UE
-       } = (0, uE.F)();
-       return (0, pE.jsx)(OE.e, {
-         management: mE,
-         name: UE("memberCores:planName"),
-         cancelSubtitleKeys: XE ? lE : void 0
-       })
-     }
-   },
-   9980: (EE, mE, XE) => {
-     XE.d(mE, {
- ... (3 more removed lines; see GitHub link above)
+       if (0 === kk) return !0;
+       const mk = Jk.g[kk];
+       return void 0 === mk || mk.CM || mk.transTex || !1 === mk.solid
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L158-L167` → after: `L177-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L177-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L177-L231) · [Before (L158-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L158-L167)

```diff
-     function OE(EE, mE, XE) {
-       return (0, uE.e)(EE, mE, function(EE) {
-         return 6e4 * Math.ceil(EE / 6e4)
-       }(XE), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   9966: (EE, mE, XE) => {
+     function Pk(kk) {
+       let mk = 1 / 0,
+         Gk = -1 / 0,
+         Qk = 1 / 0,
+         hk = -1 / 0;
+       for (const {
+           chunkX: ek,
+           chunkZ: Xk,
+           heights: Uk
+         }
+         of kk) Uk.forEach(((kk, ck) => {
+         if (kk === pk) return;
+         const xk = ek * lk + ck % lk,
+           Hk = Xk * lk + Math.floor(ck / lk);
+         mk = Math.min(mk, xk), Gk = Math.max(Gk, xk), Qk = Math.min(Qk, Hk), hk = Math.max(hk, Hk)
+       }));
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L171-L185` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L235-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L235-L236) · [Before (L171-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L171-L185)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(86),
-       lE = XE(769),
-       UE = XE(2078),
-       DE = XE(2018),
-       qE = XE(2050),
-       CE = XE(7961),
-       IE = XE(1412);
-     const cE = (0, pE.memo)((function(EE) {
-       let {
-         game: mE,
-         analyticsValue: XE,
-         onClick: uE
-       } = EE;
+     var Qk = Gk(43323);
+     async function hk() {
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L187-L213` → after: `L238-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L238-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L238-L294) · [Before (L187-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L187-L213)

```diff
-         schematicId: OE,
-         name: pE
-       } = mE;
-       return (0, IE.jsx)("li", {
-         className: "MemberCoresGameTile",
-         children: (0, IE.jsxs)(qE.LinkPreserveSearch, {
-           className: "MemberCoresGameTileLink",
-           to: (0, UE.A)((0, lE.z)(OE), mE),
-           showPress: !0,
-           title: pE,
-           ...(0, DE.getAnalyticsClickAttributes)({
-             id: "store.member_cores",
-             value: XE
-           }),
-           onClick: uE,
-           children: [(0, IE.jsx)("span", {
- ... (11 more removed lines; see GitHub link above)
+         averageColors: kk
+       } = await Gk.e(9).then((() => Gk(39389)));
+       return new Qk.c(kk)
+     }
+   },
+   43323: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Hk,
+       f: () => xk
+     });
+     var Qk = Gk(9761);
+     const hk = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       ck = [150, 150, 150],
+ ... (41 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L216-L334` → after: `L297-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L297-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L297-L342) · [Before (L216-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L216-L334)

```diff
-       let {
-         games: mE,
-         layout: XE,
-         analyticsValue: uE,
-         onClick: pE
-       } = EE;
-       return (0, IE.jsx)("ul", {
-         className: OE()("MemberCoresGameTiles", {
-           MemberCoresGameTilesPage: "page" === XE
-         }),
-         children: mE.map((EE => (0, IE.jsx)(cE, {
-           game: EE,
-           analyticsValue: uE,
-           onClick: pE
-         }, EE.schematicId)))
-       })
- ... (103 more removed lines; see GitHub link above)
+       for (var mk, Gk, hk = 0, ck = kk.length, xk = 0; xk < kk.length;) {
+         for (mk = kk[xk], Gk = 0; xk < ck && kk[xk] === mk;) ++xk, ++Gk;
+         hk += Qk.log2(Gk) / 7 | 0, hk += Qk.log2(mk >>> 0) / 7 | 0, hk += 2
+       }
+       return hk
+     }
+     mk.size = hk, mk.encode = function(kk, mk) {
+       mk || (mk = new Uint8Array(hk(kk)));
+       for (var Gk, Qk, ck = 0, xk = mk.length, Hk = 0; Hk < kk.length;) {
+         for (Gk = kk[Hk], Qk = 0; Hk < kk.length && kk[Hk] === Gk;) ++Hk, ++Qk;
+         for (; ck < xk && Qk >= 128;) mk[ck++] = 128 + (127 & Qk), Qk >>>= 7;
+         if (ck >= xk) throw new Error("RLE buffer overflow");
+         for (mk[ck++] = Qk, Gk >>>= 0; ck < xk && Gk >= 128;) mk[ck++] = 128 + (127 & Gk), Gk >>>= 7;
+         if (ck >= xk) throw new Error("RLE buffer overflow");
+         mk[ck++] = Gk
+       }
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L336-L425` → after: `L344-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L344-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L344-L354) · [Before (L336-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L336-L425)

```diff
-       return null !== (EE = null === (mE = eE(!0, !1)) || void 0 === mE ? void 0 : mE.games) && void 0 !== EE ? EE : null
-     }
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
- ... (74 more removed lines; see GitHub link above)
+       return mk = (kk > 65535) << 4, mk |= Gk = ((kk >>>= mk) > 255) << 3, mk |= Gk = ((kk >>>= Gk) > 15) << 2, (mk |= Gk = ((kk >>>= Gk) > 3) << 1) | (kk >>>= Gk) >> 1
+     }, mk.log10 = function(kk) {
+       return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
+     }, mk.popCount = function(kk) {
+       return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
+     }, mk.countTrailingZeros = Gk, mk.nextPow2 = function(kk) {
+       return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
+     }, mk.prevPow2 = function(kk) {
+       return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
+     }, mk.parity = function(kk) {
+       return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L427-L573` → after: `L356-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L356-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/174.js#L356-L377) · [Before (L427-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/174.js#L427-L573)

```diff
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
-   9958: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => PE,
-       f: () => oE
- ... (131 more removed lines; see GitHub link above)
+     var Qk = new Array(256);
+     ! function(kk) {
+       for (var mk = 0; mk < 256; ++mk) {
+         var Gk = mk,
+           Qk = mk,
+           hk = 7;
+         for (Gk >>>= 1; Gk; Gk >>>= 1) Qk <<= 1, Qk |= 1 & Gk, --hk;
+         kk[mk] = Qk << hk & 255
+       }
+     }(Qk), mk.reverse = function(kk) {
+       return Qk[255 & kk] << 24 | Qk[kk >>> 8 & 255] << 16 | Qk[kk >>> 16 & 255] << 8 | Qk[kk >>> 24 & 255]
+     }, mk.interleave2 = function(kk, mk) {
+       return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (mk = 1431655765 & ((mk = 858993459 & ((mk = 252645135 & ((mk = 16711935 & ((mk &= 65535) | mk << 8)) | mk << 4)) | mk << 2)) | … [truncated]
+     }, mk.deinterleave2 = function(kk, mk) {
+       return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> mk & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
+     }, mk.interleave3 = function(kk, mk, Gk) {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/175.js#L4)

```diff
-   38322: (EE, mE, XE) => {
+   43909: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/175.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/175.js#L6)

```diff
-       prefetchStoreOffers: () => UE
+       FORMER_BLOCK_IMAGE_NAMES: () => Qk,
+       textureAnimationData: () => hk.m,
+       textureNameToIndex: () => hk.o
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L19` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/175.js#L10-L11) · [Before (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/175.js#L8-L19)

```diff
-     var uE = XE(25),
-       OE = XE(4731),
-       pE = XE(2407),
-       lE = XE(9968);
- 
-     function UE(EE) {
-       let mE = !1;
-       (0, pE.d)((() => {
-         (0, OE.k)();
-         (mE || void 0 === EE ? "landingPage" === uE.e.get("gameState") : EE) && (0, lE.c)()
-       })), mE = !0
-     }
+     const Qk = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((kk => [kk, `${kk}_block`])));
+     var hk = Gk(9761)
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L21` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/175.js#L13) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/175.js#L21)

```diff
-   9968: (EE, mE, XE) => {
+   9886: (kk, mk, Gk) => {
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L23-L25` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/175.js#L15-L16) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/175.js#L23-L25)

```diff
-       c: () => ME,
-       f: () => PE,
-       h: () => AE
+       b: () => hk,
+       d: () => ck
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L27-L224` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/175.js#L18-L20) · [Before (L27-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/175.js#L27-L224)

```diff
-     var uE = XE(86),
-       OE = XE(2742),
-       pE = XE(2714),
-       lE = XE(9945),
-       UE = XE(9950),
-       DE = XE(4731),
-       qE = XE(2032),
-       CE = XE(1448),
-       IE = XE(2739);
- 
-     function cE(EE, mE) {
-       var XE;
-       const uE = null !== (XE = EE.settledGames) && void 0 !== XE ? XE : null;
-       if (null === uE) return null;
-       if (!mE) return EE.gamesOnly ??= {
-         games: uE,
- ... (182 more removed lines; see GitHub link above)
+     var Qk = Gk(9799);
+     const hk = "Air",
+       ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   9985: (EE, mE, XE) => {
+   43021: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/176.js#L6-L11) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       default: () => TE
+       getBlockFaces: () => Mk,
+       getBlockTextureUrl: () => nk,
+       getIngameIconUrl: () => Uk,
+       getItemIconUrl: () => Xk,
+       getItemTextureUrl: () => ek,
+       getParticleTextureUrl: () => gk
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L28` → after: `L13-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L13-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/176.js#L13-L38) · [Before (L8-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/176.js#L8-L28)

```diff
-     var uE = XE(86),
-       OE = XE(2059),
-       pE = XE(780),
-       lE = XE(2630),
-       UE = XE(1394),
-       DE = XE(7593),
-       qE = XE(1530),
-       CE = XE(1897),
-       IE = XE(2001),
-       cE = XE(2050),
-       LE = XE(1991),
-       ME = XE(7050),
-       eE = XE(1441),
-       AE = XE(9992),
-       PE = XE(10007),
-       oE = XE(1412);
- ... (5 more removed lines; see GitHub link above)
+     var Qk = Gk(9852),
+       hk = Gk(9752),
+       ck = Gk(13507),
+       xk = Gk(6147);
+     const Hk = new Set,
+       Jk = new Set;
+     let dk = null;
+ 
+     function Zk(kk) {
+       Hk.has(kk) || (Hk.add(kk), Jk.add(kk), dk ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${Jk.size} names`, [...Jk]), Jk.clear(), dk = null
+       }), 1e3))
+     }
+ 
+     function jk(kk, mk) {
+       try {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L30-L114` → after: `L40-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L40-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/176.js#L40-L80) · [Before (L30-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/176.js#L30-L114)

```diff
-         t: EE
-       } = (0, qE.F)(), mE = (0, cE.useNavigatePreserveSearch)(), XE = (0, OE.w)(), {
-         userContext: AE,
-         isUserContextUpdating: JE
-       } = (0, eE.d)(), {
-         feed: TE,
-         answer: bE,
-         refetch: HE
-       } = (0, PE.m)(AE, JE ? null : PE.i);
-       (0, uE.useEffect)((() => {
-         lE.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), UE.f.close({
-           gameState: "landingPage"
-         })
-       }), [XE.key]);
- ... (69 more removed lines; see GitHub link above)
+         textureInfo: Hk,
+         texturePerSide: Jk
+       } = ck, dk = kk => {
+         return "string" === typeof(mk = Jk && Array.isArray(Hk) ? Hk[Jk[kk]] : Hk) ? jk(mk, xk.h.BLOCK) : mk && "object" === typeof mk && "animTextures" in mk ? jk((0, Qk.i)(mk), xk.h.BLOCK) : null;
+         var mk
+       }, Zk = dk(2);
+       return Zk ? {
+         top: Zk,
+         left: null !== (mk = dk(4)) && void 0 !== mk ? mk : Zk,
+         right: null !== (Gk = dk(0)) && void 0 !== Gk ? Gk : Zk
+       } : null
+     }
+ 
+     function nk(kk) {
+       return jk(kk.replace(/\.png$/, ""), xk.h.BLOCK)
+     }
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L117` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/176.js#L83) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/176.js#L117)

```diff
-   9992: (EE, mE, XE) => {
+   9903: (kk, mk, Gk) => {
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L119-L126` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/176.js#L85) · [Before (L119-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/176.js#L119-L126)

```diff
-       b: () => lE,
-       d: () => pE,
-       e: () => AE,
-       f: () => DE,
-       h: () => UE,
-       k: () => eE,
-       o: () => ME,
-       r: () => CE
+       b: () => Qk
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L131-L144` → after: `L88-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L88-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/176.js#L88-L243) · [Before (L131-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/176.js#L131-L144)

```diff
-         published: "hammer",
-         achievements: "trophy",
-         played: "gamepad",
-         streakMilestone: "fire",
-         streakLost: "heart-crack"
-       },
-       lE = 3;
- 
-     function UE(EE, mE, XE, uE) {
-       const OE = XE ? EE : EE.slice(0, uE);
-       return {
-         listed: OE,
-         more: Math.max(0, mE - OE.length),
-         canOpen: OE.length < EE.length
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L4-L8)

```diff
-   43475: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       FeedRowAchievements: () => QE,
-       FriendsFeedList: () => KE,
-       default: () => BE
+   65786: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => xk
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L10-L58` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L8-L10) · [Before (L10-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L10-L58)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(460),
-       UE = XE(780),
-       DE = XE(4449),
-       qE = XE(2078),
-       CE = XE(1530),
-       IE = XE(5145),
-       cE = XE(1607),
-       LE = XE(4206),
-       ME = XE(2936),
-       eE = XE(2050),
-       AE = XE(1897),
-       PE = XE(1433),
-       oE = XE(9992),
- ... (33 more removed lines; see GitHub link above)
+     var Qk = Gk(65791),
+       hk = Gk(1322);
+     const ck = 1.5;
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L62-L64` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L14-L16) · [Before (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L62-L64)

```diff
-         entry: mE,
-         achievements: XE,
-         beyondNamed: OE
+         zoom: mk,
+         zoomInLabel: Gk,
+         zoomOutLabel: xk
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L66-L124` → after: `L18-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L18-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L18-L35) · [Before (L66-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L66-L124)

```diff
-       const {
-         t: pE
-       } = (0, CE.F)(), [lE, UE] = (0, uE.useState)(!1), DE = (0, uE.useRef)(null), qE = jE(mE, XE);
-       if ((0, uE.useEffect)((() => {
-           var EE;
-           lE && (null === (EE = DE.current) || void 0 === EE || EE.focus())
-         }), [lE]), "achievements" !== mE.ffKind || !XE || 0 === qE.length) return null;
-       if (1 === qE.length) return (0, yE.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: XE.getFriendsFeedAchievementDescription(qE[0])
-       });
-       const IE = OE ? qE.slice(1) : qE,
-         cE = qE.length - IE.length,
-         LE = OE ? 1 / 0 : oE.b,
-         {
-           listed: ME,
- ... (43 more removed lines; see GitHub link above)
+       return (0, hk.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+         children: [(0, hk.jsx)("button", {
+           type: "button",
+           "aria-label": Gk,
+           disabled: mk.view.zoom >= Qk.e,
+           onClick: () => {
+             mk.zoomBy(ck)
+           },
+           children: "+"
+         }), (0, hk.jsx)("button", {
+           type: "button",
+           "aria-label": xk,
+           disabled: mk.view.zoom <= 1,
+           onClick: () => {
+             mk.zoomBy(1 / ck)
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L128-L137` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L39-L42) · [Before (L128-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L128-L137)

```diff
-     const SE = (0, uE.memo)((function(EE) {
-       let {
-         entry: mE,
-         player: XE,
-         isYou: OE,
-         names: pE,
-         nowMs: UE,
-         achievements: DE,
-         expanded: qE
-       } = EE;
+   },
+   65756: (kk, mk, Gk) => {
+     function Qk(kk, mk, Gk) {
+       var Qk;
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L139-L196` → after: `L44-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L44-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L44-L85) · [Before (L139-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L139-L196)

```diff
-         t: IE,
-         selectedLanguage: cE
-       } = (0, CE.F)(), LE = jE(mE, DE).length, ME = qE && LE >= 2, [eE, AE] = (0, uE.useState)(!1), PE = !ME && LE >= 2, JE = (0, oE.f)(IE, mE, OE, ME ? function(EE) {
-         return {
-           ...EE,
-           achievementTitle: () => null
-         }
-       }(pE) : pE), TE = "homePage:profileTimeAgo", bE = "streakMilestone" === mE.ffKind || "streakLost" === mE.ffKind ? null : IE(TE, {
-         time: (0, lE.O)((0, CE.q)(cE.code, TE), mE.ffAt, UE)
-       });
-       return (0, yE.jsxs)("li", {
-         className: "PlayerProfileFriendsFeedRow",
-         children: [(0, yE.jsx)(iE, {
-           player: XE,
-           isYou: OE
-         }), (0, yE.jsx)(zE, {
- ... (42 more removed lines; see GitHub link above)
+         width: hk,
+         height: ck
+       } = Gk, xk = null !== (Qk = kk.text) && void 0 !== Qk ? Qk : kk, Hk = (xk.x / 100 - .5) * hk, Jk = (xk.y / 100 - .5) * ck, dk = hk / 2 - mk.x;
+       if (null !== kk.text && Math.abs(Hk) <= dk && Jk >= mk.top - ck / 2 && Jk <= ck / 2 - mk.bottom) return {
+         x: xk.x,
+         y: xk.y
+       };
+       const Zk = Math.min(0 === Hk ? 1 / 0 : dk / Math.abs(Hk), Jk > 0 ? (ck / 2 - mk.bottom) / Jk : Jk < 0 ? (mk.top - ck / 2) / Jk : 1 / 0);
+       return !Number.isFinite(Zk) || Zk < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+         x: 50 + Hk * Zk / hk * 100,
+         y: 50 + Jk * Zk / ck * 100
+       }
+     }
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L198-L219` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L87-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L87-L88) · [Before (L198-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L198-L219)

```diff
-     function iE(EE) {
-       var mE;
-       let {
-         player: XE,
-         isYou: uE
-       } = EE;
-       const OE = (0, yE.jsx)(LE.e, {
-         cosmetics: null !== (mE = null === XE || void 0 === XE ? void 0 : XE.ffCosmetics) && void 0 !== mE ? mE : {}
-       });
-       return uE || !XE ? (0, yE.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowHead",
-         children: OE
-       }) : (0, yE.jsx)(eE.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedRowHead",
-         to: (0, UE.i)({
-           urlId: XE.ffUrlId,
- ... (6 more removed lines; see GitHub link above)
+     function Hk(kk, mk, Gk) {
+       return Math.min(Gk, Math.max(mk, kk))
```

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L222-L240` → after: `L91-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L91-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L91-L99) · [Before (L222-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L222-L240)

```diff
-     function sE(EE) {
-       let {
-         player: mE,
-         isYou: XE
-       } = EE;
-       const {
-         t: uE
-       } = (0, CE.F)();
-       return XE || !mE ? (0, yE.jsx)("span", {
-         className: "PlayerProfileFriendsFeedName",
-         children: XE ? uE("friendsFeed:you") : "?"
-       }) : (0, yE.jsx)(eE.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
-         to: (0, UE.i)({
-           urlId: mE.ffUrlId,
-           name: mE.ffName
- ... (3 more removed lines; see GitHub link above)
+     function Jk(kk, mk, Gk) {
+       const Qk = Math.min(1, Gk * mk / kk),
+         hk = Math.min(1, kk / (Gk * mk));
+       return {
+         x0: (1 - Qk) / 2,
+         y0: (1 - hk) / 2,
+         x1: (1 + Qk) / 2,
+         y1: (1 + hk) / 2
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L243-L254` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L102-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L102-L106) · [Before (L243-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L243-L254)

```diff
-     function RE(EE) {
-       let {
-         game: mE
-       } = EE;
-       return mE ? null === mE.path ? (0, yE.jsx)("span", {
-         className: "PlayerProfileFriendsFeedGame",
-         children: mE.name
-       }) : (0, yE.jsx)(eE.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
-         to: mE.path,
-         children: mE.name
-       }) : null
+     function dk(kk, mk, Gk, Qk) {
+       const hk = mk * (Qk - Gk);
+       if (hk <= 1) return .5 - mk * (Gk + Qk) / 2;
+       const ck = xk * Math.min(1, hk - 1);
+       return Hk(kk, 1 - mk * Qk - ck, ck - mk * Gk)
```

#### 10. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L257-L263` → after: `L109-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L109-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L109-L115) · [Before (L257-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L257-L263)

```diff
-     function BE(EE) {
-       let {
-         feed: mE
-       } = EE;
-       return 0 === mE.entries.length ? null : (0, yE.jsx)(fE, {
-         feed: mE
-       })
+     function Zk(kk, mk) {
+       const Gk = Hk(kk.zoom, 1, hk);
+       return {
+         zoom: Gk,
+         x: dk(kk.x, Gk, mk.x0, mk.x1),
+         y: dk(kk.y, Gk, mk.y0, mk.y1)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L266-L293` → after: `L118-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L118-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L118-L135) · [Before (L266-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L266-L293)

```diff
-     function fE(EE) {
-       let {
-         feed: mE
-       } = EE;
-       const {
-         t: XE
-       } = (0, CE.F)(), [OE, pE] = (0, uE.useState)(bE), lE = (0, uE.useMemo)((() => (0, oE.o)(mE.entries)), [mE]), UE = OE >= lE.length;
-       return (0, yE.jsxs)("section", {
-         className: "PlayerProfileFriendsFeed",
-         children: [(0, yE.jsx)("h2", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: XE(mE.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
-         }), (0, yE.jsx)(KE, {
-           feed: mE,
-           entries: lE.slice(0, mE.isOwn ? bE : OE),
-           expanded: !1
- ... (12 more removed lines; see GitHub link above)
+     function jk(kk, mk, Gk, Qk) {
+       let xk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ck;
+       const Jk = Hk(kk.zoom * mk, 1, hk),
+         dk = Jk / kk.zoom;
+       return Zk({
+         zoom: Jk,
+         x: Gk - (Gk - kk.x) * dk,
+         y: Qk - (Qk - kk.y) * dk
+       }, xk)
+     }
+ 
+     function Mk(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ck;
+       return Zk({
+         zoom: kk.zoom,
+         x: kk.x + mk,
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L298-L300` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L148) · [Before (L298-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L298-L300)

```diff
-         feed: mE,
-         entries: XE,
-         expanded: OE
+         icon: mk
```

#### 13. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L302-L359` → after: `L150-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L150-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L150-L155) · [Before (L302-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L302-L359)

```diff
-       const {
-         t: lE,
-         selectedLanguage: UE
-       } = (0, CE.F)(), DE = function() {
-         const [EE, mE] = (0, uE.useState)(null);
-         return (0, uE.useEffect)((() => {
-           let EE = !1;
-           return null === hE || void 0 === hE || hE().then((XE => {
-             EE || mE(XE)
-           })).catch((EE => {
-             console.error("Failed to load achievement titles", EE)
-           })), () => {
-             EE = !0
-           }
-         }), []), EE
-       }(), LE = mE.fetchedAt, ME = (0, uE.useMemo)((() => ({
- ... (42 more removed lines; see GitHub link above)
+       const Gk = (0, Qk.useCallback)((kk => {
+         null === kk || void 0 === kk || kk.replaceChildren((0, hk.b)(mk))
+       }), [mk]);
+       return (0, ck.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: Gk
```

#### 14. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L363` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L159) · [Before (L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L363)

```diff
-   9992: (EE, mE, XE) => {
+   65815: (kk, mk, Gk) => {
```

#### 15. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L366-L372` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L162) · [Before (L366-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L366-L372)

```diff
-       d: () => pE,
-       e: () => AE,
-       f: () => DE,
-       h: () => UE,
-       k: () => eE,
-       o: () => ME,
-       r: () => CE
+       f: () => Rk
```

#### 16. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L374-L375` → after: `L164-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L164-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L164-L181) · [Before (L374-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L374-L375)

```diff
-     var uE = XE(9999),
-       OE = XE(460);
+     const Qk = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       hk = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       ck = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var xk = Gk(65819);
+     const Hk = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var Jk = Gk(65824);
+     var dk = Gk(65726);
+     var Zk = Gk(65828);
+     const jk = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     Gk(68);
+     const Mk = Gk.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
+     const nk = Gk.p + "static/media/quest_talk.7d2326c7bdb6bc060cc0cde294f4fa89.svg",
+       ek = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAANklEQVR4nGNgIBP8R8NYwX8QuH7nGRwzYFEMVwQzDcSetXgHdsXEKIIrJkYRusn4FVHdRJwAALfWRnO5uwepAAAAAElFTkSuQmCC";
+     var Xk = Gk(22373),
+       Uk = Gk(24470),
+       gk = Gk(26968),
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L377-L487` → after: `L183-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L183-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L183-L268) · [Before (L377-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L377-L487)

```diff
-         published: "hammer",
-         achievements: "trophy",
-         played: "gamepad",
-         streakMilestone: "fire",
-         streakLost: "heart-crack"
-       },
-       lE = 3;
- 
-     function UE(EE, mE, XE, uE) {
-       const OE = XE ? EE : EE.slice(0, uE);
-       return {
-         listed: OE,
-         more: Math.max(0, mE - OE.length),
-         canOpen: OE.length < EE.length
-       }
-     }
- ... (95 more removed lines; see GitHub link above)
+       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
+       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
+       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
+       carrot: Xk,
+       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
+       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
+       combat_1: Uk,
+       cow: Hk,
+       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
+       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
+       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
+       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
+       farm: Gk(30332),
+       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
+       fishing: Qk,
+       fishing_1: Qk,
+ ... (70 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L490-L499` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L271-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L271-L272) · [Before (L490-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L490-L499)

```diff
-       return EE(mE.key, {
-         ...mE.values,
-         player: `${qE}player${qE}`,
-         game: `${qE}game${qE}`,
-         more: `${qE}more${qE}`
-       }).split(qE).map(((EE, mE) => mE % 2 === 1 ? {
-         ffSlot: EE
-       } : {
-         ffText: EE
-       })).filter((EE => !("ffText" in EE) || "" !== EE.ffText))
+       const Gk = document.createElement("img");
+       return Gk.className = mk, Gk.src = kk, Gk.alt = "", Gk.draggable = !1, Gk
```

#### 19. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L503-L504` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L276) · [Before (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L503-L504)

```diff
-       const mE = new Date(EE);
-       return mE.setHours(0, 0, 0, 0), mE.getTime()
+       return Object.hasOwn(qk, kk) || kk.startsWith("npc_")
```

#### 20. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L508-L519` → after: `L280-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L280-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L280-L307) · [Before (L508-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L508-L519)

```diff
-       switch (EE.ffKind) {
-         case "played": {
-           const mE = EE.ffPlayed;
-           if (!("ffGame" in mE) && null === mE.ffSchematicId) return null;
-           const XE = "ffGame" in mE ? `g${mE.ffGame}` : `c${mE.ffSchematicId}`;
-           return `${EE.ffPlayer}|played|${XE}|${IE(EE.ffAt)}`
-         }
-         case "achievements":
-           return `${EE.ffPlayer}|achievements|${IE(EE.ffAt)}`;
-         default:
-           return null
-       }
+       var mk;
+       const Gk = null !== (mk = qk[kk]) && void 0 !== mk ? mk : kk.startsWith("npc_") ? xk : ek;
+       if ("portal" !== kk) return Ck(Gk, "SkyblockMapIcon");
+       const Qk = document.createElement("span");
+       Qk.className = "SkyblockMapIcon Portal";
+       const hk = document.createElement("span");
+       return hk.className = "SkyblockMapIconTint", hk.style.maskImage = hk.style.webkitMaskImage = `url("${jk}")`, Qk.append(Ck(Gk, "SkyblockMapIconLayer"), hk, Ck(jk, "SkyblockMapIconLayer SkyblockMapIconShade")), Qk
+     }
+   },
+   65836: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => ck
+     });
+     var Qk = Gk(5748),
+       hk = Gk(1424);
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L523-L540` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L317) · [Before (L523-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L523-L540)

```diff
-       if ("played" === EE.ffKind && "played" === mE.ffKind) {
-         const XE = null === EE.ffMinutes || null === mE.ffMinutes ? null : EE.ffMinutes + mE.ffMinutes;
-         return {
-           ...EE,
-           ffAt: Math.max(EE.ffAt, mE.ffAt),
-           ffMinutes: XE
-         }
-       }
-       if ("achievements" === EE.ffKind && "achievements" === mE.ffKind) {
-         const XE = Array.from(new Set([...EE.ffKeys, ...mE.ffKeys])).slice(0, uE.b);
-         return {
-           ...EE,
-           ffAt: Math.max(EE.ffAt, mE.ffAt),
-           ffKeys: XE,
-           ffCount: EE.ffCount + mE.ffCount
-         }
- ... (2 more removed lines; see GitHub link above)
+       kk.playSound(mk, (0, Qk.f)("rpgHandleSmallLeather"), 1, 1), kk.playSound(mk, "chestOpen", .6, 1)
```

#### 22. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L543-L550` → after: `L329-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L329-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L329-L338) · [Before (L543-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L543-L550)

```diff
-     function ME(EE) {
-       const mE = [],
-         XE = new Map;
-       for (const uE of function(EE) {
-           return EE.map((EE => {
-             if ("streakMilestone" !== EE.ffKind && "streakLost" !== EE.ffKind || EE.ffAt % OE.f !== OE.f - 1) return EE;
-             const mE = new Date(EE.ffAt),
-               XE = new Date(mE.getUTCFullYear(), mE.getUTCMonth(), mE.getUTCDate(), 12).getTime();
+     function Hk(kk, mk, Gk, Hk) {
+       const [Jk, dk] = (0, Qk.useState)(hk.i);
+       (0, Qk.useEffect)((() => {
+         dk(hk.i)
+       }), [Gk]), (0, Qk.useEffect)((() => {
+         const Gk = kk.current;
+         if (!mk || !Gk) return;
+         const Qk = () => (0, hk.k)(Gk.clientWidth, Gk.clientHeight, Hk),
+           Jk = kk => {
+             const mk = Gk.getBoundingClientRect();
```

#### 23. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L552-L553` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L340-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L340-L341) · [Before (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L552-L553)

```diff
-               ...EE,
-               ffAt: Math.min(EE.ffAt, XE)
+               x: (kk.clientX - mk.left) / mk.width,
+               y: (kk.clientY - mk.top) / mk.height
```

#### 24. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L555-L559` → after: `L343-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L343-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L343-L396) · [Before (L555-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L555-L559)

```diff
-           })).sort(((EE, mE) => mE.ffAt - EE.ffAt))
-         }(EE)) {
-         const EE = cE(uE),
-           OE = null === EE ? void 0 : XE.get(EE);
-         void 0 === OE ? (null !== EE && XE.set(EE, mE.length), mE.push(uE)) : mE[OE] = LE(mE[OE], uE)
+           },
+           Zk = new Map;
+         let jk = {
+             x: 0,
+             y: 0
+           },
+           Mk = !1,
+           nk = 0;
+         const ek = kk => {
+             kk.preventDefault();
+             const mk = kk.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * kk.deltaY : kk.deltaY,
+               Gk = Jk(kk);
+             dk((kk => (0, hk.r)(kk, Math.exp(-mk * xk), Gk.x, Gk.y, Qk())))
+           },
+           Xk = kk => {
+             "mouse" === kk.pointerType && 0 !== kk.button || (Zk.set(kk.pointerId, Jk(kk)), 1 === Zk.size && (jk = {
+ ... (38 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L565-L572` → after: `L588-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L588-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L588-L607) · [Before (L565-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L565-L572)

```diff
-       const mE = [];
-       for (const XE of EE) {
-         const EE = IE(XE.ffAt),
-           uE = mE[mE.length - 1];
-         (null === uE || void 0 === uE ? void 0 : uE.dayStart) === EE ? uE.entries.push(XE) : mE.push({
-           dayStart: EE,
-           entries: [XE]
-         })
+       let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof kk) {
+         if (!Number.isFinite(kk)) return "0";
+         if (Math.abs(kk) < 100) {
+           const mk = kk < 0 ? "-" : "",
+             Gk = Math.abs(kk);
+           return Gk >= 10 ? `${mk}${Gk.toFixed(1).replace(/\.0$/,"")}` : `${mk}${Gk.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         mk = BigInt(Math.floor(kk))
+       } else mk = kk;
+       const hk = mk < 0n ? -mk : mk,
+         ck = mk < 0n ? "-" : "",
+         xk = hk.toString();
+       if (xk.length <= Gk) return `${ck}${xk}`;
+       const Hk = 3 * Math.floor((xk.length - 1) / 3);
+       if (Hk < 3) return `${ck}${xk}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L574` → after: `L609-L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L609-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L609-L614) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L574)

```diff
-       return mE
+       const {
+         threshold: Jk,
+         suffix: dk
+       } = Qk[Qk.length - Hk / 3], Zk = hk / Jk, jk = Number(1000n * (hk % Jk) / Jk), Mk = Number(Zk) + jk / 1e3;
+       let nk;
+       return nk = Mk >= 100 ? Math.floor(Mk).toString() : Mk >= 10 ? Mk.toFixed(1).replace(/\.0$/, "") : Mk.toFixed(2).replace(/\.?0+$/, ""), `${ck}${nk}${dk}`
```

#### 27. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L577-L585` → after: `L632-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L632-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/177.js#L632-L645) · [Before (L577-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/177.js#L577-L585)

```diff
-     function AE(EE, mE, XE, uE) {
-       const OE = IE(uE);
-       if (XE >= OE) return EE("friendsFeed:today");
-       const pE = new Date(OE);
-       return pE.setDate(pE.getDate() - 1), XE >= pE.getTime() ? EE("friendsFeed:yesterday") : new Date(XE).toLocaleDateString(mE, {
-         weekday: "short",
-         month: "short",
-         day: "numeric"
-       })
+     function xk(kk) {
+       const mk = Math.abs(kk),
+         Gk = kk < 0 ? "-" : "";
+       for (const {
+           threshold: Qk,
+           suffix: hk
+         }
+         of ck)
+         if (mk >= Qk) {
+           const kk = mk / Qk;
+           if (kk >= 1e3) return `${Gk}${mk.toExponential(2).replace("e+","e")}`;
+           let ck;
+           return ck = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Gk}${ck}${hk}`
+         } return `${Gk}${mk}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L2)

```diff
- export const ids = [178, 179];
+ export const ids = [178];
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   10031: (EE, mE, XE) => {
+   9988: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L6)

```diff
-       e: () => OE
+       b: () => Hk,
+       f: () => Jk
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L8` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L9-L12) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L8)

```diff
-     var uE = XE(1412);
+     var Qk = Gk(4999),
+       hk = Gk(3999),
+       ck = Gk(5236),
+       xk = Gk(1322);
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L12-L13` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L16) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L12-L13)

```diff
-         href: mE,
-         children: XE
+         item: mk
```

#### 6. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L15-L70` → after: `L18-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L18-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L18-L42) · [Before (L15-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L15-L70)

```diff
-       return (0, uE.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: mE,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [XE, " ", (0, uE.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
-     }
-   },
-   10022: (EE, mE, XE) => {
-     XE.d(mE, {
-       WorldCodeAiChatGptNotice: () => LE,
-       WorldCodeAiDeepSeekNotice: () => cE,
- ... (40 more removed lines; see GitHub link above)
+       if ("giftVoucher" === mk.kind) {
+         const kk = (0, Qk.b)(mk.pack);
+         return null === kk ? null : (0, xk.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: kk,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const Gk = function(kk) {
+         switch (kk.kind) {
+           case "xpBoost":
+             return {
+               kind: "xpBoost", multiplier: kk.multiplier
+             };
+           case "gameGold":
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L74-L86` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L46-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L46-L66) · [Before (L74-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L74-L86)

```diff
-     function LE() {
-       const {
-         t: EE
-       } = (0, uE.F)();
-       return (0, pE.jsxs)(pE.Fragment, {
-         children: [EE("aiHelperChatGpt:notice"), " ", (0, pE.jsx)(OE.e, {
-           href: UE,
-           children: EE("aiHelperChatGpt:terms")
-         }), " ", (0, pE.jsx)(OE.e, {
-           href: DE,
-           children: EE("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function Jk(kk, mk) {
+       switch (kk.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, hk.h)(kk.pack), detail: mk("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: mk("metaInventory:xpBoostTitle", {
+               multiplier: kk.multiplier
+             }), detail: mk("metaInventory:xpBoostDetail", {
+               minutes: kk.minutes
+             })
+           };
+         case "gameGold":
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L89` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L69) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L89)

```diff
-   10019: (EE, mE, XE) => {
+   9959: (kk, mk, Gk) => {
```

#### 9. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L93-L105` → after: `L73-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L73-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L73-L96) · [Before (L93-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L93-L105)

```diff
-     const uE = 36;
-     var OE = XE(86),
-       pE = XE(1530),
-       lE = XE(848),
-       UE = XE(946),
-       DE = XE(1991),
-       qE = XE(1806),
-       CE = XE(25),
-       IE = XE(2322),
-       cE = XE(5648),
-       LE = XE(5650),
-       ME = XE(6119),
-       eE = XE(1412);
+     Gk(9968);
+     var Qk = Gk(68),
+       hk = Gk(763),
+       ck = Gk(7534),
+       xk = Gk(1424),
+       Hk = Gk(2132),
+       Jk = Gk(1807),
+       dk = Gk(1922),
+       Zk = Gk(1976),
+       jk = Gk(1913),
+       Mk = Gk(9976),
+       nk = Gk(1355),
+       ek = Gk(6624),
+       Xk = Gk(1494),
+       Uk = Gk(2122),
+       gk = Gk(1757),
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L109` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L100-L101) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L109)

```diff
-         allowsPersonalizedAds: mE
+         item: mk,
+         close: Gk
```

#### 11. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L111-L204` → after: `L103-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L103-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L103-L153) · [Before (L111-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L111-L204)

```diff
-       return (0, eE.jsxs)(eE.Fragment, {
-         children: [(0, eE.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, eE.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, eE.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, eE.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, eE.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, eE.jsxs)("table", {
-           children: [(0, eE.jsxs)("tr", {
-             children: [(0, eE.jsx)("td", {
-               children: (0, eE.jsx)("p", {
-                 children: "Type of Cookie"
- ... (78 more removed lines; see GitHub link above)
+       const {
+         t: hk
+       } = (0, xk.F)(), {
+         userContext: ck
+       } = (0, nk.b)(), {
+         friends: dk
+       } = (0, Uk.k)(), Zk = (0, Qk.useMemo)((() => (0, Uk.f)(dk).slice(0, 5)), [dk]), [Mk, ek] = (0, Qk.useState)(""), [gk, Ik] = (0, Qk.useState)(null), [Tk, vk] = (0, Qk.useState)(null), Sk = (0, Qk.useRef)(null), uk = (0, Rk.i)(), {
+         suggestions: Dk,
+         loaded: ak
+       } = (0, Rk.k)({
+         selfName: ck.getPlayerName(),
+         max: uk ? void 0 : 0
+       }), [wk, Ek] = (0, Qk.useState)(null), {
+         showPicker: Yk,
+         showChooseFriendLink: Ok,
+         typeNameInstead: Kk,
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L208-L220` → after: `L160-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L160-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L160-L216) · [Before (L208-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L208-L220)

```diff
-         }), (0, eE.jsx)("h3", {
-           children: "4.3 Managing Cookies"
-         }), (0, eE.jsx)("p", {
-           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
-         }), (0, eE.jsxs)("ul", {
-           children: [(0, eE.jsx)("li", {
-             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
-           }), (0, eE.jsx)("li", {
-             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
-           }), (0, eE.jsx)("li", {
-             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
-           }), (0, eE.jsx)("li", {
-             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
+         }), Yk && (0, ik.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName MetaInventoryGiftPopupNamePicker",
+           children: [(0, ik.jsx)(Ck.f, {
+             className: "MetaInventoryGiftPopupPicker",
+             suggestions: Dk,
+             loaded: ak,
+             chosenName: wk,
+             onChoose: kk => {
+               Ek(kk.name), vk(null)
+             },
+             onTypeNameInstead: () => {
+               ek(""), vk(null), Kk()
+             },
+             disabled: null !== gk
+           }), (0, ik.jsx)(jk.d, {
+             disabled: null !== gk || null === wk,
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L226-L584` → after: `L233-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L233-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L233-L240) · [Before (L226-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L226-L584)

```diff
-     function PE(EE) {
-       let {
-         allowsPersonalizedAds: mE
-       } = EE;
-       return (0, eE.jsxs)(eE.Fragment, {
-         children: [(0, eE.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, eE.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, eE.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, eE.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, eE.jsxs)("table", {
-           children: [(0, eE.jsxs)("tr", {
-             children: [(0, eE.jsx)("td", {
- ... (343 more removed lines; see GitHub link above)
+     function vk(kk, mk, Gk) {
+       if (null === kk.expiresAt) return mk("metaInventory:noExpiry");
+       if (kk.expiresAt <= Gk) return mk("metaInventory:expired");
+       const Qk = (0, Tk.e)(Math.ceil((kk.expiresAt - Gk) / 6e4));
+       return "blockPass" === kk.source ? mk("metaInventory:expiresWithSeason", {
+         time: Qk
+       }) : mk("metaInventory:expiresIn", {
+         time: Qk
```

#### 14. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L587` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L243) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L587)

```diff
-     var oE = XE(10022);
+     var Sk = Gk(9994);
```

#### 15. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L591` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L247-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L247-L249) · [Before (L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L591)

```diff
-         allowsPersonalizedAds: mE
+         item: mk,
+         busy: Gk,
+         onAct: Qk
```

#### 16. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L593-L1527` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L251-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L251-L254) · [Before (L593-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L593-L1527)

```diff
-       const XE = mE ? ", personalized with your consent" : "";
-       return (0, eE.jsxs)(eE.Fragment, {
-         children: [(0, eE.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, eE.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, eE.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, eE.jsxs)("table", {
-           children: [(0, eE.jsxs)("tr", {
-             children: [(0, eE.jsx)("td", {
-               children: (0, eE.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, eE.jsx)("td", {
-               children: (0, eE.jsx)("p", {
- ... (919 more removed lines; see GitHub link above)
+       const {
+         t: hk
+       } = (0, xk.F)(), ck = () => {
+         Qk(mk)
```

#### 17. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1529-L1532` → after: `L256-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L256-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L256-L272) · [Before (L1529-L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1529-L1532)

```diff
-     new Set;
- 
-     function bE(EE, mE) {
-       return EE.replace(/^the /, "").localeCompare(mE.replace(/^the /, ""))
+       switch (mk.kind) {
+         case "xpBoost":
+           return (0, ik.jsx)(jk.k, {
+             className: "MetaInventoryItemAction",
+             disabled: Gk,
+             onClick: ck,
+             children: hk("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, ik.jsx)(jk.d, {
+             className: "MetaInventoryItemAction",
+             disabled: Gk,
+             onClick: ck,
+             children: hk("giftVoucher" === mk.kind ? "metaInventory:gift" : "metaInventory:claim")
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1534-L1536` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L274) · [Before (L1534-L1536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1534-L1536)

```diff
-     const HE = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
-     });
+     const Dk = new Set;
```

#### 19. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1538` → after: `L276-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L276-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L276-L282) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1538)

```diff
-     function hE() {
+     function ak(kk) {
+       let {
+         stack: mk,
+         busy: Gk,
+         newIds: hk,
+         onAct: ck
+       } = kk;
```

#### 20. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1540-L1694` → after: `L284-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L284-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L284-L303) · [Before (L1540-L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1540-L1694)

```diff
-         countries: EE,
-         subdivisions: mE
-       } = function(EE) {
-         const mE = [],
-           XE = [];
-         for (const [uE, OE] of Object.entries(TE))
-           if ("bySubdivision" === OE.status) {
-             const mE = Object.entries(yE).filter((mE => {
-               let [XE, OE] = mE;
-               return XE.startsWith(`${uE}-`) && EE(OE)
-             })).map((EE => {
-               let [, mE] = EE;
-               return mE.name
-             }));
-             mE.length > 0 && XE.push({
-               country: OE.name,
- ... (139 more removed lines; see GitHub link above)
+         t: Hk
+       } = (0, xk.F)(), [Jk, dk] = (0, Qk.useState)(!1), [Zk] = mk.items, Mk = mk.items.some((kk => hk.has(kk.id))), {
+         title: nk,
+         detail: ek
+       } = (0, Pk.f)(Zk, Hk), Xk = () => {
+         dk((kk => !kk))
+       };
+       return (0, ik.jsxs)("div", {
+         className: "MetaInventoryItem",
+         onClick: Xk,
+         children: [Mk && (0, ik.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: Hk("metaInventory:new")
+         }), (0, ik.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, ik.jsx)(Pk.b, {
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1696-L1710` → after: `L305-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L305-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L305-L321) · [Before (L1696-L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1696-L1710)

```diff
-         }), (0, eE.jsx)("p", {
-           children: "Sale and Sharing of Personal Information: Our advertising partners listed in section 3.3 may collect identifiers and internet or other electronic network activity information through cookies and similar technologies on our website, and through device advertis … [truncated]
-         }), (0, eE.jsx)("p", {
-           children: "Under the CCPA, you have the right to:"
-         }), (0, eE.jsxs)("ul", {
-           children: [(0, eE.jsx)("li", {
-             children: "Know: Request the categories and specific pieces of personal information we have collected about you, and how we use and disclose it."
-           }), (0, eE.jsx)("li", {
-             children: "Delete: Request the deletion of personal information we have collected from you."
-           }), (0, eE.jsx)("li", {
-             children: "Correct: Ask us to correct inaccurate personal information we hold about you."
-           }), (0, eE.jsx)("li", {
-             children: "Opt Out of Sale or Sharing: Opt out of the sale or sharing of your personal information."
-           }), (0, eE.jsx)("li", {
-             children: "Non-Discrimination: Exercise any of these rights without being treated differently by us."
+         }), (0, ik.jsxs)("div", {
+           ...(0, jk.pb)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": Jk,
+           className: "MetaInventoryItemText",
+           onClick: kk => {
+             kk.stopPropagation(), Xk()
+           },
+           children: [(0, ik.jsx)("div", {
+             className: "MetaInventoryItemTitle",
+             children: nk
+           }), (0, ik.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: ek
+           }), Jk && (0, ik.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1712-L1716` → after: `L323-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L323-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L323-L332) · [Before (L1712-L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1712-L1716)

```diff
-         }), (0, eE.jsxs)("p", {
-           children: ["To opt out of the sale or sharing of your personal information, use ", SE, "; in our mobile apps, use the \u201c", QE, "\u201d button at the top of this Privacy Policy, where shown; or email us at", " ", (0, eE.jsx)("a", {
-             href: "mailto:privacy@bloxd.io",
-             children: "privacy@bloxd.io"
-           }), ". To exercise your other rights, contact us as described in section 8.3. You may also ask an authorized agent to make a request on your behalf; we may ask the agent for proof of your permission and ask you to verify your identity with us."]
+         }), (0, ik.jsx)("div", {
+           className: "MetaInventoryItemActionSlot",
+           onClick: kk => {
+             kk.stopPropagation()
+           },
+           children: (0, ik.jsx)(uk, {
+             item: Zk,
+             busy: Gk,
+             onAct: ck
+           })
```

#### 23. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1723` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L339) · [Before (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1723)

```diff
-         section: mE
+         boost: mk
```

#### 24. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1725-L1760` → after: `L341-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L341-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L341-L349) · [Before (L1725-L1760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1725-L1760)

```diff
-       return (0, eE.jsxs)(eE.Fragment, {
-         children: [(0, eE.jsxs)("h3", {
-           children: [mE, " The AI Helper in the Code Editor"]
-         }), (0, eE.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, eE.jsxs)("ul", {
-           children: [(0, eE.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: oE.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, eE.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, eE.jsxs)("li", {
-             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
-               href: oE.l,
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: Gk
+       } = (0, xk.F)();
+       return (0, ik.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: Gk("metaInventory:running", {
+           multiplier: mk.multiplier,
+           minutes: Math.max(1, Math.ceil(mk.endsInMs / 6e4))
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1766` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L355-L360) · [Before (L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1766)

```diff
-         section: mE
+         title: mk,
+         stacks: Gk,
+         busy: Qk,
+         newIds: hk,
+         onAct: ck,
+         note: xk
```

#### 26. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1768-L1851` → after: `L362-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L362-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L362-L374) · [Before (L1768-L1851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1768-L1851)

```diff
-       return (0, eE.jsxs)(eE.Fragment, {
-         children: [(0, eE.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, eE.jsxs)("table", {
-           children: [(0, eE.jsxs)("tr", {
-             children: [(0, eE.jsx)("td", {
-               children: (0, eE.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, eE.jsx)("td", {
-               children: (0, eE.jsx)("p", {
-                 children: "What They Collect"
-               })
-             }), (0, eE.jsx)("td", {
-               children: (0, eE.jsx)("p", {
-                 children: "What They Do"
- ... (68 more removed lines; see GitHub link above)
+       return 0 === Gk.length ? null : (0, ik.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, ik.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [mk, xk]
+         }), (0, ik.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: Gk.map((kk => (0, ik.jsx)(ak, {
+             stack: kk,
+             busy: Qk,
+             newIds: hk,
+             onAct: ck
+           }, kk.key)))
```

#### 27. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1859` → after: `L382-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L382-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L382-L438) · [Before (L1859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1859)

```diff
-       } = (0, pE.F)(), mE = !(0, UE.shouldUseUkPrivacyPolicy)(), XE = LE.e ? "2.7" : "2.5";
+       } = (0, xk.F)(), mk = (0, Zk.useNavigatePreserveSearch)(), {
+         userContext: Gk,
+         isUserContextUpdating: Xk
+       } = (0, nk.b)(), Uk = (0, Lk.G)(Gk), lk = (0, Lk.r)(), [pk, qk] = (0, Qk.useState)(!1), Ck = (0, Mk.e)(), Rk = (0, Lk.z)();
+       (0, Qk.useEffect)((() => {
+         Rk && mk((0, hk.d)({
+           name: Gk.getPlayerName()
+         }), {
+           replace: !0
+         })
+       }), [Rk, mk, Gk]);
+       const [Pk, Tk] = (0, Qk.useState)(null);
+       (0, Qk.useEffect)((() => {
+         Tk(null)
+       }), [Gk]), (0, Qk.useEffect)((() => {
+         if (null === Uk || null !== Pk) return;
+ ... (41 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1861` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L440) · [Before (L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1861)

```diff
-         className: "LegalText",
+         className: "MetaInventoryPage",
```

#### 29. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1863-L1867` → after: `L442-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L442-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L442-L447) · [Before (L1863-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1863-L1867)

```diff
-           className: "BloxdInformationHeader FullyFancyText",
-           children: EE("homePage:privacyPolicy")
-         }), (0, eE.jsx)("p", {
-           children: (0, eE.jsxs)("em", {
-             children: ["Last updated: ", cE.j.toLocaleDateString()]
+           className: "MetaInventoryPageBackground",
+           children: (0, ik.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${ck})`
+             }
```

#### 30. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L1869-L2015` → after: `L449-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L449-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L449-L509) · [Before (L1869-L2015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L1869-L2015)

```diff
-         }), (0, eE.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, eE.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, eE.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, eE.jsx)("p", {
-           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
-         }), (0, eE.jsx)(PE, {
-           allowsPersonalizedAds: mE
-         }), LE.e && (0, eE.jsxs)(eE.Fragment, {
-           children: [(0, eE.jsx)(jE, {}), (0, eE.jsx)(zE, {})]
-         }), (0, eE.jsx)(sE, {
-           section: XE
-         }), (0, eE.jsx)("h2", {
-           children: "3. Third-Party Data Use"
- ... (131 more removed lines; see GitHub link above)
+         }), (0, ik.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, ik.jsx)(jk.b, {
+             onClick: Ck,
+             children: kk("general:back")
+           })
+         }), (0, ik.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, ik.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, ik.jsx)(ek.e, {}), kk("metaInventory:title")]
+           }), Ok && (0, ik.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, ik.jsx)(dk.b, {})
+           }), null === Uk && !Ok && (0, ik.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+ ... (45 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L2029-L2045` → after: `L560-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L560-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L560-L567) · [Before (L2029-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L2029-L2045)

```diff
-       const {
-         adMobPrivacyOptionsRequired: EE
-       } = (0, CE.m)(["adMobPrivacyOptionsRequired"]);
-       if (!EE) return null;
-       return (0, eE.jsx)(DE.f, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await IE.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (EE) {
-               console.error("Failed to open AdMob privacy options:", EE)
-             }
-           })()
-         },
-         children: QE
- ... (1 more removed lines; see GitHub link above)
+       const kk = (0, hk.n)();
+       (0, Qk.useEffect)((() => {
+         ck.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), xk.f.close({
+           gameState: "landingPage"
+         })
+       }), [kk.key])
```

#### 32. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L2049-L2065` → after: `L581-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L581-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L581-L593) · [Before (L2049-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L2049-L2065)

```diff
-       return (0, OE.useEffect)((() => {
-         const EE = window.location.hash.slice(1);
-         var mE;
-         "" !== EE && (null === (mE = document.getElementById(EE)) || void 0 === mE || mE.scrollIntoView())
-       }), []), (0, eE.jsxs)(eE.Fragment, {
-         children: [(0, lE.isDiscordClient)() && (0, eE.jsx)(eE.Fragment, {
-           children: (0, eE.jsx)(DE.f, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, qE.r)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, eE.jsx)(fE, {}), (0, eE.jsx)(ME.b, {
-           className: "PrivacyPolicyLinks"
-         }), (0, eE.jsx)(BE, {})]
- ... (1 more removed lines; see GitHub link above)
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const mk = (0, hk.useNavigatePreserveSearch)(),
+         {
+           userContext: Gk
+         } = (0, Hk.b)();
+       (0, xk.b)();
+       const Jk = () => {
+         const ck = (0, hk.getPreviousLocation)();
+         null !== kk ? mk(ck === kk ? -1 : kk) : null === ck || ck.startsWith("/play") ? mk((0, Qk.d)({
+           name: Gk.getPlayerName()
+         })) : mk(-1)
+       };
+       return (0, ck.c)(Jk), Jk
```

#### 33. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L2067` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L595-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/178.js#L595-L596) · [Before (L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/178.js#L2067)

```diff
-   }
+   },
+   9968: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   10022: (EE, mE, XE) => {
+   9988: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L13` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/179.js#L6-L7) · [Before (L6-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/179.js#L6-L13)

```diff
-       WorldCodeAiChatGptNotice: () => LE,
-       WorldCodeAiDeepSeekNotice: () => cE,
-       WorldCodeAiMistralNotice: () => IE,
-       e: () => lE,
-       h: () => CE,
-       j: () => qE,
-       k: () => DE,
-       l: () => UE
+       b: () => Hk,
+       f: () => Jk
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L15-L22` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/179.js#L9-L12) · [Before (L15-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/179.js#L15-L22)

```diff
-     var uE = XE(1530),
-       OE = XE(10031),
-       pE = XE(1412);
-     const lE = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       UE = "https://openai.com/policies/terms-of-use/",
-       DE = "https://openai.com/policies/privacy-policy/",
-       qE = "https://openai.com/enterprise-privacy/",
-       CE = "https://legal.mistral.ai/terms/privacy-policy";
+     var Qk = Gk(4999),
+       hk = Gk(3999),
+       ck = Gk(5236),
+       xk = Gk(1322);
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L24` → after: `L14-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L14-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/179.js#L14-L273) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/179.js#L24)

```diff
-     function IE() {
+     function Hk(kk) {
+       let {
+         item: mk
+       } = kk;
+       if ("giftVoucher" === mk.kind) {
+         const kk = (0, Qk.b)(mk.pack);
+         return null === kk ? null : (0, xk.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: kk,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const Gk = function(kk) {
+         switch (kk.kind) {
+           case "xpBoost":
+ ... (244 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L28-L34` → after: `L277-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L277-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/179.js#L277-L447) · [Before (L28-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/179.js#L28-L34)

```diff
-       return (0, pE.jsxs)(pE.Fragment, {
-         children: [EE("aiHelperSafetyCheck:notice"), " ", (0, pE.jsx)(OE.e, {
-           href: qE,
-           children: EE("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, pE.jsx)(OE.e, {
-           href: CE,
-           children: EE("aiHelperSafetyCheck:privacyPolicy")
+       return (0, Ik.jsxs)("div", {
+         className: "PlayerProfileCentredMessage PlayerProfileError",
+         children: [(0, Ik.jsx)(Lk.c, {
+           name: "face-dizzy"
+         }), (0, Ik.jsx)("div", {
+           className: "PlayerProfileErrorText",
+           children: "notFound" === mk ? hk("socialBar:playerNotFound", {
+             playerName: Gk
+           }) : hk("playerProfile:loadFailed")
+         }), "failed" === mk && (0, Ik.jsx)(ik.d, {
+           onClick: Qk,
+           children: hk("general:tryAgain")
+         })]
+       })
+     }
+     var vk = Gk(10216),
+ ... (155 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L43-L46` → after: `L554-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L554-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/179.js#L554-L589) · [Before (L43-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/179.js#L43-L46)

```diff
-       return (0, pE.jsxs)(pE.Fragment, {
-         children: [EE("superBotXd:deepSeekNotice"), " ", (0, pE.jsx)(OE.e, {
-           href: lE,
-           children: EE("superBotXd:deepSeekPrivacyPolicy")
+       let ck = Qk("homePage:profileUnknown");
+       if (Gk.lastOnline) {
+         const kk = (0, Pk.o)(hk.code, "homePage:profileTimeAgo");
+         ck = Qk("homePage:profileTimeAgo", {
+           time: (0, km.V)(kk, Gk.lastOnline, Date.now())
+         })
+       }
+       let xk = Qk("homePage:profileUnknown");
+       Gk.accountCreatedAt && (xk = new Date(Gk.accountCreatedAt).toLocaleDateString(void 0, {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       }));
+       const Hk = null !== (mk = Gk.matchesPlayed) && void 0 !== mk ? mk : 0;
+       return (0, Ik.jsxs)("div", {
+         className: "PlayerProfileStats",
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L56-L61` → after: `L1182-L1793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R1182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L1182-L1793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/179.js#L1182-L1793) · [Before (L56-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/179.js#L56-L61)

```diff
-         children: [EE("aiHelperChatGpt:notice"), " ", (0, pE.jsx)(OE.e, {
-           href: UE,
-           children: EE("aiHelperChatGpt:terms")
-         }), " ", (0, pE.jsx)(OE.e, {
-           href: DE,
-           children: EE("aiHelperChatGpt:privacyPolicy")
+         children: [(0, Ik.jsxs)("div", {
+           className: "PlayerProfilePrivacyHeading",
+           children: [(0, Ik.jsx)("div", {
+             className: "PlayerProfilePrivacySectionLabel SmallTextBold",
+             children: Qk("friendsFeed:privacyTitle")
+           }), (0, Ik.jsx)("div", {
+             className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
+             children: Qk("friendsFeed:privacySubtitle")
+           })]
+         }), (0, Ik.jsx)(cG, {
+           labelKey: "friendsFeed:privacyPlays",
+           className: "PlayerProfilePrivacySectionLongOptions",
+           values: ym.e,
+           valueLabelKeys: QG,
+           value: mk.ffPlays,
+           onChange: kk => {
+ ... (596 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L65` → after: `L1797-L2460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L1797-L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/179.js#L1797-L2460) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/179.js#L65)

```diff
-   }
+ 
+     function ek(kk) {
+       const {
+         removed: mk
+       } = (0, Zk.l)();
+       return kk.filter((kk => !mk.has(kk.key)))
+     }
+ 
+     function Xk(kk) {
+       let {
+         clips: mk,
+         saver: Gk,
+         goTo: hk
+       } = kk;
+       const {
+         t: nk,
+ ... (648 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L2)

```diff
- export const ids = [179, 180, 700];
+ export const ids = [180];
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L4-L179) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   10031: (EE, mE, XE) => {
+   38888: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       MetaInventoryTutorial: () => ak
+     });
+     Gk(9968);
+     var Qk = Gk(68),
+       hk = Gk(87),
+       ck = Gk(1991),
+       xk = Gk(19),
+       Hk = Gk(12776),
+       Jk = Gk(1424),
+       dk = Gk(1913),
+       Zk = Gk(1770),
+       jk = Gk(38892),
+       Mk = Gk(1355),
+       nk = Gk(6624),
+ ... (160 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L6` → after: `L181-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L181-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L181-L184) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L6)

```diff
-       e: () => OE
+       b: () => Lk,
+       c: () => Rk,
+       e: () => Pk,
+       i: () => ek
```

#### 4. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L8` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L186-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L186-L207) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L8)

```diff
-     var uE = XE(1412);
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(68),
+       xk = Gk(87),
+       Hk = Gk(1778),
+       Jk = Gk(1913),
+       dk = Gk(1770),
+       Zk = Gk(1513),
+       jk = Gk(1424),
+       Mk = Gk(38899),
+       nk = Gk(1322);
+ 
+     function ek(kk) {
+       const [mk, Gk] = (0, ck.useState)((() => (0, Mk.o)(kk)));
+       return (0, ck.useEffect)((() => (Gk((0, Mk.o)(kk)), (0, Mk.K)((() => {
+         Gk((0, Mk.o)(kk))
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L12` → after: `L211-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L211-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L211-L338) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L12)

```diff
-         href: mE,
+         tutorial: mk,
+         step: Gk,
+         enabled: Qk = !0
+       } = kk;
+       const hk = ek(mk);
+       return Qk && hk === Gk
+     }
+ 
+     function gk(kk, mk) {
+       const Gk = (0, Mk.p)(kk),
+         Qk = Gk.indexOf(mk);
+       return !Gk.slice(Qk + 1).some((mk => (0, Mk.w)(kk, mk)))
+     }
+ 
+     function lk(kk, mk, Gk, Qk) {
+       let {
+ ... (112 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L15-L22` → after: `L341-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L341-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L341-L431) · [Before (L15-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L15-L22)

```diff
-       return (0, uE.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: mE,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [XE, " ", (0, uE.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
+       const {
+         getArrowProps: ek,
+         getTooltipProps: Xk,
+         setTooltipRef: Uk,
+         setTriggerRef: gk,
+         update: lk
+       } = (0, Hk.e)({
+         placement: Gk,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, jk]
+       });
+       (0, ck.useLayoutEffect)((() => {
+         gk(mk)
+ ... (75 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L27` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L451) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L27)

```diff
-   10022: (EE, mE, XE) => {
+   12776: (kk, mk, Gk) => {
```

#### 8. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L29-L31` → after: `L453-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L453-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L453-L529) · [Before (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L29-L31)

```diff
-       WorldCodeAiChatGptNotice: () => LE,
-       WorldCodeAiDeepSeekNotice: () => cE,
-       WorldCodeAiMistralNotice: () => IE,
+       c: () => nk,
+       d: () => Mk,
+       e: () => hk.n,
+       i: () => hk.p,
+       l: () => hk.t,
+       p: () => hk.w
+     });
+     var Qk = Gk(3167),
+       hk = Gk(1513);
+     const ck = kk => {
+         const mk = [];
+         let Gk = kk;
+         for (; Gk && Gk !== document.body;) {
+           const kk = getComputedStyle(Gk).zIndex;
+           "auto" !== kk && mk.push(Number(kk) || 0), Gk = Gk.parentElement
+         }
+ ... (61 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L33-L36` → after: `L531-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L531-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L531-L538) · [Before (L33-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L33-L36)

```diff
-       h: () => CE,
-       j: () => qE,
-       k: () => DE,
-       l: () => UE
+       i: () => Hk,
+       m: () => ak,
+       o: () => Ik,
+       p: () => Rk,
+       s: () => Dk,
+       u: () => uk,
+       w: () => ik,
+       z: () => Ek
```

#### 10. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L38-L45` → after: `L540-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L540-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L540-L565) · [Before (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L38-L45)

```diff
-     var uE = XE(1530),
-       OE = XE(10031),
-       pE = XE(1412);
-     const lE = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       UE = "https://openai.com/policies/terms-of-use/",
-       DE = "https://openai.com/policies/privacy-policy/",
-       qE = "https://openai.com/enterprise-privacy/",
-       CE = "https://legal.mistral.ai/terms/privacy-policy";
+     var Qk = Gk(39);
+     const hk = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       ck = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       xk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       Hk = ck.filter((kk => "docsButton" !== kk)),
+       Jk = xk.filter((kk => "aiHelperButton" !== kk)),
+       dk = "codeEditorTutorials",
+       Zk = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       jk = {
+         welcome: "welcomeComplete",
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L48-L59` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L568-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L568-L570) · [Before (L48-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L48-L59)

```diff
-       const {
-         t: EE
-       } = (0, uE.F)();
-       return (0, pE.jsxs)(pE.Fragment, {
-         children: [EE("aiHelperSafetyCheck:notice"), " ", (0, pE.jsx)(OE.e, {
-           href: qE,
-           children: EE("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, pE.jsx)(OE.e, {
-           href: CE,
-           children: EE("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+       lk.forEach((kk => {
+         kk()
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L63-L71` → after: `L574-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L574-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L574-L664) · [Before (L63-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L63-L71)

```diff
-       const {
-         t: EE
-       } = (0, uE.F)();
-       return (0, pE.jsxs)(pE.Fragment, {
-         children: [EE("superBotXd:deepSeekNotice"), " ", (0, pE.jsx)(OE.e, {
-           href: lE,
-           children: EE("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       if (!Mk) {
+         const kk = Qk.j.getItem(dk);
+         Mk = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof kk && null !== kk ? kk : {}
+         }
+       }
+       return Mk
+     }
+ 
+     function Ck(kk) {
+       const mk = qk();
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L75-L88` → after: `L668-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L668-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/180.js#L668-L686) · [Before (L75-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/180.js#L75-L88)

```diff
-       const {
-         t: EE
-       } = (0, uE.F)();
-       return (0, pE.jsxs)(pE.Fragment, {
-         children: [EE("aiHelperChatGpt:notice"), " ", (0, pE.jsx)(OE.e, {
-           href: UE,
-           children: EE("aiHelperChatGpt:terms")
-         }), " ", (0, pE.jsx)(OE.e, {
-           href: DE,
-           children: EE("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
-     }
-   }
+       (Uk || 0 !== ek.size || 0 !== Xk.size) && (Uk = null, ek.clear(), Xk.clear(), pk())
+     }
+ 
+     function Yk(kk, mk) {
+       const Gk = mk ? kk : nk === kk ? null : nk;
+       Gk !== nk && (nk = Gk, pk())
+     }
+ 
+     function Ok(kk, mk) {
+       gk.has(kk) === mk && (mk ? gk.delete(kk) : gk.add(kk), pk())
+     }
+ 
+     function Kk(kk) {
+       return lk.add(kk), () => {
+         lk.delete(kk)
+       }
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/181.js#L4-L69) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   10036: (EE, mE, XE) => {
+   10041: (kk, mk, Gk) => {
+     function Qk(kk, mk) {
+       return kk.active.reduce(((kk, mk) => kk + mk.cores), mk)
+     }
+ 
+     function hk(kk, mk, Gk) {
+       const hk = mk - kk.freeCores;
+       if (hk <= 0) return null;
+       const ck = Qk(kk, mk);
+       if (kk.ownedCores < mk) return {
+         shortBy: hk,
+         kind: "ownTooFew",
+         owned: kk.ownedCores,
+         delegated: ck - mk,
+         upgradeTo: ck
+       };
+ ... (50 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L8-L11` → after: `L73-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L73-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/181.js#L73-L101) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/181.js#L8-L11)

```diff
-     var uE = XE(1530),
-       OE = XE(1412);
- 
-     function pE() {
+     var Qk = Gk(68),
+       hk = Gk(10009),
+       ck = Gk(10014),
+       xk = Gk(10021),
+       Hk = Gk(10023),
+       Jk = Gk(7534),
+       dk = Gk(1424),
+       Zk = Gk(1807),
+       jk = Gk(1922),
+       Mk = Gk(10025),
+       nk = Gk(1913),
+       ek = Gk(9976),
+       Xk = Gk(1355),
+       Uk = Gk(4819),
+       gk = Gk(10033),
+       lk = Gk(10041),
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L14-L16` → after: `L104-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L104-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/181.js#L104-L119) · [Before (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/181.js#L14-L16)

```diff
-       } = (0, uE.F)();
-       return (0, OE.jsxs)("div", {
-         className: "LegalText",
+       } = (0, dk.F)(), {
+         plans: ck,
+         loadFailed: Hk,
+         retry: Jk,
+         purchaseUnderWay: Zk,
+         subscribeHeld: Mk,
+         notice: nk,
+         subscribePlan: ek
+       } = (0, xk.d)(Rk.d);
+       return Hk ? (0, Lk.jsx)(Pk.f, {
+         retry: Jk
+       }) : 0 === (null === ck || void 0 === ck ? void 0 : ck.length) ? mk : null === ck && 0 === Qk.length ? null === mk ? null : (0, Lk.jsx)("div", {
+         className: "MemberCoresPageMessage",
+         children: (0, Lk.jsx)(jk.b, {})
+       }) : (0, Lk.jsxs)("section", {
+         className: "MemberCoresSection",
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L18-L97` → after: `L121-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L121-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/181.js#L121-L194) · [Before (L18-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/181.js#L18-L97)

```diff
-           className: "BloxdInformationHeader FullyFancyText",
-           children: EE("homePage:termsOfService")
-         }), (0, OE.jsx)("p", {
-           children: (0, OE.jsx)("em", {
-             children: "Last updated: December 14, 2026"
-           })
-         }), (0, OE.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, OE.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, OE.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, OE.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, OE.jsx)("p", {
-           children: (0, OE.jsxs)("ul", {
- ... (64 more removed lines; see GitHub link above)
+           className: "MemberCoresNote",
+           children: hk("memberCores:getNote")
+         }), (0, Lk.jsx)(Pk.d, {
+           plans: ck,
+           loadingLevels: Qk,
+           actionLabel: kk => hk("payments:subscribe", {
+             price: kk
+           }),
+           busy: Zk,
+           paymentPending: Mk,
+           notice: nk,
+           analyticsClick: {
+             id: "store.buy",
+             value: "memberCores"
+           },
+           startOnCores: Gk,
+ ... (58 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L100-L113` → after: `L197-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L197-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/181.js#L197-L425) · [Before (L100-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/181.js#L100-L113)

```diff
-         }), (0, OE.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, OE.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, OE.jsxs)("ul", {
-             children: [(0, OE.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, OE.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, OE.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, OE.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, OE.jsx)("li", {
-               children: "These rules apply to everyone, whether or not you have a game account, and even if you used a bot or other automated tool to do it."
+         }), !jk && gk.length > 0 && 0 !== (null === ik || void 0 === ik ? void 0 : ik.length) && (0, Lk.jsx)(uk.b, {
+           className: "MemberCoresRenewalLink",
+           disabled: pk || Ek,
+           onClick: () => {
+             Mk(!0)
+           },
+           children: wk ? Jk("memberCores:moveDown") : Jk("memberCores:changeAtRenewal", {
+             date: Ck("memberCores:changeAtRenewal")
+           })
+         }), jk && ek && (0, Lk.jsx)(Pk.f, {
+           retry: Xk
+         }), jk && !ek && (0, Lk.jsx)(Pk.d, {
+           plans: ik,
+           loadingLevels: gk,
+           actionLabel: () => Jk("memberCores:moveOn", {
+             date: Ck("memberCores:moveOn")
+ ... (213 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/182.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   10040: (EE, mE, XE) => {
+   38768: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L6-L21` → after: `L6-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L6-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/182.js#L6-L96) · [Before (L6-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/182.js#L6-L21)

```diff
-       default: () => ME
-     });
-     var uE = XE(2001),
-       OE = XE(86),
-       pE = XE(140),
-       lE = XE(2059),
-       UE = XE(449),
-       DE = XE(452),
-       qE = XE(2501);
-     const CE = new URL(UE.m[DE.d.PRODUCTION]),
-       IE = CE.origin,
-       cE = [qE.d, ...[CE.hostname, ...DE.G].flatMap((EE => "bloxd.dev" === EE ? [EE] : [EE, `www.${EE}`]))].map((EE => `https://${EE}`));
-     var LE = XE(1412);
- 
-     function ME() {
-       const EE = (0, lE.E)();
+       prefetchStoreOffers: () => Hk
+     });
+     var Qk = Gk(19),
+       hk = Gk(4738),
+       ck = Gk(2319),
+       xk = Gk(10045);
+ 
+     function Hk(kk) {
+       let mk = !1;
+       (0, ck.d)((() => {
+         (0, hk.j)();
+         (mk || void 0 === kk ? "landingPage" === Qk.b.get("gameState") : kk) && (0, xk.b)()
+       })), mk = !0
+     }
+   },
+   10045: (kk, mk, Gk) => {
+ ... (75 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L23-L24` → after: `L98-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L98-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/182.js#L98-L154) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/182.js#L23-L24)

```diff
-         const mE = pE.currentUrl.getSearchParam("code");
-         pE.currentUrl.removeSearchParam("code"), null === mE && (console.error("No authorization code found in the URL"), window.close());
+         if (!kk) return;
+         let Gk = !1;
+         return nk.load(mk).then((kk => {
+           Gk || hk(kk)
+         })), () => {
+           Gk = !0
+         }
+       }), [kk, mk]), kk ? Gk : null
+     }
+ 
+     function Uk() {
+       let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const mk = (0, ck.useMemberCorePlansSold)(),
+         Gk = Xk(kk && mk, !0);
+       return (0, Qk.useMemo)((() => null === Gk ? null : function(kk, mk) {
+         const [Gk] = mk;
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L26-L27` → after: `L156-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L156-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/182.js#L156-L163) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/182.js#L26-L27)

```diff
-           type: `oauth_authentication_${EE.providerName}`,
-           code: mE
+             delegationId: kk
+           },
+           Gk = await this.send("/social/membercores/end", mk);
+         return "ended" === Gk.outcome && this.refresh(), Gk
+       }
+       async endLockNow(kk) {
+         const mk = {
+           delegationId: kk
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L29-L41` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L165-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/182.js#L165-L170) · [Before (L29-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/182.js#L29-L41)

```diff
-         for (const EE of (OE = window.location.origin) === IE ? cE : [OE]) {
-           var uE;
-           null === (uE = window.opener) || void 0 === uE || uE.postMessage(XE, EE)
-         }
-         var OE;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, LE.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, LE.jsx)(uE.b, {
-           showFace: !0,
-           loading: !0
+         await this.send("/social/membercores/end-lock-now", mk), this.refresh()
+       }
+       async send(kk, mk) {
+         return await ck.b.makeSocialApiRequest(kk, await Jk.userContextManager.getCurrentUserContext(), mk, {
+           retries: 0,
+           minTimeout: 3e3
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L43-L44` → after: `L172-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L172-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/182.js#L172-L265) · [Before (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/182.js#L43-L44)

```diff
-       })
-     }
+       }
+     }
+     const Zk = new dk;
+ 
+     function jk() {
+       const {
+         userContext: kk
+       } = (0, Hk.b)();
+       (0, Qk.useEffect)((() => Zk.refetchWhileShown()), []);
+       const mk = (0, hk.h)(Zk, !0);
+       return mk.accountId === kk.whamm ? mk : {
+         ...mk,
+         data: null
+       }
+     }
+ 
+ ... (78 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L4)

```diff
-   10049: (EE, mE, XE) => {
+   10082: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L8-L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L8-L21) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L8-L10)

```diff
-     var uE = XE(86),
-       OE = XE(2059),
-       pE = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1991),
+       ck = Gk(763),
+       xk = Gk(2579),
+       Hk = Gk(1298),
+       Jk = Gk(7534),
+       dk = Gk(1424),
+       Zk = Gk(1807),
+       jk = Gk(1922),
+       Mk = Gk(1976),
+       nk = Gk(1913),
+       ek = Gk(6983),
+       Xk = Gk(1355),
+       Uk = Gk(1291),
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L12-L33` → after: `L23-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L23-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L23-L35) · [Before (L12-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L12-L33)

```diff
-       UE = XE(452),
-       DE = XE(7934),
-       qE = XE(1897),
-       CE = XE(2050),
-       IE = XE(7054),
-       cE = XE(1991),
-       LE = XE(5262),
-       ME = XE(7062),
-       eE = XE(2306),
-       AE = XE(7050),
-       PE = XE(1441),
-       oE = XE(1394),
-       JE = XE(2032),
-       TE = XE(1547),
-       yE = XE(129),
-       bE = XE(1530),
- ... (6 more removed lines; see GitHub link above)
+       lk = Gk(1513),
+       pk = Gk(1500),
+       qk = Gk(2902),
+       Ck = Gk(10086),
+       Rk = Gk(1322);
+     const Pk = {
+         played: "friendsFeed:filterPlayed",
+         achievements: "friendsFeed:filterAchievements",
+         published: "friendsFeed:filterPublished",
+         streakMilestone: "friendsFeed:filterStreakMilestone",
+         streakLost: "friendsFeed:filterStreakLost"
+       },
+       Lk = Object.keys(Pk);
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L37-L114` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L39-L40) · [Before (L37-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L37-L114)

```diff
-         pack: mE,
-         view: XE,
-         favourite: uE,
-         notice: OE
-       } = EE;
-       const {
-         width: pE,
-         height: UE
-       } = DE.r.thumb, {
-         live: IE
-       } = mE;
-       return (0, SE.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, SE.jsx)(QE.e, {
-           level: 3,
-           size: "medium",
- ... (62 more removed lines; see GitHub link above)
+         hidden: mk,
+         setHidden: Gk
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L118` → after: `L44-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L44-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L44-L55) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L118)

```diff
-       } = (0, bE.F)(), qE = (0, sE.m)(), CE = Date.now(), IE = null === mE ? 0 : "owned" === mE.kind ? mE.packs.length : mE.page.results.length;
+       } = (0, dk.F)(), [ck, xk] = (0, Qk.useState)(!1), Hk = (0, Qk.useRef)(null), Jk = (0, Qk.useRef)(null), jk = (0, Qk.useCallback)((() => {
+         xk(!1)
+       }), []);
+       (0, qk.d)(Hk, jk), (0, lk.w)("popup", Jk, jk, ck), (0, Qk.useEffect)((() => {
+         if (!ck) return;
+         const kk = kk => {
+           "Escape" === kk.key && (kk.stopPropagation(), jk())
+         };
+         return window.addEventListener("keydown", kk, !0), () => {
+           window.removeEventListener("keydown", kk, !0)
+         }
+       }), [ck, jk]);
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L120-L130` → after: `L57-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L57-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L57-L70) · [Before (L120-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L120-L130)

```diff
-         className: lE()("ShaderPackBrowseResults", {
-           Loading: XE && null !== mE
-         }),
-         children: [XE && null === mE && (0, SE.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, SE.jsx)(HE.b, {})
-         }), uE && (0, SE.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [DE("shaderPackListing:loadFailed"), (0, SE.jsx)(cE.f, {
-             onClick: OE,
-             children: DE("general:tryAgain")
+         ref: Hk,
+         className: "FriendsFeedFilter",
+         onClick: kk => {
+           kk.target === kk.currentTarget && xk(!ck)
+         },
+         children: [(0, Rk.jsxs)(nk.d, {
+           className: "FriendsFeedFilterButton",
+           ariaExpanded: ck,
+           onClick: () => {
+             xk(!ck)
+           },
+           children: [hk("friendsFeed:filter"), (0, Rk.jsx)(Zk.c, {
+             name: ck ? "caret-up" : "caret-down",
+             className: "FriendsFeedFilterCaret"
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L132-L160` → after: `L72-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L72-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L72-L104) · [Before (L132-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L132-L160)

```diff
-         }), "listing" === (null === mE || void 0 === mE ? void 0 : mE.kind) && IE > 0 && (0, SE.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: mE.page.results.map((EE => (0, SE.jsx)(iE, {
-             pack: {
-               packId: EE.packId,
-               name: EE.name,
-               live: EE
-             },
-             view: UE,
-             favourite: {
-               isFavourite: qE.isFavourite(EE.packId),
-               onToggle: () => {
-                 qE.toggle(EE.packId)
-               }
-             }
-           }, EE.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), ck && (0, Rk.jsx)(pk.c, {
+           level: 3,
+           surface: "raised",
+           ref: Jk,
+           className: "FriendsFeedFilterMenu",
+           children: Lk.map((kk => (0, Rk.jsxs)("label", {
+             className: "FriendsFeedFilterEntry",
+             "data-pad-focusable": !0,
+             children: [(0, Rk.jsxs)("span", {
+               className: gk()("FriendsFeedFilterTick", !mk.has(kk) && "FriendsFeedFilterTickChecked"),
+               children: [(0, Rk.jsx)("input", {
+                 type: "checkbox",
+                 checked: !mk.has(kk),
+                 onChange: () => {
+                   (kk => {
+                     const Qk = new Set(mk);
+ ... (17 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L164-L173` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L108-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L108-L112) · [Before (L164-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L164-L173)

```diff
- 
-     function BE(EE) {
-       return "mine" === EE.section ? "shaderPackListing:noOwnPacks" : (0, jE.x)(EE) ? "general:noResults" : "favourites" === EE.section ? "shaderPackListing:noFavourites" : "general:noResults"
-     }
-     var fE = XE(10072);
-     const KE = 24,
-       gE = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
-       };
+     var Ik = Gk(10094);
+     const Tk = new Set,
+       vk = (0, Qk.lazy)((() => (0, Ik.d)().then((kk => ({
+         default: kk.FriendsFeedList
+       })))));
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L179` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L117) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L179)

```diff
-       } = (0, bE.F)(), hE = (0, CE.useNavigatePreserveSearch)(), zE = (0, OE.w)(), {
+       } = (0, dk.F)(), mk = (0, Mk.useNavigatePreserveSearch)(), Gk = (0, hk.n)(), {
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L182-L184` → after: `L120-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L120-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L120-L124) · [Before (L182-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L182-L184)

```diff
-       } = (0, PE.d)(), [BE, WE] = (0, sE.j)(), [xE, NE] = (0, sE.h)(), FE = (0, uE.useRef)(!1), [wE, GE] = (0, IE.l)(), vE = (0, jE.K)(wE), [nE, VE] = (0, uE.useState)(null !== (EE = vE.searchQuery) && void 0 !== EE ? EE : ""), YE = (0, uE.useRef)(null), {
-         searchQuery: kE
-       } = vE;
+       } = (0, Xk.b)(), {
+         feed: lk,
+         answer: pk,
+         refetch: qk
+       } = (0, Ik.h)(Uk, gk ? null : Ik.g), [Ck, Pk] = (0, Qk.useState)(Tk);
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L186-L201` → after: `L126-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L126-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L126-L153) · [Before (L186-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L186-L201)

```diff
-         VE(null !== kE && void 0 !== kE ? kE : ""), YE.current && (YE.current.value = null !== kE && void 0 !== kE ? kE : "")
-       }), [kE]);
-       const [rE, ZE] = (0, uE.useState)(null), [dE, aE] = (0, uE.useState)(!1), [tE, Em] = (0, uE.useState)(!1), [mm, Xm] = (0, uE.useState)(0), um = (0, uE.useRef)(0), Om = JSON.stringify(vE), pm = (0, jE.r)();
- 
-       function lm() {
-         null !== pm ? (hE(pm.path), pm.onPauseMenu && oE.f.openEscMenu(), oE.f.openPage(UE.o.SETTINGS, {
-           openSettingsCategory: "rc"
-         })) : hE("/")
-       }
- 
-       function Um(EE) {
-         GE((mE => {
-           (0, jE.gb)(mE, {
-             ...vE,
-             pageNumber: 1,
-             ...EE
+         xk.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), Hk.f.close({
+           gameState: "landingPage"
+         })
+       }), [Gk.key]);
+       const Lk = (0, ck.d)({
+           name: Uk.getPlayerName()
+         }),
+         vk = () => {
+           const kk = (0, Mk.getPreviousLocation)();
+           gk ? (0, Mk.navigateToHomePage)() : null === kk || kk.startsWith("/play") ? mk(Lk) : mk(-1)
+         };
+       (0, ek.c)(vk);
+       const Sk = "answered" === pk && (null === lk || 0 === lk.entries.length);
+       return (0, Qk.useEffect)((() => {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L203-L263` → after: `L155-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L155-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L155-L160) · [Before (L203-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L203-L263)

```diff
-         }))
-       }
- 
-       function Dm() {
-         const EE = nE.trim() || null;
-         Um({
-           searchQuery: EE,
-           ...null !== EE && !FE.current && (0, jE.s)(vE) && {
-             withFeatures: [],
-             withoutFeatures: []
-           }
-         })
-       }(0, AE.d)(lm), (0, sE.e)(), (0, uE.useEffect)((() => {
-         if (iE) return;
-         const EE = ++um.current,
-           mE = JSON.parse(Om);
- ... (45 more removed lines; see GitHub link above)
+         }), (0, Rk.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, Rk.jsx)(nk.b, {
+             onClick: vk,
+             children: kk("general:back")
+           })
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L265` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L162) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L265)

```diff
-           className: "ShaderPackBrowseHeader",
+           className: "FriendsFeedPageBody",
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L267` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L164) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L267)

```diff
-             className: "ShaderPackBrowseHeaderRow",
+             className: "FriendsFeedPageTitleRow",
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L269-L326` → after: `L166-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L166-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L166-L178) · [Before (L269-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L269-L326)

```diff
-               className: "VisuallyHidden",
-               children: HE("shaderPackListing:title")
-             }), (0, SE.jsxs)("div", {
-               className: "ShaderPackBrowseTabs",
-               children: [(0, SE.jsx)("div", {
-                 className: lE()("ShaderPackBrowseSort", {
-                   Active: "explore" === vE.section
-                 }),
-                 onMouseDownCapture: Mm,
-                 onTouchEndCapture: Mm,
-                 children: (0, SE.jsx)(LE.e, {
-                   options: DE.w.map((EE => ({
-                     value: EE,
-                     label: HE(jE.db[EE])
-                   }))),
-                   value: vE.sort,
- ... (42 more removed lines; see GitHub link above)
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: kk("friendsFeed:title")
+             }), lk && lk.entries.length > 0 && (0, Rk.jsx)(ik, {
+               hidden: Ck,
+               setHidden: Pk
+             })]
+           }), "failed" === pk && (0, Rk.jsxs)("div", {
+             className: "FriendsFeedPageMessage",
+             children: [(0, Rk.jsx)(Zk.c, {
+               name: "face-dizzy"
+             }), (0, Rk.jsx)("div", {
+               children: kk("friendsFeed:loadFailed")
+             }), (0, Rk.jsx)(nk.d, {
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L328` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L180) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L328)

```diff
-                 NE(!xE)
+                 qk()
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L330-L341` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L182) · [Before (L330-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L330-L341)

```diff
-               children: [HE("shaderPackListing:filter"), " ", (0, SE.jsx)(qE.d, {
-                 name: xE ? "angle-up" : "angle-down"
-               })]
-             }), (0, SE.jsx)("div", {
-               className: "ShaderPackBrowseSpace"
-             }), yE.featureFlags.settings.canUseShaderPacks && (0, SE.jsxs)(cE.o, {
-               onClick: () => {
-                 hE(jE.cb)
-               },
-               children: [(0, SE.jsx)(qE.d, {
-                 name: "upload"
-               }), " ", HE("shaderPackListing:publish")]
+               children: kk("general:tryAgain")
```

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L343-L400` → after: `L184-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L184-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L184-L189) · [Before (L343-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L343-L400)

```diff
-           }), !cm && xE && (0, SE.jsxs)("div", {
-             className: "ShaderPackBrowseFeatures",
-             children: [jE.F.map((EE => {
-               const mE = (0, jE.l)(vE, EE),
-                 XE = HE(jE.T[EE]);
-               return (0, SE.jsx)(cE.V, {
-                 className: lE()("ShaderPackBrowseFeature", {
-                   Without: "without" === mE
-                 }),
-                 active: "with" === mE,
-                 pressed: null !== mE,
-                 onClick: () => {
-                   FE.current = !0, Um((0, jE.fb)(vE, EE))
-                 },
-                 children: (0, SE.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureLabel",
- ... (42 more removed lines; see GitHub link above)
+           }), "waiting" === pk && (0, Rk.jsx)("div", {
+             className: "FriendsFeedPageMessage",
+             children: (0, Rk.jsx)(jk.b, {})
+           }), lk && lk.entries.length > 0 && (0, Rk.jsx)(uk, {
+             feed: lk,
+             hiddenKinds: Ck
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L448-L449` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L197-L198) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L448-L449)

```diff
-         item: mE,
-         className: XE
+         feed: mk,
+         hiddenKinds: Gk
```

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L453-L457` → after: `L202-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L202-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L202-L211) · [Before (L453-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L453-L457)

```diff
-       } = (0, pE.F)();
-       return null === mE.renderId || mE.previewsOutdated ? (0, lE.jsx)("div", {
-         className: OE()("ShaderPackPreviewsNotice", XE),
-         children: (0, lE.jsx)("span", {
-           children: uE(null === mE.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+       } = (0, dk.F)(), ck = (0, Qk.useMemo)((() => (0, Ck.x)(mk.entries)), [mk]), xk = (0, Qk.useMemo)((() => ck.filter((kk => !Gk.has(kk.ffKind)))), [ck, Gk]);
+       return 0 === xk.length ? (0, Rk.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: hk("friendsFeed:filteredEmpty")
+       }) : (0, Rk.jsx)(Qk.Suspense, {
+         fallback: (0, Rk.jsx)(jk.b, {}),
+         children: (0, Rk.jsx)(vk, {
+           feed: mk,
+           entries: xk,
+           expanded: !0
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L459` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L213) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L459)

```diff
-       }) : null
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L462` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L216) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L462)

```diff
-   10072: (EE, mE, XE) => {
+   10086: (kk, mk, Gk) => {
```

#### 23. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L464` → after: `L218-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L218-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L218-L225) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L464)

```diff
-       e: () => qE
+       A: () => Mk,
+       d: () => xk,
+       g: () => ck,
+       k: () => qk,
+       n: () => Jk,
+       q: () => Hk,
+       t: () => pk,
+       x: () => lk
```

#### 24. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L466-L471` → after: `L227-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L227-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L227-L380) · [Before (L466-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L466-L471)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(7934),
-       lE = XE(1530),
-       UE = XE(7930),
-       DE = XE(1412);
+     var Qk = Gk(10092),
+       hk = Gk(450);
+     const ck = {
+         published: "hammer",
+         achievements: "trophy",
+         played: "gamepad",
+         streakMilestone: "fire",
+         streakLost: "heart-crack"
+       },
+       xk = 3;
+ 
+     function Hk(kk, mk, Gk, Qk) {
+       const hk = Gk ? kk : kk.slice(0, Qk);
+       return {
+         listed: hk,
+         more: Math.max(0, mk - hk.length),
+ ... (138 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L474-L505` → after: `L383-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L383-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/183.js#L383-L528) · [Before (L474-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/183.js#L474-L505)

```diff
-       let {
-         selected: mE,
-         onSelect: XE,
-         imageUrl: uE
-       } = EE;
-       const {
-         t: qE
-       } = (0, lE.F)();
-       return (0, DE.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: pE.E.map((EE => {
-           const pE = uE(EE);
-           return (0, DE.jsxs)("button", {
-             type: "button",
-             "aria-pressed": EE === mE,
-             className: OE()("ShaderPackViewOption", {
- ... (16 more removed lines; see GitHub link above)
+       return kk.split(Zk).map(((kk, mk) => mk % 2 === 1 ? {
+         ffSlotName: kk
+       } : {
+         ffText: kk
+       }))
+     }
+ 
+     function Mk(kk, mk) {
+       return jk(kk(mk.key, {
+         ...mk.values,
+         player: `${Zk}player${Zk}`,
+         game: `${Zk}game${Zk}`,
+         games: `${Zk}games${Zk}`,
+         more: `${Zk}more${Zk}`
+       })).flatMap((Gk => {
+         return "ffText" in Gk ? [Gk] : "games" === Gk.ffSlotName ? function(kk, mk) {
+ ... (130 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L4-L8) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L4-L9)

```diff
-   10156: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => PE,
-       f: () => HE,
-       j: () => oE,
-       m: () => bE
+   43899: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       FeedRowAchievements: () => Tk,
+       FriendsFeedList: () => Ek,
+       default: () => ak
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L11-L16` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L10-L11) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L11-L16)

```diff
-     var uE = XE(86),
-       OE = XE(10162),
-       pE = XE(6828),
-       lE = XE(1865),
-       UE = XE(5044),
-       DE = XE(1392),
+     var Qk = Gk(68),
+       hk = Gk(1291),
```

#### 3. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L18-L24` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L13-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L13-L35) · [Before (L18-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L18-L24)

```diff
-       CE = XE(25),
-       IE = XE(2200),
-       cE = XE(1850),
-       LE = XE(2391),
-       ME = XE(10151),
-       eE = XE(10185),
-       AE = XE(1412);
+       xk = Gk(450),
+       Hk = Gk(763),
+       Jk = Gk(4466),
+       dk = Gk(2010),
+       Zk = Gk(1424),
+       jk = Gk(5182),
+       Mk = Gk(1500),
+       nk = Gk(4191),
+       ek = Gk(2948),
+       Xk = Gk(1976),
+       Uk = Gk(1807),
+       gk = Gk(1347),
+       lk = Gk(10086),
+       pk = Gk(3087);
+     var qk = Gk(7550),
+       Ck = Gk(1322);
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L28-L34` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L39-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L39-L41) · [Before (L28-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L28-L34)

```diff
-         label: mE,
-         onClick: XE,
-         checked: uE,
-         circleInfoText: OE,
-         className: UE,
-         disabled: DE,
-         note: CE
+         entry: mk,
+         achievements: Gk,
+         listed: Qk
```

#### 5. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L36-L69` → after: `L43-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L43-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L43-L56) · [Before (L36-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L36-L69)

```diff
-       return (0, AE.jsxs)("div", {
-         "aria-disabled": DE || void 0,
-         "data-pad-focusable": !0,
-         className: qE()("SettingBox CheckboxContainer", {
-           [UE]: UE,
-           SettingBoxDisabled: DE
-         }),
-         onClick: () => {
-           DE || XE(!uE)
-         },
-         children: [(0, AE.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, AE.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, AE.jsx)(pE.c, {
-               className: "SettingsCheckbox",
- ... (18 more removed lines; see GitHub link above)
+       const hk = Qk ? void 0 : ik(mk, Gk)[0],
+         ck = void 0 !== hk && !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.hasFriendsFeedAchievementIcon(hk)) ? hk : void 0;
+       if (void 0 !== ck && Gk) return (0, Ck.jsx)("span", {
+         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
+         children: (0, Ck.jsx)(Gk.FriendsFeedAchievementIcon, {
+           achievementKey: ck
+         })
+       });
+       const xk = "played" === mk.ffKind && null !== mk.ffMinutes ? "stopwatch" : lk.g[mk.ffKind];
+       return (0, Ck.jsx)("span", {
+         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${mk.ffKind}`,
+         children: (0, Ck.jsx)(Uk.c, {
+           name: xk
+         })
```

#### 6. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L75-L92` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L62-L64) · [Before (L75-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L75-L92)

```diff
-         name: mE,
-         onChange: XE,
-         min: OE,
-         max: pE,
-         step: UE,
-         initValue: DE,
-         circleInfoText: CE,
-         format: IE,
-         formatLabel: cE = IE,
-         className: LE,
-         padStep: ME,
-         disabled: eE = !1,
-         selectableMax: PE,
-         cappedNote: oE,
-         cappedNoteOnPush: JE = !1,
-         note: TE,
- ... (2 more removed lines; see GitHub link above)
+         entry: mk,
+         achievements: Gk,
+         beyondNamed: hk
```

#### 7. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L94-L132` → after: `L66-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L66-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L66-L117) · [Before (L94-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L94-L132)

```diff
-       const [hE, jE] = (0, uE.useState)(DE), zE = (0, uE.useRef)(DE), [QE, SE] = (0, uE.useState)(!1);
-       (0, uE.useEffect)((() => {
-         DE !== zE.current && SE(!1), zE.current = DE, jE(DE)
-       }), [DE]), (0, uE.useEffect)((() => {
-         SE(!1)
-       }), [PE]);
-       const iE = void 0 !== PE && PE < pE,
-         sE = iE ? {
-           "--slider-selectable": (PE - OE) / (pE - OE)
-         } : void 0,
-         RE = iE && oE && (!JE || QE) ? oE : TE,
-         BE = (0, AE.jsxs)("div", {
-           className: "SliderText",
-           children: [`${mE}: ${cE?cE(hE):hE}`, CE && (0, AE.jsx)(lE.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: CE
- ... (23 more removed lines; see GitHub link above)
+       const {
+         t: ck
+       } = (0, Zk.F)(), [xk, Hk] = (0, Qk.useState)(!1), Jk = (0, Qk.useRef)(null), dk = ik(mk, Gk);
+       if ((0, Qk.useEffect)((() => {
+           var kk;
+           xk && (null === (kk = Jk.current) || void 0 === kk || kk.focus())
+         }), [xk]), "achievements" !== mk.ffKind || !Gk || 0 === dk.length) return null;
+       if (1 === dk.length) return (0, Ck.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: Gk.getFriendsFeedAchievementDescription(dk[0])
+       });
+       const jk = hk ? dk.slice(1) : dk,
+         Mk = dk.length - jk.length,
+         nk = hk ? 1 / 0 : lk.d,
+         {
+           listed: ek,
+ ... (36 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L134-L139` → after: `L119-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L119-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L119-L123) · [Before (L134-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L134-L139)

```diff
-             onChangeComplete: bE && (() => {
-               bE(zE.current)
-             }),
-             format: IE,
-             padStep: ME,
-             disabled: eE
+             children: ck("friendsFeed:andMore", {
+               count: Xk
+             })
+           }) : ck("friendsFeed:andMore", {
+             count: Xk
```

#### 9. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L147-L154` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L128) · [Before (L147-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L147-L154)

```diff
-     const JE = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
- 
-     function TE(EE) {
-       var mE;
-       return (null !== (mE = String(EE).split(".")[1]) && void 0 !== mE ? mE : "").length
-     }
- 
-     function yE(EE) {
+     const vk = (0, Qk.memo)((function(kk) {
```

#### 10. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L156-L171` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L130-L136) · [Before (L156-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L156-L171)

```diff
-         value: mE,
-         min: XE,
-         max: pE,
-         step: lE,
-         onChange: UE,
-         orientation: DE,
-         reverse: qE,
-         setIsChanging: CE,
-         tooltip: IE,
-         labels: cE,
-         handleLabel: LE,
-         format: PE,
-         onChangeStart: oE,
-         onChangeComplete: yE,
-         padStep: bE,
-         disabled: HE = !1
+         entry: mk,
+         player: Gk,
+         isYou: hk,
+         names: ck,
+         nowMs: Hk,
+         achievements: Jk,
+         expanded: dk
```

#### 11. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L173-L240` → after: `L138-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L138-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L138-L144) · [Before (L173-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L173-L240)

```diff
-       const hE = (0, uE.useRef)(null),
-         jE = (0, uE.useRef)(null);
-       (0, uE.useLayoutEffect)((() => {
-         var EE, mE, XE;
-         const uE = null !== (EE = null === (mE = hE.current) || void 0 === mE ? void 0 : mE.querySelector(".rangeslider")) && void 0 !== EE ? EE : null;
-         null === uE || void 0 === uE || uE.setAttribute("data-pad-slider", ""), null === uE || void 0 === uE || uE.setAttribute("data-pad-focusable", ""), null === uE || void 0 === uE || null === (XE = uE.querySelector(".rangeslider__handle")) || void 0 === XE || XE.setAttribute( … [truncated]
-       }), []), (0, uE.useLayoutEffect)((() => {
-         var EE, mE;
-         HE ? null === (EE = jE.current) || void 0 === EE || EE.setAttribute("aria-disabled", "true") : null === (mE = jE.current) || void 0 === mE || mE.removeAttribute("aria-disabled")
-       }), [HE]);
-       const zE = Math.max(TE(lE), TE(XE)),
-         QE = EE => {
-           if (EE >= pE) return pE;
-           if (EE <= XE) return XE;
-           const mE = Number((Math.round((EE - XE) / lE) * lE + XE).toFixed(zE));
-           return Math.min(pE, Math.max(XE, mE))
- ... (52 more removed lines; see GitHub link above)
+       const {
+         t: jk,
+         selectedLanguage: Mk
+       } = (0, Zk.F)(), nk = ik(mk, Jk).length, ek = dk && nk >= 2, [Xk, Uk] = (0, Qk.useState)(!1), gk = !ek && nk >= 2, pk = (0, lk.n)(jk, mk, hk, ek ? function(kk) {
+         return {
+           ...kk,
+           achievementTitle: () => null
```

#### 12. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L242-L257` → after: `L146-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L146-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L146-L181) · [Before (L242-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L242-L257)

```diff
-       }), (0, AE.jsx)("div", {
-         ref: hE,
-         style: {
-           display: "contents"
-         },
-         ...eE.b,
-         children: (0, AE.jsx)(OE.e, {
-           ref: iE,
-           value: mE,
-           min: XE,
-           max: pE,
-           step: lE,
-           onChange: (EE, mE) => {
-             if ("keydown" !== mE.type) {
-               if ("mousemove" === mE.type && 0 === mE.buttons) return void iE.current.handleEnd();
-               if (iE.current.state.limit <= 0) return
+       }(ck) : ck), qk = "homePage:profileTimeAgo", Rk = "streakMilestone" === mk.ffKind || "streakLost" === mk.ffKind ? null : jk(qk, {
+         time: (0, xk.V)((0, Zk.o)(Mk.code, qk), mk.ffAt, Hk)
+       });
+       return (0, Ck.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, Ck.jsx)(Sk, {
+           player: Gk,
+           isYou: hk
+         }), (0, Ck.jsx)(Ik, {
+           entry: mk,
+           achievements: Jk,
+           listed: ek
+         }), (0, Ck.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowText",
+           children: (0, lk.A)(jk, pk).map(((kk, mk) => {
+             if ("ffText" in kk) return (0, Ck.jsx)("span", {
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L259-L273` → after: `L183-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L183-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L183-L197) · [Before (L259-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L259-L273)

```diff
-             UE(QE(EE))
-           },
-           orientation: DE,
-           reverse: qE,
-           tooltip: IE,
-           labels: cE,
-           handleLabel: LE,
-           format: PE,
-           onChangeStart: () => {
-             null === oE || void 0 === oE || oE(), null === CE || void 0 === CE || CE(!0)
-           },
-           onChangeComplete: () => {
-             sE.current()
-           }
-         })
+             return "player" === kk.ffSlot ? (0, Ck.jsx)(uk, {
+               player: Gk,
+               isYou: hk
+             }, mk) : (0, Ck.jsx)(Dk, {
+               game: pk.game
+             }, mk)
+           }))
+         }), null !== Rk && (0, Ck.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowTime",
+           children: Rk
+         }), (dk || gk && Xk) && (0, Ck.jsx)(Tk, {
+           entry: mk,
+           achievements: Jk,
+           beyondNamed: !dk
+         })]
```

#### 14. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L275-L288` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L199) · [Before (L275-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L275-L288)

```diff
-     }
-     async function bE() {
-       const EE = cE.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== CE.e.get("gameState") || (0, IE.v)() ? "confirm" : "cancel"
-       });
-       !0 === await EE.getResult() && (0, LE.reloadBloxd)()
-     }
+     }));
```

#### 15. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L292-L297` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L204-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L204-L205) · [Before (L292-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L292-L297)

```diff
-         label: mE,
-         options: XE,
-         value: uE,
-         onChange: OE,
-         circleInfoText: pE,
-         note: DE
+         player: Gk,
+         isYou: Qk
```

#### 16. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L299-L315` → after: `L207-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L207-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L207-L221) · [Before (L299-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L299-L315)

```diff
-       return (0, AE.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, AE.jsxs)("div", {
-           className: "SliderText",
-           children: [mE, pE && (0, AE.jsx)(lE.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: pE
-           })]
-         }), (0, AE.jsx)(UE.c, {
-           ariaLabel: mE,
-           options: XE,
-           value: uE,
-           onChange: OE
-         }), DE && (0, AE.jsx)("div", {
-           className: "SettingNote",
-           children: DE
- ... (1 more removed lines; see GitHub link above)
+       const hk = (0, Ck.jsx)(nk.c, {
+         cosmetics: null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.ffCosmetics) && void 0 !== mk ? mk : {}
+       });
+       return Qk || !Gk ? (0, Ck.jsx)("span", {
+         className: "PlayerProfileFriendsFeedRowHead",
+         children: hk
+       }) : (0, Ck.jsx)(Xk.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedRowHead",
+         to: (0, Hk.d)({
+           urlId: Gk.ffUrlId,
+           name: Gk.ffName
+         }),
+         tabIndex: -1,
+         "aria-hidden": !0,
+         children: hk
```

#### 17. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L354-L356` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L227-L228) · [Before (L354-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L354-L356)

```diff
-         details: mE,
-         owner: XE,
-         onChanged: OE
+         player: mk,
+         isYou: Gk
```

#### 18. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L360-L512` → after: `L232-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L232-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L232-L242) · [Before (L360-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L360-L512)

```diff
-       } = (0, TE.F)(), UE = (0, CE.useNavigatePreserveSearch)(), {
-         userContext: DE
-       } = (0, PE.d)(), [cE, LE] = (0, uE.useState)(!1), [ME, eE] = (0, uE.useState)(null), [AE, JE] = (0, uE.useState)(!1), {
-         packId: yE,
-         name: bE,
-         description: iE,
-         live: sE
-       } = mE;
-       async function RE(EE) {
-         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
-         LE(!0), eE(null);
-         try {
-           await EE(), mE()
-         } catch (XE) {
-           console.error("Failed to change a shader pack", XE), eE((0, zE.B)(XE, lE, "shaderPackListing:ownerActionFailed"))
-         } finally {
- ... (137 more removed lines; see GitHub link above)
+       } = (0, Zk.F)();
+       return Gk || !mk ? (0, Ck.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: Gk ? Qk("friendsFeed:you") : "?"
+       }) : (0, Ck.jsx)(Xk.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, Hk.d)({
+           urlId: mk.ffUrlId,
+           name: mk.ffName
+         }),
+         children: mk.ffName
```

#### 19. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L527` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L248) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L527)

```diff
-         item: mE
+         game: mk
```

#### 20. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L529-L602` → after: `L250-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L250-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L250-L257) · [Before (L529-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L529-L602)

```diff
-       const {
-         t: XE
-       } = (0, TE.F)(), [OE] = (0, gE.j)(), [lE, UE] = (0, uE.useState)(OE), [DE, qE] = (0, uE.useState)(!1), [CE, IE] = (0, uE.useState)(!1), {
-         s3Url: cE
-       } = KE.clientSideServerUrls, {
-         width: LE,
-         height: ME
-       } = pE.r.large, eE = (0, pE.u)(cE, mE, lE, "large"), {
-         renderVersion: AE
-       } = mE;
-       return (0, QE.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, QE.jsx)(xE.e, {
-           selected: lE,
-           onSelect: EE => {
-             UE(EE), qE(!1)
- ... (58 more removed lines; see GitHub link above)
+       return mk ? null === mk.path ? (0, Ck.jsx)("span", {
+         className: "PlayerProfileFriendsFeedGame",
+         children: mk.name
+       }) : (0, Ck.jsx)(Xk.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
+         to: mk.path,
+         children: mk.name
+       }) : null
```

#### 21. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L607-L610` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L262) · [Before (L607-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L607-L610)

```diff
-         fullUrl: mE,
-         largeUrl: XE,
-         alt: OE,
-         onClose: pE
+         feed: mk
```

#### 22. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L612-L636` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L264-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L264-L266) · [Before (L612-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L612-L636)

```diff
-       const lE = (0, uE.useRef)(null);
-       return (0, BE.q)("popup", lE, pE), (0, uE.useEffect)((() => {
-         function EE(EE) {
-           "Escape" === EE.key && (EE.stopPropagation(), pE())
-         }
-         return window.addEventListener("keydown", EE, !0), () => {
-           window.removeEventListener("keydown", EE, !0)
-         }
-       }), [pE]), (0, sE.createPortal)((0, QE.jsxs)("div", {
-         ref: lE,
-         className: "ShaderPackFullSize",
-         onClick: pE,
-         children: [(0, QE.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: mE,
-           alt: OE,
- ... (9 more removed lines; see GitHub link above)
+       return 0 === mk.entries.length ? null : (0, Ck.jsx)(wk, {
+         feed: mk
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L642-L644` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L271) · [Before (L642-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L642-L644)

```diff
-         item: mE,
-         packUrl: XE,
-         baselineUrl: OE
+         feed: mk
```

#### 24. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L648-L723` → after: `L275-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L275-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L275-L295) · [Before (L648-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L648-L723)

```diff
-       } = (0, TE.F)(), [UE, DE] = (0, uE.useState)(50), qE = (0, uE.useRef)(!1), CE = (0, uE.useRef)(null), {
-         width: IE,
-         height: cE
-       } = pE.r.large;
- 
-       function LE(EE) {
-         DE((mE => (0, RE.e)(mE + EE, 0, 100)))
-       }
- 
-       function ME(EE) {
-         const mE = EE.currentTarget.getBoundingClientRect();
-         DE((0, RE.e)((EE.clientX - mE.left) / mE.width * 100, 0, 100))
-       }
-       return (0, fE.g)(CE, {
-         adjust: EE => {
-           LE(EE * GE)
- ... (60 more removed lines; see GitHub link above)
+       } = (0, Zk.F)(), [hk, ck] = (0, Qk.useState)(Rk), xk = (0, Qk.useMemo)((() => (0, lk.x)(mk.entries)), [mk]), Hk = hk >= xk.length;
+       return (0, Ck.jsxs)("section", {
+         className: "PlayerProfileFriendsFeed",
+         children: [(0, Ck.jsx)("h2", {
+           className: "PlayerProfileSectionTitle SmallTextBold",
+           children: Gk(mk.isOwn ? "friendsFeed:title" : "friendsFeed:friendTitle")
+         }), (0, Ck.jsx)(Ek, {
+           feed: mk,
+           entries: xk.slice(0, mk.isOwn ? Rk : hk),
+           expanded: !1
+         }), xk.length > Rk && (mk.isOwn ? (0, Ck.jsx)(Xk.LinkPreserveSearch, {
+           className: "PlayerProfileFriendsFeedSeeAll",
+           to: qk.e,
+           children: Gk("friendsFeed:seeAll")
+         }) : (0, Ck.jsx)(ek.b, {
+           className: "PlayerProfileFriendsFeedMore",
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L729-L731` → after: `L301-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L301-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L301-L303) · [Before (L729-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L729-L731)

```diff
-         side: mE,
-         onClick: XE,
-         children: uE
+         feed: mk,
+         entries: Gk,
+         expanded: hk
```

#### 26. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L733-L740` → after: `L305-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L305-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L305-L362) · [Before (L733-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L733-L740)

```diff
-       return (0, QE.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${mE}`,
-         onClick: XE,
-         children: (0, QE.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: uE
-         })
+       const {
+         t: xk,
+         selectedLanguage: Hk
+       } = (0, Zk.F)(), Jk = function() {
+         const [kk, mk] = (0, Qk.useState)(null);
+         return (0, Qk.useEffect)((() => {
+           let kk = !1;
+           return null === Lk || void 0 === Lk || Lk().then((Gk => {
+             kk || mk(Gk)
+           })).catch((kk => {
+             console.error("Failed to load achievement titles", kk)
+           })), () => {
+             kk = !0
+           }
+         }), []), kk
+       }(), nk = mk.fetchedAt, ek = (0, Qk.useMemo)((() => ({
+ ... (42 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L743-L746` → after: `L365-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L365-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L365-L378) · [Before (L743-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L743-L746)

```diff
-     var VE = XE(10156),
-       YE = XE(1048),
-       kE = XE(1118),
-       rE = XE(5777);
+   },
+   10086: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       A: () => Mk,
+       d: () => xk,
+       g: () => ck,
+       k: () => qk,
+       n: () => Jk,
+       q: () => Hk,
+       t: () => pk,
+       x: () => lk
+     });
+     var Qk = Gk(10092),
+       hk = Gk(450);
```

#### 28. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L748-L754` → after: `L380-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L380-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L380-L386) · [Before (L748-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L748-L754)

```diff
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
+         published: "hammer",
+         achievements: "trophy",
+         played: "gamepad",
+         streakMilestone: "fire",
+         streakLost: "heart-crack"
+       },
+       xk = 3;
```

#### 29. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L756-L770` → after: `L388-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L388-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L388-L412) · [Before (L756-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L756-L770)

```diff
-     function dE(EE) {
-       const {
-         userContext: mE
-       } = (0, PE.d)(), [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(!1), [DE, qE] = (0, uE.useState)(!1), [CE, IE] = (0, uE.useState)(null), cE = null === EE || void 0 === EE ? void 0 : EE.packId, LE = null === EE || void 0 === EE ? void 0 : EE.sourceHash;
-       return (0, uE.useEffect)((() => {
-         if (UE(!1), IE(null), void 0 === cE) return;
-         let EE = !1;
-         return Promise.all([(0, JE.hasUsableWebGpuAdapter)(), (0, rE.e)()]).then((mE => {
-           let [XE, uE] = mE;
-           var OE;
-           EE || (pE(XE), UE((null === uE || void 0 === uE || null === (OE = uE.listing) || void 0 === OE ? void 0 : OE.packId) === cE && uE.listing.sourceHash === LE))
-         })).catch((mE => {
-           console.error("Failed to check whether this shader pack can be used", mE), EE || pE(!1)
-         })), () => {
-           EE = !0
+     function Hk(kk, mk, Gk, Qk) {
+       const hk = Gk ? kk : kk.slice(0, Qk);
+       return {
+         listed: hk,
+         more: Math.max(0, mk - hk.length),
+         canOpen: hk.length < kk.length
+       }
+     }
+ 
+     function Jk(kk, mk, Gk, Qk) {
+       switch (mk.ffKind) {
+         case "published": {
+           const kk = Qk.customGamePath({
+             schematicId: mk.ffSchematicId,
+             urlId: mk.ffGameUrlId,
+             name: mk.ffGameName
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L772-L797` → after: `L414-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L414-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L414-L430) · [Before (L772-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L772-L797)

```diff
-       }), [cE, LE]), {
-         webGpuUsable: OE,
-         inUse: lE,
-         busy: DE,
-         errorKey: CE,
-         use: () => {
-           null !== EE && async function(EE) {
-             qE(!0), IE(null);
-             try {
-               const {
-                 installListedShaderPack: uE
-               } = await Promise.all([XE.e(104), XE.e(185), XE.e(186), XE.e(192)]).then((() => XE(43482))), OE = await uE({
-                 packId: EE.packId,
-                 sourceHash: EE.sourceHash,
-                 name: EE.name,
-                 ownerName: EE.ownerName,
- ... (10 more removed lines; see GitHub link above)
+         case "achievements": {
+           const kk = mk.ffKeys.map(Qk.achievementTitle).find((kk => null !== kk));
+           if (kk) {
+             const Gk = mk.ffCount - 1;
+             return Gk > 0 ? {
+               key: "friendsFeed:achievementAndMore",
+               values: {
+                 achievement: kk,
+                 count: Gk
+               },
+               game: null
+             } : {
+               key: "friendsFeed:achievement",
+               values: {
+                 achievement: kk
+               },
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L799` → after: `L432-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L432-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L432-L443) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L799)

```diff
-           }(EE)
+           }
+           return 1 === mk.ffCount ? {
+             key: "friendsFeed:achievementsOne",
+             values: {},
+             game: null
+           } : {
+             key: "friendsFeed:achievementsMany",
+             values: {
+               count: mk.ffCount
+             },
+             game: null
+           }
```

#### 32. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L804-L836` → after: `L512-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L512-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L512-L528) · [Before (L804-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L804-L836)

```diff
-     function aE(EE) {
-       let {
-         packUse: mE
-       } = EE;
-       const {
-         t: XE
-       } = (0, TE.F)(), {
-         webGpuUsable: uE,
-         inUse: OE,
-         busy: pE,
-         errorKey: lE,
-         use: UE
-       } = mE, DE = (0, kE.d)(), qE = OE && !DE;
-       return (0, QE.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, QE.jsxs)(IE.o, {
- ... (17 more removed lines; see GitHub link above)
+     function dk(kk, mk, Gk) {
+       const Qk = mk.ffPlayed;
+       var hk;
+       return "ffGame" in Qk ? null !== (hk = Gk.bloxdGame(Qk.ffGame)) && void 0 !== hk ? hk : {
+         name: kk("friendsFeed:aGame"),
+         path: null
+       } : null === Qk.ffGameName || null === Qk.ffSchematicId ? {
+         name: kk("friendsFeed:aWorld"),
+         path: null
+       } : {
+         name: Qk.ffGameName,
+         path: Gk.customGamePath({
+           schematicId: Qk.ffSchematicId,
+           urlId: Qk.ffGameUrlId,
+           name: Qk.ffGameName
+         })
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L839-L848` → after: `L532-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L532-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L532-L538) · [Before (L839-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L839-L848)

```diff
-     function tE() {
-       var EE;
-       const {
-         t: mE
-       } = (0, TE.F)(), XE = (0, CE.useNavigatePreserveSearch)(), {
-         packId: pE
-       } = (0, OE.E)(), {
-         userContext: lE,
-         isUserContextUpdating: UE
-       } = (0, PE.d)(), [cE, ME] = (0, uE.useState)(null), [eE, JE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(0), HE = (0, uE.useRef)(0);
+     function jk(kk) {
+       return kk.split(Zk).map(((kk, mk) => mk % 2 === 1 ? {
+         ffSlotName: kk
+       } : {
+         ffText: kk
+       }))
+     }
```

#### 34. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L850-L860` → after: `L540-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L540-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L540-L562) · [Before (L850-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L850-L860)

```diff
-       function hE() {
-         var EE;
-         null !== (EE = (0, CE.getPreviousLocation)()) && void 0 !== EE && EE.startsWith(zE.X) ? XE(-1) : XE(zE.X)
-       }(0, AE.d)(hE), (0, gE.e)(), (0, uE.useEffect)((() => {
-         if (UE || void 0 === pE) return;
-         const EE = ++HE.current;
-         JE(null), oE.b.getShaderPack(lE, pE).then((mE => {
-           HE.current === EE && ME(mE)
-         })).catch((mE => {
-           HE.current === EE && (console.error("Failed to get the shader pack", mE), ME(null), JE({
-             error: mE
+     function Mk(kk, mk) {
+       return jk(kk(mk.key, {
+         ...mk.values,
+         player: `${Zk}player${Zk}`,
+         game: `${Zk}game${Zk}`,
+         games: `${Zk}games${Zk}`,
+         more: `${Zk}more${Zk}`
+       })).flatMap((Gk => {
+         return "ffText" in Gk ? [Gk] : "games" === Gk.ffSlotName ? function(kk, mk) {
+           return mk.flatMap(((mk, Gk) => {
+             const Qk = 0 === Gk ? [] : [{
+               ffText: kk("friendsFeed:listSeparator")
+             }];
+             if (null === mk.time) return [...Qk, {
+               ffGame: mk.game
+             }];
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L862-L912` → after: `L564-L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L564-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L564-L568) · [Before (L862-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L862-L912)

```diff
-         }))
-       }), [pE, lE, UE, yE]);
-       const jE = () => {
-           bE((EE => EE + 1))
-         },
-         SE = (null === cE || void 0 === cE ? void 0 : cE.packId) === pE ? cE : null,
-         sE = (0, gE.m)(),
-         RE = dE(null !== (EE = null === SE || void 0 === SE ? void 0 : SE.live) && void 0 !== EE ? EE : null),
-         BE = null !== SE && void 0 !== SE && SE.live ? (0, QE.jsx)(Em, {
-           item: SE.live,
-           favourites: sE,
-           packUse: RE
-         }) : null;
-       return (0, QE.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== SE && (0, QE.jsx)(LE.d, {
- ... (35 more removed lines; see GitHub link above)
+         }(kk, null !== (Qk = mk.games) && void 0 !== Qk ? Qk : []) : [{
+           ffSlot: Gk.ffSlotName
+         }];
+         var Qk
+       })).filter((kk => !("ffText" in kk) || "" !== kk.ffText))
```

#### 36. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L916-L934` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L572-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L572-L573) · [Before (L916-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L916-L934)

```diff
-       let {
-         item: mE,
-         favourites: XE,
-         packUse: uE
-       } = EE;
-       const OE = XE.isFavourite(mE.packId);
-       return (0, QE.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [JE.featureFlags.settings.canUseShaderPacks && (0, QE.jsx)(aE, {
-           packUse: uE
-         }), (0, QE.jsx)(IE.A, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             XE.toggle(mE.packId)
-           },
-           isLiked: !0 === OE,
- ... (3 more removed lines; see GitHub link above)
+       const mk = new Date(kk);
+       return mk.setHours(0, 0, 0, 0), mk.getTime()
```

#### 37. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L938-L1026` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L577-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L577-L578) · [Before (L938-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L938-L1026)

```diff
-       let {
-         item: mE,
-         ownerPreview: XE,
-         bloxdhubSlug: uE,
-         actions: OE
-       } = EE;
-       const {
-         t: UE
-       } = (0, TE.F)(), DE = (0, eE.p)(), qE = null === uE ? null : (0, pE.e)(uE);
-       return (0, QE.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [mE.description && (0, QE.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: mE.description
-         }), (0, QE.jsxs)("div", {
-           className: "ShaderPackFeatureList",
- ... (73 more removed lines; see GitHub link above)
+       const mk = kk.ffPlayed;
+       return "ffGame" in mk || null !== mk.ffSchematicId ? "ffGame" in mk ? `g${mk.ffGame}` : `c${mk.ffSchematicId}` : null
```

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1030-L1044` → after: `L582-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L582-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L582-L588) · [Before (L1030-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L1030-L1044)

```diff
-       let {
-         label: mE,
-         time: XE,
-         now: uE
-       } = EE;
-       const {
-         t: OE,
-         selectedLanguage: pE
-       } = (0, TE.F)(), lE = new Date(XE);
-       let DE = lE.toLocaleDateString();
-       if (uE - XE <= 30 * UE.f) {
-         const EE = (0, TE.q)(pE.code, "shaderPackListing:timeAgo");
-         DE = OE("shaderPackListing:timeAgo", {
-           time: (0, UE.O)(EE, XE, uE)
-         })
+       switch (kk.ffKind) {
+         case "played":
+           return `${kk.ffPlayer}|played|${nk(kk.ffAt)}`;
+         case "achievements":
+           return `${kk.ffPlayer}|achievements|${nk(kk.ffAt)}`;
+         default:
+           return null
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1057-L1065` → after: `L591-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L591-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L591-L635) · [Before (L1057-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L1057-L1065)

```diff
-   },
-   10052: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => UE
-     });
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(1530),
-       lE = XE(1412);
+ 
+     function Uk(kk, mk) {
+       var Gk, Qk;
+       return (null !== (Gk = mk.ffMinutes) && void 0 !== Gk ? Gk : -1) - (null !== (Qk = kk.ffMinutes) && void 0 !== Qk ? Qk : -1) || mk.ffAt - kk.ffAt
+     }
+ 
+     function gk(kk, mk) {
+       if ("played" === kk.ffKind && "played" === mk.ffKind) {
+         const {
+           ffPlays: Gk,
+           ...Qk
+         } = kk, hk = function(kk, mk) {
+           const Gk = ek(mk),
+             Qk = null === Gk ? -1 : kk.findIndex((kk => ek(kk) === Gk));
+           if (-1 === Qk) return [...kk, mk];
+           const hk = kk[Qk],
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1068-L1080` → after: `L638-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L638-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L638-L655) · [Before (L1068-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L1068-L1080)

```diff
-       let {
-         item: mE,
-         className: XE
-       } = EE;
-       const {
-         t: uE
-       } = (0, pE.F)();
-       return null === mE.renderId || mE.previewsOutdated ? (0, lE.jsx)("div", {
-         className: OE()("ShaderPackPreviewsNotice", XE),
-         children: (0, lE.jsx)("span", {
-           children: uE(null === mE.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       const mk = [],
+         Gk = new Map;
+       for (const Qk of function(kk) {
+           return kk.map((kk => {
+             if ("streakMilestone" !== kk.ffKind && "streakLost" !== kk.ffKind || kk.ffAt % hk.h !== hk.h - 1) return kk;
+             const mk = new Date(kk.ffAt),
+               Gk = new Date(mk.getUTCFullYear(), mk.getUTCMonth(), mk.getUTCDate(), 12).getTime();
+             return {
+               ...kk,
+               ffAt: Math.min(kk.ffAt, Gk)
+             }
+           })).sort(((kk, mk) => mk.ffAt - kk.ffAt))
+         }(kk)) {
+         const kk = Xk(Qk),
+           hk = null === kk ? void 0 : Gk.get(kk);
+         void 0 === hk ? (null !== kk && Gk.set(kk, mk.length), mk.push(Qk)) : mk[hk] = gk(mk[hk], Qk)
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1095-L1127` → after: `L659-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L659-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L659-L668) · [Before (L1095-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L1095-L1127)

```diff
-       let {
-         selected: mE,
-         onSelect: XE,
-         imageUrl: uE
-       } = EE;
-       const {
-         t: qE
-       } = (0, lE.F)();
-       return (0, DE.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: pE.E.map((EE => {
-           const pE = uE(EE);
-           return (0, DE.jsxs)("button", {
-             type: "button",
-             "aria-pressed": EE === mE,
-             className: OE()("ShaderPackViewOption", {
- ... (17 more removed lines; see GitHub link above)
+       const mk = [];
+       for (const Gk of kk) {
+         const kk = nk(Gk.ffAt),
+           Qk = mk[mk.length - 1];
+         (null === Qk || void 0 === Qk ? void 0 : Qk.dayStart) === kk ? Qk.entries.push(Gk) : mk.push({
+           dayStart: kk,
+           entries: [Gk]
+         })
+       }
+       return mk
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L1146-L1188` → after: `L671-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L671-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/184.js#L671-L679) · [Before (L1146-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/184.js#L1146-L1188)

```diff
-     function IE(EE, mE, XE) {
-       const OE = (0, uE.useRef)(XE);
-       OE.current = XE, (0, uE.useEffect)((() => {
-         const XE = EE.current;
-         if (!mE || null === XE) return;
-         let uE = null;
-         const pE = EE => {
-             uE = null;
-             const mE = EE.touches[0];
-             1 !== EE.touches.length || !(EE.target instanceof Element) || mE.clientX < qE || mE.clientX > window.innerWidth - qE || null !== EE.target.closest(CE) || (uE = {
-               x: mE.clientX,
-               y: mE.clientY,
-               time: EE.timeStamp,
-               target: EE.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function qk(kk, mk, Gk, Qk) {
+       const hk = nk(Qk);
+       if (Gk >= hk) return kk("friendsFeed:today");
+       const ck = new Date(hk);
+       return ck.setDate(ck.getDate() - 1), Gk >= ck.getTime() ? kk("friendsFeed:yesterday") : new Date(Gk).toLocaleDateString(mk, {
+         weekday: "short",
+         month: "short",
+         day: "numeric"
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/185.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/185.js#L2)

```diff
- export const ids = [185, 193];
+ export const ids = [185];
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   10120: (EE, mE, XE) => {
+   10108: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/185.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/185.js#L6-L12)

```diff
-       SHADER_PACK_PRESETS: () => DE,
-       isShaderPackPreset: () => qE,
-       loadShaderPackPreset: () => IE,
-       shippedPresetOf: () => CE,
-       toStoredPreset: () => cE,
-       turnOffFailedPreset: () => ME,
-       withCurrentPreset: () => LE
+       default: () => qk
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L14-L19` → after: `L8-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L8-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/185.js#L8-L120) · [Before (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/185.js#L14-L19)

```diff
-     var uE = XE(10089),
-       OE = XE(10127),
-       pE = XE(5777),
-       lE = XE(1263),
-       UE = XE(5741);
-     const DE = ["low", "high", "ultra"];
+     var Qk = Gk(68),
+       hk = Gk(1991),
+       ck = Gk(2579),
+       xk = Gk(1298),
+       Hk = Gk(1424),
+       Jk = Gk(1807),
+       dk = Gk(1922),
+       Zk = Gk(1976),
+       jk = Gk(1913),
+       Mk = Gk(1355),
+       nk = Gk(4941),
+       ek = Gk(10115),
+       Xk = Gk(10241),
+       Uk = Gk(7555),
+       gk = Gk(10247),
+       lk = Gk(10228),
+ ... (97 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L22` → after: `L123-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L123-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/185.js#L123-L158) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/185.js#L22)

```diff
-       return DE.includes(EE)
+       let {
+         title: mk,
+         owner: Gk,
+         goBack: Jk,
+         children: dk
+       } = kk;
+       const {
+         t: Zk
+       } = (0, hk.F)();
+       return (0, xk.c)(Jk), (0, Hk.jsxs)("div", {
+         className: "MatchListPage",
+         children: [(0, Hk.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, Hk.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L26-L391` → after: `L162-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L162-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/185.js#L162-L168) · [Before (L26-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/185.js#L26-L391)

```diff
-       return qE(EE.preset) ? EE.preset : void 0
-     }
-     async function IE(EE) {
-       const {
-         PRESET_SOURCES: mE
-       } = await XE.e(270).then((() => XE(38476)));
-       return (0, uE.c)(mE[EE])
-     }
- 
-     function cE(EE, mE, XE) {
-       return {
-         ...(0, OE.toStoredShaderPack)(EE, mE),
-         preset: XE
-       }
-     }
-     async function LE(EE, mE) {
- ... (350 more removed lines; see GitHub link above)
+       let {
+         children: mk
+       } = kk;
+       return (0, Hk.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: mk
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4-L23` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L4-L7) · [Before (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L4-L23)

```diff
-   10098: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       loadPageShaderPackCompiler: () => Mm
-     });
-     var uE = {};
-     XE.r(uE), XE.d(uE, {
-       VZ: () => OE,
-       WG: () => pE,
-       default: () => VE,
-       K8: () => lE,
-       W8: () => UE,
-       initSync: () => nE,
-       Nu: () => DE,
-       xG: () => qE,
-       Z2: () => CE,
-       J9: () => IE,
- ... (4 more removed lines; see GitHub link above)
+   10115: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Tk,
+       g: () => vk
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L25-L184` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L9-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L9-L24) · [Before (L25-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L25-L184)

```diff
-     class OE {
-       static __wrap(EE) {
-         const mE = Object.create(OE.prototype);
-         return mE.__wbg_ptr = EE, PE.register(mE, mE.__wbg_ptr, mE), mE
-       }
-       __destroy_into_raw() {
-         const EE = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, PE.unregister(this), EE
-       }
-       free() {
-         const EE = this.__destroy_into_raw();
-         wE.EsV9(EE, 0)
-       }
-       get E_() {
-         let EE, mE;
-         try {
- ... (144 more removed lines; see GitHub link above)
+     Gk(10118);
+     var Qk = Gk(68),
+       hk = Gk(1424),
+       ck = Gk(1757),
+       xk = Gk(1533),
+       Hk = Gk(1291),
+       Jk = Gk.n(Hk),
+       dk = Gk(1913),
+       Zk = Gk(1807),
+       jk = Gk(1922),
+       Mk = Gk(10123),
+       nk = Gk(10161),
+       ek = Gk(10211),
+       Xk = Gk(10216),
+       Uk = Gk(1770),
+       gk = Gk(1322);
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L187-L369` → after: `L27-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L27-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L27-L48) · [Before (L187-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L187-L369)

```diff
-       let mE, XE;
-       try {
-         const pE = wE.t8pp(EE);
-         var uE = pE[0],
-           OE = pE[1];
-         if (pE[3]) throw uE = 0, OE = 0, fE(pE[2]);
-         return mE = uE, XE = OE, HE(uE, OE)
-       } finally {
-         wE.wuAF(mE, XE, 1)
-       }
-     }
- 
-     function cE() {
-       return wE.Yfbg() >>> 0
-     }
- 
- ... (167 more removed lines; see GitHub link above)
+       let {
+         className: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, hk.F)();
+       return (0, gk.jsx)(Uk.h, {
+         delayShow: 0,
+         tapToggles: !0,
+         tooltipInner: (0, gk.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: Gk("matchHistory:potgMeaning")
+         }),
+         children: (0, gk.jsx)("button", {
+           type: "button",
+           className: Jk()("PotgTerm", mk),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L372-L395` → after: `L51-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L51-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L51-L75) · [Before (L372-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L372-L395)

```diff
-       const mE = SE(EE);
-       return function(EE) {
-         EE < 1028 || (iE[EE] = sE, sE = EE)
-       }(EE), mE
-     }
-     let KE = new TextDecoder("utf-8", {
-       ignoreBOM: !0,
-       fatal: !0
-     });
-     KE.decode();
-     const gE = 2146435072;
-     let WE = 0;
-     const xE = new TextEncoder;
-     "encodeInto" in xE || (xE.encodeInto = function(EE, mE) {
-       const XE = xE.encode(EE);
-       return mE.set(XE), {
- ... (8 more removed lines; see GitHub link above)
+       let {
+         save: mk,
+         game: Gk,
+         className: Qk
+       } = kk;
+       const {
+         t: ck
+       } = (0, hk.F)(), {
+         view: xk
+       } = mk;
+       return (0, gk.jsxs)(dk.f, {
+         className: Jk()("SaveMatchButton", Qk, {
+           Saved: xk.saved
+         }),
+         disabled: xk.disabled,
+         loading: xk.loading,
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L399-L413` → after: `L79-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L79-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L79-L85) · [Before (L399-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L399-L413)

```diff
-       if (void 0 !== wE) return wE;
-       void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
-         module: EE
-       } = EE) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
-       const mE = AE();
-       EE instanceof WebAssembly.Module || (EE = new WebAssembly.Module(EE));
-       return vE(new WebAssembly.Instance(EE, mE), EE)
-     }
-     async function VE(EE) {
-       if (void 0 !== wE) return wE;
-       void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
-         module_or_path: EE
-       } = EE) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
-       const mE = AE();
-       ("string" === typeof EE || "function" === typeof Request && EE instanceof Request || "function" === typeof URL && EE instanceof URL) && (EE = fetch(EE));
+       let {
+         source: mk,
+         matchKey: Gk,
+         entry: ck,
+         now: xk,
+         goTo: Hk
+       } = kk;
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L415-L469` → after: `L87-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L87-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L87-L102) · [Before (L415-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L415-L469)

```diff
-         instance: XE,
-         module: uE
-       } = await async function(EE, mE) {
-         if ("function" === typeof Response && EE instanceof Response) {
-           if (!EE.ok) throw new Error(`failed to fetch Wasm: ${EE.status} ${EE.statusText} fetching '${EE.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(EE, mE)
-           } catch (XE) {
-             if (! function(EE) {
-                 switch (EE) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
- ... (39 more removed lines; see GitHub link above)
+         t: Jk
+       } = (0, hk.F)(), [Zk, Mk] = (0, Qk.useState)({
+         status: "loading"
+       }), [nk, Xk] = (0, Qk.useState)(0);
+       return (0, Qk.useEffect)((() => {
+         let kk = !1;
+         return Mk({
+           status: "loading"
+         }), mk.getReport(Gk).then((mk => {
+           kk || Mk({
+             status: "loaded",
+             view: mk
+           })
+         }), (mk => {
+           kk || Mk({
+             status: (0, ek.o)(mk) ? "gone" : "failed"
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L471-L472` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L104-L105) · [Before (L471-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L471-L472)

```diff
-         } catch (mE) {
-           throw new rE("instantiate", mE)
+         })), () => {
+           kk = !0
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L474-L477` → after: `L107-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L107-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L107-L130) · [Before (L474-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L474-L477)

```diff
-         return ZE = uE, ZE
-       }(), dE.then(void 0, (() => {
-         dE = null
-       }))), dE)
+       }), [mk, Gk, nk]), (0, gk.jsxs)("div", {
+         className: "MatchReportScreen",
+         children: ["loading" === Zk.status && (0, gk.jsx)("div", {
+           className: "MatchReportCentred",
+           children: (0, gk.jsx)(jk.b, {})
+         }), "gone" === Zk.status && (0, gk.jsx)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: Jk("matchHistory:matchGone")
+         }), "failed" === Zk.status && (0, gk.jsxs)("div", {
+           className: "MatchReportCentred SmallTextLight",
+           children: [Jk("matchHistory:reportFailed"), (0, gk.jsx)(dk.f, {
+             onClick: () => {
+               Xk(nk + 1)
+             },
+             children: Jk("matchHistory:tryAgain")
+           })]
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L482-L486` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L134-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L134-L149) · [Before (L482-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L482-L486)

```diff
-       let [mE, XE, uE, OE] = EE;
-       const pE = {
-         file: mE,
-         line: XE,
-         message: uE
+       var mk;
+       let {
+         view: Gk,
+         entry: ck,
+         now: xk,
+         goTo: Hk,
+         saver: jk
+       } = kk;
+       const {
+         t: Uk,
+         selectedLanguage: pk
+       } = (0, hk.F)(), qk = (0, Qk.useMemo)((() => (0, ek.l)(Gk)), [Gk]), [Ck, Rk] = (0, Qk.useState)(!1), [Lk, ik] = (0, Qk.useState)(!1), [Ik, Tk] = (0, Qk.useState)(null), vk = (0, ek.H)(Gk.key, null !== (mk = null === ck || void 0 === ck ? void 0 : ck.savedKey) && void 0 !==  … [truncated]
+         dateStyle: "medium",
+         timeStyle: "short"
+       }), (0, ek.e)(Gk.lengthMs)].join(" \xb7 "), Ek = qk.advanced.length > 0, Yk = (0, ek.A)(Gk), Ok = (0, ek.s)(Gk) ? dk.k : dk.f, Kk = kk => {
+         uk ? ik(!0) : Hk((0, ek.B)(Sk, Gk.game, kk))
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L488` → after: `L151-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L151-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L151-L240) · [Before (L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L488)

```diff
-       return OE && (pE.variants = OE.map(tE.i)), pE
+       return (0, gk.jsxs)(gk.Fragment, {
+         children: [(0, gk.jsxs)("div", {
+           className: Jk()("MatchReportHeader", `Result-${qk.result}`),
+           children: [(0, gk.jsxs)("div", {
+             className: "MatchReportTitle",
+             children: [(0, gk.jsx)("div", {
+               className: "MatchReportResult FullyFancyText",
+               children: Uk(Mk.d[qk.result])
+             }), (0, gk.jsx)("div", {
+               className: "MatchReportInfo SmallTextLight",
+               children: wk
+             }), null !== Yk && (0, gk.jsxs)("div", {
+               className: "MatchReportPotg SmallTextLight",
+               children: [(0, gk.jsx)(Zk.c, {
+                 name: "trophy",
+                 className: "MatchReportPotgIcon"
+ ... (74 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L492-L498` → after: `L244-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L244-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L244-L278) · [Before (L492-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L492-L498)

```diff
-       return JSON.parse(EE).map(Em)
-     }
- 
-     function Xm(EE, mE) {
-       if (!Number.isInteger(EE) || EE < 0 || EE > 4294967295) throw new Error(`${mE} ${EE} is not a whole number from 0 to 4294967295`);
-       return EE
-     }
+       let {
+         saver: mk,
+         matchKey: Gk,
+         game: ck,
+         saved: xk,
+         onNote: Hk
+       } = kk;
+       const Jk = function(kk, mk, Gk) {
+         const {
+           t: ck
+         } = (0, hk.F)(), [xk, Hk] = (0, Qk.useState)(Gk ? "saved" : "idle");
+         (0, Qk.useEffect)((() => {
+           Hk(Gk ? "saved" : "idle")
+         }), [Gk]);
+         const Jk = (0, pk.f)(xk);
+         return {
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L501` → after: `L281-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L281-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L281-L322) · [Before (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L501)

```diff
-       return [EE.named.map((EE => EE.name)), Uint32Array.from(EE.named, (EE => Xm(EE.id, "Texture ID")))]
+       let {
+         name: mk,
+         isOwnProfile: Gk,
+         source: ck,
+         start: Hk,
+         goTo: Jk,
+         close: dk,
+         back: Zk
+       } = kk;
+       const {
+         t: jk
+       } = (0, hk.F)(), [Mk, nk] = (0, Qk.useState)("match" === Hk.kind ? Hk.entry : null), [ek] = (0, Qk.useState)(Date.now), Xk = "list" === Hk.kind, Uk = (0, Qk.useRef)(null), lk = (0, Qk.useRef)(0);
+       (0, Qk.useLayoutEffect)((() => {
+         null !== Uk.current && (Uk.current.scrollTop = null === Mk ? lk.current : 0)
+       }), [Mk]), Zk.current = () => !(!Xk || null === Mk) && (nk(null), !0);
+       return (0, gk.jsxs)("div", {
+ ... (26 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L507-L512` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L325-L330) · [Before (L507-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L507-L512)

```diff
-     function Um(EE, mE) {
-       if (lm.has(EE)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
-       try {
-         return mE()
-       } catch (XE) {
-         throw XE instanceof WebAssembly.RuntimeError && lm.add(EE), XE
+     function Tk(kk, mk, Gk) {
+       return {
+         hidden: kk("matchHistory:hidden", {
+           name: mk
+         }),
+         empty: kk(Gk ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L517-L642` → after: `L335-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L335-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L335-L340) · [Before (L517-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L517-L642)

```diff
-       let mE = pm.get(EE);
-       if (!mE) {
-         let XE, uE;
-         mE = {
-           WG: (mE, XE) => Um(EE, (() => function(EE, mE, XE) {
-             const uE = EE.WG(mE.map((EE => EE.path)), mE.map((EE => EE.source)), ...um(XE), XE.aliases.map((EE => EE.name)), XE.aliases.map((EE => EE.texture)), XE.aliases.map((EE => EE.kind)));
-             let OE = !1;
-             try {
-               const EE = uE.validationModuleCodes,
-                 mE = Array.from(uE.validationModuleKeys, ((mE, XE) => ({
-                   key: (0, tE.i)(mE),
-                   code: EE[XE]
-                 }))),
-                 XE = {
-                   errors: mm(uE.E_),
-                   offInStrict: mm(uE.m_),
- ... (110 more removed lines; see GitHub link above)
+       const mk = {
+         current: () => !1
+       };
+       let Gk = () => {};
+       const Qk = () => {
+         mk.current() || Gk()
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L644` → after: `L342-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L342-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L342-L351) · [Before (L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L644)

```diff
-       throw new uE.i(`${EE} has no release digest, so this build refuses it`)
+       ck.NotificationProvider.showCustomPopup({
+         body: Qk => (Gk = Qk, (0, gk.jsx)(Ik, {
+           ...kk,
+           close: Qk,
+           back: mk
+         })),
+         middleScreenPopupClassName: ik,
+         onExitButton: Qk,
+         dismiss: Qk
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L647` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L354) · [Before (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L647)

```diff
-   10112: (EE, mE, XE) => {
+   10228: (kk, mk, Gk) => {
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L651-L652` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L357) · [Before (L651-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L651-L652)

```diff
-       h: () => hE,
-       i: () => HE
+       f: () => Xk
```

#### 18. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L654-L697` → after: `L359-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L359-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L359-L370) · [Before (L654-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L654-L697)

```diff
-     var uE = XE(5755);
-     const OE = 8,
-       pE = 3,
-       lE = 1,
-       UE = 2,
-       DE = 4,
-       qE = 8,
-       CE = 16,
-       IE = 32,
-       cE = 64,
-       LE = 128,
-       ME = 256,
-       eE = 512,
-       AE = 1024,
-       PE = 2048,
-       oE = 16384,
- ... (28 more removed lines; see GitHub link above)
+     Gk(10118);
+     var Qk = Gk(68),
+       hk = Gk(10236),
+       ck = Gk(1424),
+       xk = Gk(1935),
+       Hk = Gk(1913),
+       Jk = Gk(1291),
+       dk = Gk.n(Jk),
+       Zk = Gk(1807),
+       jk = Gk(10211),
+       Mk = Gk(10216),
+       nk = Gk(1322);
```

#### 19. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L700` → after: `L373-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L373-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L373-L475) · [Before (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L700)

```diff
-       return "" === EE ? [] : EE.split(" ")
+       var mk, Gk, Qk;
+       let {
+         entry: hk,
+         now: Hk,
+         onOpen: Jk
+       } = kk;
+       const {
+         t: ek,
+         selectedLanguage: Xk
+       } = (0, ck.F)(), Uk = (0, jk.L)(hk, (0, Mk.l)()), gk = (0, jk.h)(Uk), lk = (0, ck.o)(Xk.code, "homePage:profileTimeAgo"), pk = (0, jk.w)(Uk.game), qk = [null === pk ? Uk.game : ek(pk), ek("homePage:profileTimeAgo", {
+         time: (0, jk.D)(lk, Uk.endedAt, Hk)
+       }), (0, jk.e)(Uk.lengthMs)].join(" \xb7 ");
+       return (0, nk.jsxs)("button", {
+         type: "button",
+         className: dk()("MatchHistoryRow", `Result-${null!==(mk=gk.result)&&void 0!==mk?mk:"none"}`),
+         onClick: () => {
+ ... (87 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L704-L707` → after: `L479-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L479-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L479-L546) · [Before (L704-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L704-L707)

```diff
-       if (null === EE) return 0;
-       if (EE === uE.e) return ME;
-       if (EE === uE.d) return eE;
-       throw new Error(`"${EE}" is not what bloxdSky calls`)
+       let {
+         className: mk,
+         title: Gk,
+         texts: Jk,
+         source: dk,
+         onOpen: Zk,
+         onSeeMore: jk,
+         seeMoreAnalytics: Mk
+       } = kk;
+       const {
+         t: Xk
+       } = (0, ck.F)(), [Uk, lk] = (0, Qk.useState)({
+         status: "loading"
+       }), [pk, qk] = (0, Qk.useState)(0), [Ck, Rk] = (0, Qk.useState)(Date.now);
+       (0, Qk.useEffect)((() => {
+         let kk = !1;
+ ... (52 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L711-L727` → after: `L550-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L550-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L550-L625) · [Before (L711-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L711-L727)

```diff
-       const mE = {
-         variantFlags: new Uint16Array(OE),
-         hooks: new Uint8Array(OE * pE),
-         moduleCodes: Array(OE).fill(""),
-         reads: Array(2 * OE).fill("")
-       };
-       for (const XE of EE) {
-         const EE = hE(XE.key),
-           uE = (EE, mE) => null === XE.hooks.surface || XE.reads.fragment.includes(EE) ? 0 : mE;
-         mE.variantFlags[EE] = (XE.sceneDepth ? lE : 0) | (XE.movesVertices ? UE : 0) | (XE.sunShadow ? DE : 0) | (XE.airShadow ? qE : 0) | (XE.discards ? CE : 0) | uE("localPosition", IE) | uE("enchantSpeed", cE) | uE("enchantTier", LE) | zE(XE.sky) | (XE.noise ? AE : 0) | (XE.st … [truncated]
-       }
-       if (EE.some((EE => void 0 !== EE.retryModuleCode))) {
-         const XE = Array(OE).fill("");
-         for (const mE of EE) XE[hE(mE.key)] = mE.retryModuleCode ?? "";
-         mE.moduleCodes.push(...XE)
-       }
- ... (1 more removed lines; see GitHub link above)
+       let {
+         texts: mk,
+         source: Gk,
+         now: xk,
+         onOpen: Jk
+       } = kk;
+       const {
+         t: dk
+       } = (0, ck.F)(), [Zk, jk] = (0, Qk.useState)({
+         entries: [],
+         cursor: null,
+         status: "loading",
+         hidden: !1
+       }), [Mk, Xk] = (0, Qk.useState)({
+         cursor: null,
+         n: 0
+ ... (60 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L731-L734` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L629-L630) · [Before (L731-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L731-L734)

```diff
-       const {
-         hooks: mE,
-         moduleCodes: XE,
-         reads: IE
+       let {
+         count: mk
```

#### 23. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L736-L766` → after: `L632-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L632-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/186.js#L632-L639) · [Before (L736-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/186.js#L736-L766)

```diff
-       return Array.from(EE.variantFlags, ((EE, cE) => {
-         const LE = cE * pE,
-           TE = XE[OE + cE];
-         return {
-           key: HE(cE),
-           hooks: {
-             vertex: bE(mE[LE]),
-             surface: bE(mE[LE + 1]),
-             light: bE(mE[LE + 2])
-           },
-           moduleCode: XE[cE],
-           sceneDepth: 0 !== (EE & lE),
-           sunShadow: 0 !== (EE & DE),
-           airShadow: 0 !== (EE & qE),
-           movesVertices: 0 !== (EE & UE),
-           discards: 0 !== (EE & CE),
- ... (15 more removed lines; see GitHub link above)
+       return (0, nk.jsx)(nk.Fragment, {
+         children: Array.from({
+           length: mk
+         }, ((kk, mk) => (0, nk.jsx)("div", {
+           className: "MatchHistoryRow Placeholder",
+           "aria-hidden": !0
+         }, mk)))
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/187.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/187.js#L2)

```diff
- export const ids = [187, 274];
+ export const ids = [187];
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4-L81` → after: `L4-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/187.js#L4-L123) · [Before (L4-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/187.js#L4-L81)

```diff
-   38517: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       CAPPED_COUNTS_VISIT_CAP: () => pE,
-       reportCappedWasmFailure: () => DE,
-       reportUncappedWasmFailure: () => UE,
-       reportWasmCrash: () => OE,
-       reportWasmFailure: () => lE
-     });
-     var uE = XE(2433);
- 
-     function OE(EE) {
-       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
-     }
-     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
- 
-     function lE(EE, mE, XE, OE) {
- ... (62 more removed lines; see GitHub link above)
+   10247: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Hk,
+       i: () => xk
+     });
+     var Qk = Gk(1958),
+       hk = Gk(10220),
+       ck = Gk(10216);
+     const xk = {
+       save: ck.k,
+       remove: ck.h
+     };
+ 
+     function Hk(kk, mk, Gk) {
+       return {
+         getPage: (Gk, hk) => Qk.b.getMatchHistory(kk, mk, Gk, hk),
+ ... (104 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L85-L122` → after: `L127-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L127-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/187.js#L127-L225) · [Before (L85-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/187.js#L85-L122)

```diff
-       return async function(EE, mE) {
-         const XE = Object.keys(EE),
-           uE = [],
-           OE = new Map,
-           pE = new Uint32Array(XE.length);
-         for (const [lE, UE] of XE.entries()) {
-           const {
-             url: mE
-           } = EE[UE];
-           OE.has(mE) || (OE.set(mE, uE.length), uE.push(mE)), pE[lE] = OE.get(mE)
-         }
-         return {
-           sources: await mE(uE),
-           names: XE.join("\0"),
-           sourceOfName: pE
-         }
- ... (22 more removed lines; see GitHub link above)
+       return null !== mk && void 0 !== mk ? mk : kk
+     }
+ 
+     function Ck(kk, mk, Gk) {
+       var Qk;
+       const hk = null !== (Qk = Gk.saved.get(kk)) && void 0 !== Qk ? Qk : mk;
+       return null !== hk && Gk.removed.has(hk) ? null : hk
+     }
+ 
+     function Rk(kk, mk) {
+       const Gk = Ck(kk.key, kk.savedKey, mk),
+         Qk = null !== Gk;
+       return Qk === kk.saved && Gk === kk.savedKey ? kk : {
+         ...kk,
+         saved: Qk,
+         savedKey: Gk
+ ... (83 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L124-L426` → after: `L227-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L227-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/187.js#L227-L230) · [Before (L124-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/187.js#L124-L426)

```diff
-         }(EE.filter((EE => !EE.startsWith("data:"))), mE);
-         return Promise.all(EE.map((EE => {
-           var mE;
-           return (0, oE.g)(null !== (mE = XE.get(EE)) && void 0 !== mE ? mE : EE)
-         })))
-       }))
-     }
- 
-     function bE(EE, mE) {
-       const XE = AE.m.from(EE, mE ? AE.j.Optional : AE.j.Error);
-       return XE.code !== AE.j.Fetch && XE.code !== AE.j.Error && (0, ME.f)(XE.message), XE
-     }
- 
-     function HE(EE) {
-       return EE.message ? new Error(`the texture worker failed: ${EE.message}`) : new AE.m(AE.j.Load, "the texture worker failed to start")
-     }
- ... (287 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   10216: (kk, mk, Gk) => {
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L430` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/187.js#L234-L235) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/187.js#L430)

```diff
-       j: () => CE,
+       h: () => Jk,
+       k: () => Hk,
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L433-L434` → after: `L238-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L238-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/187.js#L238-L303) · [Before (L433-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/187.js#L433-L434)

```diff
-     var uE = XE(3387);
-     let OE = null;
+     var Qk = Gk(1958),
+       hk = Gk(1362),
+       ck = Gk(68),
+       xk = Gk(1544);
+     async function Hk(kk) {
+       try {
+         return await Qk.b.saveMatchHighlight(await hk.userContextManager.getCurrentUserContext(), kk)
+       } catch (mk) {
+         return console.warn("Couldn't save the match", mk), {
+           error: "failed"
+         }
+       }
+     }
+     async function Jk(kk) {
+       try {
+         return await Qk.b.removeMatchHighlight(await hk.userContextManager.getCurrentUserContext(), kk), !0
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L437-L480` → after: `L306-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L306-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/187.js#L306-L308) · [Before (L437-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/187.js#L437-L480)

```diff
-       if (null === OE) {
-         const EE = (0, uE.i)((EE => {
-           EE()
-         }));
-         OE = {
-           core: EE,
-           optional: EE
-         }
-       }
-     }
- 
-     function lE(EE) {
-       return (0, uE.i)((mE => {
-         const XE = () => {
-           mE()
-         };
- ... (28 more removed lines; see GitHub link above)
+       return function(kk) {
+         const [mk, Gk] = (0, ck.useState)((() => kk.get()));
+         return (0, ck.useEffect)((() => {
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L482-L540` → after: `L310-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L310-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/187.js#L310-L325) · [Before (L482-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/187.js#L482-L540)

```diff
-               EE()
-             },
-             pE = () => {
-               (0, uE.p)((0, uE.i)((EE => {
-                 const mE = () => {
-                   const XE = OE?.core;
-                   if (void 0 === XE) return void EE();
-                   const pE = () => {
-                     OE?.core === XE ? EE() : mE()
-                   };
-                   (0, uE.p)(XE, pE, pE)
-                 };
-                 mE()
-               })), XE, XE)
-             };
-           (0, uE.p)(mE, pE, pE)
- ... (43 more removed lines; see GitHub link above)
+             Gk((() => kk.get()))
+           };
+           return mk(), kk.subscribe(mk)
+         }), [kk]), mk
+       }(dk)
+     }
+   },
+   10236: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => hk,
+       g: () => Qk
+     });
+     const Qk = 3,
+       hk = 20
+   },
+   10118: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L6` → after: `L4-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/188.js#L4-L494) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/188.js#L4-L6)

```diff
-   43639: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => UE,
+   10190: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => hk
+     });
+     var Qk = Gk(10197);
+ 
+     function hk() {
+       return (0, Qk.f)("Leave current game and play recording?")
+     }
+   },
+   10179: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Mk,
+       e: () => ek,
+       f: () => nk,
+       i: () => Xk
+ ... (475 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L12` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L497-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/188.js#L497-L501) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/188.js#L9-L12)

```diff
-     var uE = XE(41100),
-       OE = XE(43647),
-       pE = XE(5969),
-       lE = XE(3109);
+     let Qk = "/";
+ 
+     function hk(kk) {
+       Qk = kk
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L15-L19` → after: `L504-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L504-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/188.js#L504-L528) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/188.js#L15-L19)

```diff
-       (0, lE.g)() && (0, uE.l)()
-     }
- 
-     function DE() {
-       (0, pE.g)() && (0, OE.l)()
+       return Qk
+     }
+     let xk = !1;
+     async function Hk(kk, mk) {
+       if (!xk) {
+         xk = !0;
+         try {
+           const [{
+             reloadBloxd: Qk
+           }, {
+             NotificationProvider: hk
+           }] = await Promise.all([Promise.resolve().then((() => Gk(2300))), Promise.resolve().then((() => Gk(1757)))]);
+           if (!kk || !0 === await hk.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L22` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/188.js#L531) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/188.js#L22)

```diff
-   43664: (EE, mE, XE) => {
+   10197: (kk, mk, Gk) => {
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L27-L40` → after: `L536-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L536-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/188.js#L536-L546) · [Before (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/188.js#L27-L40)

```diff
-     var uE = XE(43671),
-       OE = XE(43613),
-       pE = XE(6887),
-       lE = XE(1040),
-       UE = XE(41325),
-       DE = XE(43639);
-     async function qE(EE, mE) {
-       return await Promise.all([(0, pE.i)(void 0, !0), (0, lE.j)()]), (0, DE.c)(), (0, DE.g)(), (0, uE.o)(EE, OE.h, {
-         ...mE,
-         memoryMaximumBytes: (0, UE.o)()
-       })
-     }
-     async function CE() {
-       return await (0, pE.i)(void 0, !0), (0, uE.q)((0, UE.o)())
+     var Qk = Gk(2579),
+       hk = Gk(1757);
+     async function ck(kk) {
+       return !0 === await hk.NotificationProvider.showPromptPopup({
+         title: kk,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
+     }
+     async function xk(kk) {
+       return null === Qk.gameBridge.latest("connectedGame").websocketUrl || ck(kk)
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L43-L255` → after: `L549-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L549-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/188.js#L549-L554) · [Before (L43-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/188.js#L43-L255)

```diff
-   43630: (EE, mE, XE) => {
-     EE.exports = XE.p + "static/media/bloxd_wasm_models_bg.bdbe2a1b2a3d04c4895c.wasm"
-   },
-   43621: (EE, mE, XE) => {
-     EE.exports = XE.p + "static/media/bloxd_wasm_workers_bg.e2917e5b857dd4aa91ea.wasm"
-   },
-   43671: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => PE,
-       e: () => yE,
-       g: () => jE,
-       h: () => eE,
-       k: () => HE,
-       o: () => AE,
-       p: () => oE,
-       q: () => TE
- ... (197 more removed lines; see GitHub link above)
+   10177: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Zk,
+       f: () => xk,
+       i: () => hk,
+       k: () => Mk
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L258-L261` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/188.js#L557) · [Before (L258-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/188.js#L258-L261)

```diff
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new XE.U(XE(43621))
-       }
+       reason: "matchNotKept"
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L263-L922` → after: `L559-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L559-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/188.js#L559-L578) · [Before (L263-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/188.js#L263-L922)

```diff
-     const OE = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new XE.U(XE(43630))
-       }
-     }
-   },
-   41100: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => DE,
-       g: () => qE,
-       j: () => CE,
-       l: () => pE
-     });
-     var uE = XE(3387);
-     let OE = null;
- ... (644 more removed lines; see GitHub link above)
+ 
+     function hk(kk) {
+       return "object" === typeof kk && null !== kk && kk.reason === Qk.reason
+     }
+     const ck = "replays/m/",
+       xk = 7776e6,
+       Hk = "A-Za-z0-9_",
+       Jk = new RegExp(`^${ck.replace(/\//g,"\\/")}\\d{8}\\/[${Hk}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+ 
+     function dk(kk) {
+       return "string" === typeof kk && Jk.test(kk)
+     }
+     const Zk = /^[0-9A-Za-z_-]{1,24}$/;
+     const jk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${Jk.source})|(${jk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+ 
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L4-L7)

```diff
-   38522: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => lE,
-       c: () => pE
+   13083: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L9-L10` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L8-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L8-L32) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L9-L10)

```diff
-     var uE = XE(981),
-       OE = XE(38527);
+     var Qk = Gk(1991),
+       hk = Gk(19),
+       ck = Gk(7222),
+       xk = Gk(68),
+       Hk = Gk(1905);
+     var Jk = Gk(2579),
+       dk = Gk(1976),
+       Zk = Gk(1757),
+       jk = Gk(1424),
+       Mk = Gk(13090),
+       nk = Gk(13099),
+       ek = Gk(13102),
+       Xk = Gk(3070),
+       Uk = Gk(730),
+       gk = Gk(1362),
+       lk = Gk(1421),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L13-L47` → after: `L35-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L35-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L35-L65) · [Before (L13-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L13-L47)

```diff
-       var EE;
-       return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
-     }
- 
-     function lE(EE, mE, XE, uE, pE) {
-       const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
-       return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
-     }
-   },
-   12858: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => pE,
-       e: () => DE,
-       h: () => lE,
-       k: () => CE,
-       m: () => IE,
- ... (19 more removed lines; see GitHub link above)
+       (0, Ik.g)();
+       const kk = () => {
+           setTimeout(Ik.r, 0)
+         },
+         mk = mk => {
+           (function(kk) {
+             return !/^F\d+$/.test(kk.key) && (0, Tk.e)(kk)
+           })(mk) && kk()
+         };
+       return window.addEventListener("click", kk), window.addEventListener("keydown", mk), () => {
+         window.removeEventListener("click", kk), window.removeEventListener("keydown", mk)
+       }
+     }
+     var Sk = Gk(6425),
+       uk = Gk(6943),
+       Dk = Gk(6760),
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L50` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L68-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L68-L70) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L50)

```diff
-       return qE++, 1 === qE ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       (0, xk.useEffect)((() => {
+         Ak.c.skipPlayWait()
+       }), [])
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L54-L55` → after: `L74-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L74-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L74-L102) · [Before (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L54-L55)

```diff
-       var mE;
-       return null !== (mE = Object.keys(OE.c).find((mE => OE.c[mE] === EE))) && void 0 !== mE ? mE : null
+       let {
+         onApply: mk,
+         onSkip: Gk
+       } = kk;
+       const {
+         t: Qk
+       } = (0, jk.F)();
+       return Fk(), (0, yk.jsx)(Vk.k, {
+         icon: "download",
+         title: "customTexturePack:downloadTitle",
+         subtitle: (0, yk.jsxs)("div", {
+           className: "CustomTexturePackDownloaderSubtitleText",
+           children: [Qk("customTexturePack:downloadPrompt"), (0, yk.jsx)("div", {
+             className: "CustomTexturePackDownloaderWarningText",
+             children: Qk("customTexturePack:authorWarning")
+           }), (0, yk.jsx)("div", {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L59-L87` → after: `L106-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L106-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L106-L120) · [Before (L59-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L59-L87)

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
-   38527: (EE, mE, XE) => {
-     function uE(EE) {
-       return String(EE).replace(/\d/g, (EE => String.fromCharCode(97 + Number(EE))))
-     }
-     XE.d(mE, {
-       d: () => uE
-     })
- ... (13 more removed lines; see GitHub link above)
+       let {
+         onRetry: mk,
+         onSkip: Gk
+       } = kk;
+       return Fk(), (0, yk.jsx)(Vk.k, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: "customTexturePack:checkFailed",
+         confirm: {
+           text: "general:tryAgain",
+           onClick: mk
+         },
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: Gk
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L89-L156` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L122) · [Before (L89-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L89-L156)

```diff
-       }
-       get open() {
-         return null !== this.startMs && !this.over
-       }
-       start(EE, mE) {
-         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
-         return null === this.startMs && !this.over && (this.startMs = EE, this.step = XE, this.stepAtMs = EE, mE || this.show(EE), !0)
-       }
-       reach(EE, mE) {
-         !this.open || OE.indexOf(EE) <= OE.indexOf(this.step) || (this.step = EE, this.stepAtMs = mE, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(mE - this.visibleFromMs, 0), this.visibleFromMs = mE, this.gap.restart(mE)))
-       }
-       pageShown(EE) {
-         this.open && null === this.visibleFromMs && this.show(EE)
-       }
-       done() {
-         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
- ... (52 more removed lines; see GitHub link above)
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L158-L174` → after: `L124-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L124-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L124-L138) · [Before (L158-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L158-L174)

```diff
-   },
-   41436: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => lE,
-       d: () => qE,
-       h: () => UE,
-       i: () => pE
-     });
-     var uE = XE(939),
-       OE = XE(3431);
- 
-     function pE(EE) {
-       const mE = EE.endsWith(uE.k);
-       return {
-         text: (mE ? EE.slice(0, -uE.k.length) : EE) || null,
-         dropsCache: mE
- ... (1 more removed lines; see GitHub link above)
+     async function sk(kk, mk) {
+       let Gk = !1;
+       const Qk = Zk.NotificationProvider.showCustomPopup({
+           body: mk => kk((() => {
+             Gk = !0, mk()
+           }), mk),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }),
+         hk = () => {
+           Qk.tearDownNotification()
+         };
+       return null === mk || void 0 === mk || mk.addEventListener("abort", hk, {
+         once: !0
+       }), await Qk.getResult(), null === mk || void 0 === mk || mk.removeEventListener("abort", hk), Gk && !(null !== mk && void 0 !== mk && mk.aborted)
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L178-L180` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L141-L145) · [Before (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L178-L180)

```diff
-     function UE(EE, mE) {
-       const XE = qE(EE);
-       return null !== XE.name && "" === uE.e[XE.name].text && null !== mE ? mE : XE.reason
+     function km() {
+       return sk(((kk, mk) => (0, yk.jsx)(fk, {
+         onApply: kk,
+         onSkip: mk
+       })))
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L182` → after: `L147-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L147-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L147-L157) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L182)

```diff
-     const DE = "You were removed from the game.";
+     km.failed = (kk, mk) => {
+       return (0, Wk.f)(mk) ? Promise.resolve(!1) : sk(((kk, mk) => (0, yk.jsx)(rk, {
+         onRetry: kk,
+         onSkip: mk
+       })), Gk);
+       var Gk
+     };
+     let mm = {
+       wanted: !1
+     };
+     let Gm = null;
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L185-L207` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L160) · [Before (L185-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L185-L207)

```diff
-       var mE;
-       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const pE = null !== (mE = Object.keys(uE.e).find((mE => uE.e[mE].code === EE))) && void 0 !== mE ? mE : null;
-       if (null === pE) return {
-         code: EE,
-         name: pE,
-         reason: null !== XE && void 0 !== XE ? XE : `${lE}\nCode: ${EE}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: UE,
-         canReconnect: qE = !1
-       } = uE.e[pE], CE = EE === uE.e.outdatedVersion.code || EE === uE.e.loadRecaptchaError.code;
-       return {
- ... (7 more removed lines; see GitHub link above)
+       kk.setGamePackConfirm(km), Gm = kk
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L209-L218` → after: `L162-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L162-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L162-L171) · [Before (L209-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L209-L218)

```diff
-   },
-   41392: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => uE,
-       d: () => CE,
-       h: () => lE,
-       i: () => OE,
-       l: () => UE,
-       m: () => qE
-     });
+     var hm = Gk(1148),
+       cm = Gk(6690),
+       xm = Gk(6657),
+       Hm = Gk(2389),
+       Jm = Gk(13111),
+       dm = Gk(2349),
+       Zm = Gk(13119),
+       jm = Gk(2997),
+       Mm = Gk(13128),
+       nm = Gk(6457);
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L221-L302` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L174) · [Before (L221-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L221-L302)

```diff
-         super(...arguments), this.name = "CoreCorruption"
-       }
-     }
- 
-     function OE(EE) {
-       return EE instanceof RangeError && /call stack/i.test(EE.message) || EE instanceof Error && "InternalError" === EE.name && /recursion/i.test(EE.message)
-     }
-     const pE = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function lE(EE) {
-       var mE;
-       return EE instanceof WebAssembly.RuntimeError || EE instanceof uE || OE(EE) && pE.test(null !== (mE = EE.stack) && void 0 !== mE ? mE : "")
-     }
- 
-     function UE(EE, mE) {
-       if (lE(EE)) throw EE;
- ... (66 more removed lines; see GitHub link above)
+         super("A later join started before matchmaking ahead could")
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L312-L715` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L190) · [Before (L312-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L312-L715)

```diff
-       DE.resolve()
-     }
- 
-     function LE(EE, mE, XE, uE) {
-       if (null === EE) return {
-         errorKind: mE,
-         fingerprint: OE,
-         dedupe: `${mE}|${uE}`
-       };
-       const {
-         fingerprint: pE
-       } = EE.clientErrorKey(mE, XE, uE);
-       return {
-         errorKind: mE,
-         fingerprint: pE,
-         dedupe: pE
- ... (388 more removed lines; see GitHub link above)
+       !(0, Lm.f)("portrait_fov_v1") && (0, Rm.i)() && ((0, Lm.j)("portrait_fov_v1"), (0, Pm.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, om.flushClientAnalyticsEvents)())
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L718-L724` → after: `L194-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L194-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L194-L197) · [Before (L718-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L718-L724)

```diff
-     function nm(EE) {
-       Zm("counts", (async () => {
-         const {
-           peekVisitSessionId: mE
-         } = await Promise.resolve().then((() => XE(1246)));
-         null !== mE() && (await EE(), fm = !0)
-       }))
+     function Tm(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ok.i)();
+       const hk = (0, Ok.e)((0, Yk.b)(kk, mk), Qk);
+       return void 0 === Gk ? hk : (0, Yk.o)(hk, Gk)
```

#### 16. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L728-L730` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L201) · [Before (L728-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L728-L730)

```diff
-       Promise.all([Promise.resolve().then((() => XE(1246))), XE.e(274).then((() => XE(38517)))]).catch((EE => {
-         console.warn(`${VE} the counts' modules didn't load ahead`, EE)
-       }))
+       Jk.gameBridge.send("setLookSensitivity", (0, Cm.b)())
```

#### 17. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L734-L738` → after: `L206-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L206-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L206-L210) · [Before (L734-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L734-L738)

```diff
-       Nm.has(EE.errorKind) || (Nm.add(EE.errorKind), nm((async () => {
-         const {
-           reportClientError: mE
-         } = await Promise.resolve().then((() => XE(2433)));
-         mE(EE.errorKind, EE.error, EE.code, !0, void 0, EE.fields)
+       return Xk.b.setupDiscordLobby(kk, "classic").then((() => ({
+         next: "matchmake",
+         discordContext: kk
+       }))).catch((kk => (console.error("Failed to setup discord lobby", kk), {
+         next: "back"
```

#### 18. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L802-L835` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L215-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L215-L220) · [Before (L802-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L802-L835)

```diff
-       const mE = "object" === typeof EE && null !== EE ? EE.type : EE;
-       return "string" !== typeof mE ? "sky not named" : `sky ${JSON.stringify(Array.from(mE).slice(0,cm).join(""))}`
-     }
- 
-     function XX(EE, mE, XE, uE, OE, pE) {
-       xm += mE;
-       for (const {
-           code: CE,
-           detail: cE
-         }
-         of EE) {
-         var lE, DE, qE;
-         const EE = (0, eE.oe)(CE),
-           mE = (0, AE.v)(CE, cE),
-           LE = mE || (0, AE.o)(CE, cE),
-           ME = (0, AE.G)(CE, cE),
- ... (18 more removed lines; see GitHub link above)
+       switch (kk.next) {
+         case "joinWithContext":
+           return Dm(kk.discordContext);
+         case "discordLogin":
+           return {
+             next: "discordLogin"
```

#### 19. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L837-L864` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L222-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L222-L225) · [Before (L837-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L837-L864)

```diff
-         if ((0, AE.C)(CE, cE) && (0, IE.h)(), (0, AE.y)(CE, cE)) {
-           const EE = (0, AE.T)(CE, cE, AE.c);
-           null !== EE && (0, IE.c)(EE);
-           const mE = (0, AE.T)(CE, cE, AE.g);
-           null !== mE && (0, IE.f)(mE), rm((() => {
-             console.info(`${VE} coreError ${oE}: ${zE} (not sent: a session's underwater twins note, no failure)`, SE);
-             const EE = (0, AE.V)(CE, cE);
-             null !== EE && (0, UE.I)({
-               path: EE,
-               atMs: performance.now()
-             })
-           }))
-         } else null !== JE && (0, AE.Q)(JE) ? rm((() => {
-           console.warn(`${VE} coreError ${oE}: ${zE} (not sent: the session's render warnings of its kind went)`, SE)
-         })) : pX(CE) ? rm((() => {
-           console.warn(`${VE} coreError ${oE}: ${zE} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, SE)
- ... (12 more removed lines; see GitHub link above)
+         case "joinByName":
+           return {
+             next: "matchmake"
+           }
```

#### 20. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L877-L878` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L230-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L230-L232) · [Before (L877-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L877-L878)

```diff
-       const mE = (0, CE.f)();
-       return null !== mE && (EE.gpuFamily = mE), EE
+       if (null === kk || void 0 === kk || !kk.isError()) return !1;
+       const mk = kk.asError();
+       return mk.code === Uk.i.REQUEST_TO_MATCHMAKING && !(0, lm.b)(mk.debugResult.error)
```

#### 21. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L882-L887` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L236) · [Before (L882-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L882-L887)

```diff
-       if (EE !== eE.W.AudioUnknownSound && EE !== eE.W.PresentationClipUnplayable) return !1;
-       const {
-         gameNameWithVariation: mE,
-         lobbyName: XE
-       } = (0, lE.d)();
-       return null !== mE && (!!(0, uE.k)(mE) || EE === eE.W.AudioUnknownSound && (0, OE.g)(mE, XE))
+       return !0 === (null === kk || void 0 === kk ? void 0 : kk.isError()) && !0 === kk.asError().debugResult.serverWaitEnded
```

#### 22. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L889-L3614` → after: `L238-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L238-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L238-L248) · [Before (L889-L3614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L889-L3614)

```diff
- 
-     function lX(EE, mE) {
-       if (EE !== eE.W.RenderDeviceLost) return;
-       const XE = mE >>> eE.ab.LINKS_IN_FLIGHT_SHIFT & eE.ab.LINKS_IN_FLIGHT_MAX,
-         uE = mE >>> eE.ab.OLDEST_LINK_SHIFT & eE.ab.OLDEST_LINK_MAX;
-       return {
-         linksInFlight: String(XE),
-         oldestLinkMs: String(uE * eE.ab.OLDEST_LINK_UNIT_MS)
-       }
-     }
- 
-     function UX(EE, mE, XE) {
-       if (EE === eE.W.RenderDeviceLost) return null !== XE && void 0 !== XE ? XE : 0 !== (mE & eE.ab.RESTORE_UNHELD) ? "restoreUnheld" : void 0
-     }
- 
-     function DX(EE, mE) {
- ... (2710 more removed lines; see GitHub link above)
+     async function Ym(kk, mk, Gk, Qk) {
+       const xk = (0, Xm.G)(mk);
+       async function Hk(kk, mk, Gk, Hk) {
+         if (Hk.aborted) return null;
+         null === hk.b.get("gameEntrySource") && (0, hk.l)("directPlayUrl"), (0, zk.loadWasmPlay)().catch((() => {})), hk.b.set({
+           gameState: "findingLobby"
+         }), pk.l.Ij("loadingScreenState", "loadingPage:findingLobby");
+         const dk = await gk.userContextManager.getCurrentUserContext();
+         dk.markTrafficCodeWanted(), dk.playerHasRank("admin") || Jk.gameBridge.send("setRequestedReview", null), Jk.gameBridge.send("setRequestedGame", {
+           gameNameWithVariation: mk,
+           discordContext: kk instanceof bk.e ? kk.getSerialisableParams() : null
```

#### 23. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3616-L3672` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L250-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L250-L252) · [Before (L3616-L3672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3616-L3672)

```diff
-         if (!XE.ok) throw new UE(EE, XE.status);
-         uE = await XE.blob()
-       } finally {
-         clearTimeout(XE)
-       }
-       const OE = await createImageBitmap(uE, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none"
-       });
-       try {
-         return cE(OE)
-       } finally {
-         OE.close()
-       }
-     }
-     const IE = 8192;
- ... (41 more removed lines; see GitHub link above)
+         const Zk = Ak.c.playInputAt();
+         (0, Hm.h)(null !== Zk && void 0 !== Zk ? Zk : performance.now()), Qk.fromTap = null !== Zk, Qk.mark("phase_join_started");
+         const jk = await async function(kk, mk, Gk, Qk, hk, xk, Hk) {
```

#### 24. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3674-L3679` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L254) · [Before (L3674-L3679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3674-L3679)

```diff
-             const mE = await CE;
-             if (mE.pixels.byteLength !== mE.width * mE.height * 4) throw new Error(`decoded ${mE.pixels.byteLength} bytes for ${mE.width}x${mE.height} texels`);
-             return {
-               name: EE,
-               texture: mE
-             }
+             await (0, Im.o)(ck.reqLibsLoadedPromise, um, "Required libraries timed out")
```

#### 25. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3681-L3685` → after: `L256-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L256-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L256-L260) · [Before (L3681-L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3681-L3685)

```diff
-             return uE.push({
-               name: EE,
-               url: qE,
-               error: IE
-             }), null
+             const kk = Jk instanceof Im.i ? `Required libraries still loading after ${um/1e3} s: ${(0,ck.requiredLibsPending)().join(", ")}` : Jk.toString();
+             return qk.d.errorWithCode(kk, Uk.i.LOAD_REQUIRED_LIBS, {
+               error: Jk,
+               severity: "medium"
+             })
```

#### 26. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3687-L3732` → after: `L262-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L262-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L262-L281) · [Before (L3687-L3732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3687-L3732)

```diff
-         }))),
-         lE = OE.filter((EE => null !== EE)),
-         UE = new Uint32Array(2 * lE.length);
-       lE.forEach(((EE, mE) => {
-         let {
-           texture: XE
-         } = EE;
-         UE[2 * mE] = XE.width, UE[2 * mE + 1] = XE.height
-       }));
-       return {
-         handOver: {
-           names: lE.map((EE => {
-             let {
-               name: mE
-             } = EE;
-             return mE
- ... (30 more removed lines; see GitHub link above)
+           return pk.l.Ij("matchmakeAndPlayStepCompleted", {
+             step: Uk.i.LOAD_REQUIRED_LIBS,
+             totalSubSteps: 1
+           }), Hk.mark("phase_libs"), (0, ck.matchmakeAndPlayMaybeUnloaded)(kk, mk, Gk, Qk, hk, xk, Hk)
+         }(kk, mk, Gk, dk, Hk, xk, Qk), Mk = jk.isError() ? jk.asError() : null;
+         if (Hk.aborted) return Mk && (0, Zm.d)(jk), Jk.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), null;
+         if (null !== Mk && void 0 !== Mk && Mk.debugResult.Nm) return console.log("Join cancelled:", Mk.message), null;
+         if (Mk) return jk;
+         const {
+           gameNameWithVariation: nk,
+           lobbyName: ek
+         } = jk.getValue();
+         return Sm(), (0, gm.Z)().setGameViewShown(!0), dk.recordJoin(nk, ek), (0, Bk.f)(nk), (0, ik.Z)(), jk
+       }
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3734-L3742` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L283-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L283-L288) · [Before (L3734-L3742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3734-L3742)

```diff
-           return uE < this.landed || !1 === (null === (EE = XE.wanted) || void 0 === EE ? void 0 : EE.call(XE))
-         }), {
-           onTaken: (EE, XE) => {
-             this.landed = uE, this.current = {
-               mine: uE,
-               sources: mE,
-               load: OE,
-               II: EE,
-               failed: XE
+           let Qk = kk,
+             ck = await Hk(Qk, mk, Gk, hk);
+           for (let kk = 0; xk && kk < Xm.i; kk++) {
+             if (Em(ck)) {
+               if ("string" !== typeof Qk || !(0, Nk.t)(Qk)) break;
+               kk = Xm.i - 1, (0, Um.k)(hk)
```

#### 28. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3745-L3776` → after: `L293-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L293-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L293-L300) · [Before (L3745-L3776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3745-L3776)

```diff
-         })
-       }
-       restore(EE) {
-         var mE;
-         const XE = this.current;
-         if (null === XE) return Promise.resolve(null);
-         if ((null === (mE = this.restoring) || void 0 === mE ? void 0 : mE.mine) === XE.mine) return this.restoring.done;
-         const uE = {
-           mine: XE.mine,
-           done: this.restoreLanded(XE, EE).finally((() => {
-             this.restoring === uE && (this.restoring = null)
-           }))
-         };
-         return this.restoring = uE, uE.done
-       }
-       async restoreLanded(EE, mE) {
- ... (16 more removed lines; see GitHub link above)
+           return null !== (dk = ck) && void 0 !== dk && dk.isError() && (0, Zm.d)(ck), ck
+         } catch (Zk) {
+           if ((0, dm.reportClientError)("matchmake_failed", Zk, "unexpected"), Jk.gameBridge.send("leaveGame", {
+               reloadPath: hk.aborted ? null : "/"
+             }), hk.aborted) return null;
+           throw Zk
+         } finally {
+           ck()
```

#### 29. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3778-L3785` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L302) · [Before (L3778-L3785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3778-L3785)

```diff
-       }
-       stopped() {
-         return !0 === this.core.isStopped
-       }
-       async loadAndHandOver(EE, mE, XE, uE) {
-         let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const pE = this.core.terrainTextureNames();
+       }), (async kk => {
```

#### 30. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3787-L3796` → after: `L304-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L304-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L304-L341) · [Before (L3787-L3796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3787-L3796)

```diff
-         if (0 === pE.length) return null === (lE = OE.onTaken) || void 0 === lE || lE.call(OE, null, new Set), !0;
-         let UE, qE;
-         try {
-           UE = await EE(), qE = await LE(pE, UE, mE.decode)
-         } catch (AE) {
-           return uE() ? null : (XE({
-             name: null,
-             url: null,
-             error: AE
-           }), !1)
+         if (xk) return;
+         const Qk = (0, ik.M)();
+         null !== Qk && (await Qk, kk.aborted) || (null !== (Gk = Kk.e[mk]) && void 0 !== Gk && Gk.playAdBeforeMatchmaking ? (Ak.c.skipPlayWait(), await new Promise((kk => {
+           (0, ik.vb)((() => {
+             kk(!0)
+           }), "video_start")
+         }))) : (0, ik.vb)((() => {}), "video_start"))
+       }))
+     }
+ 
+     function Om() {
+       const {
+         t: kk
+       } = (0, jk.F)(), mk = (0, dk.useNavigatePreserveSearch)(), Gk = (0, Qk.n)(), Xk = (0, Qk.v)(), lk = (0, xk.useRef)({
+         t: kk,
+         navigate: mk
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3798-L3811` → after: `L343-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L343-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L343-L346) · [Before (L3798-L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3798-L3811)

```diff
-         if (uE() || this.stopped()) return null;
-         for (const DE of qE.failures) XE(DE);
-         const CE = OE.allOrNothingExcept;
-         if (void 0 !== CE && qE.failures.some((EE => {
-             let {
-               name: mE
-             } = EE;
-             return null === mE || !CE.has(mE)
-           })) || !0 === mE.wholeAtlas && qE.failures.some((EE => {
-             let {
-               name: mE
-             } = EE;
-             return null === mE || null !== DE(mE)
-           }))) return !1;
+       }), []), (0, xk.useEffect)((() => {
+         var kk, mk, Qk, xk;
+         const Hk = Vk.current;
+         Vk.current = !1;
```

#### 32. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3813-L3827` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L348-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L348-L355) · [Before (L3813-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3813-L3827)

```diff
-           handOver: IE
-         } = qE, cE = function(EE) {
-           return EE.textures.reduce(((EE, mE) => EE + mE.byteLength), 0)
-         }(IE) < this.keepBelow, ME = this.core.setTerrainTextures(IE.names, IE.textures, IE.sizes, cE ? void 0 : () => {
-           !async function(EE, mE) {
-             await mE;
-             for (const {
-                 buffer: uE
-               }
-               of EE) {
-               const EE = uE;
-               var XE;
-               if (!EE.detached) null === (XE = EE.transfer) || void 0 === XE || XE.call(EE, 0)
-             }
-           }(IE.textures, UE.heldUntil)
+           t: jk,
+           navigate: Ik
+         } = lk.current, vk = (0, hm.m)(Xk, Gk.search);
+         if (Xk.lobbyName && !new URLSearchParams(Gk.search).has("lobby")) return void Ik(Tm(vk.gameNameWithVariation, vk.lobbyName, vk.review), {
+           replace: !0
+         });
+         let Sk = Promise.resolve({
+           next: "matchmake"
```

#### 33. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3830-L3835` → after: `L388-L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L388-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L388-L574) · [Before (L3830-L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3830-L3835)

```diff
-           var eE;
-           const EE = new Set(qE.failures.flatMap((EE => {
-             let {
-               name: mE
-             } = EE;
-             return null === mE ? [] : [mE]
+           const kk = Promise.all([(0, zk.loadWasmPlay)(), gk.userContextManager.getCurrentUserContext()]).then((kk => {
+             let [mk, Gk] = kk;
+             if (rk.mark("phase_pack_begin"), fk()) return (0, pm.h)(), Qm(mk), mk.packForGame(sk, Gk, fk)
+           })).catch((kk => {
+             console.error("Failed to check for custom texture pack", kk)
+           })).then((() => {
+             rk.mark("phase_pack")
+           }));
+           Gm = kk;
+           const mk = km ? kk : (0, zk.loadWasmPlay)().catch((() => {})),
+             Gk = Sk;
+           Sk = mk.then((() => Gk))
+         }(0, pm.j)(Gm);
+         const dm = {
+           game: vk.gameNameWithVariation,
+           custom: km,
+ ... (171 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3837` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L576-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L576-L577) · [Before (L3837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3837)

```diff
-           null === (eE = OE.onTaken) || void 0 === eE || eE.call(OE, cE ? IE : null, EE)
+         return () => {
+           kk(), mk(), Gk()
```

#### 35. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3839-L3840` → after: `L579-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L579-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L579-L612) · [Before (L3839-L3840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3839-L3840)

```diff
-         return ME
-       }
+       }), [Yk]);
+       const rk = function(kk) {
+           const mk = (0, hk.h)(kk),
+             [Gk, Qk] = (0, xk.useState)(0),
+             [ck, Jk] = (0, xk.useState)(!1);
+           (0, Hk.h)("gameJoined", (() => {
+             (0, hk.h)(hk.b.get("gameState")) && (Qk((kk => kk + 1)), Jk(!0))
+           })), (0, xk.useEffect)((() => {
+             mk || Jk(!1)
+           }), [mk]);
+           const dk = "inGame" === kk;
+           return {
+             mounted: dk || mk && ck,
+             shown: dk,
+             key: Gk
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3843-L3846` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L615) · [Before (L3843-L3846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3843-L3846)

```diff
-   41500: (EE, mE, XE) => {
-     function uE(EE) {
-       return "fetch" === EE || "timeout" === EE || "integrity" === EE ? "download" : "browser"
-     }
+   13102: (kk, mk, Gk) => {
```

#### 37. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3848-L3855` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L617-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L617-L618) · [Before (L3848-L3855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3848-L3855)

```diff
-       d: () => OE,
-       f: () => DE,
-       j: () => CE,
-       m: () => UE,
-       n: () => lE,
-       o: () => qE,
-       p: () => uE,
-       q: () => pE
+       e: () => Uk,
+       h: () => gk
```

#### 38. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3857` → after: `L620-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L620-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L620-L632) · [Before (L3857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3857)

```diff
-     const OE = "https://discord.gg/playbloxd";
+     var Qk = Gk(730),
+       hk = Gk(906),
+       ck = Gk(757),
+       xk = Gk(1266),
+       Hk = Gk(434),
+       Jk = Gk(2579),
+       dk = Gk(3087),
+       Zk = Gk(1958),
+       jk = Gk(1757),
+       Mk = Gk(1362),
+       nk = Gk(13099),
+       ek = Gk(1976),
+       Xk = Gk(2005);
```

#### 39. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3860-L3884` → after: `L635-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L635-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L635-L665) · [Before (L3860-L3884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3860-L3884)

```diff
-       return "download" === EE ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === EE || "noContext" === EE || "graphicsLost" === EE ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${EE}Title`,
-         help: `wasmUnsupported:${EE}Help${mE?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (9 more removed lines; see GitHub link above)
+       const Gk = !0 === mk.debugResult.gameRefused,
+         ck = Gk || mk.code === Qk.i.REQUEST_TO_MATCHMAKING ? (0, nk.p)(mk.message) : null;
+       if (null !== ck) return Ck(kk, kk((0, nk.t)(ck)), kk(nk.r[ck])), !0;
+       if (Gk) return async function(kk) {
+         const {
+           gameNameWithVariation: mk,
+           lobbyName: Gk,
+           shownLobbyName: Qk
+         } = Jk.gameBridge.latest("connectedGame"), hk = "classic" === mk && (0, Hk.r)(Gk) ? Qk : await (0, dk.j)(kk, mk, Gk);
+         return "" !== hk ? kk("general:cantJoinGame", {
+           game: hk
+         }) : kk("general:cantJoinThisGame")
+       }(kk).then((Gk => {
+         Ck(kk, Gk, mk.message)
+       })), !0;
+       const {
+ ... (15 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3888-L3891` → after: `L669-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L669-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L669-L671) · [Before (L3888-L3891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3888-L3891)

```diff
-       return {
-         ...pE(EE, mE),
-         help: mE ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${EE}StillHelp`
-       }
+       !0 !== (null === mk || void 0 === mk ? void 0 : mk.takenDown) ? Ck(kk, kk("general:cantJoinThisGame"), hk.c.customGameTakenDown.text) : pk(kk, "lock", kk("studio:gameTakenDownTitle", {
+         game: mk.name
+       }), kk("studio:viewInStudio"), mk.schematicId)
```

#### 41. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3894-L3902` → after: `L674-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L674-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L674-L689) · [Before (L3894-L3902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3894-L3902)

```diff
-     function UE(EE) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${EE}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+     function lk() {
+       return (0, ck.t)(Jk.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function pk(kk, mk, Gk, Qk, hk) {
+       !0 === await jk.NotificationProvider.showPromptPopup({
+         icon: mk,
+         title: Gk,
+         confirmText: Qk,
+         cancelText: kk("general:cancel")
+       }).getResult() && (0, ek.navigatePreserveSearch)((0, Xk.p)((0, xk.e)(hk), "manage"))
+     }
+     async function qk(kk) {
+       try {
+         return await Zk.b.getGame(await Mk.userContextManager.getCurrentUserContext(), kk, !0)
+       } catch (mk) {
+         return (0, Zk.f)(mk) || console.error(`Failed to get game ${kk}`, mk), null
```

#### 42. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3907-L3917` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L720) · [Before (L3907-L3917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3907-L3917)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: mE ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: EE.code
-         },
-         discordLink: mE,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+       return "start" === mk.from ? kk : null !== mk.followEntityId && Qk.b.test(mk.followEntityId) ? `${kk}${dk}~${mk.followEntityId}` : `${kk}${dk}`
```

#### 43. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3921-L3929` → after: `L724-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L724-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L724-L743) · [Before (L3921-L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3921-L3929)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+       const kk = xk.currentUrl.getSearchParam(xk.MATCH_REPLAY_PARAM);
+       return null === kk ? null : (xk.currentUrl.removeSearchParam(xk.MATCH_REPLAY_PARAM), function(kk) {
+         const mk = kk.indexOf(dk),
+           Gk = mk < 0 ? kk : kk.slice(0, mk);
+         if (!(0, Qk.k)(Gk)) return null;
+         if (mk < 0) return {
+           key: Gk,
+           start: {
+             from: "start"
+           }
+         };
+         const hk = kk.slice(mk + dk.length);
+         return "" === hk || hk.startsWith("~") ? {
+           key: Gk,
+           start: {
+             from: "playOfTheGame",
+ ... (4 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3932-L3942` → after: `L746-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L746-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L746-L772) · [Before (L3932-L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3932-L3942)

```diff
-     function CE(EE, mE, XE) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: XE ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: EE.reason
-         },
-         discordLink: null === EE.name,
-         confirm: mE ? "general:reconnect" : EE.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+     function Mk() {
+       return xk.currentUrl.getSearchParam(xk.MATCH_REPLAY_PARAM)
+     }
+ 
+     function nk(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk();
+       if (null === mk) return kk;
+       const Gk = new URL(kk, window.location.origin);
+       return Gk.searchParams.set(xk.MATCH_REPLAY_PARAM, mk), Gk.pathname + Gk.search + Gk.hash
+     }
+     async function ek(kk) {
+       (0, Jk.k)(Jk.c.matchDownloading);
+       try {
+         return {
+           bytes: await ck.b.getMatchReplay(await Hk.userContextManager.getCurrentUserContext(), kk),
+           source: {
+ ... (11 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3946` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L776) · [Before (L3946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3946)

```diff
-   41378: (EE, mE, XE) => {
+   10170: (kk, mk, Gk) => {
```

#### 46. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3948-L3949` → after: `L778-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L778-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/189.js#L778-L781) · [Before (L3948-L3949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/189.js#L3948-L3949)

```diff
-       d: () => DE,
-       e: () => qE
+       c: () => xk,
+       g: () => dk,
+       k: () => Zk,
+       n: () => Jk
```
