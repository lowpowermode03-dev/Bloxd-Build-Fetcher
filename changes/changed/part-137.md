# Changed — Bundle Modifications Report (Part 137 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `137 / 210` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 136](part-136.md) · [Part 138 →](part-138.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L40-L54` → after: `L149-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L149-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L149-L152) · [Before (L40-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L40-L54)

```diff
-       var xm, Qm;
-       let {
-         popup: am,
-         placement: Km,
-         closePopup: bm
-       } = mm;
-       const {
-         t: Tm
-       } = (0, Fm.A)(), {
-         userContext: rm
-       } = (0, Pm.d)(), dm = (0, Am.f)(), sm = rm.getPlayerRanks().includes(nm.g.rank), fm = (0, Om.useRef)(sm), [Um, Nm] = (0, Om.useState)(ym.subscriptionsSold), wm = dm && (0, ym.subscriptionsSold)() && Um, Im = null !== (xm = am.noteKey) && void 0 !== xm ? xm : dm ? function(m … [truncated]
-         return "homes" !== mm.benefit ? null : "rankBenefit:homeLockedTitle" === mm.titleKey ? "rankBenefit:homeLockedHint" : mm.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(am) : null, Em = dm && (0, gm.d)(nm.g.id, Date.now()), Bm = (0, Jm.j)(Em && wm), pm = (0, Jm.f)(dm), lm = function(mm, xm) {
-         return null === xm ? `rankBenefitPopup:${mm}` : `rankBenefitPopup:${mm}:${xm}`
-       }(am.benefit, Km), Mm = dm ? wm || !Em ? "cancel" : "content" : "confirm";
+       const pU = sp.get(UU);
+       if (void 0 === pU) throw new Error(`Invalid sound name ${UU} (not in any sound group)`);
+       return pU
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L56-L70` → after: `L154-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L154-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L154-L190) · [Before (L56-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L56-L70)

```diff
-       function im() {
-         const mm = Ym.i.id;
-         (0, Sm.d)(bm, {
-           productId: mm,
-           logIn: (mm, xm) => {
-             (0, km.v)(am.benefit, lm), (0, em.e)(mm, xm)
-           },
-           source: lm,
-           doneValue: "self:superRank",
-           pointerKey: "rankBenefitBuy",
-           failedPointerKey: "rankBenefitBuyFailed",
-           onRefused: xm => {
-             xm === cm.h.rankTierNotSold && (0, om.e)(mm)
-           }
-         })
+     function vp(UU) {
+       return Dp(UU).group
+     }
+ 
+     function Ap(UU) {
+       return Dp(UU).file
+     }
+ 
+     function np(UU) {
+       return sp.has(UU)
+     }
+ 
+     function Mp(UU) {
+       if (!(UU in Hp)) throw new Error(`Invalid sound group ${UU}`);
+       return Object.keys(Hp[UU].sounds)
+     }
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L72-L154` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L192) · [Before (L72-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L72-L154)

```diff
-       return (0, Om.useEffect)((() => {
-         sm && !fm.current && bm(), fm.current = sm
-       }), [sm, bm]), (0, Gm.jsxs)(Vm.j, {
-         className: "RankBenefitPopup",
-         title: am.titleKey,
-         subtitle: dm ? am.textKey : null !== (Qm = am.textKeyNoPurchase) && void 0 !== Qm ? Qm : am.textKey,
-         textOpts: {
-           title: am.params,
-           subtitle: am.params
-         },
-         confirm: dm ? void 0 : {
-           text: "general:ok",
-           onClick: bm
-         },
-         padStartsOn: Mm,
-         cancel: dm ? {
- ... (67 more removed lines; see GitHub link above)
+       return aU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L158-L205` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L196) · [Before (L158-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L158-L205)

```diff
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const Qm = function(mm, xm, Qm) {
-         return null !== xm || mm.onlyWhereSold && !Qm() ? void 0 !== mm.limitLine && xm !== mm.benefit ? {
-           kind: "line",
-           line: mm.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
-         }
-       }(mm, fm, Am.b);
-       if ("open" !== Qm.kind) return void("line" === Qm.kind && function(mm) {
-         var xm;
-         dm.b.addMessage({
-           content: [mm]
-         });
- ... (32 more removed lines; see GitHub link above)
+       return bp.get(UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L208-L218` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L199-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L199-L209) · [Before (L208-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L208-L218)

```diff
-   14155: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Km
-     });
-     var am = Qm(1969),
-       Xm = Qm(1582),
-       Om = Qm(1805),
-       nm = Qm(5522),
-       gm = Qm(5597),
-       Ym = Qm(5803);
-     let cm = !1;
+   14382: (UU, pU, aU) => {
+     function EU(UU) {
+       return UU >= 0 && UU <= 1
+     }
+ 
+     function cU(UU, pU, aU) {
+       if (UU.volume(pU, aU), !EU(pU)) return;
+       if (!("loaded" !== UU.state() || UU._playLock)) return;
+       const cU = UU._soundById(aU);
+       cU && (cU._volume = pU)
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L221-L248` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L212-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L212-L213) · [Before (L221-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L221-L248)

```diff
-       cm ? mm() : ((0, Xm.D)(xm.pointerKey), mm(), async function(mm) {
-         let {
-           productId: xm,
-           logIn: Qm,
-           source: Km,
-           doneValue: ym,
-           pointerKey: em,
-           failedPointerKey: Fm,
-           onRefused: bm
-         } = mm;
-         cm = !0;
-         try {
-           const mm = await (0, gm.l)(xm, null, Qm, Km);
-           if (!mm) return;
-           const Xm = await nm.premiumCurrencyWalletStore.purchase(xm, null, mm, Km);
-           if (null !== Xm) return null === bm || void 0 === bm || bm(Xm), void Om.NotificationProvider.showAlertPopup({
- ... (12 more removed lines; see GitHub link above)
+       const aU = UU._inactiveSound();
+       return EU(pU) && (aU._volume = pU), UU.play(aU._id), cU(UU, pU, aU._id), aU._id
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L254-L255` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L217-L218) · [Before (L254-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L254-L255)

```diff
-       d: () => nm,
-       g: () => am
+       c: () => cU,
+       f: () => sU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L257-L261` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L220) · [Before (L257-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L257-L261)

```diff
-     const am = "Plugin|RankBenefits|Popup",
-       Xm = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       Om = 32,
-       nm = 4e3,
-       gm = 200;
+     const dU = ["end", "stop", "playerror"];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L264-L304` → after: `L223-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L223-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/268.js#L223-L234) · [Before (L264-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/268.js#L264-L304)

```diff
-       if ("object" !== typeof mm || null === mm) return null;
-       const {
-         benefit: xm,
-         titleKey: Qm,
-         textKey: am,
-         params: nm,
-         lapsed: Ym,
-         textKeyNoPurchase: cm,
-         details: Km,
-         noteKey: ym,
-         onlyWhereSold: em,
-         limitLine: Fm
-       } = mm;
-       if (bm = xm, !Xm.includes(bm) || "string" !== typeof Qm || "string" !== typeof am || "boolean" !== typeof Ym) return null;
-       var bm;
-       const Vm = {};
- ... (25 more removed lines; see GitHub link above)
+       return "loaded" === UU.state() && !UU.playing() && !UU._playLock
+     }
+ 
+     function sU(UU, pU) {
+       const aU = () => {
+         if (HU(UU)) {
+           for (const pU of dU) UU.off(pU, aU);
+           UU.unload(), null === pU || void 0 === pU || pU()
+         }
+       };
+       for (const EU of dU) UU.on(EU, aU);
+       aU()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [269, 270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   14153: (mm, xm, Qm) => {
+   14424: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L8)

```diff
-     var am = Qm(1349),
+     var EU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L10-L25` → after: `L10-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L10-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L10-L31) · [Before (L10-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L10-L25)

```diff
-       Om = Qm(54),
-       nm = Qm(414),
-       gm = Qm(2062),
-       Ym = Qm(4953),
-       cm = Qm(5591),
-       Km = Qm(1969),
-       ym = Qm(2798),
-       em = Qm(5811),
-       Fm = Qm(1469),
-       bm = Qm(1805),
-       Vm = Qm(1807),
-       Dm = Qm(4998),
-       um = Qm(1934),
-       Pm = Qm(1394),
-       tm = Qm(6151),
-       Jm = Qm(6077),
+       XU = aU(76),
+       dU = aU(419),
+       HU = aU(2132),
+       sU = aU(4990),
+       hU = aU(5641),
+       DU = aU(2038),
+       vU = aU(2865),
+       AU = aU(5869),
+       nU = aU(1609),
+       MU = aU(1897),
+       KU = aU(1901),
+       VU = aU(5038),
+       bU = aU(2018),
+       CU = aU(1482),
+       rU = aU(6227),
+       TU = aU(6125),
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L27-L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L33) · [Before (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L27-L33)

```diff
-       Zm = Qm(2895),
-       km = Qm(4841),
-       om = Qm(5799),
-       Sm = Qm(14155),
-       Tm = Qm(14159),
-       rm = Qm(2724),
-       dm = Qm(3898);
+       IU = aU(3921);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L35` → after: `L35-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L35-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L35-L72) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L35)

```diff
-     var Gm = Qm(1375);
+ 
+     function xU(UU, pU, aU) {
+       return null !== pU || UU.onlyWhereSold && !aU() ? void 0 !== UU.limitLine && pU !== UU.benefit ? {
+         kind: "line",
+         line: UU.limitLine
+       } : {
+         kind: "drop"
+       } : {
+         kind: "open"
+       }
+     }
+ 
+     function zU(UU) {
+       var pU;
+       IU.b.addMessage({
+         content: [UU]
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L48` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L89) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L48)

```diff
-       } = (0, Fm.A)(), {
+       } = (0, nU.J)(), {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L50-L54` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L91) · [Before (L50-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L50-L54)

```diff
-       } = (0, Pm.d)(), dm = (0, Am.f)(), sm = rm.getPlayerRanks().includes(nm.g.rank), fm = (0, Om.useRef)(sm), [Um, Nm] = (0, Om.useState)(ym.subscriptionsSold), wm = dm && (0, ym.subscriptionsSold)() && Um, Im = null !== (xm = am.noteKey) && void 0 !== xm ? xm : dm ? function(m … [truncated]
-         return "homes" !== mm.benefit ? null : "rankBenefit:homeLockedTitle" === mm.titleKey ? "rankBenefit:homeLockedHint" : mm.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(am) : null, Em = dm && (0, gm.d)(nm.g.id, Date.now()), Bm = (0, Jm.j)(Em && wm), pm = (0, Jm.f)(dm), lm = function(mm, xm) {
-         return null === xm ? `rankBenefitPopup:${mm}` : `rankBenefitPopup:${mm}:${xm}`
-       }(am.benefit, Km), Mm = dm ? wm || !Em ? "cancel" : "content" : "confirm";
+       } = (0, CU.d)(), IU = (0, fU.f)(), ZU = PU.getPlayerRanks().includes(dU.e.rank), xU = (0, XU.useRef)(ZU), [zU, YU] = (0, XU.useState)(vU.subscriptionsSold), GU = IU && (0, vU.subscriptionsSold)() && zU, SU = null !== (pU = EU.noteKey) && void 0 !== pU ? pU : IU ? LU(EU) : n … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L57-L58` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L94-L95) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L57-L58)

```diff
-         const mm = Ym.i.id;
-         (0, Sm.d)(bm, {
+         const UU = sU.k.id;
+         (0, RU.e)(MU, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L61` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L98) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L61)

```diff
-             (0, km.v)(am.benefit, lm), (0, em.e)(mm, xm)
+             (0, qU.o)(EU.benefit, QU), (0, AU.g)(UU, pU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L68` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L105) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L68)

```diff
-             xm === cm.h.rankTierNotSold && (0, om.e)(mm)
+             pU === hU.h.rankTierNotSold && (0, lU.b)(UU)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L74` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L111) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L74)

```diff
-       }), [sm, bm]), (0, Gm.jsxs)(Vm.j, {
+       }), [ZU, MU]), (0, uU.jsxs)(KU.i, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L77` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L114) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L77)

```diff
-         subtitle: dm ? am.textKey : null !== (Qm = am.textKeyNoPurchase) && void 0 !== Qm ? Qm : am.textKey,
+         subtitle: IU ? EU.textKey : null !== (aU = EU.textKeyNoPurchase) && void 0 !== aU ? aU : EU.textKey,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L95` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L132) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L95)

```diff
-             bm(), (0, km.v)(am.benefit, lm)
+             MU(), (0, qU.o)(EU.benefit, QU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L99` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L136) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L99)

```diff
-         children: [(0, Gm.jsx)(Zm.c, {
+         children: [(0, uU.jsx)(WU.e, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L113` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L150) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L113)

```diff
-           children: [(0, Gm.jsx)(tm.b, {
+           children: [(0, uU.jsx)(rU.e, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L122-L124` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L159-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L159-L162) · [Before (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L122-L124)

```diff
-             children: (0, Gm.jsx)(Jm.b, {
-               days: Ym.i.product.days,
-               price: Ym.i.price,
+             children: (0, uU.jsx)(TU.c, {
+               days: sU.k.product.days,
+               price: sU.k.price,
+               inPopup: !0,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L129` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L167) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L129)

```diff
-             children: (0, Gm.jsxs)(um.g, {
+             children: (0, uU.jsxs)(bU.e, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L143` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L181) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L143)

```diff
-                   days: Ym.i.product.days
+                   days: sU.k.product.days
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L148` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L186) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L148)

```diff
-                   amount: Ym.i.price
+                   amount: sU.k.price
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L159-L189` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L197-L198) · [Before (L159-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L159-L189)

```diff
-       const Qm = function(mm, xm, Qm) {
-         return null !== xm || mm.onlyWhereSold && !Qm() ? void 0 !== mm.limitLine && xm !== mm.benefit ? {
-           kind: "line",
-           line: mm.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
-         }
-       }(mm, fm, Am.b);
-       if ("open" !== Qm.kind) return void("line" === Qm.kind && function(mm) {
-         var xm;
-         dm.b.addMessage({
-           content: [mm]
-         });
-         const Qm = null !== (xm = rm.d.get("middleTextLower")) && void 0 !== xm ? xm : "";
- ... (15 more removed lines; see GitHub link above)
+       const aU = xU(UU, YU, fU.e);
+       if ("open" !== aU.kind) return void("line" === aU.kind && zU(aU.line));
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L208` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L217) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L208)

```diff
-   14155: (mm, xm, Qm) => {
+   14433: (UU, pU, aU) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L210` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L219) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L210)

```diff
-       d: () => Km
+       e: () => vU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L212-L217` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L221-L226) · [Before (L212-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L212-L217)

```diff
-     var am = Qm(1969),
-       Xm = Qm(1582),
-       Om = Qm(1805),
-       nm = Qm(5522),
-       gm = Qm(5597),
-       Ym = Qm(5803);
+     var EU = aU(2038),
+       cU = aU(1705),
+       XU = aU(1897),
+       dU = aU(5559),
+       HU = aU(5647),
+       sU = aU(5863);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L221-L248` → after: `L258-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L258-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/269.js#L258-L314) · [Before (L221-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/269.js#L221-L248)

```diff
-       cm ? mm() : ((0, Xm.D)(xm.pointerKey), mm(), async function(mm) {
-         let {
-           productId: xm,
-           logIn: Qm,
-           source: Km,
-           doneValue: ym,
-           pointerKey: em,
-           failedPointerKey: Fm,
-           onRefused: bm
-         } = mm;
-         cm = !0;
-         try {
-           const mm = await (0, gm.l)(xm, null, Qm, Km);
-           if (!mm) return;
-           const Xm = await nm.premiumCurrencyWalletStore.purchase(xm, null, mm, Km);
-           if (null !== Xm) return null === bm || void 0 === bm || bm(Xm), void Om.NotificationProvider.showAlertPopup({
- ... (12 more removed lines; see GitHub link above)
+       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
+     }
+   },
+   14436: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => sU,
+       f: () => dU,
+       j: () => EU
+     });
+     const EU = "Plugin|RankBenefits|Popup",
+       cU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       XU = 32,
+       dU = 4e3,
+       HU = 200;
+ 
+     function sU(UU) {
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L4)

```diff
-   66542: (mm, xm, Qm) => {
+   14424: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L6-L7)

```diff
-       closeLobbyPromoPopup: () => Sm,
-       openLobbyPromoPopup: () => om
+       openRankBenefitPopup: () => SU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L8) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L9)

```diff
-     var am = Qm(1349),
+     var EU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L11-L27` → after: `L10-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L10-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L10-L33) · [Before (L11-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L11-L27)

```diff
-       Om = Qm(2052),
-       nm = Qm(4953),
-       gm = Qm(4121),
-       Ym = Qm(1969),
-       cm = Qm(5811),
-       Km = Qm(1469),
-       ym = Qm(1805),
-       em = Qm(1835),
-       Fm = Qm(4998),
-       bm = Qm(1934),
-       Vm = Qm(1394),
-       Dm = Qm(5851),
-       um = Qm(4073),
-       Pm = Qm(14155),
-       tm = Qm(4068),
-       Jm = Qm(5842),
- ... (1 more removed lines; see GitHub link above)
+       XU = aU(76),
+       dU = aU(419),
+       HU = aU(2132),
+       sU = aU(4990),
+       hU = aU(5641),
+       DU = aU(2038),
+       vU = aU(2865),
+       AU = aU(5869),
+       nU = aU(1609),
+       MU = aU(1897),
+       KU = aU(1901),
+       VU = aU(5038),
+       bU = aU(2018),
+       CU = aU(1482),
+       rU = aU(6227),
+       TU = aU(6125),
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L33-L34` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L83-L85) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L33-L34)

```diff
-         pack: am,
-         close: ym
+         popup: EU,
+         placement: DU,
+         closePopup: MU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L38` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L89) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L38)

```diff
-       } = (0, Km.A)(), {
+       } = (0, nU.J)(), {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L40-L44` → after: `L91-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L91-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L91-L120) · [Before (L40-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L40-L44)

```diff
-       } = (0, Vm.d)(), om = Om.e[am], Sm = null !== (xm = null === (Qm = (0, nm.g)((0, nm.d)(am))) || void 0 === Qm ? void 0 : Qm.price) && void 0 !== xm ? xm : null, Tm = (0, gm.r)(am, km.getOwnedCosmeticPacks()), rm = (0, um.i)(am);
-       return (0, Am.jsxs)("div", {
-         className: Xm()("LobbyPromo", `LobbyPromo-${om.tier}`),
-         children: [(0, Am.jsx)(bm.h, {
-           className: "LobbyPromoExit",
+       } = (0, CU.d)(), IU = (0, fU.f)(), ZU = PU.getPlayerRanks().includes(dU.e.rank), xU = (0, XU.useRef)(ZU), [zU, YU] = (0, XU.useState)(vU.subscriptionsSold), GU = IU && (0, vU.subscriptionsSold)() && zU, SU = null !== (pU = EU.noteKey) && void 0 !== pU ? pU : IU ? LU(EU) : n … [truncated]
+ 
+       function JU() {
+         const UU = sU.k.id;
+         (0, RU.e)(MU, {
+           productId: UU,
+           logIn: (UU, pU) => {
+             (0, qU.o)(EU.benefit, QU), (0, AU.g)(UU, pU)
+           },
+           source: QU,
+           doneValue: "self:superRank",
+           pointerKey: "rankBenefitBuy",
+           failedPointerKey: "rankBenefitBuyFailed",
+           onRefused: pU => {
+             pU === hU.h.rankTierNotSold && (0, lU.b)(UU)
+           }
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L46-L76` → after: `L122-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L122-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L122-L171) · [Before (L46-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L46-L76)

```diff
-         }), (0, Am.jsxs)("div", {
-           className: "LobbyPromoArt",
-           children: [(0, Am.jsx)("div", {
-             className: "LobbyPromoGlow"
-           }), rm && (0, Am.jsx)("img", {
-             className: "LobbyPromoFigure",
-             src: rm,
-             alt: om.displayName,
-             draggable: !1
-           })]
-         }), (0, Am.jsxs)("div", {
-           className: "LobbyPromoInfo",
-           children: [(0, Am.jsx)(Jm.c, {
-             tier: om.tier,
-             className: "LobbyPromoTier"
-           }), (0, Am.jsx)("h2", {
- ... (15 more removed lines; see GitHub link above)
+         },
+         padStartsOn: tU,
+         cancel: IU ? {
+           text: "rankBenefit:notNow",
+           onClick: MU
+         } : void 0,
+         footer: IU && (0, uU.jsx)("button", {
+           type: "button",
+           className: "RankBenefitPopupAllBenefits",
+           onClick: () => {
+             MU(), (0, qU.o)(EU.benefit, QU)
+           },
+           children: FU("rankBenefit:seeAllBenefits")
+         }),
+         children: [(0, uU.jsx)(WU.e, {
+           className: "RankBenefitPopupLogo"
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L78-L95` → after: `L173-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L173-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L173-L181) · [Before (L78-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L78-L95)

```diff
-               onClick: function() {
-                 (0, Ym.reportAnalyticsClick)({
-                   id: "lobby_promo.buy",
-                   value: am
-                 }), (0, Pm.d)(ym, {
-                   productId: (0, nm.d)(am),
-                   logIn: (mm, xm) => {
-                     (0, tm.t)({
-                       mode: "self",
-                       source: "lobbyPromo",
-                       openItem: am,
-                       highlight: am
-                     }), (0, cm.e)(mm, xm)
-                   },
-                   source: "lobbyPromo",
-                   doneValue: `self:${am}`,
- ... (2 more removed lines; see GitHub link above)
+               analyticsClick: {
+                 id: "store.buy",
+                 value: "superRank"
+               },
+               onClick: JU,
+               children: [(0, uU.jsx)("span", {
+                 className: "StoreCtaLabel",
+                 children: FU("store:buyDays", {
+                   days: sU.k.product.days
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L97-L102` → after: `L183-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L183-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L183-L187) · [Before (L97-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L97-L102)

```diff
-               },
-               children: [(0, Am.jsxs)("span", {
-                 className: "LobbyPromoBuyLabel",
-                 children: [Zm("general:buy"), " \xb7"]
-               }), (0, Am.jsx)(Fm.j, {
-                 amount: Sm
+               }), (0, uU.jsxs)("span", {
+                 className: "StoreCtaPrice",
+                 children: ["\xb7", (0, uU.jsx)(VU.j, {
+                   amount: sU.k.price
+                 })]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L111-L114` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L196-L201) · [Before (L111-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L111-L114)

```diff
-       if (null !== Zm) return;
-       (0, Ym.reportAnalyticsClick)({
-         id: "lobby_promo.shown",
-         value: mm
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const aU = xU(UU, YU, fU.e);
+       if ("open" !== aU.kind) return void("line" === aU.kind && zU(aU.line));
+       YU = UU.benefit, (0, DU.reportAnalyticsClick)({
+         id: "rank_benefit.shown",
+         value: UU.benefit
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L116` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L203) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L116)

```diff
-       const xm = ym.NotificationProvider.showCustomPopup({
+       MU.NotificationProvider.showCustomPopup({
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L118-L119` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L205-L207) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L118-L119)

```diff
-           pack: mm,
-           close: xm
+           popup: UU,
+           placement: pU,
+           closePopup: aU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L121` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L209) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L121)

```diff
-         middleScreenPopupClassName: "LobbyPromoPanel",
+         middleScreenPopupClassName: "RankBenefitPopupPanel",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L123-L126` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L211-L213) · [Before (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L123-L126)

```diff
-         unlockPointerKey: "lobbyPromo"
-       });
-       Zm = xm, xm.getResult().finally((() => {
-         Zm === xm && (Zm = null)
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         YU = null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L135` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L217) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L135)

```diff
-   14155: (mm, xm, Qm) => {
+   14433: (UU, pU, aU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L137` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L219) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L137)

```diff
-       d: () => Km
+       e: () => vU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L139-L144` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L221-L226) · [Before (L139-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L139-L144)

```diff
-     var am = Qm(1969),
-       Xm = Qm(1582),
-       Om = Qm(1805),
-       nm = Qm(5522),
-       gm = Qm(5597),
-       Ym = Qm(5803);
+     var EU = aU(2038),
+       cU = aU(1705),
+       XU = aU(1897),
+       dU = aU(5559),
+       HU = aU(5647),
+       sU = aU(5863);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L148-L175` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/270.js#L258) · [Before (L148-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/270.js#L148-L175)

```diff
-       cm ? mm() : ((0, Xm.D)(xm.pointerKey), mm(), async function(mm) {
-         let {
-           productId: xm,
-           logIn: Qm,
-           source: Km,
-           doneValue: ym,
-           pointerKey: em,
-           failedPointerKey: Fm,
-           onRefused: bm
-         } = mm;
-         cm = !0;
-         try {
-           const mm = await (0, gm.l)(xm, null, Qm, Km);
-           if (!mm) return;
-           const Xm = await nm.premiumCurrencyWalletStore.purchase(xm, null, mm, Km);
-           if (null !== Xm) return null === bm || void 0 === bm || bm(Xm), void Om.NotificationProvider.showAlertPopup({
- ... (12 more removed lines; see GitHub link above)
+       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L7) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L13)

```diff
-   42728: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Ym,
-       d: () => Vm,
-       g: () => Km,
-       i: () => gm,
-       m: () => ym,
-       n: () => bm,
-       p: () => nm,
-       t: () => Fm
+   67444: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       closeLobbyPromoPopup: () => RU,
+       openLobbyPromoPopup: () => lU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L15-L17` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/271.js#L9-L28) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/271.js#L15-L17)

```diff
-     var am = Qm(1557);
-     let Xm = !1;
-     const Om = new Set;
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(2116),
+       dU = aU(4990),
+       HU = aU(4186),
+       sU = aU(2038),
+       hU = aU(5869),
+       DU = aU(1609),
+       vU = aU(1897),
+       AU = aU(1932),
+       nU = aU(5038),
+       MU = aU(2018),
+       KU = aU(1482),
+       VU = aU(5908),
+       bU = aU(4129),
+       CU = aU(14433),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L20-L22` → after: `L31-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L31-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/271.js#L31-L171) · [Before (L20-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/271.js#L20-L22)

```diff
-       if (mm !== Xm) {
-         Xm = mm;
-         for (const mm of Om) mm()
+       var pU, aU;
+       let {
+         pack: EU,
+         close: vU
+       } = UU;
+       const {
+         t: WU
+       } = (0, DU.J)(), {
+         userContext: qU
+       } = (0, KU.d)(), lU = XU.b[EU], RU = null !== (pU = null === (aU = (0, dU.g)((0, dU.b)(EU))) || void 0 === aU ? void 0 : aU.price) && void 0 !== pU ? pU : null, FU = (0, HU.x)(EU, qU.getOwnedCosmeticPacks()), PU = (0, bU.j)(EU);
+       return (0, fU.jsxs)("div", {
+         className: cU()("LobbyPromo", `LobbyPromo-${lU.tier}`),
+         children: [(0, fU.jsx)(MU.f, {
+           className: "LobbyPromoExit",
+           onClick: vU
+         }), (0, fU.jsxs)("div", {
+ ... (125 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L26-L29` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/271.js#L175-L176) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/271.js#L26-L29)

```diff
-     function gm(mm) {
-       return Om.add(mm), () => {
-         Om.delete(mm)
-       }
+     function vU(UU, pU) {
+       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   42701: (mm, xm, Qm) => {
+   43280: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L6737` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L7) · [Before (L6-L6737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L6737)

```diff
-       d: () => dm
-     });
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm),
-       nm = Qm(3944),
-       gm = Qm(23),
-       Ym = Qm(3284),
-       cm = Qm(3364),
-       Km = Qm(2759),
-       ym = Qm(16),
-       em = Qm(2653),
-       Fm = Qm(42703),
-       bm = Qm(3400),
-       Vm = Qm(3947),
-       Dm = Qm(3836),
- ... (6716 more removed lines; see GitHub link above)
+       e: () => cU,
+       g: () => XU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6739-L6741` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L9) · [Before (L6739-L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6739-L6741)

```diff
-     var am = Qm(54),
-       Xm = Qm(5067),
-       Om = Qm(42713);
+     let EU = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6743-L6767` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L11-L12) · [Before (L6743-L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6743-L6767)

```diff
-     function nm() {
-       const mm = (0, Xm.j)("lobbyManage"),
-         [xm, Qm] = (0, am.useReducer)((mm => mm + 1), 0),
-         [nm] = (0, am.useState)((() => new Om.e(Qm)));
-       return (0, am.useEffect)((() => {
-         const mm = nm.nextDeadline();
-         if (null === mm) return;
-         const xm = setTimeout((() => {
-           nm.expire(Date.now()), Qm()
-         }), Math.max(0, mm - Date.now()));
-         return () => {
-           clearTimeout(xm)
-         }
-       })), (0, am.useMemo)((() => null === mm ? null : {
-         state: mm,
-         send: (mm, xm, am) => {
- ... (9 more removed lines; see GitHub link above)
+     function cU(UU) {
+       EU.push(UU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6771-L6781` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L16-L19) · [Before (L6771-L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6771-L6781)

```diff
-       const [mm, xm] = (0, am.useState)(new Map);
-       return {
-         get: xm => mm.get(xm),
-         hold: (0, am.useCallback)(((mm, Qm, am) => {
-           xm((xm => new Map(xm).set(mm, Qm))), am.then((() => {
-             xm((xm => {
-               const Qm = new Map(xm);
-               return Qm.delete(mm), Qm
-             }))
-           }))
-         }), [])
+       for (let pU = 0; pU < EU.length; pU++) try {
+         EU[pU]()
+       } catch (UU) {
+         console.error("Error in a game reset callback:", UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6785` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L24) · [Before (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6785)

```diff
-   39372: (mm, xm, Qm) => {
+   43503: (UU, pU, aU) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6790-L6798` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L31-L34) · [Before (L6790-L6798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6790-L6798)

```diff
-     var am = Qm(54),
-       Xm = Qm(1805),
-       Om = Qm(1469),
-       nm = Qm(1949),
-       gm = Qm(7145),
-       Ym = Qm(8655),
-       cm = Qm(1523),
-       Km = Qm(1577),
-       ym = Qm(1375);
+     var EU = aU(43507),
+       cU = aU(43509);
+     const XU = "Plugin|SeasonPass|RewardsCredited",
+       dU = 40;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6801-L6835` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L37-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L37-L58) · [Before (L6801-L6835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6801-L6835)

```diff
-       let {
-         loading: xm,
-         schematics: Qm,
-         onSchematicPicked: am,
-         selectedSchematicIdList: Xm = [],
-         disableAutoExport: Ym
-       } = mm;
-       const {
-         t: cm
-       } = (0, Om.A)();
-       return (0, ym.jsxs)("div", {
-         className: "SchematicList",
-         children: [xm && (0, ym.jsx)(nm.c, {}), !xm && 0 === Qm.length && (0, ym.jsx)("div", {
-           className: "NoSchematicsText",
-           children: cm("worldBuilder:noSavedSchematic")
-         }), !xm && Qm.map((mm => (0, ym.jsx)(gm.f, {
- ... (19 more removed lines; see GitHub link above)
+       if (!Array.isArray(UU)) return null;
+       const pU = UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.amount))).slice(0, dU).map((UU => {
+         let {
+           name: pU,
+           amount: aU
+         } = UU;
+         return {
+           name: pU,
+           amount: aU
+         }
+       }));
+       return pU.length > 0 ? pU : null
+     }
+     const sU = "Plugin|CreatorPurchases";
+     var hU = aU(14436),
+       DU = aU(43518),
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6838-L6881` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L61) · [Before (L6838-L6881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6838-L6881)

```diff
-       let {
-         ownedSchematics: xm,
-         currentWorldSchematicId: Qm,
-         onClose: Xm
-       } = mm;
-       const {
-         t: nm
-       } = (0, Om.A)(), [gm, Fm] = (0, am.useState)(null);
-       return (0, ym.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === gm && (0, ym.jsxs)(ym.Fragment, {
-           children: [(0, ym.jsx)(Km.c, {
-             role: "heading",
-             "aria-level": 1,
-             children: nm("worldBuilder:schematicList")
-           }), (0, ym.jsxs)("div", {
- ... (28 more removed lines; see GitHub link above)
+       VU = UU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6884-L6899` → after: `L64-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L64-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L64-L154) · [Before (L6884-L6899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6884-L6899)

```diff
-     function bm(mm) {
-       let {
-         ownedSchematics: xm,
-         currentWorldSchematicId: Qm,
-         onClose: am
-       } = mm;
-       Xm.NotificationProvider.showCustomPopup({
-         body: mm => (0, ym.jsx)(Fm, {
-           ownedSchematics: xm,
-           currentWorldSchematicId: Qm,
-           onClose: mm
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: am,
-         unlockPointerKey: "schematicListPopup"
-       })
+     function CU() {
+       const UU = VU;
+       return VU = null, UU
+     }
+ 
+     function rU(UU) {
+       return "refetchCode" === UU || UU === EU.g || UU === EU.e || "devDownloadJson" === UU || UU.startsWith("Plugin")
+     }
+ 
+     function TU(UU, pU) {
+       if ("refetchCode" !== UU)
+         if (UU !== EU.g)
+           if (UU !== EU.e)
+             if ("Plugin|WorldBuilder|WorldLinked" !== UU)
+               if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
+                 if (UU !== cU.g && UU !== cU.h && UU !== cU.d)
+ ... (75 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6902` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L157) · [Before (L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6902)

```diff
-   39508: (mm, xm, Qm) => {
+   43509: (UU, pU, aU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6905` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L160-L161) · [Before (L6905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6905)

```diff
-       f: () => Zm,
+       g: () => cU,
+       h: () => XU,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6909-L7157` → after: `L165-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L165-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L165-L169) · [Before (L6909-L7157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L6909-L7157)

```diff
-     var am = Qm(1349),
-       Xm = Qm.n(am),
-       Om = Qm(54),
-       nm = Qm(63),
-       gm = Qm(1811),
-       Ym = Qm(1934),
-       cm = Qm(1809),
-       Km = Qm(1541),
-       ym = Qm(1469),
-       em = Qm(39515),
-       Fm = Qm(1375);
- 
-     function bm(mm) {
-       const [xm, Qm] = (0, Om.useState)((() => (0, em.q)(mm)));
-       return (0, Om.useEffect)((() => (Qm((0, em.q)(mm)), (0, em.H)((() => {
-         Qm((0, em.q)(mm))
- ... (233 more removed lines; see GitHub link above)
+     var EU = aU(789);
+     const cU = "Plugin|LobbyPromo|Offer",
+       XU = "Plugin|LobbyPromo|Open",
+       dU = "Plugin|LobbyPromo|Close",
+       HU = "lobbyPromoShown";
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7160-L7192` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L172-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L172-L176) · [Before (L7160-L7192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7160-L7192)

```diff
-       const xm = Dm(mm),
-         Qm = (0, Om.useRef)(null);
-       return Pm(mm, xm, Qm, null), xm ? (0, nm.createPortal)((0, Fm.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, Fm.jsx)("div", {
-           ref: Qm,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, Fm.jsx)(tm, {
-             ...mm
-           })
-         })
-       }), (0, cm.o)()) : null
-     }
-   },
-   42925: (mm, xm, Qm) => {
-     Qm.d(xm, {
- ... (17 more removed lines; see GitHub link above)
+       if (null === UU || "object" !== typeof UU) return null;
+       const pU = UU.pack;
+       return (0, EU.w)(pU) ? {
+         pack: pU
+       } : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7195` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L179) · [Before (L7195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7195)

```diff
-   39515: (mm, xm, Qm) => {
+   43518: (UU, pU, aU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7197-L7201` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L181) · [Before (L7197-L7201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7197-L7201)

```diff
-       B: () => Nm,
-       D: () => wm,
-       E: () => Im,
-       G: () => Um,
-       H: () => Em,
+       d: () => cU,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7203-L7210` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L183) · [Before (L7203-L7210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7203-L7210)

```diff
-       f: () => dm,
-       i: () => gm,
-       m: () => hm,
-       q: () => Tm,
-       s: () => Zm,
-       w: () => fm,
-       y: () => Gm,
-       z: () => Sm
+       g: () => HU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7212-L7330` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L185-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L185-L187) · [Before (L7212-L7330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7212-L7330)

```diff
-     var am = Qm(32);
-     const Xm = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       Om = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       nm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       gm = Om.filter((mm => "docsButton" !== mm)),
-       Ym = nm.filter((mm => "aiHelperButton" !== mm)),
-       cm = "codeEditorTutorials",
-       Km = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       ym = {
-         welcome: "welcomeComplete",
- ... (103 more removed lines; see GitHub link above)
+     const EU = "Plugin|Achievements",
+       cU = 8,
+       XU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7333-L7349` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L190) · [Before (L7333-L7349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7333-L7349)

```diff
-       Dm = {
-         name: mm,
-         stepsDone: new Set
-       }, tm()
-     }
- 
-     function Nm() {
-       (Dm || 0 !== bm.size || 0 !== Vm.size) && (Dm = null, bm.clear(), Vm.clear(), tm())
-     }
- 
-     function wm(mm, xm) {
-       const Qm = xm ? mm : Fm === mm ? null : Fm;
-       Qm !== Fm && (Fm = Qm, tm())
-     }
- 
-     function Im(mm, xm) {
- ... (1 more removed lines; see GitHub link above)
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7353-L7355` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L194) · [Before (L7353-L7355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7353-L7355)

```diff
-       return Pm.add(mm), () => {
-         Pm.delete(mm)
-       }
+       return dU(UU) && XU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7358` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L197) · [Before (L7358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7358)

```diff
-   42073: (mm, xm, Qm) => {
+   14436: (UU, pU, aU) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7360-L7373` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L199-L201) · [Before (L7360-L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7360-L7373)

```diff
-       A: () => Km,
-       B: () => ym,
-       E: () => tm,
-       H: () => um,
-       I: () => Pm,
-       K: () => Am,
-       c: () => Xm,
-       g: () => bm,
-       j: () => nm,
-       l: () => Vm,
-       p: () => Jm,
-       r: () => em,
-       u: () => Zm,
-       x: () => Om
+       b: () => sU,
+       f: () => dU,
+       j: () => EU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7375-L7391` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L203-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L203-L207) · [Before (L7375-L7391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7375-L7391)

```diff
-     var am = Qm(2651);
-     const Xm = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     const EU = "Plugin|RankBenefits|Popup",
+       cU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       XU = 32,
+       dU = 4e3,
+       HU = 200;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7394-L7397` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L210) · [Before (L7394-L7397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7394-L7397)

```diff
-       return (0, am.l)(mm.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
-     }
- 
-     function nm(mm, xm) {
+       if ("object" !== typeof UU || null === UU) return null;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7399-L7420` → after: `L212-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L212-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L212-L228) · [Before (L7399-L7420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7399-L7420)

```diff
-         numLines: Qm,
-         charsPerLine: am
-       } = Xm[xm];
-       return om(mm, Qm, am, !1)
-     }
-     const gm = 7 / 8,
-       Ym = .25,
-       cm = 8;
- 
-     function Km(mm, xm) {
-       return {
-         width: Math.min(mm, cm) - 2 * Ym,
-         height: Math.min(xm, cm) - 2 * Ym
-       }
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+         benefit: pU,
+         titleKey: aU,
+         textKey: EU,
+         params: dU,
+         lapsed: sU,
+         textKeyNoPurchase: hU,
+         details: DU,
+         noteKey: vU,
+         onlyWhereSold: AU,
+         limitLine: nU
+       } = UU;
+       if (MU = pU, !cU.includes(MU) || "string" !== typeof aU || "string" !== typeof EU || "boolean" !== typeof sU) return null;
+       var MU;
+       const KU = {};
+       if ("object" === typeof dU && null !== dU)
+         for (const [cU, XU] of Object.entries(dU)) "string" !== typeof XU && "number" !== typeof XU || (KU[cU] = XU);
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7422-L7472` → after: `L230-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L230-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L230-L249) · [Before (L7422-L7472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7422-L7472)

```diff
-         numLines: Math.max(1, Math.floor(Om / gm * am.height)),
-         charsPerLine: Math.max(1, Math.floor(nm * am.width))
-       }
-     }
- 
-     function em(mm, xm, Qm, am) {
-       const {
-         numLines: Xm,
-         charsPerLine: Om
-       } = ym(Qm, am, xm);
-       return om(mm, Xm, Om, !1)
-     }
-     const Fm = Math.max(...Xm.map(((mm, xm) => {
-         const {
-           numLines: Qm,
-           charsPerLine: am
- ... (35 more removed lines; see GitHub link above)
+         benefit: pU,
+         titleKey: aU,
+         textKey: EU,
+         params: KU,
+         lapsed: sU,
+         ..."string" === typeof hU ? {
+           textKeyNoPurchase: hU
+         } : {},
+         ...VU.length > 0 ? {
+           details: VU
+         } : {},
+         ..."string" === typeof vU ? {
+           noteKey: vU
+         } : {},
+         ...!0 === AU ? {
+           onlyWhereSold: AU
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7503-L7604` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L253) · [Before (L7503-L7604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7503-L7604)

```diff
-   42992: (mm, xm, Qm) => {
-     function am(mm, xm) {
-       return null === mm || null === xm ? mm === xm : mm[0] === xm[0] && mm[1] === xm[1] && mm[2] === xm[2]
-     }
- 
-     function Xm(mm) {
-       return [mm[0] + .5, mm[1] + .5, mm[2] + .5]
-     }
-     Qm.d(xm, {
-       c: () => Xm,
-       e: () => am
-     })
-   },
-   42927: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Ym,
- ... (86 more removed lines; see GitHub link above)
+   43507: (UU, pU, aU) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7606-L7618` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L255) · [Before (L7606-L7618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7606-L7618)

```diff
-       const xm = [],
-         Qm = new Set,
-         am = mm => {
-           if (Qm.has(mm)) return;
-           const Xm = gm[mm];
-           if (Xm) {
-             Qm.add(mm);
-             for (const mm of Xm.dependencies) am(mm);
-             xm.push(mm)
-           }
-         };
-       for (const Xm of mm) am(Xm);
-       return xm
+       return "error" === UU || "notStarted" === UU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7623-L7627` → after: `L258-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L258-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L258-L261) · [Before (L7623-L7627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7623-L7627)

```diff
-       d: () => Ym,
-       h: () => gm,
-       l: () => nm,
-       m: () => Om,
-       p: () => cm,
+       e: () => sU,
+       g: () => HU,
+       j: () => XU,
+       n: () => dU,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L7633-L7703` → after: `L265-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L265-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/272.js#L265-L273) · [Before (L7633-L7703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/272.js#L7633-L7703)

```diff
-     var am = Qm(729);
-     const Xm = ["quickjs", "ses"];
- 
-     function Om(mm) {
-       return Xm.includes(mm)
-     }
- 
-     function nm(mm) {
-       return mm === am.e || mm === am.g
-     }
- 
-     function gm(mm, xm) {
-       return mm === am.e && xm === am.g || mm === am.g && xm === am.e
-     }
- 
-     function Ym(mm) {
- ... (55 more removed lines; see GitHub link above)
+     const cU = {
+         logs: "worldCodeLogsInChat",
+         errors: "worldCodeErrorsInChat"
+       },
+       XU = "init";
+     const dU = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
+       HU = "worldCodeCallbackActivity",
+       sU = "codeBlockRun"
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273, 274];
+ export const ids = [273];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L6)

```diff
-   39388: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       logProfilePictureLayerFailure: () => Om
+   43313: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => FU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8-L9` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L8-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L8-L29) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L8-L9)

```diff
-     var am = Qm(1595),
-       Xm = Qm(39396);
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(3977),
+       HU = aU(31),
+       sU = aU(3370),
+       hU = aU(3434),
+       DU = aU(2815),
+       vU = aU(28),
+       AU = aU(2716),
+       nU = aU(43316),
+       MU = aU(3455),
+       KU = aU(3986),
+       VU = aU(3864),
+       bU = aU(3809),
+       CU = aU(3802),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L11-L18` → after: `L31-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L31-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L31-L52) · [Before (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L11-L18)

```diff
-     function Om(mm, xm, Qm, Om) {
-       (0, am.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: mm,
-         src: xm,
-         outcome: Qm,
-         failures: String(Om),
-         ...(0, Xm.deviceLogFields)()
+     function RU(UU) {
+       for (let aU = UU.length - 1; aU >= 0; aU--) {
+         const EU = "string" === typeof(pU = UU[aU]) ? pU : "str" in pU && "string" === typeof pU.str ? pU.str : "";
+         if ("" !== EU.trim()) return EU
+       }
+       var pU;
+       return ""
+     }
+ 
+     function FU(UU) {
+       let {
+         messages: pU,
+         reportedPlayers: aU,
+         linesLimited: EU = !1
+       } = UU;
+       const cU = (0, qU.h)(pU, EU);
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L22` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L167) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L22)

```diff
-   39396: (mm, xm, Qm) => {
+   43497: (UU, pU, aU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L24` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L169) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L24)

```diff
-       deviceLogFields: () => nm
+       CodeEditor: () => Zc
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L26-L27` → after: `L171-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L171-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L171-L555) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L26-L27)

```diff
-     var am = Qm(3256),
-       Xm = Qm(941);
+     var EU = aU(76),
+       cU = aU(5157),
+       XU = aU(31),
+       dU = aU(2010),
+       HU = aU(2760),
+       sU = aU(43503),
+       hU = aU(43521),
+       DU = aU(2820),
+       vU = aU(4291),
+       AU = aU(1484),
+       nU = aU(1651),
+       MU = aU(7812),
+       KU = aU(5093),
+       VU = aU(2018),
+       bU = aU(106),
+       CU = aU(2728),
+ ... (369 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L30` → after: `L558-L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L558-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L558-L1179) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L30)

```diff
-       return "number" === typeof mm && Number.isFinite(mm) && mm > 0 ? String(mm) : "unknown"
+       let {
+         path: pU,
+         name: aU,
+         depth: EU,
+         collapsed: cU,
+         onToggle: XU,
+         canCreate: dU,
+         canRename: HU,
+         onCreate: sU,
+         onRename: hU
+       } = UU;
+       const DU = [];
+       dU && DU.push({
+         icon: "plus",
+         text: "codeEditor:newFile",
+         onPointerDown: () => {
+ ... (606 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L36-L38` → after: `L2338-L2341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2338-L2341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L2338-L2341) · [Before (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L36-L38)

```diff
-         gpu: null !== (mm = (0, Xm.C)()) && void 0 !== mm ? mm : "unknown",
-         deviceMemory: Om((0, am.y)()),
-         cores: Om(navigator.hardwareConcurrency)
+         narrow: UU,
+         layout: EU,
+         setLayout: aU,
+         reset: cU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L41` → after: `L2344-L7794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2344-L7794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/273.js#L2344-L7794) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/273.js#L41)

```diff
-   }
+ 
+     function Ya(UU) {
+       const {
+         layout: pU
+       } = ua();
+       return Ua(pU, UU)
+     }
+ 
+     function Na(UU) {
+       let {
+         panels: pU,
+         worldExpanded: aU,
+         children: cU
+       } = UU;
+       const {
+         t: XU
+ ... (5435 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [274, 275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L22) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   39396: (mm, xm, Qm) => {
+   39968: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       logProfilePictureLayerFailure: () => XU
+     });
+     var EU = aU(1718),
+       cU = aU(39972);
+ 
+     function XU(UU, pU, aU, XU) {
+       (0, EU.logClientLineFromEveryPage)("profile picture layer failed to load", {
+         site: "profilePicture",
+         layer: UU,
+         src: pU,
+         outcome: aU,
+         failures: String(XU),
+         ...(0, cU.deviceLogFields)()
+       })
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8-L9` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/274.js#L26-L27) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L9)

```diff
-     var am = Qm(3256),
-       Xm = Qm(941);
+     var EU = aU(3344),
+       cU = aU(996);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L18-L19` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/274.js#L36-L37) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/274.js#L18-L19)

```diff
-         gpu: null !== (mm = (0, Xm.C)()) && void 0 !== mm ? mm : "unknown",
-         deviceMemory: Om((0, am.y)()),
+         gpu: null !== (UU = (0, cU.A)()) && void 0 !== UU ? UU : "unknown",
+         deviceMemory: XU((0, EU.w)()),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/275.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [274, 275];
+ export const ids = [275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L313` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/275.js#L4) · [Before (L4-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L313)

```diff
-   54996: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       CharacterPreview: () => Zm
-     });
-     var am = Qm(1349),
-       Xm = Qm.n(am),
-       Om = Qm(54),
-       nm = Qm(6397),
-       gm = Qm(729),
-       Ym = Qm(5470),
-       cm = Qm(3804),
-       Km = Qm(39832),
-       ym = Qm(6358),
-       em = Qm(89),
-       Fm = Qm(41964),
-       bm = Qm(3821),
- ... (294 more removed lines; see GitHub link above)
+   39972: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L317-L318` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/275.js#L8-L9) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/275.js#L317-L318)

```diff
-     var am = Qm(3256),
-       Xm = Qm(941);
+     var EU = aU(3344),
+       cU = aU(996);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L327-L328` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/275.js#L18-L19) · [Before (L327-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/275.js#L327-L328)

```diff
-         gpu: null !== (mm = (0, Xm.C)()) && void 0 !== mm ? mm : "unknown",
-         deviceMemory: Om((0, am.y)()),
+         gpu: null !== (UU = (0, cU.A)()) && void 0 !== UU ? UU : "unknown",
+         deviceMemory: XU((0, EU.w)()),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276];
+ export const ids = [275, 276];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   39410: (mm, xm, Qm) => {
+   55623: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/276.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L7)

```diff
-       getLatestPublishedUpdateLog: () => Ym,
-       updateLogsData: () => gm
+       CharacterPreview: () => lU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L2960` → after: `L8-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L8-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L328) · [Before (L9-L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/276.js#L9-L2960)

```diff
-     var am = Qm(2067),
-       Xm = Qm(510),
-       Om = Qm(454);
-     const nm = "\xa0\xa0\xa0\xa0",
-       gm = [{
-         date: new Date("2026-12-24T17:00:00Z"),
-         title: "New melee crits \u2694\ufe0f",
-         description: "Hit a player who has jumped, while you haven't, and every hit crits until they land!\n\n\ud83c\udfaf Melee head hits no longer crit\n\ud83e\udddf Melee hits on mobs don't crit, unless the game turns it on\n\ud83d\ude48 No jump crits in Hide and Seek",
-         showPopupOnLoad: !1
-       }, {
-         date: new Date("2026-12-23T14:00:00Z"),
-         title: "Featured Game: Killer Mystery \ud83d\udd0d",
-         description: "One of you is the killer. Can you work out who before it's too late?\n\n\ud83d\udd75\ufe0f Find the clues and catch the killer\n\ud83d\udd2a Or be the killer and don't get caught\n\u2b50 Now in Top Games on the home page",
-         image: "killer_mystery.jpg",
-         showIf: "customGamesAllowed",
-         onClickImage: {
- ... (2936 more removed lines; see GitHub link above)
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(76),
+       dU = aU(6508),
+       HU = aU(789),
+       sU = aU(5509),
+       hU = aU(3828),
+       DU = aU(40427),
+       vU = aU(6456),
+       AU = aU(106),
+       nU = aU(42557),
+       MU = aU(3847),
+       KU = aU(1718),
+       VU = aU(3820),
+       bU = aU(3834),
+       CU = aU(39972),
+ ... (305 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2963-L2966` → after: `L331-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L331-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/276.js#L331-L566) · [Before (L2963-L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/276.js#L2963-L2966)

```diff
-       const xm = Date.now();
-       let Qm = null;
-       for (const am of gm) am.date.getTime() > xm || void 0 !== am.showIf || mm && !mm(am) || (!Qm || am.date.getTime() > Qm.date.getTime()) && (Qm = am);
-       return Qm
+       return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? String(UU) : "unknown"
+     }
+ 
+     function dU() {
+       var UU;
+       return {
+         gpu: null !== (UU = (0, cU.A)()) && void 0 !== UU ? UU : "unknown",
+         deviceMemory: XU((0, EU.w)()),
+         cores: XU(navigator.hardwareConcurrency)
+       }
+     }
+   },
+   40435: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => XU,
+       h: () => hU
+ ... (220 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L6)

```diff
-   39414: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       encode: () => Nm
+   39987: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       getLatestPublishedUpdateLog: () => sU,
+       updateLogsData: () => HU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L319` → after: `L9-L2960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9-L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L2960) · [Before (L8-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L319)

```diff
-     var am = (mm => (mm[mm.Border = -1] = "Border", mm[mm.Data = 0] = "Data", mm[mm.Function = 1] = "Function", mm[mm.Position = 2] = "Position", mm[mm.Timing = 3] = "Timing", mm[mm.Alignment = 4] = "Alignment", mm))(am || {});
-     const Xm = [1, 0],
-       Om = [2, 3],
-       nm = [3, 2],
-       gm = {
-         L: [0, 1],
-         M: Xm,
-         Q: Om,
-         H: nm
-       },
-       Ym = /^\d*$/,
-       cm = /^[A-Z0-9 $%*+./:-]*$/,
-       Km = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       ym = 1,
-       em = 40,
-       Fm = [
- ... (296 more removed lines; see GitHub link above)
+     var EU = aU(2141),
+       cU = aU(525),
+       XU = aU(467);
+     const dU = "\xa0\xa0\xa0\xa0",
+       HU = [{
+         date: new Date("2026-12-24T17:00:00Z"),
+         title: "New melee crits \u2694\ufe0f",
+         description: "Hit a player who has jumped, while you haven't, and every hit crits until they land!\n\n\ud83c\udfaf Melee head hits no longer crit\n\ud83e\udddf Melee hits on mobs don't crit, unless the game turns it on\n\ud83d\ude48 No jump crits in Hide and Seek",
+         showPopupOnLoad: !1
+       }, {
+         date: new Date("2026-12-23T14:00:00Z"),
+         title: "Featured Game: Killer Mystery \ud83d\udd0d",
+         description: "One of you is the killer. Can you work out who before it's too late?\n\n\ud83d\udd75\ufe0f Find the clues and catch the killer\n\ud83d\udd2a Or be the killer and don't get caught\n\u2b50 Now in Top Games on the home page",
+         image: "killer_mystery.jpg",
+         showIf: "customGamesAllowed",
+         onClickImage: {
+ ... (2936 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L322-L340` → after: `L2963-L2965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2963-L2965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/277.js#L2963-L2965) · [Before (L322-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/277.js#L322-L340)

```diff
-       if (mm < ym || mm > em) throw new RangeError("Version number out of range");
-       let xm = (16 * mm + 128) * mm + 64;
-       if (mm >= 2) {
-         const Qm = Math.floor(mm / 7) + 2;
-         xm -= (25 * Qm - 10) * Qm - 55, mm >= 7 && (xm -= 36)
-       }
-       return xm
-     }
- 
-     function fm(mm, xm) {
-       return Math.floor(Gm(mm) / 8) - Fm[xm[0]][mm] * bm[xm[0]][mm]
-     }
- 
-     function hm(mm, xm) {
-       const Qm = xm.map((mm => 0));
-       for (const am of mm) {
- ... (3 more removed lines; see GitHub link above)
+       const pU = Date.now();
+       let aU = null;
+       for (const EU of HU) EU.date.getTime() > pU || void 0 !== EU.showIf || UU && !UU(EU) || (!aU || EU.date.getTime() > aU.date.getTime()) && (aU = EU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [277, 278];
+ export const ids = [278];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L165` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/278.js#L4) · [Before (L4-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L165)

```diff
-   39980: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Ym
-     });
-     var am = Qm(5129),
-       Xm = Qm(1469),
-       Om = Qm(5124),
-       nm = Qm(1934),
-       gm = Qm(1375);
- 
-     function Ym(mm) {
-       let {
-         text: xm,
-         shareLabel: Qm
-       } = mm;
-       const {
- ... (146 more removed lines; see GitHub link above)
+   39996: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L284-L295` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/278.js#L123) · [Before (L284-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/278.js#L284-L295)

```diff
-           cm = function(mm) {
-             if (mm < 1 || mm > 255) throw new RangeError("Degree out of range");
-             const xm = [];
-             for (let am = 0; am < mm - 1; am++) xm.push(0);
-             xm.push(1);
-             let Qm = 1;
-             for (let am = 0; am < mm; am++) {
-               for (let mm = 0; mm < xm.length; mm++) xm[mm] = Um(xm[mm], Qm), mm + 1 < xm.length && (xm[mm] ^= xm[mm + 1]);
-               Qm = Um(Qm, 2)
-             }
-             return xm
-           }(Xm);
+           hU = BU(cU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L316` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/278.js#L144) · [Before (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/278.js#L316)

```diff
-                 nm = 0 === (Qm + 1 & 2) ? this.size - 1 - am : am;
+                 dU = 0 === (aU + 1 & 2) ? this.size - 1 - EU : EU;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L523-L576` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L394-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/278.js#L394-L395) · [Before (L523-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/278.js#L523-L576)

```diff
-       const tm = function(mm, xm) {
-           let Qm, am, gm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             Ym = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             cm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             Km = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-           if (!(ym <= gm && gm <= Ym && Ym <= em) || cm < -1 || cm > 7) throw new RangeError("Invalid value");
-           for (Qm = gm;; Qm++) {
-             const Xm = 8 * fm(Qm, xm),
-               Om = dm(mm, Qm);
-             if (Om <= Xm) {
-               am = Om;
-               break
-             }
-             if (Qm >= Ym) throw new RangeError("Data too long")
-           }
-           for (const ym of [Xm, Om, nm]) Km && am <= 8 * fm(Qm, ym) && (xm = ym);
- ... (38 more removed lines; see GitHub link above)
+       const vU = NU(hU, HU[aU], cU, XU, dU, EU),
+         AU = GU({
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279];
+ export const ids = [278, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L11461` → after: `L4-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L213) · [Before (L4-L11461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L11461)

```diff
-   39422: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(mm, xm, Qm) {
-               mm.exports = Qm(7588)
-             },
-             5036: function(mm, xm, Qm) {
-               Qm(1719), Qm(5677), Qm(6394), Qm(5334), Qm(6969), Qm(2021), Qm(8328), Qm(2129);
-               var am = Qm(1287);
-               mm.exports = am.Promise
-             },
-             2582: function(mm, xm, Qm) {
-               Qm(1646), Qm(6394), Qm(2004), Qm(462), Qm(8407), Qm(2429), Qm(1172), Qm(8288), Qm(1274), Qm(8201), Qm(6626), Qm(3211), Qm(9952), Qm(15), Qm(9831), Qm(7521), Qm(2972), Qm(6956), Qm(5222), Qm(2257);
-               var am = Qm(1287);
- ... (11442 more removed lines; see GitHub link above)
+   40578: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => sU
+     });
+     var EU = aU(5157),
+       cU = aU(1609),
+       XU = aU(5155),
+       dU = aU(2018),
+       HU = aU(1455);
+ 
+     function sU(UU) {
+       let {
+         text: pU,
+         shareLabel: aU
+       } = UU;
+       const {
+ ... (194 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L11463-L11508` → after: `L215-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L215-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/279.js#L215-L307) · [Before (L11463-L11508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/279.js#L11463-L11508)

```diff
- 
-           function IO(mm) {
-             for (var xm, Qm, am, Xm, Om = mm[0], gm = [], Ym = 0; Ym < Om.length; Ym += 1) gm[Ym] = wO(sO(mm, Om, Ym));
-             var cm = function(mm) {
-                 return (0, nm.etI)(gm[mm], 1, 1, (function() {
-                   gm[mm] = null
-                 }))
-               },
-               Km = null;
-             return Om.length || (Km = GO()), {
-               c: function() {
-                 xm = (0, nm.bGB)("div"), (Qm = (0, nm.bGB)("div")).innerHTML = '<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>', am = (0, nm.DhX)();
-                 for (var mm = 0; mm < gm.length; mm += 1) gm[mm].c();
-                 Km && Km.c(), (0, nm.Ljt)(Qm, "class", "vc-table-row"), (0, nm.Ljt)(xm, "class", "vc-table")
-               },
-               m: function(mm, Om) {
- ... (30 more removed lines; see GitHub link above)
+         }
+         this.mask = EU, this.applyMask(EU), this.drawFormatBits(EU)
+       }
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(UU, pU) {
+         return UU >= 0 && UU < this.size && pU >= 0 && pU < this.size && this.modules[pU][UU]
+       }
+       drawFunctionPatterns() {
+         for (let aU = 0; aU < this.size; aU++) this.setFunctionModule(6, aU, aU % 2 === 0, EU.Timing), this.setFunctionModule(aU, 6, aU % 2 === 0, EU.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const UU = this.getAlignmentPatternPositions(),
+           pU = UU.length;
+         for (let aU = 0; aU < pU; aU++)
+ ... (77 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L11510-L11892` → after: `L309-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L309-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/279.js#L309-L591) · [Before (L11510-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/279.js#L11510-L11892)

```diff
-           }
- 
-           function EO(mm, Qm, am) {
-             var Xm, Om = this && this.__awaiter || function(mm, xm, Qm, am) {
-                 return new(Qm || (Qm = Promise))((function(Xm, Om) {
-                   function nm(mm) {
-                     try {
-                       Ym(am.next(mm))
-                     } catch (mm) {
-                       Om(mm)
-                     }
-                   }
- 
-                   function gm(mm) {
-                     try {
-                       Ym(am.throw(mm))
- ... (367 more removed lines; see GitHub link above)
+         }
+       }
+       applyMask(UU) {
+         if (UU < 0 || UU > 7) throw new RangeError("Mask value out of range");
+         for (let pU = 0; pU < this.size; pU++)
+           for (let aU = 0; aU < this.size; aU++) {
+             let EU;
+             switch (UU) {
+               case 0:
+                 EU = (aU + pU) % 2 === 0;
+                 break;
+               case 1:
+                 EU = pU % 2 === 0;
+                 break;
+               case 2:
+                 EU = aU % 3 === 0;
+ ... (267 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L123` → after: `L4-L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L1014) · [Before (L4-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L123)

```diff
-   42496: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       isMoreOptionsInFooter: () => lm,
-       isOnboardingShort: () => Mm,
-       showOnboardingPopup: () => im
-     });
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm),
-       nm = Qm(1469),
-       gm = Qm(1546),
-       Ym = Qm(1805),
-       cm = Qm(1934),
-       Km = Qm(1577),
-       ym = Qm(1136),
-       em = Qm(7385),
- ... (104 more removed lines; see GitHub link above)
+   40001: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(UU, pU, aU) {
+               UU.exports = aU(7588)
+             },
+             5036: function(UU, pU, aU) {
+               aU(1719), aU(5677), aU(6394), aU(5334), aU(6969), aU(2021), aU(8328), aU(2129);
+               var EU = aU(1287);
+               UU.exports = EU.Promise
+             },
+             2582: function(UU, pU, aU) {
+               aU(1646), aU(6394), aU(2004), aU(462), aU(8407), aU(2429), aU(1172), aU(8288), aU(1274), aU(8201), aU(6626), aU(3211), aU(9952), aU(15), aU(9831), aU(7521), aU(2972), aU(6956), aU(5222), aU(2257);
+               var EU = aU(1287);
+ ... (995 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L126-L200` → after: `L1031-L1362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1031-L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L1031-L1362) · [Before (L126-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L126-L200)

```diff
-             }, nm)
-           }))
-         })]
-       })
-     }
- 
-     function Um(mm) {
-       let {
-         moreOptions: xm,
-         onToggleMoreOptions: Qm,
-         moreOptionsBelowPresets: Xm
-       } = mm;
-       const {
-         t: gm
-       } = (0, nm.A)(), {
-         userContext: Ym,
- ... (59 more removed lines; see GitHub link above)
+             },
+             783: function(UU, pU, aU) {
+               var EU = aU(7583);
+               UU.exports = EU.Promise
+             },
+             8640: function(UU, pU, aU) {
+               var EU = aU(4061),
+                 cU = aU(6544);
+               UU.exports = !!Object.getOwnPropertySymbols && !cU((function() {
+                 var UU = Symbol();
+                 return !String(UU) || !(Object(UU) instanceof Symbol) || !Symbol.sham && EU && EU < 41
+               }))
+             },
+             9491: function(UU, pU, aU) {
+               var EU = aU(7583),
+                 cU = aU(9212),
+ ... (316 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L202-L224` → after: `L1364-L1400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1364-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L1364-L1400) · [Before (L202-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L202-L224)

```diff
-             }(Zm, am);
-             return (0, km.jsx)("button", {
-               type: "button",
-               className: Om()("OnboardingPreset", {
-                 OnboardingPresetSelected: Xm
-               }),
-               "aria-label": gm("homePage:onboardingPreset", {
-                 number: xm + 1
-               }),
-               "aria-pressed": Xm,
-               onClick: () => {
-                 (0, em.e)(`preset.${Qm}`);
-                 const {
-                   eyes: mm,
-                   skin: xm
-                 } = ym.current;
- ... (7 more removed lines; see GitHub link above)
+             },
+             3955: function(UU, pU, aU) {
+               var EU = aU(7583).TypeError;
+               UU.exports = function(UU) {
+                 if (null == UU) throw EU("Can't call method on " + UU);
+                 return UU
+               }
+             },
+             460: function(UU, pU, aU) {
+               var EU = aU(7583),
+                 cU = Object.defineProperty;
+               UU.exports = function(UU, pU) {
+                 try {
+                   cU(EU, UU, {
+                     value: pU,
+                     configurable: !0,
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L227-L231` → after: `L1403-L1768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1403-L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L1403-L1768) · [Before (L227-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L227-L231)

```diff
-               },
-               children: (0, km.jsx)("div", {
-                 className: "OnboardingPresetImage",
-                 style: {
-                   backgroundImage: `url(/textures/charSkins/previews/character_${Qm}_preview.png)`
+               }
+             },
+             8821: function(UU, pU, aU) {
+               var EU = aU(4615).f,
+                 cU = aU(2870),
+                 XU = aU(3649)("toStringTag");
+               UU.exports = function(UU, pU, aU) {
+                 UU && !aU && (UU = UU.prototype), UU && !cU(UU, XU) && EU(UU, XU, {
+                   configurable: !0,
+                   value: pU
+                 })
+               }
+             },
+             9137: function(UU, pU, aU) {
+               var EU = aU(7836),
+                 cU = aU(8284),
+ ... (350 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L234-L257` → after: `L1771-L1789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1771-L1789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L1771-L1789) · [Before (L234-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L234-L257)

```diff
-             }, Qm)
-           }))
-         }), Xm && (0, km.jsx)(Sm, {
-           open: xm,
-           onToggle: Qm
-         }), xm && (0, km.jsxs)("div", {
-           ref: rm,
-           id: om,
-           className: "OnboardingMore",
-           children: [(0, km.jsx)("div", {
-             className: "OnboardingMorePreview",
-             children: (0, km.jsx)(tm.d, {
-               cosmetics: Zm
-             })
-           }), (0, km.jsxs)("div", {
-             className: "OnboardingMoreColours",
- ... (8 more removed lines; see GitHub link above)
+             },
+             5677: function(UU, pU, aU) {
+               var EU = aU(2977),
+                 cU = aU(6288),
+                 XU = aU(339),
+                 dU = aU(2743),
+                 HU = aU(4615).f,
+                 sU = aU(9012),
+                 hU = aU(6268),
+                 DU = aU(8494),
+                 vU = "Array Iterator",
+                 AU = dU.set,
+                 nU = dU.getterFor(vU);
+               UU.exports = sU(Array, "Array", (function(UU, pU) {
+                 AU(this, {
+                   type: vU,
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L259-L266` → after: `L1791-L1948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1791-L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L1791-L1948) · [Before (L259-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L259-L266)

```diff
-               }
-             }), (0, km.jsx)(hm, {
-               label: gm("homePage:onboardingSkinColour"),
-               colours: sm,
-               picked: null === Em || void 0 === Em ? void 0 : Em[1],
-               onPick: mm => {
-                 (0, em.e)("skin"), ym.current.skin = mm, Nm({
-                   skin: fm("skin", "0", mm)
+               }), (function() {
+                 var UU = nU(this),
+                   pU = UU.target,
+                   aU = UU.kind,
+                   EU = UU.index++;
+                 return !pU || EU >= pU.length ? (UU.target = void 0, {
+                   value: void 0,
+                   done: !0
+                 }) : "keys" == aU ? {
+                   value: EU,
+                   done: !1
+                 } : "values" == aU ? {
+                   value: pU[EU],
+                   done: !1
+                 } : {
+                   value: [EU, pU[EU]],
+ ... (142 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L269-L406` → after: `L1951-L2055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R1951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L1951-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L1951-L2055) · [Before (L269-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L269-L406)

```diff
-             })]
-           })]
-         })]
-       })
-     }
-     var Nm = Qm(1518),
-       wm = Qm(16),
-       Im = Qm(39436),
-       Em = Qm(1949),
-       Bm = Qm(2307);
- 
-     function pm(mm) {
-       const {
-         t: xm
-       } = (0, nm.A)(), {
-         userContext: Qm,
- ... (122 more removed lines; see GitHub link above)
+             },
+             5334: function(UU, pU, aU) {
+               var EU, cU, XU, dU, HU = aU(7263),
+                 sU = aU(6268),
+                 hU = aU(7583),
+                 DU = aU(5897),
+                 vU = aU(8262),
+                 AU = aU(783),
+                 nU = aU(1270),
+                 MU = aU(6893),
+                 KU = aU(7496),
+                 VU = aU(8821),
+                 bU = aU(7730),
+                 CU = aU(8257),
+                 rU = aU(9212),
+                 TU = aU(794),
+ ... (89 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L408-L411` → after: `L2057-L2209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R2057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L2057-L2209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L2057-L2209) · [Before (L408-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L408-L411)

```diff
-                 })()
-               },
-               children: (0, km.jsx)(Zm.d, {
-                 name: "dice"
+                 },
+                 vp = function(UU) {
+                   return 1 !== UU.rejection && !UU.parent
+                 },
+                 Ap = function(UU) {
+                   vU(FU, hU, (function() {
+                     var pU = UU.facade;
+                     GU ? mU.emit("rejectionHandled", pU) : hp("rejectionhandled", pU, UU.value)
+                   }))
+                 },
+                 np = function(UU, pU, aU) {
+                   return function(EU) {
+                     UU(pU, EU, aU)
+                   }
+                 },
+                 Mp = function(UU, pU, aU) {
+ ... (137 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L413-L710` → after: `L2211-L11904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L2211-L11904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/280.js#L2211-L11904) · [Before (L413-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/280.js#L413-L710)

```diff
-             })]
-           }), "suffixed" === (null === ym || void 0 === ym ? void 0 : ym.kind) && (0, km.jsx)("div", {
-             className: "OnboardingNameNote",
-             children: xm("homePage:onboardingNameSuffixed", {
-               taken: ym.taken,
-               name: ym.name
-             })
-           }), null !== Wm && (0, km.jsx)("div", {
-             className: "OnboardingNameNote OnboardingNameError",
-             children: Wm
-           })]
-         }),
-         submit: () => {
-           if (!Dm && null !== rm) {
-             if (null === Om) {
-               if (Mm(rm)) return;
- ... (282 more removed lines; see GitHub link above)
+             },
+             2257: function(UU, pU, aU) {
+               var EU = aU(7263),
+                 cU = aU(7583),
+                 XU = aU(8821);
+               EU({
+                 global: !0
+               }, {
+                 Reflect: {}
+               }), XU(cU.Reflect, "Reflect", !0)
+             },
+             2129: function(UU, pU, aU) {
+               var EU = aU(6389).charAt,
+                 cU = aU(8320),
+                 XU = aU(2743),
+                 dU = aU(9012),
+ ... (9678 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   54991: (mm, xm, Qm) => {
+   43113: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L6)

```diff
-       CharacterCustomisationUI: () => tx
+       isMoreOptionsInFooter: () => eU,
+       isOnboardingShort: () => QU,
+       showOnboardingPopup: () => JU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L12` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L10-L11) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L8-L12)

```diff
-     var am = Qm(54),
-       Xm = Qm(4813),
-       Om = Qm(1394),
-       nm = Qm(1397),
-       gm = Qm(1349),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L14-L129` → after: `L13-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L13-L31) · [Before (L14-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L14-L129)

```diff
-       cm = Qm(729),
-       Km = Qm(428),
-       ym = Qm(414),
-       em = Qm(454),
-       Fm = Qm(1469),
-       bm = Qm(3765),
-       Vm = Qm(2059),
-       Dm = Qm(5470),
-       um = Qm(7844),
-       Pm = Qm(5824),
-       tm = Qm(2762),
-       Jm = Qm(1934),
-       Am = Qm(4944),
-       Zm = Qm(16),
-       km = Qm(54996),
-       om = Qm(2052),
- ... (100 more removed lines; see GitHub link above)
+       dU = aU(1609),
+       HU = aU(1675),
+       sU = aU(1897),
+       hU = aU(2018),
+       DU = aU(1702),
+       vU = aU(1199),
+       AU = aU(7525),
+       nU = aU(2125),
+       MU = aU(153),
+       KU = aU(2116),
+       VU = aU(3791),
+       bU = aU(1484),
+       CU = aU(40021),
+       rU = aU(3787),
+       TU = aU(3212),
+       fU = aU(1482),
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L133-L134` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L35-L36) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L133-L134)

```diff
-         wornOutfit: xm,
-         onApply: Qm
+         open: pU,
+         onToggle: aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L138-L222` → after: `L40-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L40-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L40-L50) · [Before (L138-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L138-L222)

```diff
-       } = (0, Fm.A)(), {
-         accountId: nm,
-         data: gm
-       } = (0, hm.f)(Em, !1), {
-         userContext: cm
-       } = (0, Om.d)();
- 
-       function Km(mm) {
-         var Qm;
-         (0, um.d)(null !== (Qm = Em.getState().data) && void 0 !== Qm ? Qm : [], xm, mm) ? Nm.i.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): Em.save(mm, xm)
-       }
-       return (0, am.useEffect)((() => {
-         Em.ensureLoaded()
-       }), []), null === gm || nm !== cm.whamm ? null : (0, pm.jsxs)("div", {
- ... (69 more removed lines; see GitHub link above)
+       } = (0, dU.J)();
+       return (0, qU.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": pU,
+         "aria-controls": pU ? lU : void 0,
+         onClick: () => {
+           pU || (0, AU.j)("more"), aU()
+         },
+         children: [EU("homePage:onboardingMoreOptions"), (0, qU.jsx)(WU.d, {
+           name: pU ? "caret-up" : "caret-down"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L226-L236` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L54-L57) · [Before (L226-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L226-L236)

```diff
-     var Mm = Qm(135),
-       im = Qm(1807),
-       Wm = Qm(4068);
- 
-     function jm() {
-       (0, Wm.t)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
-     }
+     const FU = Object.entries(nU.c).filter((UU => {
+       let [, pU] = UU;
+       return "default" === pU.cosmeticPack
+     }));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L239-L272` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L60-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L60-L64) · [Before (L239-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L239-L272)

```diff
-       let {
-         CQ: xm,
-         RQ: Qm,
-         missingRanks: am,
-         playerRanks: Xm,
-         canBuy: Om,
-         closePopup: nm
-       } = mm;
-       const {
-         t: gm
-       } = (0, Fm.A)(), Ym = (0, Am.v)(Date.now()), cm = ym.r.find((mm => Xm.includes(mm.rank))), em = gm((void 0 === cm ? Ym : (0, Am.p)(cm.id)).nameKey), {
-         title: bm,
-         subtitle: Vm,
-         textOpts: Dm,
-         soldRankUnlocks: um
-       } = function(mm, xm, Qm, am) {
- ... (18 more removed lines; see GitHub link above)
+       return KU.b.default.colourGroups[UU].colours.map(((UU, pU) => {
+         let {
+           rbg: aU,
+           order: EU
+         } = UU;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L274-L283` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L66-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L66-L68) · [Before (L274-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L274-L283)

```diff
-           title: "homePage:creatorCape",
-           subtitle: xm.some(Km.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: Om,
-             subtitle: {
-               ...Om,
-               tierRank: am
-             }
-           },
-           soldRankUnlocks: !1
+           rbg: aU,
+           order: EU,
+           index: pU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L285-L318` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L70) · [Before (L285-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L285-L318)

```diff
-       }(am, Xm, Ym, em), Pm = Om && um;
-       return (0, pm.jsx)(im.j, {
-         className: "RankLockedCosmeticPopup",
-         title: bm,
-         subtitle: Vm,
-         textOpts: Dm,
-         confirm: Pm ? {
-           text: "general:getItNow",
-           onClick: () => {
-             nm(), jm()
-           }
-         } : {
-           text: "general:ok",
-           onClick: nm
-         },
-         cancel: Pm ? {
- ... (18 more removed lines; see GitHub link above)
+       })).sort(((UU, pU) => UU.order - pU.order))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L335-L338` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L77-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L77-L79) · [Before (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L335-L338)

```diff
-       const Xm = (0, bm.f)(mm, xm);
-       if (void 0 === (null === Xm || void 0 === Xm ? void 0 : Xm.colourGroup)) return null;
-       const Om = null === (am = om.e[Xm.cosmeticPack].colourGroups) || void 0 === am ? void 0 : am[Xm.colourGroup];
-       return !0 !== (null === Om || void 0 === Om ? void 0 : Om.showSwatchSelector) || Qm.has(Cm(mm, xm)) ? null : Om
+       if (void 0 === pU || "default" !== (null === (aU = (0, VU.k)(UU, pU)) || void 0 === aU ? void 0 : aU.cosmeticPack)) return null;
+       const EU = (0, VU.g)(pU);
+       return EU && [EU[0], Number(EU[1])]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L341-L342` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L82-L83) · [Before (L341-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L341-L342)

```diff
-     function mx(mm, xm, Qm, am) {
-       return !(0, Lm.y)(mm, xm, Qm) || am && null !== (0, Lm.m)(mm, xm, Qm)
+     function zU(UU, pU, aU) {
+       return `${UU}_${pU}_${aU}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L345-L371` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L86-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L86-L91) · [Before (L345-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L345-L371)

```diff
-     function xx(mm, xm, Qm, am) {
-       const Xm = Rm(mm, xm),
-         Om = [],
-         nm = Object.keys(bm.b[mm]).sort(((xm, Qm) => {
-           var am, Xm, Om, nm;
-           return (null !== (am = null === (Xm = (0, bm.f)(mm, xm)) || void 0 === Xm ? void 0 : Xm.clientIdx) && void 0 !== am ? am : 0) - (null !== (Om = null === (nm = (0, bm.f)(mm, Qm)) || void 0 === nm ? void 0 : nm.clientIdx) && void 0 !== Om ? Om : 0)
-         }));
-       for (const Ym of nm) {
-         var gm;
-         if (!mx(mm, Ym, xm, Qm)) continue;
-         const nm = Hm(mm, Ym, Xm),
-           cm = (0, bm.d)(Ym);
-         if (null === nm || !cm) {
-           Om.push({
-             RQ: Ym,
-             hasColours: !1
- ... (11 more removed lines; see GitHub link above)
+     function BU(UU, pU) {
+       return Object.entries(pU).every((pU => {
+         let [aU, EU] = pU;
+         return "skin" === aU || ("eyes" === aU ? (null === (cU = xU("eyes", UU.eyes)) || void 0 === cU ? void 0 : cU[0]) === (null === (XU = xU("eyes", EU)) || void 0 === XU ? void 0 : XU[0]) : UU[aU] === EU);
+         var cU, XU
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L380-L385` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L96-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L96-L99) · [Before (L380-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L380-L385)

```diff
-         emotes: xm,
-         equippedEmoteIds: Qm,
-         ownedPacks: am,
-         onUpdateLoadout: Xm,
-         onEmoteSelected: Om,
-         onEquipPreviewSkin: nm
+         label: pU,
+         colours: aU,
+         picked: EU,
+         onPick: cU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L389-L402` → after: `L103-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L103-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L103-L108) · [Before (L389-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L389-L402)

```diff
-       } = (0, Fm.A)(), Km = new Set(Qm), ym = Qm.length >= cm.j;
-       return (0, pm.jsxs)(pm.Fragment, {
-         children: [!1, (0, pm.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, pm.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: gm("emotes:equippedCount", {
-               count: Qm.length,
-               max: cm.j
-             })
-           }), (0, pm.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: gm("emotes:loadoutHint")
-           })]
+       } = (0, dU.J)();
+       return (0, qU.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, qU.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: pU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L404-L406` → after: `L110-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L110-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L110-L113) · [Before (L404-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L404-L406)

```diff
-           className: "CharCustomisationSectionItems",
-           children: xm.map((mm => {
-             var xm, nm;
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": pU,
+           children: aU.map(((UU, pU) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L408` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L115-L116) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L408)

```diff
-               RQ: cm
+               rbg: aU,
+               index: dU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L410-L417` → after: `L118-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L118-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L118-L129) · [Before (L410-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L410-L417)

```diff
-             const em = cm,
-               Fm = Qm.indexOf(em),
-               bm = -1 !== Fm,
-               Vm = (0, Lm.y)("emote", em, am),
-               Dm = Vm || !bm && ym;
-             return (0, pm.jsxs)("div", {
-               className: Ym()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
-                 SelectedCharCustomPartWrapper: bm
+             return (0, qU.jsx)("button", {
+               type: "button",
+               className: XU()("OnboardingSwatch", {
+                 OnboardingSwatchSelected: dU === EU
+               }),
+               style: {
+                 backgroundColor: `rgb(${aU.join(",")})`
+               },
+               role: "radio",
+               "aria-checked": dU === EU,
+               "aria-label": HU("homePage:onboardingColour", {
+                 number: pU + 1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L422-L466` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L133) · [Before (L422-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L422-L466)

```diff
-               },
-               children: [(0, pm.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, pm.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
-                   style: {
-                     backgroundImage: `url(${(0,Xx.e)("emote",em)})`
-                   },
-                   "aria-hidden": !0
-                 }), (0, pm.jsx)("span", {
-                   className: "EmoteCustomPartLabel SmallTextBold",
-                   children: null !== (xm = null === (nm = (0, ax.h)(em)) || void 0 === nm ? void 0 : nm.displayName) && void 0 !== xm ? xm : em
-                 })]
-               }), (0, pm.jsxs)("div", {
-                 className: "EmoteCustomPartToggleContainer",
-                 children: [bm && (0, pm.jsx)("span", {
- ... (29 more removed lines; see GitHub link above)
+               }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L477-L480` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L142-L144) · [Before (L477-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L477-L480)

```diff
-         CQ: Qm,
-         RQ: am,
-         colourGroup: Xm,
-         onPickColour: Om
+         moreOptions: pU,
+         onToggleMoreOptions: aU,
+         moreOptionsBelowPresets: cU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L482-L501` → after: `L146-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L146-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L146-L204) · [Before (L482-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L482-L501)

```diff
-       const nm = null === (xm = (0, bm.d)(am)) || void 0 === xm ? void 0 : xm[1].toString(),
-         gm = Xm.colours.map(((mm, xm) => ({
-           colour: mm,
-           index: xm
-         }))).sort(((mm, xm) => mm.colour.order - xm.colour.order));
-       return (0, pm.jsxs)(gx.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "CharCustomisationPiecePanel",
-         children: [(0, pm.jsx)(dm.d, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: em.U[Qm]
-         }), (0, pm.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: gm.map((mm => {
- ... (4 more removed lines; see GitHub link above)
+       const {
+         t: HU
+       } = (0, dU.J)(), {
+         userContext: sU,
+         isUserContextUpdating: hU
+       } = (0, fU.d)(), [, DU] = (0, EU.useReducer)((UU => UU + 1), 0), vU = (0, EU.useRef)({}), nU = (0, EU.useRef)(null), KU = (0, EU.useRef)({}), VU = (0, TU.b)(), WU = {
+         ...sU.getPlayerCosmetics(),
+         ...nU.current
+       }, PU = (0, EU.useRef)(null);
+       (0, EU.useEffect)((() => {
+         var UU;
+         pU && (null === (UU = PU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [pU]);
+       const YU = (UU, pU) => {
+ ... (43 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L504-L507` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L207-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L207-L208) · [Before (L504-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L504-L507)

```diff
-               "data-pad-focusable": !0,
-               "aria-label": `${Qm+1}`,
-               className: Ym()("CosmeticColorOption", {
-                 CosmeticColorOptionSelected: nm === Qm.toString()
+               className: XU()("OnboardingPreset", {
+                 OnboardingPresetSelected: cU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L509-L511` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L210-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L210-L213) · [Before (L509-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L509-L511)

```diff
-               style: {
-                 backgroundColor: `rgb(${xm.rbg.join(",")})`
-               },
+               "aria-label": HU("homePage:onboardingPreset", {
+                 number: pU + 1
+               }),
+               "aria-pressed": cU,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L513-L515` → after: `L215-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L215-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L215-L236) · [Before (L513-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L513-L515)

```diff
-                 Om(Qm)
-               }
-             }, xm.rbg.join())
+                 (0, AU.j)(`preset.${aU}`);
+                 const {
+                   eyes: UU,
+                   skin: pU
+                 } = vU.current;
+                 NU({
+                   ...EU,
+                   ...void 0 !== UU && {
+                     eyes: zU("eyes", xU("eyes", EU.eyes)[0], UU)
+                   },
+                   ...void 0 !== pU && {
+                     skin: zU("skin", "0", pU)
+                   }
+                 })
+               },
+               children: (0, qU.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L520-L521` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L276-L280) · [Before (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L520-L521)

```diff
-     var vx = Qm(45696),
-       cx = Qm(7469);
+     var NU = aU(1641),
+       LU = aU(28),
+       GU = aU(40018),
+       SU = aU(2027),
+       iU = aU(2370);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L529-L540` → after: `L285-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L285-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L285-L404) · [Before (L529-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L529-L540)

```diff
-       } = (0, Fm.A)(), {
-         clientEscMenuOptions: am
-       } = (0, Zm.s)(["clientEscMenuOptions"]), Xm = am.ownCosmeticsInFirstPerson;
-       return (0, pm.jsxs)("label", {
-         className: "CharCustomisationFirstPersonToggle",
-         children: [Qm("general:showInFirstPerson"), (0, pm.jsx)(cx.c, {
-           checked: (0, vx.f)(Xm, xm),
-           onChange: mm => {
-             Zm.e.setClientEscMenuOptions({
-               ownCosmeticsInFirstPerson: {
-                 ...Xm,
-                 [xm]: mm.target.checked
+       } = (0, dU.J)(), {
+         userContext: aU,
+         isUserContextUpdating: cU
+       } = (0, fU.d)(), XU = cU ? null : aU.getPlayerName(), HU = (0, EU.useRef)(null), [sU, DU] = (0, EU.useState)((() => null === XU ? (0, NU.d)() : null)), [vU, nU] = (0, EU.useState)(null), [MU, KU] = (0, EU.useState)(!1), [VU, bU] = (0, EU.useState)(!1), CU = (0, EU.useRef)(" … [truncated]
+         HU.current && (HU.current.value = UU), DU(UU)
+       }, xU = (0, EU.useRef)(!1);
+       (0, EU.useEffect)((() => {
+         var UU, pU;
+         !VU && xU.current && (xU.current = !1, null === (UU = HU.current) || void 0 === UU || UU.focus(), null === (pU = HU.current) || void 0 === pU || pU.select())
+       }), [VU]);
+       const zU = (0, EU.useRef)(null);
+       (0, EU.useEffect)((() => {
+         var UU;
+         null !== vU && (null === (UU = zU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+ ... (104 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L544-L545` → after: `L436-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L436-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L436-L440) · [Before (L544-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L544-L545)

```diff
-         })]
-       })
+         },
+         busy: VU,
+         ready: null !== PU,
+         hadFocus: MU
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L570-L589` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L444) · [Before (L570-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L570-L589)

```diff
-       let {
-         get: {
-           kind: xm,
-           pack: Qm
-         }
-       } = mm;
-       const {
-         t: am
-       } = (0, Fm.A)();
-       return (0, pm.jsxs)(Jm.S, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, yx.h)(Qm, "triedOnGet")
-         },
-         children: [(0, pm.jsx)(dm.d, {
-           name: "store"
- ... (4 more removed lines; see GitHub link above)
+       return UU < 500
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L594-L600` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L448) · [Before (L594-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L594-L600)

```diff
-       let {
-         locked: xm,
-         children: Qm
-       } = mm;
-       return xm ? (0, pm.jsx)(ux, {
-         children: Qm
-       }) : Qm
+       return UU < 320
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L604-L615` → after: `L452-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L452-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L452-L475) · [Before (L604-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L604-L615)

```diff
-       var xm;
-       let {
-         children: Qm
-       } = mm;
-       const {
-         t: am
-       } = (0, Fm.A)(), {
-         userContext: Xm
-       } = (0, Om.d)(), nm = null !== (xm = Xm.dailyDrop) && void 0 !== xm && xm.hidden ? am("dailyDrop:lockedFromHidden") : am("dailyDrop:lockedFrom");
-       return (0, pm.jsx)(Ox.g, {
-         tooltipInner: (0, pm.jsx)(pm.Fragment, {
-           children: nm
+       const [pU, aU] = (0, EU.useState)(!1);
+       return (0, EU.useLayoutEffect)((() => {
+         if (UU) return (0, HU.b)((UU => {
+           let {
+             height: pU
+           } = UU;
+           aU(QU(pU))
+         }))
+       }), [UU]), UU && pU
+     }
+ 
+     function JU() {
+       const UU = {
+           finished: !1
+         },
+         pU = {
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L617` → after: `L477-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L477-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L477-L487) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L617)

```diff
-         children: Qm
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         aboveTouchKeyboard: !0,
+         dismiss: () => {
+           var UU;
+           null === (UU = pU.press) || void 0 === UU || UU.call(pU)
+         },
+         onClose: () => {
+           UU.finished || (0, AU.e)()
+         }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L620-L622` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L490-L491) · [Before (L620-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L620-L622)

```diff
-     var Px = Qm(39722);
-     const tx = (0, am.memo)((function(mm) {
-       var xm, Qm, gm, hm, Um, Nm;
+ 
+     function yU(UU) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L624-L626` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L493-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L493-L494) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L624-L626)

```diff
-         sections: wm,
-         jump: Im,
-         onSectionShown: Em
+         onFinish: pU,
+         doneRef: aU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L630-L1025` → after: `L498-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L498-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L498-L524) · [Before (L630-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L630-L1025)

```diff
-       } = (0, Fm.A)(), {
-         userContext: Wm,
-         isUserContextUpdating: mx
-       } = (0, Om.d)(), ax = (0, Xm.d)(), {
-         gameState: Xx
-       } = (0, Zm.s)(["gameState"]), Ox = (0, Px.h)(Wm), [gx, cx] = (0, am.useState)(null !== (xm = null === Ox || void 0 === Ox ? void 0 : Ox.triedOn) && void 0 !== xm ? xm : {}), [yx, ex] = (0, am.useState)(null !== (Qm = null === Ox || void 0 === Ox ? void 0 : Ox.colourIdx) &&  … [truncated]
-         previewEmote: tx,
-         triggerEmote: Jx
-       } = (0, Pm.f)(), Ax = (0, am.useRef)(cm.n.reduce(((mm, xm) => (mm[xm] = (0, Dm.b)(xm), mm)), {})), Zx = (0, am.useRef)(!1), kx = (0, am.useRef)(null), {
-         listRef: ox,
-         listProps: Sx,
-         isSectionDrawn: Tx,
-         sectionRef: rx,
-         scrollTop: dx
-       } = (0, Qx.g)(wm, Im, Em, null !== (hm = null === Ox || void 0 === Ox ? void 0 : Ox.scrollTop) && void 0 !== hm ? hm : null);
-       (0, Px.k)(Wm, {
- ... (380 more removed lines; see GitHub link above)
+       } = (0, dU.J)(), HU = jU(pU), sU = HU.ready && !HU.busy ? HU.submit : null;
+       (0, EU.useEffect)((() => (aU.press = sU, () => {
+         aU.press = null
+       })));
+       const [nU, MU] = (0, EU.useState)(!1), KU = tU(HU.hadFocus), VU = (0, EU.useRef)(null);
+       (0, EU.useLayoutEffect)((() => {
+         KU && VU.current && (VU.current.scrollTop = 0)
+       }), [KU]);
+       const bU = (0, vU.m)(((UU, pU) => eU(pU))) || KU,
+         CU = () => {
+           MU(!nU)
+         };
+       return (0, EU.useEffect)((() => {
+         (0, AU.m)()
+       }), []), (0, qU.jsxs)("div", {
+         className: XU()("Onboarding", {
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1027` → after: `L526-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L526-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L526-L539) · [Before (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1027)

```diff
-         })
+         }), (0, qU.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [bU && (0, qU.jsx)(RU, {
+             open: nU,
+             onToggle: CU
+           }), (0, qU.jsx)(hU.j, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             loading: HU.busy,
+             disabled: !HU.ready,
+             onClick: HU.submit,
+             children: cU("homePage:onboardingDone")
+           })]
+         })]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1029` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L541) · [Before (L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1029)

```diff
-     }))
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1031` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L543) · [Before (L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1031)

```diff
-   39441: (mm, xm, Qm) => {
+   40021: (UU, pU, aU) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1033-L1034` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L545-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L545-L546) · [Before (L1033-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1033-L1034)

```diff
-       e: () => gm,
-       f: () => nm
+       b: () => HU,
+       c: () => dU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1036-L1037` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L548-L549) · [Before (L1036-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1036-L1037)

```diff
-     var am = Qm(2695),
-       Xm = Qm(1994);
+     var EU = aU(2760),
+       cU = aU(2056);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1060-L1061` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L572-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L572-L573) · [Before (L1060-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1060-L1061)

```diff
-             CQ: xm,
-             RQ: Qm
+             rX: pU,
+             TX: aU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1067` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L579) · [Before (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1067)

```diff
-             CQ: Xm
+             rX: cU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1072` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L584) · [Before (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1072)

```diff
-                 CQ: am
+                 rX: EU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1078` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L590) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1078)

```diff
-         const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
+         const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1115-L1116` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L627-L628) · [Before (L1115-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1115-L1116)

```diff
-           CQ: Qm,
-           RQ: Xm
+           rX: aU,
+           TX: cU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1120` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L632) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1120)

```diff
-   39722: (mm, xm, Qm) => {
+   40018: (UU, pU, aU) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1122` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L634) · [Before (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1122)

```diff
-       c: () => Vm,
+       b: () => CU,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1125-L1126` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L637) · [Before (L1125-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1125-L1126)

```diff
-       h: () => Dm,
-       k: () => um
+       i: () => MU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1128-L1135` → after: `L639-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L639-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L639-L649) · [Before (L1128-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1128-L1135)

```diff
-     var am = Qm(54),
-       Xm = Qm(454),
-       Om = Qm(16),
-       nm = Qm(1361),
-       gm = Qm(5440),
-       Ym = Qm(5449),
-       cm = Qm(23);
-     let Km = null;
+     var EU = aU(434),
+       cU = aU(1641),
+       XU = aU(1577),
+       dU = aU(1484),
+       HU = aU(2476);
+     const sU = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1137-L1138` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L651-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L651-L652) · [Before (L1137-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1137-L1138)

```diff
-     function ym() {
-       Km = null
+     function hU(UU) {
+       return sU[UU]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1142-L1144` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L656) · [Before (L1142-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1142-L1144)

```diff
-       const xm = mm.getOwnedCosmeticPacks(),
-         Qm = (0, Ym.e)(mm.dailyDrop, xm);
-       return (mm, am) => (0, gm.y)(mm, am, xm) || (0, Ym.i)(Qm, mm, am)
+       return (0, HU.b)(UU) ? "outdated" : UU instanceof EU.c ? 429 === UU.httpCode ? "busy" : "server" : "offline"
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1147-L1153` → after: `L659-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L659-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L659-L665) · [Before (L1147-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1147-L1153)

```diff
-     function Fm(mm, xm) {
-       const Qm = {};
-       for (const am of Object.keys(mm)) {
-         const Xm = mm[am];
-         void 0 !== Xm && xm(am, Xm) && (Qm[am] = Xm)
-       }
-       return Qm
+     function vU(UU, pU, aU) {
+       return (0, dU.postJsonWithMetricsCookiesAndJsonResponse)(`${XU.clientSideServerUrls.indexUrl}${pU}`, aU, {
+         retries: 3
+       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", pU, UU), {
+         outcome: "failed",
+         failure: DU(UU)
+       })))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1156-L1157` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L668-L669) · [Before (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1156-L1157)

```diff
-     function bm(mm, xm) {
-       return null === Km || (0, nm.C)(mm) !== Xm.r.CUSTOMISATION || Km.account !== xm ? null : Km
+     function AU(UU) {
+       return "outcome" in UU && "failed" === UU.outcome
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1161-L1182` → after: `L673-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L673-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L673-L675) · [Before (L1161-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1161-L1182)

```diff
-       const xm = bm(Om.e.get("menuStack"), mm.whamm);
-       if (null === xm) return null;
-       const Qm = function(mm, xm, Qm, am, Xm) {
-         const Om = {},
-           nm = {};
-         let gm = !1,
-           Ym = !1;
-         for (const Km of Object.keys(mm)) {
-           const cm = mm[Km];
-           if (void 0 === cm || Qm[Km] !== am[Km]) continue;
-           const ym = Xm(Km, cm);
-           xm[Km] !== cm || ym ? (Om[Km] = cm, nm[Km] = ym, gm ||= ym) : Ym = !0
-         }
-         if (!gm) return {};
-         if (!Ym) return Om;
-         const cm = {};
- ... (6 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", UU), {
+         outcome: "refused",
+         message: UU
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1185-L1191` → after: `L678-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L678-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L678-L683) · [Before (L1185-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1185-L1191)

```diff
- 
-     function Dm(mm) {
-       (0, am.useEffect)((() => {
-         ym()
-       }), []);
-       const [xm] = (0, am.useState)((() => Vm(mm)));
-       return xm
+     async function MU(UU) {
+       const pU = await vU(UU, "/index/name/random", {});
+       return AU(pU) ? pU : "err" in pU ? nU(pU.err) : (UU.setPlayerName(pU.name), {
+         outcome: "changed",
+         name: pU.name
+       })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1193-L1198` → after: `L685-L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L685-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L685-L687) · [Before (L1193-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1193-L1198)

```diff
- 
-     function um(mm, xm, Qm) {
-       const gm = (0, am.useRef)({
-         userContext: mm,
-         state: xm,
-         scrollTop: Qm
+     async function KU(UU, pU) {
+       const aU = await vU(UU, "/index/name/update", {
+         name: pU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1200-L1220` → after: `L689-L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L689-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L689-L694) · [Before (L1200-L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1200-L1220)

```diff
-       gm.current = {
-         userContext: mm,
-         state: xm,
-         scrollTop: Qm
-       }, (0, am.useEffect)((() => () => {
-         const mm = gm.current;
-         ! function(mm, xm) {
-           const Qm = (0, nm.o)(mm, Xm.r.CUSTOMISATION) && (0, nm.C)(mm) !== Xm.r.CUSTOMISATION;
-           Km = Qm ? xm : null
-         }(Om.e.get("menuStack"), function(mm, xm, Qm, am) {
-           return {
-             ...xm,
-             account: mm.whamm,
-             scrollTop: Qm,
-             worn: {
-               ...mm.getPlayerCosmetics()
- ... (5 more removed lines; see GitHub link above)
+       return AU(aU) ? aU : "err" in aU ? nU(aU.err) : aU.nameExists ? {
+         outcome: "taken"
+       } : (UU.setPlayerName(pU), {
+         outcome: "changed",
+         name: pU
+       })
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1240-L1282` → after: `L698-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L698-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L698-L710) · [Before (L1240-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1240-L1282)

```diff
-       return 0 !== xm.seq && mm.includes(xm.tab) ? xm.tab : mm[0]
-     }
- 
-     function cm(mm, xm, Qm) {
-       let cm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const Km = (0, am.useRef)(null),
-         ym = (0, am.useRef)(null !== cm && void 0 !== cm ? cm : 0),
-         em = (0, am.useRef)(cm),
-         Fm = (0, am.useRef)(new Map),
-         bm = (0, am.useRef)(null),
-         Vm = (0, am.useRef)(null),
-         [Dm, um] = (0, am.useState)(new Set);
- 
-       function Pm() {
-         null !== Vm.current && (cancelAnimationFrame(Vm.current), Vm.current = null)
-       }
- ... (27 more removed lines; see GitHub link above)
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const EU = 1 === pU ? 1 : 10 ** (pU - 1),
+         XU = String(EU + Math.floor(aU() * (10 ** pU - EU)));
+       return `${UU.slice(0,cU.g-pU)}${XU}`
+     }
+     const bU = [1, 2, 3, 4];
+     async function CU(UU, pU) {
+       const aU = await KU(UU, pU);
+       if ("taken" !== aU.outcome) return aU;
+       for (const EU of bU) {
+         const aU = VU(pU, EU),
+           cU = await KU(UU, aU);
+         if ("taken" !== cU.outcome) return cU
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1284-L1327` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L712-L713) · [Before (L1284-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/281.js#L1284-L1327)

```diff
-       return (0, am.useEffect)((() => {
-         if (gm) return;
-         const mm = new Map;
-         for (const [Qm, am] of Fm.current) mm.set(am, Qm);
-         const xm = new IntersectionObserver((xm => {
-           const Qm = xm.filter((mm => mm.isIntersecting));
-           Qm.length > 0 && um((xm => {
-             const am = new Set(xm);
-             for (const Xm of Qm) am.add(mm.get(Xm.target));
-             return am
-           }))
-         }), {
-           root: Km.current,
-           rootMargin: "100% 0px"
-         });
-         for (const Qm of mm.keys()) xm.observe(Qm);
- ... (28 more removed lines; see GitHub link above)
+       return {
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L8)

```diff
-   39926: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Jm,
-       g: () => Am,
-       j: () => tm
+   55616: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       CharacterCustomisationUI: () => lp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L10` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L12) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L10)

```diff
-     var am = Qm(1349),
+     var EU = aU(76),
+       cU = aU(4831),
+       XU = aU(1482),
+       dU = aU(1484),
+       HU = aU(1423),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L12-L25` → after: `L14-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L14-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L14-L35) · [Before (L12-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L12-L25)

```diff
-       Om = Qm(2062),
-       nm = Qm(414),
-       gm = Qm(4953),
-       Ym = Qm(1469),
-       cm = Qm(2798),
-       Km = Qm(1934),
-       ym = Qm(2895),
-       em = Qm(4068),
-       Fm = Qm(4131),
-       bm = Qm(5557),
-       Vm = Qm(4841),
-       Dm = Qm(5799),
-       um = Qm(6176),
-       Pm = Qm(1375);
+       hU = aU(789),
+       DU = aU(428),
+       vU = aU(419),
+       AU = aU(467),
+       nU = aU(1609),
+       MU = aU(3791),
+       KU = aU(2125),
+       VU = aU(5509),
+       bU = aU(7992),
+       CU = aU(5883),
+       rU = aU(2820),
+       TU = aU(2018),
+       fU = aU(4987),
+       WU = aU(28),
+       qU = aU(55623),
+       lU = aU(2116),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L28-L30` → after: `L38-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L38-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L38-L133) · [Before (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L28-L30)

```diff
-       (0, cm.usePurchasesAllowed)(), (0, Dm.h)();
-       const Qm = xm && (0, Om.d)(nm.g.id, Date.now());
-       return (0, Vm.m)() && (!mm || Qm)
+       for (const aU of hU.o) {
+         if (!(0, KU.f)(aU)) continue;
+         UU(aU, "skin" === aU ? "skin_preview" : `${aU}_none`, !1)
+       }
+       pU()
+     }
+     aU(6117);
+     var xU = aU(2865),
+       zU = aU(5924),
+       BU = aU(3787),
+       uU = aU(3436),
+       YU = aU(2056),
+       NU = aU(2265);
+     class LU {
+       constructor() {
+         this.slots = new Map, this.before = new Map, this.accountId = null
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L35-L37` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L141-L142) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L35-L37)

```diff
-         waitingCount: xm,
-         hasHyperRank: Qm,
-         accruing: am
+         wornOutfit: pU,
+         onApply: aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L41-L94` → after: `L146-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L146-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L146-L228) · [Before (L41-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L41-L94)

```diff
-       } = (0, Ym.A)(), em = tm(Qm, am), Vm = am && (0, Om.d)(nm.g.id, Date.now()), Dm = (0, um.f)(em && Vm);
-       if (!em) return null;
-       const Jm = () => {
-           (0, bm.e)({
-             productId: gm.i.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
-         },
-         Zm = Xm()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: Dm
-         });
-       return Qm ? (0, Pm.jsxs)("div", {
-         className: Zm,
-         children: [(0, Pm.jsxs)(Km.v, {
-           className: "SeasonPassHyperUpsellButton",
- ... (38 more removed lines; see GitHub link above)
+       } = (0, nU.J)(), {
+         accountId: dU,
+         data: HU
+       } = (0, uU.f)(SU, !1), {
+         userContext: hU
+       } = (0, XU.d)();
+ 
+       function DU(UU) {
+         var aU;
+         (0, bU.d)(null !== (aU = SU.getState().data) && void 0 !== aU ? aU : [], pU, UU) ? NU.k.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): SU.save(UU, pU)
+       }
+       async function vU(UU, pU) {
+         const aU = await iU.NotificationProvider.showPromptPopup({
+             title: "homePage:deleteOutfitConfirm",
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L96-L103` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L230-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L230-L231) · [Before (L96-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L96-L103)

```diff
-             }) : (0, Pm.jsxs)("span", {
-               className: "SeasonPassHyperUpsellGiftText",
-               children: [" ", cm("general:gift")]
-             })]
-           }), Dm && (0, Pm.jsx)(um.d, {
-             className: "SeasonPassHyperUpsellTierGift",
-             source: "seasonPassTierGift"
-           })]
+             }, EU)
+           }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L108-L113` → after: `L239-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L239-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L239-L251) · [Before (L108-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L108-L113)

```diff
-     function Am(mm) {
-       (0, Om.d)(nm.g.id, Date.now()) ? (0, bm.e)({
-         productId: gm.i.id,
-         start: "me",
-         source: mm
-       }) : (0, em.t)({
+     function yU(UU, pU, aU) {
+       if ("cape" === UU) {
+         const {
+           needsSuperRankPerks: UU,
+           rank: EU
+         } = DU.d[pU];
+         return [...UU && !(0, vU.d)(aU) ? [vU.t.rank] : [], ...void 0 === EU || aU.includes(EU) ? [] : [EU]]
+       }
+       return "nameColour" !== UU || (0, QU.id)(aU, pU) ? [] : [vU.t.rank]
+     }
+ 
+     function kU() {
+       (0, JU.v)({
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L115` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L253) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L115)

```diff
-         source: mm,
+         source: "characterCustomisation",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L748-L749` → after: `L258-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L258-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L258-L288) · [Before (L748-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L748-L749)

```diff
-     function Em(mm) {
-       return mm > 0 && mm < .001 ? `<${Im.format(.001)}` : Im.format(mm)
+     function oU(UU, pU, aU, EU) {
+       const cU = UU.find((UU => !(0, vU.i)(vU.p, UU)));
+       if (void 0 === cU) return {
+         title: aU.unlockWithKey,
+         soldRankUnlocks: !0
+       };
+       if ("youtuber" === cU) return {
+         title: "homePage:youtuberCape",
+         subtitle: "homePage:youtuberCapeHow",
+         textOpts: {
+           subtitle: {
+             tierRank: EU
+           }
+         },
+         soldRankUnlocks: !1
+       };
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L754-L755` → after: `L293-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L293-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L293-L298) · [Before (L754-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L754-L755)

```diff
-         open: xm,
-         onToggle: Qm
+         rX: pU,
+         TX: aU,
+         missingRanks: EU,
+         playerRanks: cU,
+         canBuy: XU,
+         closePopup: dU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L759-L763` → after: `L302-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L302-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L302-L332) · [Before (L759-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L759-L763)

```diff
-       } = (0, cm.A)();
-       return (0, wm.jsx)(Nm.e, {
-         className: "ItemOddsToggle",
-         onClick: Qm,
-         children: am(xm ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
+       } = (0, nU.J)(), sU = (0, fU.q)(Date.now()), hU = vU.p.find((UU => cU.includes(UU.rank))), DU = HU((void 0 === hU ? sU : (0, fU.k)(hU.id)).nameKey), {
+         title: AU,
+         subtitle: MU,
+         textOpts: KU,
+         soldRankUnlocks: VU
+       } = oU(EU, cU, sU, DU), bU = XU && VU;
+       return (0, jU.jsx)(tU.i, {
+         className: "RankLockedCosmeticPopup",
+         title: AU,
+         subtitle: MU,
+         textOpts: KU,
+         confirm: bU ? {
+           text: "general:getItNow",
+           onClick: () => {
+             dU(), kU()
+           }
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L766` → after: `L335-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L335-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L335-L404) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L766)

```diff
-     const pm = (0, am.memo)((function(mm) {
+     var mU = aU(40021),
+       wU = aU(5483);
+ 
+     function OU(UU, pU) {
+       const aU = (0, MU.k)(UU, pU);
+       return void 0 === (null === aU || void 0 === aU ? void 0 : aU.colourGroup) ? null : `${aU.cosmeticPack}_${UU}_${aU.colourGroup}`
+     }
+ 
+     function Up(UU, pU) {
+       const aU = new Set,
+         EU = new Set,
+         cU = new Set;
+       for (const XU of Object.keys(MU.e[UU])) {
+         const dU = OU(UU, XU);
+         null !== dU && ((0, wU.u)(UU, XU, pU) ? (EU.add(dU), (0, wU.z)((0, MU.k)(UU, XU).cosmeticPack, pU) || cU.add(dU)) : aU.add(dU))
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L768-L769` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L406-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L406-L411) · [Before (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L768-L769)

```diff
-         note: xm,
-         groups: Qm
+         emotes: pU,
+         equippedEmoteIds: aU,
+         ownedPacks: EU,
+         onUpdateLoadout: cU,
+         onEmoteSelected: XU,
+         onEquipPreviewSkin: dU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L773-L786` → after: `L415-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L415-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L415-L427) · [Before (L773-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L773-L786)

```diff
-       } = (0, cm.A)(), Xm = (0, Um.e)();
-       return (0, wm.jsxs)("div", {
-         className: "ItemOdds",
-         role: "region",
-         "aria-label": am("itemOdds:title"),
-         tabIndex: 0,
-         children: [(0, wm.jsx)("p", {
-           className: "ItemOddsNote",
-           children: xm
-         }), (Xm ? Qm : Qm.slice(0, 1)).map((mm => (0, wm.jsxs)("section", {
-           children: [(0, wm.jsx)("h3", {
-             className: "ItemOddsRarity",
-             children: (0, wm.jsx)(fm.c, {
-               tier: mm.rarity
+       } = (0, nU.J)(), DU = new Set(aU), vU = aU.length >= hU.j;
+ 
+       function AU(UU) {
+         DU.has(UU) ? cU(aU.filter((pU => pU !== UU))) : vU || cU([...aU, UU])
+       }
+       return (0, jU.jsxs)(jU.Fragment, {
+         children: [!1, (0, jU.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, jU.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+             children: HU("emotes:equippedCount", {
+               count: aU.length,
+               max: hU.j
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L788-L806` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L429-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L429-L431) · [Before (L788-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L788-L806)

```diff
-           }), void 0 !== mm.note && (0, wm.jsx)("p", {
-             className: "ItemOddsNote",
-             children: mm.note
-           }), (0, wm.jsx)("ul", {
-             className: "ItemOddsItems",
-             children: mm.items.map(((mm, xm) => {
-               let {
-                 name: Qm,
-                 probability: am
-               } = mm;
-               return (0, wm.jsxs)("li", {
-                 children: [(0, wm.jsx)("span", {
-                   children: Qm
-                 }), (0, wm.jsx)("span", {
-                   className: "ItemOddsChance",
-                   children: Em(am)
- ... (3 more removed lines; see GitHub link above)
+           }), (0, jU.jsx)("span", {
+             className: "EmoteLoadoutSummaryHint SmallTextLight",
+             children: HU("emotes:loadoutHint")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L808-L821` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L433-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L433-L434) · [Before (L808-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L808-L821)

```diff
-         }, mm.rarity)))]
-       })
-     }));
- 
-     function lm(mm) {
-       let {
-         tickets: xm,
-         oddsOpen: Qm,
-         onToggleOdds: am
-       } = mm;
-       return (0, wm.jsxs)("div", {
-         className: "SeasonPassLotteryTickets",
-         children: [(0, wm.jsx)("div", {
-           className: "SeasonPassLotteryTicketCounts",
+         }), (0, jU.jsx)("div", {
+           className: "CharCustomisationSectionItems",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L823-L827` → after: `L436-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L436-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L436-L493) · [Before (L823-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L823-L827)

```diff
-             let [xm, Qm] = mm;
-             return (0, wm.jsxs)("span", {
-               className: "SeasonPassLotteryTicketCount SmallTextBold",
-               children: [Qm, " ", (0, wm.jsx)(fm.c, {
-                 tier: xm
+             var pU, cU;
+             let {
+               TX: dU
+             } = UU;
+             const hU = dU,
+               DU = aU.indexOf(hU),
+               nU = -1 !== DU,
+               MU = (0, wU.u)("emote", hU, EU),
+               KU = MU || !nU && vU;
+             return (0, jU.jsxs)("div", {
+               className: sU()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
+                 SelectedCharCustomPartWrapper: nU
+               }),
+               "data-click-sound": "on",
+               onClick: () => {
+                 XU(hU)
+ ... (42 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L840` → after: `L505-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L505-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L505-L508) · [Before (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L840)

```diff
-         tickets: xm
+         rX: aU,
+         TX: EU,
+         colourGroup: cU,
+         onPickColour: XU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L842-L872` → after: `L510-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L510-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L510-L525) · [Before (L842-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L842-L872)

```diff
-       const {
-         t: Qm
-       } = (0, cm.A)(), Xm = (0, am.useMemo)((() => xm.map((mm => {
-         let [xm] = mm;
-         const am = function(mm) {
-           const {
-             enchantAtLevel: xm
-           } = sm[mm].find((mm => void 0 !== mm.enchantAtLevel));
-           return (0, km.g)(xm).flatMap((mm => {
-             let {
-               item: xm,
-               weight: Qm
-             } = mm;
-             return Qm > 0 ? [{
-               levels: Zm[xm],
-               probability: Qm
- ... (15 more removed lines; see GitHub link above)
+       const dU = null === (pU = (0, MU.g)(EU)) || void 0 === pU ? void 0 : pU[1].toString(),
+         HU = cU.colours.map(((UU, pU) => ({
+           colour: UU,
+           index: pU
+         }))).sort(((UU, pU) => UU.colour.order - pU.colour.order));
+       return (0, jU.jsxs)(Dp.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         className: "CharCustomisationPiecePanel",
+         children: [(0, jU.jsx)(IU.d, {
+           className: "CharCustomisationPiecePanelIcon",
+           name: AU.Q[aU]
+         }), (0, jU.jsx)("div", {
+           className: "CharCustomisationPiecePanelColours",
+           children: HU.map((UU => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L874-L879` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L527-L528) · [Before (L874-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L874-L879)

```diff
-               loot: {
-                 item: xm,
-                 amount: am,
-                 enchantAtLevel: Xm
-               },
-               probability: Om
+               colour: pU,
+               index: aU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L881-L887` → after: `L530-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L530-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L530-L535) · [Before (L881-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L881-L887)

```diff
-             const nm = void 0 === Xm ? xm : Qm("seasonPassCurrencies:smpLotteryEnchantedItem", {
-               item: xm
-             });
-             return {
-               name: 1 === am ? nm : Qm("seasonPassCurrencies:smpLotteryItemAmount", {
-                 item: nm,
-                 amount: am
+             return (0, jU.jsx)("button", {
+               type: "button",
+               "data-pad-focusable": !0,
+               "aria-label": `${aU+1}`,
+               className: sU()("CosmeticColorOption", {
+                 CosmeticColorOptionSelected: dU === aU.toString()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L889-L890` → after: `L537-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L537-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L537-L543) · [Before (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L889-L890)

```diff
-               probability: Om
-             }
+               style: {
+                 backgroundColor: `rgb(${pU.rbg.join(",")})`
+               },
+               onClick: () => {
+                 XU(aU)
+               }
+             }, pU.rbg.join())
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L892-L896` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L545) · [Before (L892-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L892-L896)

```diff
-         }
-       }))), [xm, Qm]);
-       return (0, wm.jsx)(pm, {
-         note: Qm("seasonPassCurrencies:smpLotteryOddsNote"),
-         groups: Xm
+         })]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L899-L907` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L548-L549) · [Before (L899-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L899-L907)

```diff
-     var im = Qm(6041),
-       Wm = Qm(2798),
-       jm = Qm(2196),
-       qm = Qm(4998),
-       zm = Qm(1934),
-       Lm = Qm(7333),
-       Cm = Qm(39441),
-       Rm = Qm(5440),
-       Hm = Qm(4813);
+     var Ap = aU(46355),
+       np = aU(7609);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L911` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L553) · [Before (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L911)

```diff
-         reward: xm
+         name: pU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L915-L935` → after: `L557-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L557-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L557-L572) · [Before (L915-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L915-L935)

```diff
-       } = (0, cm.A)(), {
-         userContext: am
-       } = (0, tm.d)(), Xm = (0, Hm.d)(), Om = am.getOwnedCosmeticPacks(), nm = (0, ym.u)(xm);
-       if ("cosmetic" !== xm.kind || null === xm.pack || !Om.includes(xm.pack) || null === nm) return null;
-       const gm = function(mm, xm, Qm) {
-         if (0 === Object.keys(Qm.cosmetics).length) return null === Qm.emote ? null : (0, Rm.v)(mm).includes(Qm.emote) ? [] : [
-           ["emote", (0, Rm.f)(mm, Qm.emote)]
-         ];
-         return (0, Rm.r)(mm, Qm.cosmetics, xm)
-       }(am, Om, nm);
-       if (null === gm) return null;
-       const Ym = 0 === gm.length;
-       return (0, wm.jsxs)(zm.f, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: Ym,
-         onClick: () => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, nU.J)(), {
+         clientEscMenuOptions: EU
+       } = (0, WU.o)(["clientEscMenuOptions"]), cU = EU.ownCosmeticsInFirstPerson;
+       return (0, jU.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [aU("general:showInFirstPerson"), (0, jU.jsx)(np.b, {
+           checked: (0, Ap.d)(cU, pU),
+           onChange: UU => {
+             WU.e.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...cU,
+                 [pU]: UU.target.checked
+               }
+             })
+           }
+         })]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L938-L940` → after: `L575-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L575-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L575-L595) · [Before (L938-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L938-L940)

```diff
-     var xx = Qm(39924),
-       Qx = Qm(39926),
-       ax = Qm(6049);
+     var Kp = aU(5847),
+       Vp = aU(4937);
+     const bp = {
+       skin: "homePage:getTriedOnSkin",
+       hat: "homePage:getTriedOnHat",
+       head: "homePage:getTriedOnHead",
+       eyebrows: "homePage:getTriedOnEyebrows",
+       eyes: "homePage:getTriedOnEyes",
+       back: "homePage:getTriedOnBack",
+       body: "homePage:getTriedOnBody",
+       legs: "homePage:getTriedOnLegs",
+       shoes: "homePage:getTriedOnShoes",
+       cape: "homePage:getTriedOnCape",
+       nameColour: "homePage:getTriedOnNameColour",
+       profileEffect: "homePage:getTriedOnProfileEffect",
+       emote: "homePage:getTriedOnEmote",
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L944-L954` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L599-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L599-L602) · [Before (L944-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L944-L954)

```diff
-         reward: xm,
-         rewardKey: Qm,
-         tileState: Xm,
-         claiming: Om,
-         hasHyperRank: nm,
-         skipPrice: gm,
-         confirmedSkipPrice: Ym,
-         boostChoice: Km,
-         onClaim: ym,
-         closePreview: em,
-         reopenPreview: Fm
+         get: {
+           kind: pU,
+           pack: aU
+         }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L957-L1037` → after: `L605-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L605-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L605-L616) · [Before (L957-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L957-L1037)

```diff
-         t: bm,
-         selectedLanguage: Dm
-       } = (0, cm.A)(), um = (0, Wm.usePurchasesAllowed)(), [Pm, tm] = (0, am.useState)(!1), [Jm, Zm] = (0, am.useState)(null), km = (0, am.useRef)(!1), om = (0, am.useRef)(!0), Sm = (0, am.useRef)(Qm);
-       Sm.current = Qm;
-       const {
-         tier: Tm
-       } = Qm, rm = (0, ax.e)(xm);
-       (0, am.useEffect)((() => (om.current = !0, () => {
-         om.current = !1
-       })), []), (0, am.useEffect)((() => {
-         null === Ym || km.current || (km.current = !0, tm(!0), (0, xx.e)(Tm, Ym).then((mm => {
-           om.current ? (tm(!1), Zm(mm)) : null !== mm && jm.i.showMessage({
-             translationKey: mm
-           })
-         })))
-       }), [Ym, Tm]);
- ... (65 more removed lines; see GitHub link above)
+         t: EU
+       } = (0, nU.J)();
+       return (0, jU.jsxs)(TU.J, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, Kp.g)(aU, "triedOnGet")
+         },
+         children: [(0, jU.jsx)(IU.d, {
+           name: "store"
+         }), "characters" === pU ? EU("homePage:getPack", {
+           name: (0, Vp.h)(aU)
+         }) : EU(bp[pU])]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1040-L1042` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L619) · [Before (L1040-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1040-L1042)

```diff
-     var Ox = Qm(5425),
-       nx = Qm(5778);
-     let gx = null;
+     var rp = aU(5489);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1045-L1049` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L622-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L622-L624) · [Before (L1045-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1045-L1049)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       vx((0, wm.jsx)(yx, {
-         reward: mm,
-         rewardKey: xm,
-         confirmedSkipPrice: Qm
+       return Object.entries(pU).some((pU => {
+         let [aU, EU] = pU;
+         return (0, rp.d)(UU, aU, EU)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1054-L1064` → after: `L629-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L629-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L629-L635) · [Before (L1054-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1054-L1064)

```diff
-       const xm = Km.NotificationProvider.showCustomPopup({
-         body: mm
-       });
-       gx = xm, xm.getResult().finally((() => {
-         gx === xm && (gx = null)
-       }))
-     }
- 
-     function cx() {
-       var mm;
-       null === (mm = gx) || void 0 === mm || mm.tearDownNotification()
+       let {
+         locked: pU,
+         children: aU
+       } = UU;
+       return pU ? (0, jU.jsx)(Wp, {
+         children: aU
+       }) : aU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1077-L1079` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L641) · [Before (L1077-L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1077-L1079)

```diff
-         reward: Qm,
-         rewardKey: Xm,
-         confirmedSkipPrice: gm
+         children: aU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1082-L1084` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L644-L645) · [Before (L1082-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1082-L1084)

```diff
-         t: Ym,
-         selectedLanguage: Km
-       } = (0, cm.A)(), {
+         t: EU
+       } = (0, nU.J)(), {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1086-L1096` → after: `L647-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L647-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L647-L650) · [Before (L1086-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1086-L1096)

```diff
-       } = (0, tm.d)(), Jm = (0, Fm.i)("listen"), Zm = "loaded" === Jm.status ? Jm.view : null, km = (0, ym.y)(Qm), om = (0, am.useMemo)((() => null === km ? (0, ym.u)(Qm) : null), [Qm, km]), {
-         tier: Sm,
-         track: Tm
-       } = Xm, rm = null !== Zm && Sm === Zm.config.tierCount, dm = null !== (xm = null === Zm || void 0 === Zm ? void 0 : Zm.tileState(Xm)) && void 0 !== xm ? xm : null, sm = (0, bm.c)((0, ym.q)(Qm)), Gm = (0, Ox.v)(), fm = (0, am.useMemo)((() => (0, ym.t)(Qm)), [Qm]), [hm, Um] = … [truncated]
-         bonuses: Em,
-         loading: Bm
-       } = (0, nx.b)(null !== Im), pm = null === Im ? void 0 : Em.get(Im), Wm = (null === pm || void 0 === pm ? void 0 : pm.track) === Tm ? "held" : dm;
-       return (0, wm.jsxs)("div", {
-         className: Om()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Tm}`, {
-           SeasonPassRewardPreviewFinal: rm,
-           SeasonPassRewardPreviewLottery: null !== fm
+       } = (0, XU.d)(), dU = null !== (pU = cU.dailyDrop) && void 0 !== pU && pU.hidden ? EU("dailyDrop:lockedFromHidden") : EU("dailyDrop:lockedFrom");
+       return (0, jU.jsx)(sp.g, {
+         tooltipInner: (0, jU.jsx)(jU.Fragment, {
+           children: dU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1098-L1167` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L652) · [Before (L1098-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1098-L1167)

```diff
-         children: [(0, wm.jsx)(Dm.c, {
-           children: (0, ym.n)(Qm, Ym, Km.code)
-         }), (0, wm.jsxs)("div", {
-           className: "SeasonPassRewardPreviewHeader",
-           children: [(0, wm.jsx)("span", {
-             className: "SeasonPassRewardPreviewTier SmallTextBold",
-             children: Ym("seasonPass:previewTier", {
-               tier: Sm
-             })
-           }), (0, wm.jsxs)("span", {
-             className: "SeasonPassRewardPreviewTrack SmallTextBold",
-             children: ["hyper" === Tm ? (0, wm.jsx)(Am.c, {}) : (0, wm.jsx)(Vm.d, {
-               name: "star"
-             }), Ym("hyper" === Tm ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
-           }), rm && (0, wm.jsx)("span", {
-             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
- ... (54 more removed lines; see GitHub link above)
+         children: aU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1170-L1171` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L655-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L655-L657) · [Before (L1170-L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1170-L1171)

```diff
- 
-     function ex(mm, xm, Qm, am, Xm) {
+     var qp = aU(40312);
+     const lp = (0, EU.memo)((function(UU) {
+       var pU, aU, HU, uU, YU, NU;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1173-L1174` → after: `L659-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L659-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L659-L661) · [Before (L1173-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1173-L1174)

```diff
-         tier: Om,
-         track: nm
+         sections: LU,
+         jump: GU,
+         onSectionShown: SU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1176-L1191` → after: `L663-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L663-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L663-L692) · [Before (L1176-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1176-L1191)

```diff
-       const gm = "hyper" === nm && !xm.state.hasHyperRank;
-       switch (am) {
-         case "held":
-           return "superGemBonus" === Xm.kind ? mm("superGemBonuses:previewHeld", {
-             bonus: Xm.bonusGems.toLocaleString()
-           }) : mm("seasonPass:claimed");
-         case "claimed":
-           return mm("seasonPass:claimed");
-         case "claimable":
-           return "superGemBonus" === Xm.kind ? mm("superGemBonuses:previewClaimable") : mm("seasonPass:previewClaimable");
-         case "needsHyper":
-           return mm("seasonPass:previewNeedsHyper");
-         default:
-           return (0, em.o)(xm) ? mm(gm ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
-             tier: Om
-           }) : mm("seasonPass:seasonOver")
+       const {
+         t: QU
+       } = (0, nU.J)(), {
+         userContext: tU,
+         isUserContextUpdating: JU
+       } = (0, XU.d)(), oU = (0, cU.e)(), {
+         gameState: Up
+       } = (0, WU.o)(["gameState"]), pp = (0, qp.k)(tU), [Ep, dp] = (0, EU.useState)(null !== (pU = null === pp || void 0 === pp ? void 0 : pp.triedOn) && void 0 !== pU ? pU : {}), [Hp, sp] = (0, EU.useState)(null !== (aU = null === pp || void 0 === pp ? void 0 : pp.colourIdx) &&  … [truncated]
+         previewEmote: Kp,
+         triggerEmote: Vp
+       } = (0, CU.f)(), bp = (0, EU.useRef)(hU.o.reduce(((UU, pU) => (UU[pU] = (0, VU.b)(pU), UU)), {})), Wp = (0, EU.useRef)(!1), lp = (0, EU.useRef)(null), {
+         listRef: Rp,
+         listProps: Fp,
+         isSectionDrawn: Pp,
+         sectionRef: Ip,
+         scrollTop: Zp
+ ... (14 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1195-L1198` → after: `L695-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L695-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L695-L709) · [Before (L1195-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1195-L1198)

```diff
-     function Fx(mm) {
-       return void 0 !== mm && !((xm = mm).endsWith("_none") || xm === Ym.f);
-       var xm
-     }
+       function Lp(UU, pU, aU) {
+         var EU;
+         bp.current = {
+           ...bp.current,
+           [UU]: pU
+         }, oU(), aU && (0, mU.b)(tU, [
+           [UU, pU]
+         ]);
+         const cU = (0, MU.g)(pU),
+           XU = OU(UU, pU);
+         cU && null !== XU && sp((UU => ({
+           ...UU,
+           [XU]: parseInt(cU[1])
+         }))), null !== (EU = lp.current) && void 0 !== EU && EU.isReady() && lp.current.updateCosmetic(UU, pU)
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1200-L1229` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L711-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L711-L713) · [Before (L1200-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1200-L1229)

```diff
-     function bx(mm) {
-       let {
-         outfit: xm,
-         fallback: Qm
-       } = mm;
-       const {
-         userContext: Xm
-       } = (0, tm.d)(), Om = (0, am.useRef)(null), {
-         previewEmote: nm,
-         playEmote: Ym
-       } = (0, Jm.f)(), [cm, Km] = (0, am.useState)(!1), ym = xm.emote, em = Fx(xm.cosmetics.cape) || Fx(xm.cosmetics.back) ? gm.c.showcase.yaw : null;
-       return cm && void 0 !== Qm ? Qm : (0, wm.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, wm.jsx)(um.b, {
-           ref: Om,
-           framing: "showcase",
- ... (14 more removed lines; see GitHub link above)
+       function Gp(UU) {
+         (0, bU.e)(UU, Ep) ? dp({}): dp({
+           ...UU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1231-L1247` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L715) · [Before (L1231-L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1231-L1247)

```diff
-       })
-     }
-   },
-   39924: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => em,
-       e: () => Fm
-     });
-     Qm(6185);
-     var am = Qm(54),
-       Xm = Qm(1969),
-       Om = Qm(5522),
-       nm = Qm(6015),
-       gm = Qm(5364),
-       Ym = Qm(5597),
-       cm = Qm(6041),
- ... (1 more removed lines; see GitHub link above)
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1249-L1257` → after: `L717-L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L717-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L717-L724) · [Before (L1249-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1249-L1257)

```diff
-     function ym(mm) {
-       let {
-         cancel: xm
-       } = mm;
-       const Qm = null === (0, gm.c)();
-       return (0, am.useEffect)((() => {
-         Qm && xm()
-       }), [Qm]), null
-     }
+       function Sp(UU) {
+         dp((pU => {
+           const aU = {
+             ...pU
+           };
+           return delete aU[UU], aU
+         }))
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1259-L1264` → after: `L726-L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L726-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L726-L871) · [Before (L1259-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1259-L1264)

```diff
-     function em(mm, xm, Qm, am, Xm) {
-       return (0, Ym.m)(mm("seasonPass:skipTitle"), (Xm => (0, Km.jsxs)(Km.Fragment, {
-         children: [(0, Km.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, Km.jsx)(cm.d, {
-             reward: Qm
+       function ip(UU) {
+         Object.keys(Ep).length > 0 && dp({});
+         const pU = (0, wU.m)(UU, bp.current, jp, Qp);
+         for (const [aU, EU] of pU) Lp(aU, EU, !1);
+         pU.length > 0 && (0, mU.b)(tU, pU)
+       }(0, rU.b)("cosmeticsUpdated", (UU => {
+         let pU = !1;
+         for (const {
+             local: aU,
+             rX: EU,
+             TX: cU
+           }
+           of UU) {
+           if (!aU) return;
+           pU = !0, Wp.current || Lp(EU, cU, !1), oU()
+         }
+ ... (130 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1266-L1275` → after: `L873-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L873-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L873-L1040) · [Before (L1266-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1266-L1275)

```diff
-         }), (0, Km.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, Km.jsx)("b", {
-             children: mm("seasonPass:skipCardTitle", {
-               tier: am
-             })
-           }), (0, Km.jsx)("span", {
-             children: mm("seasonPass:skipCardDetail", {
-               reward: (0, nm.n)(Qm, mm, xm)
-             })
+         }, pU)
+       }
+ 
+       function Ha(UU) {
+         return (0, jU.jsxs)(jU.Fragment, {
+           children: [("cape" === UU || "nameColour" === UU) && !(0, vU.d)(kp) && (0, jU.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, jU.jsx)(fU.h, {}), QU((0, fU.q)(Date.now()).unlockWithKey), Jp && (0, jU.jsx)(TU.j, {
+               onClick: () => {
+                 kU()
+               },
+               children: QU("general:getItNow")
+             })]
+           }), "characters" === UU && (0, jU.jsxs)(jU.Fragment, {
+             children: [!1, (0, jU.jsx)(eU, {
+               wornOutfit: (0, bU.p)(bp.current),
+ ... (152 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1277-L1288` → after: `L1042-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1042-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1042-L1044) · [Before (L1277-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1277-L1288)

```diff
-         }), (0, Km.jsx)(ym, {
-           cancel: Xm
-         })]
-       })), Xm, "seasonPassSkip")
-     }
-     async function Fm(mm, xm) {
-       const Qm = await gm.b.skipToTier(mm, xm);
-       return Om.premiumCurrencyWalletStore.refresh(), null === Qm && (0, Xm.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${mm}:${xm}`
-       }), Qm
-     }
+         })
+       })
+     }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1290` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1046) · [Before (L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1290)

```diff
-   39441: (mm, xm, Qm) => {
+   40021: (UU, pU, aU) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1292-L1293` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1048-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1048-L1049) · [Before (L1292-L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1292-L1293)

```diff
-       e: () => gm,
-       f: () => nm
+       b: () => HU,
+       c: () => dU
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1295-L1296` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1051-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1051-L1052) · [Before (L1295-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1295-L1296)

```diff
-     var am = Qm(2695),
-       Xm = Qm(1994);
+     var EU = aU(2760),
+       cU = aU(2056);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1319-L1320` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1075-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1075-L1076) · [Before (L1319-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1319-L1320)

```diff
-             CQ: xm,
-             RQ: Qm
+             rX: pU,
+             TX: aU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1326` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1082) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1326)

```diff
-             CQ: Xm
+             rX: cU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1331` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1087) · [Before (L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1331)

```diff
-                 CQ: am
+                 rX: EU
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1337` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1093) · [Before (L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1337)

```diff
-         const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
+         const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1374-L1375` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1130-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1130-L1131) · [Before (L1374-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1374-L1375)

```diff
-           CQ: Qm,
-           RQ: Xm
+           rX: aU,
+           TX: cU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1379` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1135) · [Before (L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1379)

```diff
-   39737: (mm, xm, Qm) => {
+   40312: (UU, pU, aU) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1381` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1137) · [Before (L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1381)

```diff
-       e: () => em,
+       b: () => CU,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1384-L1385` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1140-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1140-L1141) · [Before (L1384-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1384-L1385)

```diff
-       h: () => cm,
-       l: () => Ym
+       k: () => rU,
+       m: () => fU
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1387-L1462` → after: `L1143-L1150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1143-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1143-L1150) · [Before (L1387-L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1387-L1462)

```diff
-     var am = Qm(135);
-     const Xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       Om = {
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
+     var EU = aU(76),
+       cU = aU(467),
+       XU = aU(28),
+       dU = aU(1436),
+       HU = aU(5483),
+       sU = aU(5489),
+       hU = aU(31);
+     let DU = null;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1464-L1468` → after: `L1152-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1152-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1152-L1154) · [Before (L1464-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1464-L1468)

```diff
-     function nm(mm) {
-       var xm;
-       return null !== (xm = Om[mm]) && void 0 !== xm ? xm : {
-         translationKey: ""
-       }
+     function vU(UU, pU) {
+       const aU = (0, dU.m)(UU, cU.t.CUSTOMISATION) && (0, dU.B)(UU) !== cU.t.CUSTOMISATION;
+       DU = aU ? pU : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1524` → after: `L1158-L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1158-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1158-L1162) · [Before (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1524)

```diff
-       return Xm.includes(mm)
+       null === DU || (0, dU.m)(UU, cU.t.CUSTOMISATION) || (DU = null)
+     }
+ 
+     function nU() {
+       DU = null
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1528-L1529` → after: `L1166-L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1166-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1166-L1199) · [Before (L1528-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1528-L1529)

```diff
-       var xm;
-       return !0 === (null === mm || void 0 === mm || null === (xm = mm.customAttributes) || void 0 === xm ? void 0 : xm.cannotEnchant)
+       const pU = UU.getOwnedCosmeticPacks(),
+         aU = (0, sU.c)(UU.dailyDrop, pU);
+       return (UU, EU) => (0, HU.u)(UU, EU, pU) || (0, sU.d)(aU, UU, EU)
+     }
+ 
+     function KU(UU, pU) {
+       const aU = {};
+       for (const EU of Object.keys(UU)) {
+         const cU = UU[EU];
+         void 0 !== cU && pU(EU, cU) && (aU[EU] = cU)
+       }
+       return aU
+     }
+ 
+     function VU(UU, pU, aU, EU, cU) {
+       const XU = {},
+ ... (18 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1533-L1552` → after: `L1203-L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1203-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1203-L1205) · [Before (L1533-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1533-L1552)

```diff
-       const xm = Math.sin(mm / 80),
-         Qm = mm => {
-           if (mm <= 0) return 0;
-           if (mm > 1) return 1;
-           let xm = 0;
-           const Qm = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let am = 0; am < Qm.length; am++) {
-             xm += (am % 2 === 0 ? 1 : -1) * Qm[am] * Math.pow(mm, 2 + am) / (2 + am)
-           }
-           return 72 * xm
-         },
-         am = .3 - .78 * xm,
-         Xm = .5 - .78 * xm,
-         Om = .6 - .7 * xm,
-         nm = .8 - .6 * xm;
-       let gm = Qm(am),
- ... (4 more removed lines; see GitHub link above)
+       const pU = bU(XU.e.get("menuStack"), UU.whamm);
+       if (null === pU) return null;
+       const aU = VU(pU.triedOn, pU.lockedThen, pU.worn, UU.getPlayerCosmetics(), MU(UU));
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1554-L1558` → after: `L1207-L1208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1207-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1207-L1208) · [Before (L1554-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1554-L1558)

```diff
-         commonProb: gm,
-         uncommonProb: Ym,
-         rareProb: cm,
-         epicProb: Km,
-         legendaryProb: 1 - (Km + cm + Ym + gm)
+         ...pU,
+         triedOn: aU
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1563-L1585` → after: `L1213-L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1213-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1213-L1217) · [Before (L1563-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1563-L1585)

```diff
-       const {
-         commonProb: xm,
-         uncommonProb: Qm,
-         rareProb: am,
-         epicProb: Xm,
-         legendaryProb: Om
-       } = Km(mm);
-       return [{
-         item: "Tier 1",
-         weight: xm
-       }, {
-         item: "Tier 2",
-         weight: Qm
-       }, {
-         item: "Tier 3",
-         weight: am
- ... (7 more removed lines; see GitHub link above)
+       (0, EU.useEffect)((() => {
+         nU()
+       }), []);
+       const [pU] = (0, EU.useState)((() => CU(UU)));
+       return pU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1588-L1592` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1220) · [Before (L1588-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1588-L1592)

```diff
-     function em(mm, xm) {
-       const {
-         min: Qm,
-         max: Xm
-       } = gm[mm][xm], Om = am.c.sampleUniformIntDistribution(Qm, Xm, "includeMax");
+     function TU(UU, pU, aU, EU) {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1594-L1595` → after: `L1222-L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1222-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1222-L1350) · [Before (L1594-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1594-L1595)

```diff
-         ...Km(Om),
-         level: Om
+         ...pU,
+         account: UU.whamm,
+         scrollTop: aU,
+         worn: {
+           ...UU.getPlayerCosmetics()
+         },
+         lockedThen: KU(pU.triedOn, EU)
+       }
+     }
+ 
+     function fU(UU, pU, aU) {
+       const cU = (0, EU.useRef)({
+         userContext: UU,
+         state: pU,
+         scrollTop: aU
+       });
+ ... (113 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1599-L1600` → after: `L1354-L1397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1354-L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1354-L1397) · [Before (L1599-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/282.js#L1599-L1600)

```diff
-   39939: () => {},
-   39941: () => {}
+   40413: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => hU,
+       h: () => sU,
+       k: () => HU
+     });
+     var EU = aU(139);
+     const cU = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let XU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       dU = cU;
+     new Map, new Map, new Map;
+ 
+     function HU(UU) {
+       var pU;
+       return null !== (pU = (0, EU.c)(XU, UU)) && void 0 !== pU ? pU : null
+     }
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [283, 284];
+ export const ids = [283];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L8) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L6)

```diff
-   39464: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       GemsBought: () => Wm
+   40514: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => TU,
+       f: () => fU,
+       j: () => rU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L9` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L10) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L9)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
+     var EU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L11-L25` → after: `L12-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L12-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L12-L743) · [Before (L11-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L11-L25)

```diff
-       nm = Qm(1469),
-       gm = Qm(3821),
-       Ym = Qm(39467),
-       cm = Qm(7663),
-       Km = Qm(4998),
-       ym = Qm(5896),
-       em = Qm(4073),
-       Fm = Qm(6747),
-       bm = Qm(5689),
-       Vm = Qm(3370),
-       Dm = Qm(5522),
-       um = Qm(5530),
-       Pm = Qm(1375);
-     const tm = (0, am.forwardRef)((function(mm, xm) {
-         var Qm, am;
+       XU = aU(2132),
+       dU = aU(419),
+       HU = aU(4990),
+       sU = aU(1609),
+       hU = aU(2865),
+       DU = aU(2018),
+       vU = aU(2955),
+       AU = aU(4122),
+       nU = aU(4201),
+       MU = aU(5590),
+       KU = aU(4876),
+       VU = aU(5854),
+       bU = aU(6271),
+       CU = aU(1455);
+ 
+     function rU(UU, pU) {
+ ... (716 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L27` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L745-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L745-L746) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L27)

```diff
-           counting: Xm
+           item: pU,
+           weight: aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L29-L42` → after: `L748-L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L748-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L748-L762) · [Before (L29-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L29-L42)

```diff
-         const Om = null !== (Qm = null === (am = (0, Vm.f)(Dm.premiumCurrencyWalletStore, !1).data) || void 0 === am ? void 0 : am.balance) && void 0 !== Qm ? Qm : null,
-           nm = (0, um.l)(um.b, null !== Om && void 0 !== Om ? Om : 0, Xm);
-         return (0, Pm.jsx)("div", {
-           ref: xm,
-           className: "GemsBoughtWallet",
-           children: (0, Pm.jsx)(Km.j, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === Om ? null : nm
-           })
-         })
-       })),
-       Jm = 520,
-       Am = 220,
-       Zm = 100;
+         return aU > 0 ? [{
+           levels: WU[pU],
+           probability: aU
+         }] : []
+       }))
+     }
+     var BU = aU(5902),
+       uU = aU(1628),
+       YU = aU(7997),
+       NU = aU(3166),
+       LU = aU(1455);
+     const GU = new Intl.NumberFormat(uU.c.ENGLISH, {
+       style: "percent",
+       maximumFractionDigits: 1
+     });
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L44-L51` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L764-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L764-L765) · [Before (L44-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L44-L51)

```diff
-     function km(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const am = Ym.soundManager.play(mm, xm);
-         1 !== Qm && am.rate(Qm)
-       } catch (am) {
-         console.warn("[gems-bought] a sound failed to play", am)
-       }
+     function SU(UU) {
+       return UU > 0 && UU < .001 ? `<${GU.format(.001)}` : GU.format(UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L55-L61` → after: `L769-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L769-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L769-L780) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L55-L61)

```diff
-       const xm = mm.getBoundingClientRect();
-       if (0 === xm.width || 0 === xm.height) return !1;
-       for (const Qm of document.elementsFromPoint(xm.left + xm.width / 2, xm.top + xm.height / 2))
-         if (null === Qm.closest(".GemsBoughtScreen")) {
-           if (mm.contains(Qm)) return !0;
-           if (!Tm(Qm)) return !1
-         } return !1
+       let {
+         open: pU,
+         onToggle: aU
+       } = UU;
+       const {
+         t: EU
+       } = (0, hU.J)();
+       return (0, LU.jsx)(NU.d, {
+         className: "ItemOddsToggle",
+         onClick: aU,
+         children: EU(pU ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L63` → after: `L782-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L782-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L782-L826) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L63)

```diff
-     const Sm = .9;
+     const jU = (0, EU.memo)((function(UU) {
+       let {
+         note: pU,
+         groups: aU
+       } = UU;
+       const {
+         t: EU
+       } = (0, hU.J)(), cU = (0, YU.e)();
+       return (0, LU.jsxs)("div", {
+         className: "ItemOdds",
+         role: "region",
+         "aria-label": EU("itemOdds:title"),
+         tabIndex: 0,
+         children: [(0, LU.jsx)("p", {
+           className: "ItemOddsNote",
+           children: pU
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L66-L71` → after: `L829-L851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L829-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L829-L851) · [Before (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L66-L71)

```diff
-       return !(mm instanceof HTMLImageElement || mm instanceof HTMLCanvasElement || mm instanceof HTMLVideoElement || mm instanceof HTMLIFrameElement || mm instanceof SVGElement) && [null, "::before", "::after"].every((xm => function(mm) {
-         var xm;
-         if ("none" !== mm.backgroundImage) return !1;
-         const Qm = null === (xm = /rgba?\(([^)]*)\)/.exec(mm.backgroundColor)) || void 0 === xm ? void 0 : xm[1].split(/[\s,/]+/).filter(Boolean)[3];
-         return "transparent" === mm.backgroundColor || void 0 !== Qm && Number(Qm) < Sm
-       }(getComputedStyle(mm, xm))))
+       let {
+         tickets: pU,
+         oddsOpen: aU,
+         onToggleOdds: EU
+       } = UU;
+       return (0, LU.jsxs)("div", {
+         className: "SeasonPassLotteryTickets",
+         children: [(0, LU.jsx)("div", {
+           className: "SeasonPassLotteryTicketCounts",
+           children: pU.map((UU => {
+             let [pU, aU] = UU;
+             return (0, LU.jsxs)("span", {
+               className: "SeasonPassLotteryTicketCount SmallTextBold",
+               children: [aU, " ", (0, LU.jsx)(BU.c, {
+                 tier: pU
+               })]
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L76-L81` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L856) · [Before (L76-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L76-L81)

```diff
-         flight: xm,
-         count: Qm,
-         total: Xm,
-         endAfterMs: Om = Zm,
-         takeHeld: nm,
-         onDone: gm
+         tickets: pU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L83-L142` → after: `L858-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L858-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L858-L867) · [Before (L83-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L83-L142)

```diff
-       const Ym = (0, am.useRef)([]),
-         cm = (0, am.useRef)(gm);
-       cm.current = gm;
-       const ym = (0, am.useRef)(nm);
-       ym.current = nm;
-       const em = (0, am.useRef)(null);
-       return (0, am.useEffect)((() => {
-         if (null === xm) return;
-         const {
-           landing: mm,
-           fromX: am,
-           fromY: nm
-         } = xm, gm = mm.getBoundingClientRect(), Km = gm.left + gm.width / 2, Fm = gm.top + gm.height / 2, bm = null === em.current;
-         em.current ??= ym.current();
-         const Vm = em.current > 0 ? em.current : Xm,
-           Dm = Math.floor(Vm / Qm);
- ... (44 more removed lines; see GitHub link above)
+       const {
+         t: aU
+       } = (0, hU.J)(), cU = (0, EU.useMemo)((() => pU.map((UU => {
+         let [pU] = UU;
+         const EU = zU(pU).map((UU => {
+           let {
+             levels: pU,
+             probability: aU
+           } = UU;
+           return `${pU}\xa0(${SU(aU)})`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L144-L147` → after: `L869-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L869-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L869-L893) · [Before (L144-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L144-L147)

```diff
-         return () => {
-           clearTimeout(Pm);
-           for (const mm of Zm) mm.onfinish = null, mm.cancel();
-           um.e.addInFlight(um.b, -tm)
+         return {
+           rarity: pU,
+           note: aU("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
+             odds: EU.join(", ")
+           }),
+           items: xU(pU).map((UU => {
+             let {
+               loot: {
+                 item: pU,
+                 amount: EU,
+                 enchantAtLevel: cU
+               },
+               probability: XU
+             } = UU;
+             const dU = void 0 === cU ? pU : aU("seasonPassCurrencies:smpLotteryEnchantedItem", {
+               item: pU
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L149-L158` → after: `L895-L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L895-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L895-L898) · [Before (L149-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L149-L158)

```diff
-       }), [xm, Qm, Xm, Om]), (0, Pm.jsx)(Pm.Fragment, {
-         children: Array.from({
-           length: Qm
-         }, ((mm, xm) => (0, Pm.jsx)("div", {
-           ref: mm => {
-             Ym.current[xm] = mm
-           },
-           className: "GemsBoughtFlyingGem",
-           children: (0, Pm.jsx)(Km.l, {})
-         }, xm)))
+       }))), [pU, aU]);
+       return (0, LU.jsx)(jU, {
+         note: aU("seasonPassCurrencies:smpLotteryOddsNote"),
+         groups: cU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L161-L234` → after: `L901-L909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L901-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L901-L909) · [Before (L161-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L161-L234)

```diff
-     var dm = Qm(5683);
-     const sm = 2600,
-       Gm = 1900,
-       fm = 260,
-       hm = 600,
-       Um = 600,
-       Nm = 600,
-       wm = new Set(["Escape", "Enter", " "]),
-       Im = 240,
-       Em = 250,
-       Bm = 580,
-       pm = 920,
-       lm = 1200,
-       Mm = [
-         [-90, 1],
-         [-150, .9],
- ... (58 more removed lines; see GitHub link above)
+     var tU = aU(6098),
+       JU = aU(2865),
+       yU = aU(2265),
+       kU = aU(5038),
+       oU = aU(2018),
+       gU = aU(7481),
+       mU = aU(40021),
+       wU = aU(5483),
+       OU = aU(4831);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L239` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L913) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L239)

```diff
-         bought: Qm
+         reward: pU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L243-L259` → after: `L917-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L917-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L917-L934) · [Before (L243-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L243-L259)

```diff
-       } = (0, nm.A)(), [Vm, Dm] = (0, am.useState)("load"), [Jm, Am] = (0, am.useState)(null), [Zm, Sm] = (0, am.useState)(!1), [Tm] = (0, am.useState)(gm.d), Wm = (0, am.useRef)(null), jm = (0, am.useRef)(null), qm = (0, am.useRef)(Vm);
-       qm.current = Vm;
-       const zm = null !== (xm = im[Qm.tier]) && void 0 !== xm ? xm : im[0],
-         Lm = em.b[Qm.tier],
-         Cm = Qm.bonus > 0 && null !== Qm.bonusTrack,
-         [Rm, Hm] = (0, am.useState)(Tm);
-       (0, Fm.e)(Rm ? "unseen" : null), (0, am.useEffect)((() => {
-         const mm = setTimeout((() => {
-           Hm(!0)
-         }), Em + 100);
-         return () => {
-           clearTimeout(mm)
-         }
-       }), []);
-       const mx = !Tm && void 0 !== Qm.heldInWallet,
-         xx = (0, am.useRef)(null),
- ... (1 more removed lines; see GitHub link above)
+       } = (0, hU.J)(), {
+         userContext: EU
+       } = (0, rU.d)(), cU = (0, OU.e)(), XU = EU.getOwnedCosmeticPacks(), dU = (0, vU.v)(pU);
+       if ("cosmetic" !== pU.kind || null === pU.pack || !XU.includes(pU.pack) || null === dU) return null;
+       const HU = pp(EU, XU, dU);
+       if (null === HU) return null;
+       const sU = 0 === HU.length;
+       return (0, LU.jsxs)(oU.c, {
+         className: "SeasonPassRewardPreviewEquip",
+         disabled: sU,
+         onClick: () => {
+           (0, mU.b)(EU, HU), cU()
+         },
+         children: [sU && (0, LU.jsx)(KU.d, {
+           name: "check"
+         }), aU(sU ? "seasonPass:equipped" : "seasonPass:equip")]
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L261-L280` → after: `L936-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L936-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L936-L943) · [Before (L261-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L261-L280)

```diff
-       function Xx() {
-         var mm;
-         let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== qm.current) return;
-         const Qm = mx ? function() {
-           for (const mm of um.e.getLandings(um.b))
-             if (om(mm)) return mm;
-           return null
-         }() : null;
-         if (mx && null === Qm && null === xx.current && !xm) return Sm(!0), void setTimeout((() => {
-           gx.current(!0)
-         }));
-         const am = null !== Qm && void 0 !== Qm ? Qm : mx ? xx.current : null,
-           Xm = null === (mm = Wm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
-         null !== am && void 0 !== Xm ? (ax(null === Qm), Am({
-           landing: am,
- ... (4 more removed lines; see GitHub link above)
+     function pp(UU, pU, aU) {
+       return 0 === Object.keys(aU.cosmetics).length ? null === aU.emote ? null : (0, wU.t)(UU).includes(aU.emote) ? [] : [
+         ["emote", (0, wU.i)(UU, aU.emote)]
+       ] : (0, wU.r)(UU, aU.cosmetics, pU)
+     }
+     var ap = aU(40507),
+       Ep = aU(40514),
+       cp = aU(6107);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L282-L286` → after: `L945-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L945-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L945-L962) · [Before (L282-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L282-L286)

```diff
-       function Ox() {
-         const mm = jm.current;
-         "fly" === qm.current ? (0, bm.j)(Qm) : "show" === qm.current && null !== mm && performance.now() - mm >= Nm && Xx()
-       }
-       const nx = (0, am.useRef)(Ox);
+     function Xp(UU) {
+       let {
+         reward: pU,
+         rewardKey: aU,
+         tileState: cU,
+         claiming: XU,
+         hasHyperRank: dU,
+         skipPrice: HU,
+         confirmedSkipPrice: sU,
+         boostChoice: DU,
+         onClaim: vU,
+         closePreview: AU,
+         reopenPreview: nU
+       } = UU;
+       const {
+         t: MU,
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L288-L299` → after: `L964-L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L964-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L964-L972) · [Before (L288-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L288-L299)

```diff
-       const gx = (0, am.useRef)(Xx);
-       gx.current = Xx, (0, am.useEffect)((() => {
-         const mm = document.activeElement;
-         mm instanceof HTMLElement && !mm.matches("input, textarea, [contenteditable]") && mm.blur();
-         const xm = mm => {
-           (wm.has(mm.key) || "Tab" === mm.key) && (mm.preventDefault(), mm.stopImmediatePropagation(), wm.has(mm.key) && !mm.repeat && nx.current())
-         };
-         return window.addEventListener("keydown", xm, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("keydown", xm, {
-             capture: !0
+       const {
+         tier: FU
+       } = aU, PU = (0, cp.e)(pU);
+       (0, EU.useEffect)((() => (lU.current = !0, () => {
+         lU.current = !1
+       })), []), (0, EU.useEffect)((() => {
+         null === sU || qU.current || (qU.current = !0, rU(!0), (0, ap.g)(FU, sU).then((UU => {
+           lU.current ? (rU(!1), WU(UU)) : null !== UU && yU.k.showMessage({
+             translationKey: UU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L301-L363` → after: `L974-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L974-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L974-L1033) · [Before (L301-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L301-L363)

```diff
-         }
-       }), []);
-       const [Yx, vx] = (0, am.useState)(!1);
-       (0, am.useEffect)((() => {
-         let mm = !0;
-         const xm = () => {
-             mm && vx(!0)
-           },
-           Qm = setTimeout(xm, Um),
-           am = Wm.current;
-         am && am.decode().then(xm, xm);
-         for (const Xm of dm.d) Ym.soundManager.preload(Xm);
-         return () => {
-           mm = !1, clearTimeout(Qm)
-         }
-       }), []), (0, am.useEffect)((() => {
- ... (47 more removed lines; see GitHub link above)
+         })))
+       }), [sU, FU]);
+       const IU = async UU => {
+         AU();
+         const aU = await (0, ap.e)(MU, VU.code, pU, FU, UU);
+         nU(aU ? UU : null)
+       };
+       return (0, LU.jsxs)(LU.Fragment, {
+         children: [(0, LU.jsxs)("div", {
+           className: "SeasonPassRewardPreviewActions",
+           children: ["claimed" === cU && (0, LU.jsx)(Up, {
+             reward: pU
+           }), "claimable" === cU && (0, LU.jsx)(oU.j, {
+             loading: XU,
+             padDefaultFocus: !0,
+             onClick: () => {
+ ... (44 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L365-L368` → after: `L1035-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1035-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1035-L1122) · [Before (L365-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L365-L368)

```diff
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-label": Xm("gemsBought:label", {
-             amount: cx.toLocaleString()
+           children: [(0, LU.jsx)(gU.e, {}), MU("seasonPass:saveForLater")]
+         }), null !== TU && (0, LU.jsxs)("div", {
+           className: "SeasonPassRewardPreviewError SmallTextBold",
+           children: [(0, LU.jsx)(KU.d, {
+             name: "triangle-exclamation"
+           }), " ", MU(TU)]
+         })]
+       })
+     }
+     var dp = aU(5467),
+       Hp = aU(5829);
+     let sp = null;
+ 
+     function hp(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       Dp((0, LU.jsx)(np, {
+ ... (72 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L370-L373` → after: `L1124-L1168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1124-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1124-L1168) · [Before (L370-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L370-L373)

```diff
-           children: [(0, Pm.jsx)("div", {
-             className: "GemsBoughtBackdrop",
-             onAnimationEnd: mm => {
-               mm.target === mm.currentTarget && Hm(!0)
+           style: null !== ZU.src ? {
+             "--previewGameArt": `url("${ZU.src}")`
+           } : void 0,
+           children: [null !== qU && (0, LU.jsx)("div", {
+             className: "SeasonPassRewardPreviewProfileEffect",
+             children: (0, LU.jsx)(CU.e, {
+               profileEffect: qU,
+               name: bU.getPlayerName(),
+               cosmetics: bU.getPlayerCosmetics()
+             })
+           }), null !== lU && (0, LU.jsx)(Vp, {
+             outfit: lU
+           }), null !== YU && (0, LU.jsx)(QU, {
+             tickets: YU
+           }), null === qU && null === lU && null === YU && (0, LU.jsx)("div", {
+             className: "SeasonPassRewardPreviewIcon",
+ ... (29 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L461-L464` → after: `L1238-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1238-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1238-L1241) · [Before (L461-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L461-L464)

```diff
-   39467: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       soundManager: () => um,
-       soundVolumes: () => Vm
+   40507: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => AU,
+       g: () => nU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L466-L510` → after: `L1243-L1303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1243-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1243-L1303) · [Before (L466-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L466-L510)

```diff
-     var am = Qm(14117),
-       Xm = Qm(8598),
-       Om = Qm(14109),
-       nm = Qm(39471),
-       gm = Qm(39491),
-       Ym = Qm(23),
-       cm = Qm(16),
-       Km = Qm(39477),
-       ym = Qm(14123),
-       em = Qm(14127),
-       Fm = Qm(14111),
-       bm = Qm(39485);
-     const Vm = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (29 more removed lines; see GitHub link above)
+     aU(6273);
+     var EU = aU(76),
+       cU = aU(2038),
+       XU = aU(5559),
+       dU = aU(6076),
+       HU = aU(5414),
+       sU = aU(5647),
+       hU = aU(6098),
+       DU = aU(1455);
+ 
+     function vU(UU) {
+       let {
+         cancel: pU
+       } = UU;
+       const aU = null === (0, HU.d)();
+       return (0, EU.useEffect)((() => {
+ ... (45 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L512-L513` → after: `L1305-L1314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1305-L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1305-L1314) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L512-L513)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       save(UU, pU) {
+         UU !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = UU;
+         for (const [EU, cU] of pU) this.pending.set(EU, cU);
+         if (null !== this.timer) return;
+         const aU = this.lastSentAt + 1100 - Date.now();
+         aU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), aU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L515-L516` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1316-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1316-L1317) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L515-L516)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L518-L520` → after: `L1319-L1347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1319-L1347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1319-L1347) · [Before (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L518-L520)

```diff
-       unloadOnceIdle() {
-         (0, Om.i)(this._howl, (() => {
-           this._unloaded = !0
+       send(UU) {
+         const pU = Array.from(this.pending, (UU => {
+           let [pU, aU] = UU;
+           return {
+             rX: pU,
+             TX: aU
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const aU = ++this.sends;
+         for (const {
+             rX: cU
+           }
+           of pU) this.latestSend.set(cU, aU);
+         const EU = UU => {
+             for (const {
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L523-L524` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1350-L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1350-L1351) · [Before (L523-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L523-L524)

```diff
-       setGlobalVolume(mm) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
+       get sendCount() {
+         return this.sends
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L526-L531` → after: `L1353-L1354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1353-L1354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1353-L1354) · [Before (L526-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L526-L531)

```diff
-     }
-     const um = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
-           for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
-         }))
+       failedSince(UU) {
+         return [...this.unsaved.values()].some((pU => pU > UU))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L533-L534` → after: `L1356-L1359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1356-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1356-L1359) · [Before (L533-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L533-L534)

```diff
-       play(mm, xm) {
-         return this.loadSound(this.stereoSounds, mm).play(xm)
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((UU => {
+           this.heldWaiters.push(UU)
+         }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L536-L539` → after: `L1361-L1369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1361-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1361-L1369) · [Before (L536-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L536-L539)

```diff
-       preload(mm) {
-         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
-         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
-         for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
+     };
+ 
+     function dU() {
+       const UU = XU.sendCount;
+       return {
+         whenSaved: async () => {
+           const pU = await XU.whenSaved();
+           return XU.failedSince(UU) ? "failed" : pU ? "saved" : "unsaved"
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L541-L556` → after: `L1371-L1379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1371-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1371-L1379) · [Before (L541-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L541-L556)

```diff
-       preloadAtIdle(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
-         const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
-         for (const Xm of Qm) this.idlePreloads.add(Xm);
-         const am = this.idlePreloadGeneration;
-         (0, ym.d)(Qm, {
-           ...xm,
-           bQ: () => am !== this.idlePreloadGeneration,
-           fetchFile: mm => {
-             this.idlePreloads.delete(mm);
-             try {
-               return this.preload(mm), Promise.resolve()
-             } catch (xm) {
-               return Promise.reject(xm)
-             }
-           }
+     }
+ 
+     function HU(UU, pU) {
+       for (const [aU, EU] of pU) UU.setPlayerCosmetics(aU, EU);
+       if (null === EU.gameBridge.latest("connectedGame").websocketUrl) XU.save(UU, pU);
+       else
+         for (const [aU, cU] of pU) EU.gameBridge.send("updateMyCosmetic", {
+           rX: aU,
+           TX: cU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L558-L565` → after: `L1381-L1464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1381-L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1381-L1464) · [Before (L558-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L558-L565)

```diff
-       }
-       loadSound(mm, xm) {
-         const Qm = mm[xm];
-         if (Qm) return Qm;
-         const Xm = this.makeSound(mm, xm);
-         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
-           var Om;
-           mm[nm] || this.makeSound(mm, nm)
+     }
+   },
+   40338: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => AU,
+       i: () => dU,
+       l: () => vU,
+       o: () => hU,
+       s: () => sU
+     });
+     var EU = aU(153);
+     const cU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       XU = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+ ... (68 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L567-L572` → after: `L1466-L1471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1466-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1466-L1471) · [Before (L567-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L567-L572)

```diff
-         return Xm
-       }
-       makeSound(mm, xm) {
-         (0, Fm.e)(xm);
-         const Qm = new Dm(xm, cm.e.get("soundVolume"));
-         return mm[xm] = Qm, Qm
+       };
+ 
+     function dU(UU) {
+       var pU;
+       return null !== (pU = XU[UU]) && void 0 !== pU ? pU : {
+         translationKey: ""
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L574-L575` → after: `L1473-L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1473-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1473-L1562) · [Before (L574-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L574-L575)

```diff
-       freeSoundsAfterGame() {
-         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+     }
+     const HU = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+ ... (74 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L577-L578` → after: `L1564-L1599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1564-L1599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1564-L1599) · [Before (L577-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L577-L578)

```diff
-       freeSounds() {
-         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
+     }
+ 
+     function vU(UU) {
+       const {
+         commonProb: pU,
+         uncommonProb: aU,
+         rareProb: EU,
+         epicProb: cU,
+         legendaryProb: XU
+       } = DU(UU);
+       return [{
+         item: "Tier 1",
+         weight: pU
+       }, {
+         item: "Tier 2",
+         weight: aU
+ ... (20 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L581` → after: `L1602-L1604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1602-L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1602-L1604) · [Before (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/283.js#L581)

```diff
-   }
+   },
+   40528: () => {},
+   40532: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [284, 285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L465) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   39467: (mm, xm, Qm) => {
+   40033: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       GemsBought: () => yU
+     });
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(1609),
+       HU = aU(3847),
+       sU = aU(40041),
+       hU = aU(7812),
+       DU = aU(5038),
+       vU = aU(5959),
+       AU = aU(4129),
+       nU = aU(4855),
+       MU = aU(5735),
+ ... (446 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L9-L20` → after: `L470-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L470-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L470-L481) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L9-L20)

```diff
-     var am = Qm(14117),
-       Xm = Qm(8598),
-       Om = Qm(14109),
-       nm = Qm(39471),
-       gm = Qm(39491),
-       Ym = Qm(23),
-       cm = Qm(16),
-       Km = Qm(39477),
-       ym = Qm(14123),
-       em = Qm(14127),
-       Fm = Qm(14111),
-       bm = Qm(39485);
+     var EU = aU(14390),
+       cU = aU(8734),
+       XU = aU(14382),
+       dU = aU(40043),
+       HU = aU(40056),
+       sU = aU(31),
+       hU = aU(28),
+       DU = aU(40048),
+       vU = aU(14398),
+       AU = aU(14401),
+       nU = aU(14385),
+       MU = aU(40052);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L30-L31` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L491-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L491-L492) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L30-L31)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
-           src: [...(0, am.s)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
+           src: [...(0, EU.u)(UU).src],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L37-L38` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L498-L499) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L37-L38)

```diff
-         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
-           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+         const pU = hU.e.get("soundOnFromAd") ? UU : 0,
+           aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L62` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L523) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L62)

```diff
-         (0, Om.i)(this._howl, (() => {
+         (0, XU.f)(this._howl, (() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L72` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L533) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L72)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L80-L81` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L541-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L541-L542) · [Before (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L80-L81)

```diff
-         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
-         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
+         if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L89` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L550) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L89)

```diff
-         (0, ym.d)(Qm, {
+         (0, vU.c)(aU, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L91` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L552) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L91)

```diff
-           bQ: () => am !== this.idlePreloadGeneration,
+           Fp: () => EU !== this.idlePreloadGeneration,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L106` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L567) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L106)

```diff
-         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
+         for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L113` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L574) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/284.js#L113)

```diff
-         (0, Fm.e)(xm);
+         (0, nU.h)(pU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [284, 285];
+ export const ids = [285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L1149` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L1149)

```diff
-   42516: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       GiftOpening: () => gx
-     });
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm),
-       nm = Qm(1469),
-       gm = Qm(16),
-       Ym = Qm(1969),
-       cm = Qm(3804),
-       Km = Qm(7663),
-       ym = Qm(1934),
-       em = Qm(1835),
-       Fm = Qm(4998),
-       bm = Qm(3791),
- ... (1130 more removed lines; see GitHub link above)
+   40041: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1154-L1165` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L9-L20) · [Before (L1154-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L1154-L1165)

```diff
-     var am = Qm(14117),
-       Xm = Qm(8598),
-       Om = Qm(14109),
-       nm = Qm(39471),
-       gm = Qm(39491),
-       Ym = Qm(23),
-       cm = Qm(16),
-       Km = Qm(39477),
-       ym = Qm(14123),
-       em = Qm(14127),
-       Fm = Qm(14111),
-       bm = Qm(39485);
+     var EU = aU(14390),
+       cU = aU(8734),
+       XU = aU(14382),
+       dU = aU(40043),
+       HU = aU(40056),
+       sU = aU(31),
+       hU = aU(28),
+       DU = aU(40048),
+       vU = aU(14398),
+       AU = aU(14401),
+       nU = aU(14385),
+       MU = aU(40052);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1175-L1176` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L30-L31) · [Before (L1175-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L1175-L1176)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
-           src: [...(0, am.s)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
+           src: [...(0, EU.u)(UU).src],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1182-L1183` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L37-L38) · [Before (L1182-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L1182-L1183)

```diff
-         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
-           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+         const pU = hU.e.get("soundOnFromAd") ? UU : 0,
+           aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1207` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L62) · [Before (L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L1207)

```diff
-         (0, Om.i)(this._howl, (() => {
+         (0, XU.f)(this._howl, (() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1217` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L72) · [Before (L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L1217)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1225-L1226` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L80-L81) · [Before (L1225-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L1225-L1226)

```diff
-         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
-         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
+         if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1234` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L89) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/285.js#L1234)

```diff
-         (0, ym.d)(Qm, {
+         (0, vU.c)(aU, {
```
