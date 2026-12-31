# Changed — Bundle Modifications Report (Part 209 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `209 / 210` (**240** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 208](part-208.md) · [Part 210 →](part-210.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1384 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28214-L28224` → after: `L118797-L119258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R118797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L118797-L119258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L118797-L119258) · [Before (L28214-L28224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28214-L28224)

```diff
-             }
-           };
- 
-           function pQ() {
-             return EQ ??= new eQ((mm => BQ.runLoginJob(mm)), ex.appBridge, Lx.d, (0, QQ.b)(QQ.n)), EQ
-           }
-           const lQ = "mobileIos" === jm.siteUsed;
-           ! function() {
-             if (!(0, Lm.isMobileApp)()) return;
-             const mm = Pm.k.subscribe("userContextUpdated", (xm => {
-               null !== xm.type && (Pm.k.unsubscribe(mm), console.log(`Boot login: ${xm.type}, set ${Math.round(performance.now())} ms after page start`))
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
+ ... (446 more added lines; see GitHub link above)
```

#### 1110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28226-L28259` → after: `L119260-L119373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R119260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L119260-L119373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L119260-L119373) · [Before (L28226-L28259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28226-L28259)

```diff
-           }(), async function() {
-             var mm, xm, Qm, am, Xm;
-             if (window.location.pathname.startsWith(hx.b)) return;
-             (function(mm) {
-               if (null !== Qx || mm || (0, Lm.isMobileApp)() || (0, jm.isDiscordClient)() || !(0, hm.h)()) return;
-               const xm = (0, Cm.f)((0, Cm.j)());
-               if (null === xm) return;
-               const Qm = new AbortController,
-                 am = {
-                   cData: xm,
-                   stop: Qm,
-                   token: Um.m.whenTurnstileLoaded().then((() => (0, hm.q)() ? Um.m.getTurnstileToken(xm, "boot", Qm.signal, Nm.b) : Um.m.getTurnstileToken(xm, "boot", Qm.signal))).then((mm => (am.issuedAt = Date.now(), mm))),
-                   issuedAt: null,
-                   timedOut: !1
-                 };
-               am.token.catch((mm => {
- ... (18 more removed lines; see GitHub link above)
+           })]
+         })
+       }
+       const MU = ["nice", "funny"];
+ 
+       function KU(UU, pU) {
+         return (0, dU.i)(pU).filter((pU => pU.kind === UU))
+       }
+ 
+       function VU(UU, pU) {
+         return KU("nice", pU).filter((pU => pU.id !== UU.id)).slice(0, 2)
+       }
+ 
+       function bU(UU) {
+         let {
+           now: pU,
+ ... (98 more added lines; see GitHub link above)
```

#### 1111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28261-L28275` → after: `L119375-L119383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R119375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L119375-L119383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L119375-L119383) · [Before (L28261-L28275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28261-L28275)

```diff
-             null !== (null !== (am = await (null === cm || void 0 === cm ? void 0 : cm.getCurrentUser().catch((mm => (console.error("Failed to get the current CrazyGames user:", mm), nm = (0, xQ.l)("user", mm), null))))) && void 0 !== am ? am : null) && Om.push(Ym.b.CRAZY_GAMES);
-             const ym = await Im.bloxdSdkManager.discordActivity();
-             if (null !== ym)(0, mQ.k)(ym), Om.push(Ym.b.DISCORD), (0, Hx.j)(ym);
-             else {
-               (await Im.bloxdSdkManager.discord()).hasCurrentUser() && Om.push(Ym.b.DISCORD)
-             }
-             const em = await Im.bloxdSdkManager.msn();
-             null !== (null !== (Xm = await (null === em || void 0 === em ? void 0 : em.getSignedInUser())) && void 0 !== Xm ? Xm : null) && Om.push(Ym.b.MSN);
-             lQ && (0 === Om.length && await ex.appBridge.ready, Ex.c.markHomepageLoadEnd());
-             for (const bm of Om) try {
-               return await BQ.setCurrentUserContext(bm, !0, tQ.LOGIN), void BQ.getCurrentUserContext().then((mm => ((0, Lm.isMobileApp)() && mm.isLoggedIn() && (0, nQ.e)() && (0, qm.e)(mm.whamm), pQ().silentLink.attempt(mm)))).catch((mm => {
-                 console.error("Failed to link the game account silently:", mm)
-               }))
-             } catch (Fm) {
-               console.error(`Failed to set initial user context to ${bm}:`, Fm), bm === Ym.b.CRAZY_GAMES && (nm = Fm)
+           }), HU && (0, hU.jsx)(bU, {
+             now: XU,
+             recipientName: aU,
+             picked: HU,
+             onPick: UU => {
+               (0, vU.j)("gift.message_pick", pU, UU), cU({
+                 ...EU,
+                 message: UU
+               })
```

#### 1112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28277-L28282` → after: `L119385-L119825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R119385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L119385-L119825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L119385-L119825) · [Before (L28277-L28282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28277-L28282)

```diff
-             if (0 === Om.length && await pQ().attemptAutologin()) return;
-             null !== nm && (Fm = nm, "sign_in_closed" !== (0, xQ.E)(Fm) && (0, VQ.reportAnalyticsClick)({
-               id: "auth.login_failed",
-               value: (0, xQ.D)(`${Ym.b.CRAZY_GAMES}:launch`, Fm)
-             }));
-             var Fm;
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
+ ... (425 more added lines; see GitHub link above)
```

#### 1113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28284` → after: `L119827-L120049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R119827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L119827-L120049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L119827-L120049) · [Before (L28284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28284)

```diff
-           }();
+           }))
+         }))
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => HU,
+         c: () => sU
+       });
+       var EU = aU(2419),
+         cU = aU(2894),
+         XU = aU(5941);
+       const dU = {
+         week: {
+           short: "store:pricePerWeek",
+           long: "memberCores:priceAWeek"
+         },
+ ... (207 more added lines; see GitHub link above)
```

#### 1114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28286-L28295` → after: `L120051-L120084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R120051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L120051-L120084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L120051-L120084) · [Before (L28286-L28295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28286-L28295)

```diff
-           const iQ = Pm.k.yV("bloxdRequiresUpdate", (() => {
-             MQ = !0
-           }));
- 
-           function WQ() {
-             return MQ
-           }
-           const jQ = new Promise((mm => {
-               Pm.k.yV("updateBloxd", (() => {
-                 mm()
+           const cU = () => {
+             VU().then((pU => {
+               aU || EU({
+                 for: UU,
+                 subscriptions: pU
+               })
+             }), (UU => {
+               console.error("Billing: loading the player's SuperGem subscriptions failed:", UU)
+             }))
+           };
+           cU();
+           const XU = DU.e.addRefetchListener("billing", cU);
+           return () => {
+             aU = !0, XU()
+           }
+         }), [pU, UU]);
+ ... (18 more added lines; see GitHub link above)
```

#### 1115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28297-L28302` → after: `L120086-L120101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R120086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L120086-L120101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L120086-L120101) · [Before (L28297-L28302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28297-L28302)

```diff
-             })),
-             qQ = (0, jm.isDiscordClient)() ? new URLSearchParams(location.search).get("instance_id") : null;
- 
-           function zQ() {
-             return null === jm.subsiteUsed ? {} : {
-               [nm.qb]: jm.subsiteUsed
+             } catch (sU) {
+               (0, AU.g)(sU, vU)
+             } finally {
+               dU(null)
+             }
+           },
+           openManagePage: async function(pU) {
+             if (null !== MU && null === cU && !(0, AU.b)(UU)) {
+               dU(pU), vU(null);
+               try {
+                 await (0, AU.d)(pU)
+               } catch (aU) {
+                 (0, AU.g)(aU, vU)
+               } finally {
+                 dU(null)
+               }
```

#### 1116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28305-L28315` → after: `L120104-L120447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R120104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L120104-L120447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L120104-L120447) · [Before (L28305-L28315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28305-L28315)

```diff
-           async function LQ(mm) {
-             let {
-               atBootStart: xm = !1,
-               guestOfLoggedInDevice: Qm = !1,
-               canPrompt: Xm = !0
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const Om = await (0, Cm.q)(),
-               nm = GQ.getMetricsCookies(),
-               cm = mm => {
-                 const xm = dm.b.getItem(mm);
-                 return (0, dm.m)(xm) ? xm : nm[mm.replaceAll("_", "").replace("Secure-", "")]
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
+           t: EU,
+ ... (328 more added lines; see GitHub link above)
```

#### 1117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28317-L28361` → after: `L120449-L120794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R120449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L120449-L120794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L120449-L120794) · [Before (L28317-L28361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28317-L28361)

```diff
-               Km = {
-                 "3PAPISID": cm("__Secure-3PAPISID"),
-                 "1PAPISID": cm("__Secure-1PAPISID"),
-                 "3PSID": cm("__Secure-3PSID"),
-                 "1PSID": cm("__Secure-1PSID"),
-                 "3PSIDMC": Om,
-                 "3PSIDMCPP": cm("___Secure-3PSIDMCPP"),
-                 "3PSIDMCSP": cm("___Secure-3PSIDMCSP")
-               };
-             Km["3PSIDMCSP"] === nm["3PSIDMCSP"] && (Km["3PSIDMCSP"] = (0, am.c)((0, Em.e)(gm.c))), (0, Cm.x)(Km["3PSIDMC"], {
-               fromRecovery: !1
-             }), xm || Ex.c.markHomepageLoadEnd(), MQ && (await jQ, MQ = !1), Pm.k.unsubscribe(iQ);
-             const em = await vx((() => Hm.post(Km["3PSIDMC"], ((mm, Qm) => (Km["3PSIDMC"] = mm, ua(`${pm.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === qQ ? {} : {
-                 instanceId: qQ
-               }, {
-                 retries: xm ? 0 : 3,
- ... (29 more removed lines; see GitHub link above)
+               children: qU
+             }), XU.manage && (0, KU.jsx)(nU.e, {
+               disabled: CU,
+               onClick: rU,
+               children: WU(null !== cU ? "store:updatePayment" : "payments:manageSubscription")
+             }), XU.resume && (0, KU.jsx)(nU.c, {
+               loading: bU,
+               disabled: CU && !bU,
+               onClick: TU,
+               children: WU("store:resumeSubscription")
+             }), XU.cancel && (0, KU.jsx)(MU.d, {
+               className: "SubscriptionManageCancel",
+               disabled: CU,
+               padDestructive: !0,
+               onClick: fU,
+               children: WU("store:cancelSubscription")
+ ... (330 more added lines; see GitHub link above)
```

#### 1118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28363-L28364` → after: `L120796-L120800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R120796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L120796-L120800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L120796-L120800) · [Before (L28363-L28364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28363-L28364)

```diff
-           const CQ = "DiscordLoginCancelledError";
-           let RQ = 0;
+         const sU = Math.round(EU.price * DU),
+           vU = Math.floor(sU / XU.length),
+           AU = XU[XU.length - 1];
+         return AU.tier === pU.tier && AU.track === pU.track ? sU - vU * (XU.length - 1) : vU
+       }
```

#### 1119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28366-L28378` → after: `L120802-L121532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R120802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L120802-L121532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L120802-L121532) · [Before (L28366-L28378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28366-L28378)

```diff
-           function HQ() {
-             let mm = !0;
-             return RQ++, () => {
-               mm && (mm = !1, RQ--)
-             }
-           }
-           class ma extends xQ.h {
-             constructor(mm, xm) {
-               var Qm;
-               let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-               am.forceSignOut && wQ[mm]();
-               const Xm = !0 === am.showPopup && Qa(mm, xm);
-               super(`Failed to log in with ${mm}: ${xm}`, null !== (Qm = am.failure) && void 0 !== Qm ? Qm : "failed", xm, am.providerCode), this.told = Xm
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

#### 1120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28380-L28386` → after: `L121534-L121589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R121534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L121534-L121589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L121534-L121589) · [Before (L28380-L28386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28380-L28386)

```diff
-           }
- 
-           function xa(mm, xm, Qm, am) {
-             var Xm;
-             if (am === tQ.LINK && Qm.type === Ym.b.ANONYMOUS && "linkedElsewhere" === (null === (Xm = (0, Cx.y)(xm)) || void 0 === Xm ? void 0 : Xm.errorCode)) throw new ma(mm, "its login is on another account", {
-               forceSignOut: !(0, cm.e)(mm),
-               failure: "linkedElsewhere"
+           }, BU), (0, TU.jsx)("span", {
+             className: "SeasonPassRewardTileConfetti",
+             children: (0, TU.jsx)(AU.b, {
+               showSignal: BU
+             })
+           }), IU]
+         }), JU = "large" === CU ? "medium" : "small";
+         return jU && "small" === CU ? (0, TU.jsx)(DU.e, {
+           level: 3,
+           size: JU,
+           surface: "card",
+           as: "button",
+           type: "button",
+           className: eU,
+           style: QU,
+           title: iU,
+ ... (40 more added lines; see GitHub link above)
```

#### 1121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28389-L28391` → after: `L121624-L121723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R121624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L121624-L121723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L121624-L121723) · [Before (L28389-L28391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28389-L28391)

```diff
- 
-           function Qa(mm, xm) {
-             return !(RQ > 0) && (aa(mm, xm), !0)
+         }), [UU]), null !== UU && pU === UU
+       }
+ 
+       function RU(UU) {
+         let {
+           progress: {
+             character: pU,
+             revealed: aU
+           }
+         } = UU;
+         return (0, TU.jsxs)("span", {
+           className: "SeasonPassRewardIconPreview SeasonPassRewardIconCharacter",
+           children: [(0, TU.jsx)("img", {
+             src: (0, rU.b)(pU),
+             alt: "",
+             draggable: !1
+ ... (84 more added lines; see GitHub link above)
```

#### 1122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28395-L28408` → after: `L121739-L121746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R121739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L121739-L121746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L121739-L121746) · [Before (L28395-L28408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28395-L28408)

```diff
-             let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "auth:loginFailed";
-             const am = Ym.j[mm];
-             Bm.NotificationProvider.showAlertPopup({
-               title: Qm,
-               subtitle: xm,
-               confirmText: "general:ok",
-               textOpts: {
-                 title: {
-                   authProvider: am
-                 },
-                 subtitle: {
-                   authProvider: am
-                 }
-               }
+             if (bU) return;
+             (0, cU.f)(UU), HU.set(AU, UU);
+             const aU = null === VU && performance.now() - rU > XU && !dU(pU);
+             MU({
+               urlsKey: AU,
+               src: UU,
+               status: "loaded",
+               fadeIn: aU
```

#### 1123. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28411-L28439` → after: `L121749-L121754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R121749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L121749-L121754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L121749-L121754) · [Before (L28411-L28439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28411-L28439)

```diff
-           async function Xa(mm, xm, Qm, am) {
-             let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-             const Om = (0, cm.e)(mm);
-             let nm = null;
-             const gm = await vx((() => ua(`${pm.clientSideServerUrls.indexUrl}${IQ[mm]}`, (async () => ({
-               ...await xm.loginFields().catch((mm => {
-                 throw nm = new(rm().AbortError)(mm instanceof Error ? mm : String(mm)), nm
-               })),
-               onlyLink: am === tQ.LINK,
-               ...Xm
-             })), {
-               retries: 3,
-               onFailedAttempt: xm => {
-                 if (mm === Ym.b.GAME_CENTER && (0, Cx.t)(xm)) throw xm
-               }
-             }, Qm.getMetricsCookies(), zQ())), (() => {
- ... (13 more removed lines; see GitHub link above)
+           return function pU(EU) {
+             if (EU >= UU.length) return void MU({
+               urlsKey: AU,
+               src: null,
+               status: "failed",
+               fadeIn: !1
```

#### 1124. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28441-L28514` → after: `L121756-L121827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R121756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L121756-L121827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L121756-L121827) · [Before (L28441-L28514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28441-L28514)

```diff
-             return gm
-           }
-           async function Oa(mm, xm, Qm, am) {
-             let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-             const {
-               name: Om,
-               cosmetics: nm,
-               availableUserContextTypes: gm,
-               "3PSIDMCPP": cm,
-               whamm: Km,
-               ranks: em,
-               superRankInfo: Fm,
-               ranksMayChange: bm,
-               ownedCosmeticPacks: Vm,
-               dailyDrop: Dm,
-               newPlayerDeal: um,
- ... (58 more removed lines; see GitHub link above)
+             const cU = UU[EU],
+               XU = new Image;
+             CU = XU, XU.decoding = "async", "auto" !== DU && (XU.fetchPriority = DU), XU.onload = () => {
+               aU ? XU.decode().catch((UU => {
+                 console.warn(`Failed to decode image ${cU}`, UU)
+               })).then((() => {
+                 TU(cU, XU.src)
+               })) : TU(cU, XU.src)
+             }, XU.onerror = () => {
+               pU(EU + 1)
+             }, XU.src = cU, XU.complete && XU.naturalWidth > 0 && (XU.onload = null, XU.onerror = null, TU(cU, XU.src))
+           }(0), () => {
+             if (bU = !0, null === CU) return;
+             const UU = CU;
+             if (UU.complete) return UU.onload = null, void(UU.onerror = null);
+             sU.add(UU);
+ ... (56 more added lines; see GitHub link above)
```

#### 1125. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28516-L28523` → after: `L121829-L121837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R121829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L121829-L121837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L121829-L121837) · [Before (L28516-L28523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28516-L28523)

```diff
-             if (Pm) throw new ma(Ym.b.DISCORD, Pm, {
-               forceSignOut: am === tQ.LINK || cm || Xm && gm,
-               showPopup: !0,
-               failure: "server"
-             });
-             return (0, jm.isDiscordClient)() && (await (0, Hx.g)(mm, Vm), Fx.e.holdWebGpuForAccountLoss(Gm)), console.log("Successfully logged in with Discord!"), Om["3PSIDMCPP"] = Dm, (0, FQ.c)(um, !0 === om), new sQ(Ym.b.DISCORD, {
-               authProvider: Ym.j.DISCORD
-             }, Km, em, Fm, Om, um, bm, !(0, jm.isDiscordClient)(), tm, null !== Am && void 0 !== Am ? Am : [], null !== Zm && void 0 !== Zm ? Zm : null, null !== rm && void 0 !== rm ? rm : null, null !== dm && void 0 !== dm ? dm : [], null !== sm && void 0 !== sm ? sm : 0, null ! … [truncated]
+             for (const pU of EU) {
+               const aU = (0, HU.e)(pU);
+               if (void 0 === aU) continue;
+               const cU = EU.filter((UU => UU !== pU && hU(UU, aU).length > 0));
+               cU.length > 0 && UU.push({
+                 character: aU,
+                 packs: [...cU, pU]
+               })
+             }
```

#### 1126. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28525-L28553` → after: `L121839-L122029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R121839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L121839-L122029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L121839-L122029) · [Before (L28525-L28553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28525-L28553)

```diff
-           const ga = 250,
-             Ya = 1e3;
-           async function va(mm) {
-             const xm = await mm.getCurrentUser().catch((mm => {
-                 throw (0, xQ.l)("user", mm)
-               })),
-               Qm = null !== xm ? "token" : await async function(mm) {
-                 try {
-                   return null !== await mm.signInWithPopup() ? "token" : "no_user"
-                 } catch (xm) {
-                   if ((0, xQ.v)(xm)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const mm = (0, xQ.W)(xm);
-                   throw new ma(Ym.b.CRAZY_GAMES, null !== mm ? xm.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
-                     forceSignOut: !0,
-                     showPopup: null === mm,
-                     failure: null !== mm && void 0 !== mm ? mm : "failed",
- ... (13 more removed lines; see GitHub link above)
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
+ ... (175 more added lines; see GitHub link above)
```

#### 1127. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28556-L28572` → after: `L122032-L122043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122032-L122043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122032-L122043) · [Before (L28556-L28572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28556-L28572)

```diff
-             return Xm
-           }
-           async function ca(mm) {
-             const xm = await Im.bloxdSdkManager.msn();
-             if (null === xm) throw new xQ.h("MSN Play SDK is not available.", "failed", void 0, xQ.$);
-             const Qm = await xm.getSignedInUser();
-             if (null !== Qm) return Qm;
-             if (!mm) throw new ma(Ym.b.MSN, "Not signed in to MSN Play");
-             try {
-               return await xm.signIn()
-             } catch (Xm) {
-               var am;
-               const mm = (null === Xm || void 0 === Xm ? void 0 : Xm.code) === xQ.O;
-               throw new ma(Ym.b.MSN, mm ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.message) && void 0 !== am ? am : Xm), {
-                 showPopup: mm,
-                 failure: (0, xQ.R)(Xm),
- ... (1 more removed lines; see GitHub link above)
+             break;
+           case "recipientOwns":
+           case "sharesOwned":
+           case "recipientSharesOwned":
+           case "subscribed":
+           case "recipientSubscribed":
+             lU = (0, ZU.jsx)(CU, {
+               className: "StoreCtaButton",
+               disabled: !0,
+               children: (0, ZU.jsx)("span", {
+                 className: "StoreCtaLabel",
+                 children: nU(YU[pU])
```

#### 1128. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28591-L28625` → after: `L122046-L122059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122046-L122059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122046-L122059) · [Before (L28591-L28625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28591-L28625)

```diff
-             return nm
-           }
-           async function ya(mm, xm, Qm, am, Xm) {
-             const Om = Ym.j[mm],
-               nm = am.getMetricsCookies(),
-               {
-                 name: gm,
-                 cosmetics: cm,
-                 ranks: Km,
-                 availableUserContextTypes: em,
-                 "3PSIDMCPP": Fm,
-                 whamm: bm,
-                 error: Vm,
-                 superRankInfo: Dm,
-                 ranksMayChange: um,
-                 ownedCosmeticPacks: Pm,
- ... (19 more removed lines; see GitHub link above)
+             break;
+           case "needsRecipient":
+           case "lookingUp":
+           case "gift":
+             lU = (0, ZU.jsx)(CU, {
+               className: "StoreCtaButton",
+               disabled: "needsRecipient" === pU || null === EU,
+               loading: "lookingUp" === pU || cU,
+               onClick: sU,
+               analyticsClick: {
+                 id: "store.gift",
+                 value: aU
+               },
+               children: qU(WU(!0), bU.b)
```

#### 1129. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28627-L28702` → after: `L122061-L122152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122061-L122152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122061-L122152) · [Before (L28627-L28702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28627-L28702)

```diff
-             return console.log(`Successfully logged in with ${Om}!`), void 0 !== rm && Fx.e.holdWebGpuForAccountLoss(rm), nm["3PSIDMCPP"] = Fm, (0, FQ.c)(bm, !0 === Am), new sQ(mm, {
-               authProvider: Om
-             }, gm, cm, Km, nm, bm, em, !0, Dm, null !== Pm && void 0 !== Pm ? Pm : [], null !== tm && void 0 !== tm ? tm : null, null !== om && void 0 !== om ? om : null, null !== Sm && void 0 !== Sm ? Sm : [], null !== Tm && void 0 !== Tm ? Tm : 0, null !== dm && void 0 !== dm ? … [truncated]
-           }
- 
-           function ea(mm) {
-             return BQ.setCurrentUserContext(Ym.b.ANONYMOUS, mm, tQ.LOGIN).catch(ba)
-           }
- 
-           function Fa(mm) {
-             let {
-               keepGameAccounts: xm
-             } = mm;
-             (0, qm.g)();
-             for (const [am, Xm] of Object.entries(wQ))
-               if (!xm || !(0, cm.e)(am)) try {
- ... (60 more removed lines; see GitHub link above)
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
+                 GemSalientB: rU
+               }),
+ ... (76 more added lines; see GitHub link above)
```

#### 1130. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28704-L28711` → after: `L122154-L122512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122154-L122512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122154-L122512) · [Before (L28704-L28711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28704-L28711)

```diff
-                 throw new nm.d(bm.status, `${bm.status} ${new URL(mm,location.href).pathname}`, null, null, null, (0, nx.e)(bm))
-               }, bm = await rm()(am.retryDroppedConnection ? () => Fm().catch((mm => {
-                 throw (0, Ox.b)(mm) ? new Error(mm.message, {
-                   cause: mm
-                 }) : mm
-               })) : Fm, cm);
-             if (bm instanceof nm.d) throw bm;
-             return bm
+               }, UU)))
+             }), (0, ZU.jsx)("div", {
+               className: "StoreTileScrim"
+             }), uU && (0, ZU.jsx)("div", {
+               className: "StoreGiftRibbon"
+             }), (0, ZU.jsx)(RU.e, {
+               labels: YU,
+               className: XU()({
+                 PackAnimationBadgesBesideRibbon: uU
+               })
+             }), (0, ZU.jsxs)("div", {
+               className: "StoreTileContent",
+               children: [(0, ZU.jsx)("div", {
+                 className: "StoreTileTitle",
+                 children: LU
+               }), (0, ZU.jsxs)("div", {
+ ... (343 more added lines; see GitHub link above)
```

#### 1131. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28713-L28748` → after: `L122514-L122585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122514-L122585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122514-L122585) · [Before (L28713-L28748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28713-L28748)

```diff
-           async function ua(mm, xm, Qm) {
-             let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-               Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-             return await Da(mm, xm, Qm, Va.json, Va.json, am, Xm)
-           }
-           async function Pa(mm, xm, Qm, am) {
-             let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
-             return await Da(mm, xm, Qm, Va.json, am, Xm, Om)
-           }
-           async function ta(mm, xm, Qm, am) {
-             let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
-             return await Da(mm, xm, Qm, Va.blob, am, Xm, Om)
-           }
-         }, , mm => {
- ... (20 more removed lines; see GitHub link above)
+         }), [bU, rU, BU]);
+         const vp = "self" === JU && PU,
+           Ap = "radio" === xU,
+           np = null !== (pU = null === gU || void 0 === gU ? void 0 : gU.name) && void 0 !== pU ? pU : null,
+           Mp = "error" === QU.status ? QU.error : null,
+           Kp = "store:giftRecipientLookupFailed" === Mp,
+           Vp = (0, EU.useRef)(null);
+         (0, EU.useEffect)((() => {
+           var UU;
+           null !== Mp && document.activeElement === LU.current && (null === (UU = Vp.current) || void 0 === UU || UU.scrollIntoView({
+             block: "nearest"
+           }))
+         }), [Mp]);
+         const bp = (0, TU.jsxs)("div", {
+           "data-click-sound": "off",
+           className: XU()("StoreRecipientSearch", {
+ ... (56 more added lines; see GitHub link above)
```

#### 1132. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28752-L28812` → after: `L122588-L122660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122588-L122660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122588-L122660) · [Before (L28752-L28812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28752-L28812)

```diff
-             return xm !== xm && Qm !== Qm
-           }
-         }, , , , , , , , mm => {
-           var xm = Object.prototype.hasOwnProperty,
-             Qm = "~";
- 
-           function am() {}
- 
-           function Xm(mm, xm, Qm) {
-             this.fn = mm, this.context = xm, this.once = Qm || !1
-           }
- 
-           function Om(mm, xm, am, Om, nm) {
-             if ("function" !== typeof am) throw new TypeError("The listener must be a function");
-             var gm = new Xm(am, Om || mm, nm),
-               Ym = Qm ? Qm + xm : xm;
- ... (45 more removed lines; see GitHub link above)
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
+ ... (57 more added lines; see GitHub link above)
```

#### 1133. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28814-L28834` → after: `L122662-L122926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122662-L122926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122662-L122926) · [Before (L28814-L28834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28814-L28834)

```diff
-               for (cm = 1, Ym = new Array(ym - 1); cm < ym; cm++) Ym[cm - 1] = arguments[cm];
-               Km.fn.apply(Km.context, Ym)
-             } else {
-               var em, Fm = Km.length;
-               for (cm = 0; cm < Fm; cm++) switch (Km[cm].once && this.removeListener(mm, Km[cm].fn, void 0, !0), ym) {
-                 case 1:
-                   Km[cm].fn.call(Km[cm].context);
-                   break;
-                 case 2:
-                   Km[cm].fn.call(Km[cm].context, xm);
-                   break;
-                 case 3:
-                   Km[cm].fn.call(Km[cm].context, xm, am);
-                   break;
-                 case 4:
-                   Km[cm].fn.call(Km[cm].context, xm, am, Xm);
- ... (5 more removed lines; see GitHub link above)
+             })]
+           }), Mp && (0, TU.jsx)(MU.e, {
+             level: 3,
+             surface: "page",
+             ref: Vp,
+             className: XU()("StoreRecipientPopover", {
+               StoreRecipientPopoverSoft: Kp
+             }),
+             role: "status",
+             children: YU(Mp)
+           })]
+         })
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => KU
+ ... (249 more added lines; see GitHub link above)
```

#### 1134. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28837-L28853` → after: `L122929-L122994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122929-L122994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122929-L122994) · [Before (L28837-L28853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28837-L28853)

```diff
-             return !0
-           }, gm.prototype.on = function(mm, xm, Qm) {
-             return Om(this, mm, xm, Qm, !1)
-           }, gm.prototype.once = function(mm, xm, Qm) {
-             return Om(this, mm, xm, Qm, !0)
-           }, gm.prototype.removeListener = function(mm, xm, am, Xm) {
-             var Om = Qm ? Qm + mm : mm;
-             if (!this._events[Om]) return this;
-             if (!xm) return nm(this, Om), this;
-             var gm = this._events[Om];
-             if (gm.fn) gm.fn !== xm || Xm && !gm.once || am && gm.context !== am || nm(this, Om);
-             else {
-               for (var Ym = 0, cm = [], Km = gm.length; Ym < Km; Ym++)(gm[Ym].fn !== xm || Xm && !gm[Ym].once || am && gm[Ym].context !== am) && cm.push(gm[Ym]);
-               cm.length ? this._events[Om] = 1 === cm.length ? cm[0] : cm : nm(this, Om)
-             }
-             return this
- ... (1 more removed lines; see GitHub link above)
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
+ ... (50 more added lines; see GitHub link above)
```

#### 1135. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28855-L28864` → after: `L122996-L123131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R122996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L122996-L123131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L122996-L123131) · [Before (L28855-L28864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28855-L28864)

```diff
-             return mm ? (xm = Qm ? Qm + mm : mm, this._events[xm] && nm(this, xm)) : (this._events = new am, this._eventsCount = 0), this
-           }, gm.prototype.off = gm.prototype.removeListener, gm.prototype.addListener = gm.prototype.on, gm.prefixed = Qm, gm.EventEmitter = gm, mm.exports = gm
-         }, , , , , , , , , (mm, xm, Qm) => {
-           const am = Qm(1418),
-             Xm = ["Failed to fetch", "NetworkError when attempting to fetch resource.", "The Internet connection appears to be offline.", "Network request failed"];
-           class Om extends Error {
-             constructor(mm) {
-               super(), mm instanceof Error ? (this.originalError = mm, ({
-                 message: mm
-               } = mm)) : (this.originalError = new Error(mm), this.originalError.stack = this.stack), this.name = "AbortError", this.message = mm
+             const pU = null === (UU = DU.current) || void 0 === UU ? void 0 : UU.value.trim();
+             pU && hU.choose(pU, "typed")
+           },
+           blurOnEnter: !0
+         })
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => CU,
+         h: () => KU
+       });
+       var EU = aU(6179),
+         cU = aU(76),
+         XU = aU(1423),
+         dU = aU.n(XU),
+         HU = aU(1609),
+ ... (120 more added lines; see GitHub link above)
```

#### 1136. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28867-L28889` → after: `L123134-L123259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123134-L123259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123134-L123259) · [Before (L28867-L28889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28867-L28889)

```diff
-           const nm = (mm, xm) => new Promise(((Qm, nm) => {
-             xm = {
-               onFailedAttempt: () => {},
-               retries: 10,
-               ...xm
-             };
-             const gm = am.operation(xm);
-             gm.attempt((async am => {
-               try {
-                 Qm(await mm(am))
-               } catch (cm) {
-                 if (!(cm instanceof Error)) return void nm(new TypeError(`Non-error was thrown: "${cm}". You should only throw errors.`));
-                 if (cm instanceof Om) gm.stop(), nm(cm.originalError);
-                 else if (cm instanceof TypeError && (Ym = cm.message, !Xm.includes(Ym))) gm.stop(), nm(cm);
-                 else {
-                   ((mm, xm, Qm) => {
- ... (7 more removed lines; see GitHub link above)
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
+           if (null === UU || "object" !== HU(UU) && "function" !== typeof UU) return {
+ ... (110 more added lines; see GitHub link above)
```

#### 1137. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28891-L28943` → after: `L123261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123261) · [Before (L28891-L28943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28891-L28943)

```diff
-                   gm.retry(cm) || nm(gm.mainError())
-                 }
-               }
-               var Ym
-             }))
-           }));
-           mm.exports = nm, mm.exports.default = nm, mm.exports.AbortError = Om
-         }, , (mm, xm, Qm) => {
-           mm.exports = Qm(1420)
-         }, , (mm, xm, Qm) => {
-           var am = Qm(1424);
-           xm.operation = function(mm) {
-             var Qm = xm.timeouts(mm);
-             return new am(Qm, {
-               forever: mm && (mm.forever || mm.retries === 1 / 0),
-               unref: mm && mm.unref,
- ... (37 more removed lines; see GitHub link above)
+                 })
```

#### 1138. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28945-L28964` → after: `L123263-L123266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123263-L123266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123263-L123266) · [Before (L28945-L28964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28945-L28964)

```diff
-           }
-         }, , , , mm => {
-           function xm(mm, xm) {
-             "boolean" === typeof xm && (xm = {
-               forever: xm
-             }), this._originalTimeouts = JSON.parse(JSON.stringify(mm)), this._timeouts = mm, this._options = xm || {}, this._maxRetryTime = xm && xm.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeo … [truncated]
-           }
-           mm.exports = xm, xm.prototype.reset = function() {
-             this._attempts = 1, this._timeouts = this._originalTimeouts.slice(0)
-           }, xm.prototype.stop = function() {
-             this._timeout && clearTimeout(this._timeout), this._timer && clearTimeout(this._timer), this._timeouts = [], this._cachedTimeouts = null
-           }, xm.prototype.retry = function(mm) {
-             if (this._timeout && clearTimeout(this._timeout), !mm) return !1;
-             var xm = (new Date).getTime();
-             if (mm && xm - this._operationStart >= this._maxRetryTime) return this._errors.push(mm), this._errors.unshift(new Error("RetryOperation timeout occurred")), !1;
-             this._errors.push(mm);
- ... (4 more removed lines; see GitHub link above)
+           }, {
+             key: "componentDidMount",
+             value: function() {
+               document.addEventListener("click", this.handleDocumentClick, !1), document.addEventListener("touchend", this.handleDocumentClick, !1)
```

#### 1139. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28966-L28992` → after: `L123268-L123271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123268-L123271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123268-L123271) · [Before (L28966-L28992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28966-L28992)

```diff
-             var am = this;
-             return this._timer = setTimeout((function() {
-               am._attempts++, am._operationTimeoutCb && (am._timeout = setTimeout((function() {
-                 am._operationTimeoutCb(am._attempts)
-               }), am._operationTimeout), am._options.unref && am._timeout.unref()), am._fn(am._attempts)
-             }), Qm), this._options.unref && this._timer.unref(), !0
-           }, xm.prototype.attempt = function(mm, xm) {
-             this._fn = mm, xm && (xm.timeout && (this._operationTimeout = xm.timeout), xm.cb && (this._operationTimeoutCb = xm.cb));
-             var Qm = this;
-             this._operationTimeoutCb && (this._timeout = setTimeout((function() {
-               Qm._operationTimeoutCb()
-             }), Qm._operationTimeout)), this._operationStart = (new Date).getTime(), this._fn(this._attempts)
-           }, xm.prototype.try = function(mm) {
-             console.log("Using RetryOperation.try() is deprecated"), this.attempt(mm)
-           }, xm.prototype.start = function(mm) {
-             console.log("Using RetryOperation.start() is deprecated"), this.attempt(mm)
- ... (11 more removed lines; see GitHub link above)
+           }, {
+             key: "componentWillUnmount",
+             value: function() {
+               this.mounted = !1, document.removeEventListener("click", this.handleDocumentClick, !1), document.removeEventListener("touchend", this.handleDocumentClick, !1)
```

#### 1140. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28994-L29015` → after: `L123273-L123278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123273-L123278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123273-L123278) · [Before (L28994-L29015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L28994-L29015)

```diff
-             return xm
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Xm
-           });
-           var am = Qm(32);
-           let Xm;
-           (() => {
-             const mm = performance.now.bind(performance),
-               xm = Object.getPrototypeOf(crypto).getRandomValues.bind(crypto),
-               Qm = new Uint32Array(64);
-             let Om = Qm.length;
-             const nm = window.Reflect.apply;
-             let gm = -1 / 0,
-               Ym = 0;
- ... (6 more removed lines; see GitHub link above)
+           }, {
+             key: "handleMouseDown",
+             value: function(UU) {
+               this.props.onFocus && "function" === typeof this.props.onFocus && this.props.onFocus(this.state.isOpen), "mousedown" === UU.type && 0 !== UU.button || (UU.stopPropagation(), UU.preventDefault(), this.props.disabled || this.setState({
+                 isOpen: !this.state.isOpen
+               }))
```

#### 1141. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29017-L29045` → after: `L123280-L123349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123280-L123349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123280-L123349) · [Before (L29017-L29045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29017-L29045)

```diff
-           })()
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Pm
-           });
-           var am = Qm(89),
-             Xm = Qm(1438),
-             Om = Qm(1440),
-             nm = Qm(1448);
-           const gm = /^(pointer|mouse|touch|key|wheel|scroll|click|dblclick|contextmenu|focus|paste)/;
-           const Ym = /^https:\/\/www\.(recaptcha\.net|google\.com)\/recaptcha\/(api2|enterprise)\//;
- 
-           function cm(mm) {
-             let xm = [];
-             return {
-               detach: () => {
- ... (13 more removed lines; see GitHub link above)
+           }, {
+             key: "parseValue",
+             value: function(UU, pU) {
+               var aU;
+               if ("string" === typeof UU)
+                 for (var EU = 0, cU = pU.length; EU < cU; EU++)
+                   if ("group" === pU[EU].type) {
+                     var XU = pU[EU].items.filter((function(pU) {
+                       return pU.value === UU
+                     }));
+                     XU.length && (aU = XU[0])
+                   } else "undefined" !== typeof pU[EU].value && pU[EU].value === UU && (aU = pU[EU]);
+               return aU || UU
+             }
+           }, {
+             key: "setValue",
+ ... (54 more added lines; see GitHub link above)
```

#### 1142. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29047-L29049` → after: `L123351-L123362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123351-L123362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123351-L123362) · [Before (L29047-L29049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29047-L29049)

```diff
-                   of mm.reverse()) Qm.insertBefore(xm, null !== am && am.parentNode === Qm ? am : null);
-                 return mm.length > 0
-               }
+                   return UU.renderOption(pU)
+                 }));
+               return XU.length ? XU : cU.default.createElement("div", {
+                 className: "".concat(EU, "-noresults")
+               }, "No options found")
+             }
+           }, {
+             key: "handleDocumentClick",
+             value: function(UU) {
+               this.mounted && (this.dropdownRef.current.contains(UU.target) || this.state.isOpen && this.setState({
+                 isOpen: !1
+               }))
```

#### 1143. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29052` → after: `L123606-L123650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123606-L123650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123606-L123650) · [Before (L29052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29052)

```diff
-           const Km = /\/recaptcha\/(releases\/|api\.js)/;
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
+ ... (29 more added lines; see GitHub link above)
```

#### 1144. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29054` → after: `L123652-L123695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123652-L123695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123652-L123695) · [Before (L29054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29054)

```diff
-           function ym() {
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

#### 1145. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29056-L29077` → after: `L123697-L124017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R123697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L123697-L124017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L123697-L124017) · [Before (L29056-L29077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29056-L29077)

```diff
-             const xm = Error.stackTraceLimit;
-             Error.stackTraceLimit = 6;
-             const Qm = null !== (mm = (new Error).stack) && void 0 !== mm ? mm : "";
-             return Error.stackTraceLimit = xm, Km.test(Qm)
-           }
-           const em = "6LcPavIpAAAAANyg3LnQvmaWqESD8DUTRgQ7TRDk";
-           window.recaptchaQuieter ??= function() {
-             let mm = !1,
-               xm = !1,
-               Qm = 0;
- 
-             function am() {
-               return xm && 0 === Qm
-             }
-             let Xm = () => {},
-               Om = () => {},
- ... (6 more removed lines; see GitHub link above)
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
+ ... (305 more added lines; see GitHub link above)
```

#### 1146. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29079-L29165` → after: `L124019-L124108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R124019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L124019-L124108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L124019-L124108) · [Before (L29079-L29165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29079-L29165)

```diff
-             return {
-               install: function(xm) {
-                 let {
-                   timers: Qm,
-                   listeners: cm,
-                   isCalledFromRecaptcha: Km,
-                   frames: ym,
-                   isAppElement: em
-                 } = xm;
-                 if (mm) return;
-                 mm = !0;
-                 const Fm = Qm.setInterval.bind(Qm),
-                   bm = Qm.requestAnimationFrame.bind(Qm),
-                   Vm = Qm.cancelAnimationFrame.bind(Qm),
-                   Dm = cm.addEventListener,
-                   um = cm.removeEventListener,
- ... (71 more removed lines; see GitHub link above)
+           });
+           const aU = (0, hU.d)(fU);
+           if (aU) return void CU({
+             name: fU,
+             result: aU
+           });
+           const EU = nU.get(pU);
+           if (EU) return void CU({
+             name: fU,
+             result: EU
+           });
+           let XU = !1;
+           return dU(UU, fU).catch((UU => (console.error("Gift recipient lookup failed:", UU), {
+             giftRecipientFound: !1,
+             giftRecipientError: "store:giftRecipientLookupFailed"
+           }))).then((UU => {
+ ... (74 more added lines; see GitHub link above)
```

#### 1147. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29167-L29168` → after: `L124110-L124390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R124110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L124110-L124390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L124110-L124390) · [Before (L29167-L29168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29167-L29168)

```diff
-               },
-               setQuiet: mm => {
+               }
+             }))
+           },
+           updateSeasonPassXp: function(UU, pU) {
+             MU(UU), CU((aU => aU && aU.name.toLowerCase() === UU.toLowerCase() && !0 === aU.result.giftRecipientFound ? {
+               ...aU,
+               result: {
+                 ...aU.result,
+                 giftRecipientSeasonPassXp: pU
+               }
+             } : aU))
+           }
+         }
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (265 more added lines; see GitHub link above)
```

#### 1148. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29170` → after: `L124392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R124392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L124392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L124392) · [Before (L29170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29170)

```diff
-                   xm = mm
+                   LU(GU)
```

#### 1149. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29173` → after: `L124395-L124403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R124395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L124395-L124403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L124395-L124403) · [Before (L29173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29173)

```diff
-               holdAwake: () => {
+               children: (0, TU.jsx)(hU.p, {
+                 price: (0, HU.f)(GU),
+                 weekly: (0, vU.d)(GU)
+               })
+             }),
+             small: null !== YU && (0, TU.jsx)(hU.j, {
+               pkg: uU,
+               disabled: pU || FU || qU,
+               onClick: () => {
```

#### 1150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29175-L29192` → after: `L124405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R124405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L124405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L124405) · [Before (L29175-L29192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29175-L29192)

```diff
-                   Qm++
-                 })), nm();
-                 let mm = !1;
-                 return () => {
-                   mm || (mm = !0, cm((() => {
-                     Qm--
-                   })))
-                 }
-               },
-               whenReady: mm => {
-                 const xm = Ym;
-                 return null === xm ? Promise.resolve() : new Promise((Qm => {
-                   const am = setTimeout((() => {
-                     Ym === xm && (Ym = null), Qm()
-                   }), mm);
-                   xm.started.then((() => {
- ... (2 more removed lines; see GitHub link above)
+                   LU(uU)
```

#### 1151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29196-L29215` → after: `L124576-L124683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R124576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L124576-L124683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L124576-L124683) · [Before (L29196-L29215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29196-L29215)

```diff
-           }();
-           const Fm = window.recaptchaQuieter;
-           let bm = null;
- 
-           function Vm() {
-             if (null === bm) {
-               const mm = document.getElementById("root");
-               Fm.install({
-                 timers: window,
-                 listeners: EventTarget.prototype,
-                 isCalledFromRecaptcha: ym,
-                 frames: cm(document),
-                 isAppElement: xm => null !== mm && xm instanceof Node && mm.contains(xm)
-               }), bm = new Promise(((mm, xm) => {
-                 window.onRecaptchaLoaded = mm, (0, Xm.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${em}`, {}, !1).catch((mm => {
-                   console.warn("Failed to load recaptcha:", mm), bm = null, xm(mm)
- ... (4 more removed lines; see GitHub link above)
+             pU()
+           }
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
+ ... (92 more added lines; see GitHub link above)
```

#### 1152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29217` → after: `L124685-L124962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R124685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L124685-L124962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L124685-L124962) · [Before (L29217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29217)

```diff
-             return bm
+           })
+         });
+         const sp = null === qU ? null : qU.packages[0],
+           hp = null === sp ? "\u2026" : (0, KU.f)(sp),
+           Dp = null === sp ? 0 : WU(sp, eU),
+           vp = Dp > 0 && (0, JU.jsx)("span", {
+             className: "StoreSubscribeSave",
+             children: rU("payments:subscribeSave", {
+               percent: Dp
+             })
+           }),
+           Ap = null === qU || null === qU.weeklyPkg ? null : sp,
+           np = null === qU ? null : oU(qU),
+           Mp = yU && null === Ap,
+           Kp = (0, JU.jsxs)("div", {
+             className: tU()("StoreCta StoreSubscribeCta", {
+ ... (262 more added lines; see GitHub link above)
```

#### 1153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29219-L29227` → after: `L124964-L125152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R124964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L124964-L125152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L124964-L125152) · [Before (L29219-L29227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29219-L29227)

```diff
- 
-           function Dm(mm, xm, Qm) {
-             return new Promise(((am, Xm) => {
-               const Om = setTimeout((() => {
-                 Xm(new Error(`Recaptcha didn't ${Qm} within ${xm} ms`))
-               }), xm);
-               Promise.resolve(mm).finally((() => {
-                 clearTimeout(Om)
-               })).then(am, Xm)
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
+               HU = XU.isUserContextUpdating ? await dU.userContextManager.getCurrentUserContext().catch((UU => (console.error("Billing: reading the login to subscribe for failed:", UU), null))) : XU.userContext;
+             if (!RU.current) return null;
+             if (HU !== aU) return BU(), null;
+             const sU = await KU(pU, TU, EU, UU.plan, cU);
+ ... (173 more added lines; see GitHub link above)
```

#### 1154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29230-L29232` → after: `L125155-L125521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R125155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L125155-L125521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L125155-L125521) · [Before (L29230-L29232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29230-L29232)

```diff
-           const um = {
-               preload: () => {
-                 Vm().catch((() => {}))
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
+ ... (351 more added lines; see GitHub link above)
```

#### 1155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29234-L29245` → after: `L125523-L125531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R125523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L125523-L125531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L125523-L125531) · [Before (L29234-L29245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29234-L29245)

```diff
-               getRecaptchaToken: async () => {
-                 const mm = Fm.holdAwake();
-                 try {
-                   return await Dm(Vm(), function(mm, xm, Qm) {
-                     const am = null !== mm && mm > 0 ? mm : xm ? 16e3 : null;
-                     return null === am ? Qm : Math.max(Qm, Math.ceil(37e7 / (.25 * am)))
-                   }((0, Om.b)(), (0, nm.d)(), 15e3), "load"), await Fm.whenReady(1e4), await Dm(window.grecaptcha.execute(em, {
-                     action: "Greenlight"
-                   }), 3e4, "give a token")
-                 } finally {
-                   mm()
-                 }
+               children: (0, QU.jsx)(jU.d, {
+                 name: "minus"
+               })
+             }), (0, QU.jsx)(CU.V, {
+               className: "SeasonPassSkipGiftStep",
+               ariaLabel: HU("seasonPass:giftLevelUp"),
+               disabled: XU || null === cU || aU >= EU.max,
+               onClick: () => {
+                 dU(aU + 1)
```

#### 1156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29247-L29280` → after: `L125533-L125553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R125533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L125533-L125553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L125533-L125553) · [Before (L29247-L29280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29247-L29280)

```diff
-               setQuiet: mm => {
-                 Fm.setQuiet(mm)
-               }
-             },
-             Pm = am.featureFlags.useRecaptcha ? um : {
-               preload: () => {},
-               getRecaptchaToken: async () => "[RECAPTCHA_DISABLED]",
-               setQuiet: () => {}
-             }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => Om
-           });
-           var am = Qm(23),
-             Xm = Qm(16);
- 
- ... (18 more removed lines; see GitHub link above)
+               children: (0, QU.jsx)(jU.d, {
+                 name: "plus"
+               })
+             })]
+           })]
+         })
+       }
+       const JU = "(orientation: landscape) and (max-height: 500px)",
+         yU = ":scope > :not(.GiftChoices), .GiftChoicesSection",
+         kU = ".PremiumCurrencyPurchaseBannerWarning, .BuyOrGiftBlocked, .BuyOrGiftError";
+ 
+       function oU(UU) {
+         const pU = UU.scrollTop;
+         if (UU.style.maxHeight = "", window.matchMedia(JU).matches && UU.scrollHeight > UU.clientHeight) {
+           const pU = UU.clientHeight,
+             aU = UU.getBoundingClientRect().top - UU.scrollTop;
+ ... (5 more added lines; see GitHub link above)
```

#### 1157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29282-L29287` → after: `L125555-L125558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R125555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L125555-L125558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L125555-L125558) · [Before (L29282-L29287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29282-L29287)

```diff
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Xm,
-             e: () => Om
-           });
-           var am = Qm(1448);
+           EU > 0 && (UU.style.maxHeight = `${Math.ceil(EU)}px`)
+         }
+         UU.scrollTop !== pU && (UU.scrollTop = pU)
+       }
```

#### 1158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29289-L29295` → after: `L125560-L125564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R125560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L125560-L125564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L125560-L125564) · [Before (L29289-L29295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29289-L29295)

```diff
-           function Xm() {
-             try {
-               return (0, am.n)(performance.getEntriesByType("resource"))
-             } catch {
-               return null
-             }
-           }
+       function gU(UU, pU) {
+         const aU = UU.getBoundingClientRect(),
+           EU = pU.getBoundingClientRect();
+         EU.top < aU.top ? UU.scrollTop += EU.top - aU.top : EU.bottom > aU.bottom && (UU.scrollTop += Math.min(EU.bottom - aU.bottom, EU.top - aU.top))
+       }
```

#### 1159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29297-L29308` → after: `L125566-L125723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R125566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L125566-L125723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L125566-L125723) · [Before (L29297-L29308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29297-L29308)

```diff
-           function Om() {
-             return (0, am.g)(Xm(), navigator.connection)
-           }
-         }, , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => bm,
-             g: () => ym,
-             j: () => gm,
-             m: () => em,
-             n: () => Km,
-             o: () => nm,
-             p: () => Om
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
+ ... (142 more added lines; see GitHub link above)
```

#### 1160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29310-L29322` → after: `L125725-L125977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R125725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L125725-L125977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L125725-L125977) · [Before (L29310-L29322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29310-L29322)

```diff
-           let am = Number.NEGATIVE_INFINITY,
-             Xm = !1;
- 
-           function Om() {
-             if (!Xm) {
-               Xm = !0;
-               try {
-                 if ("undefined" === typeof PerformanceObserver || !PerformanceObserver.supportedEntryTypes?.includes("resource")) return;
-                 new PerformanceObserver((mm => {
-                   for (const xm of mm.getEntries()) xm.transferSize > 0 && nm(xm.responseEnd)
-                 })).observe({
-                   type: "resource",
-                   buffered: !0
+           const pU = rp,
+             EU = Vp,
+             cU = cp(pU, EU),
+             XU = ap.take(cU, {
+               price: bp,
+               picks: vp
+             }),
+             {
+               purchaseId: dU,
+               price: HU,
+               picks: sU
+             } = XU;
+           (0, KU.reportAnalyticsClick)({
+             id: "buy_or_gift.pay",
+             value: `gift:${wU}:${EU}`
+           }), (0, lU.j)("gift.send", dp, sU.giftWrap ? `${wU}:${sU.giftWrap}` : wU);
+ ... (237 more added lines; see GitHub link above)
```

#### 1161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29324-L29345` → after: `L125979-L126431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R125979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L125979-L126431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L125979-L126431) · [Before (L29324-L29345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29324-L29345)

```diff
-               } catch {}
-             }
-           }
- 
-           function nm() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
-             am = Math.max(am, mm)
-           }
- 
-           function gm() {
-             return am
-           }
-           const Ym = 64e3,
-             cm = 2e5;
- 
-           function Km(mm) {
- ... (6 more removed lines; see GitHub link above)
+               })]
+             }, "loading") : (0, zU.jsxs)("div", {
+               className: "OwnProfilePreviewCardWithEdit",
+               "data-pad-reticle-box": !0,
+               children: [(0, zU.jsxs)("div", {
+                 className: "OwnProfilePreviewCard",
+                 ...(0, dU.bb)({
+                   focusOnClick: !1
+                 }),
+                 "aria-label": UU("profileCard:yourProfile"),
+                 title: DU,
+                 ...WU.e,
+                 "data-pad-focusable": !0,
+                 ...(0, FU.g)(pU.userContext),
+                 children: [(0, zU.jsx)(TU.g, {
+                   playerSocialPreview: YU(aU),
+ ... (437 more added lines; see GitHub link above)
```

#### 1162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29347-L29411` → after: `L126433-L126435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R126433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L126433-L126435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L126433-L126435) · [Before (L29347-L29411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29347-L29411)

```diff
-             return xm
-           }
- 
-           function ym(mm, xm) {
-             if (null !== mm) return mm < Ym;
-             if (/2g$/.test(xm?.effectiveType ?? "")) return !0;
-             const Qm = xm?.downlink;
-             return "number" === typeof Qm && Qm > 0 && 1e6 * Qm / 8 < Ym
-           }
- 
-           function em() {
-             let mm = [];
-             try {
-               mm = performance.getEntriesByType("resource")
-             } catch {}
-             return ym(Km(mm), "undefined" === typeof navigator ? void 0 : navigator.connection)
- ... (49 more removed lines; see GitHub link above)
+           };
+           return EU(), document.fonts.load(cU, UU).then(EU, (() => {})), () => {
+             pU = !1
```

#### 1163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29413-L29418` → after: `L126437-L126732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R126437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L126437-L126732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L126437-L126732) · [Before (L29413-L29418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29413-L29418)

```diff
-           const Dm = "trafficCode_a_fault_at";
- 
-           function um() {
-             const mm = Date.now(),
-               xm = Number(Xm.f.getItem(Dm));
-             return Number.isFinite(xm) && xm > 0 && xm <= mm && mm - xm < bm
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
+         dU = aU(3331),
+         HU = aU(2018),
+         sU = aU(1932),
+         hU = aU(6308),
+ ... (280 more added lines; see GitHub link above)
```

#### 1164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29420-L29422` → after: `L126734-L127353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R126734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L126734-L127353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L126734-L127353) · [Before (L29420-L29422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29420-L29422)

```diff
- 
-           function Pm() {
-             Xm.f.setItem(Dm, Date.now().toString())
+         }), []), pU
+       }
+       const JU = {
+         link: "socialBar:fromCopiedLink",
+         code: "socialBar:fromCopiedCode"
+       };
+ 
+       function yU(UU) {
+         let {
+           close: pU,
+           error: aU
+         } = UU;
+         const {
+           t: WU
+         } = (0, cU.J)(), {
+           uiState: qU,
+ ... (604 more added lines; see GitHub link above)
```

#### 1165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29424-L29432` → after: `L127355-L127618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R127355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L127355-L127618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L127355-L127618) · [Before (L29424-L29432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29424-L29432)

```diff
- 
-           function tm() {
-             if (!Om.featureFlags.useTurnstile) return !1;
-             const mm = Xm.f.getItem(Fm);
-             try {
-               return (mm ? parseInt(mm) : 0) < Date.now()
-             } catch {
-               return !1
-             }
+         }), [UU, pU]), aU
+       }
+ 
+       function bU(UU) {
+         const pU = new URL(UU);
+         return pU.searchParams.set(cU.F, "1"), pU.href
+       }
+ 
+       function CU(UU) {
+         let {
+           invite: pU
+         } = UU;
+         const aU = "ready" === pU.status ? pU.qrModules : null;
+         return (0, EU.useEffect)((() => {
+           null !== aU && (0, sU.reportAnalyticsClick)({
+             id: "social.party_qr_shown"
+ ... (248 more added lines; see GitHub link above)
```

#### 1166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29434-L29482` → after: `L127620-L127655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R127620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L127620-L127655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L127620-L127655) · [Before (L29434-L29482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29434-L29482)

```diff
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => Qx,
-             e: () => wm,
-             m: () => jm,
-             i: () => rm
-           });
-           var am = Qm(54),
-             Xm = Qm(89),
-             Om = Qm(1469),
-             nm = Qm(1724),
-             gm = Qm(1567),
-             Ym = Qm(1715),
-             cm = Qm(1520),
-             Km = Qm(1577),
-             ym = Qm(1582),
- ... (33 more removed lines; see GitHub link above)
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
+         get showing() {
+           return this.shown && !this.stopped
+         }
+         fail(UU) {
+           const pU = this.stopped;
+ ... (20 more added lines; see GitHub link above)
```

#### 1167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29484-L29488` → after: `L127657-L127765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R127657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L127657-L127765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L127657-L127765) · [Before (L29484-L29488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29484-L29488)

```diff
-             read() {
-               return {
-                 blockedMs: this.blockedMs,
-                 longestMs: this.longestMs,
-                 crossOriginTaskMs: this.watchesTasks ? this.challengeTaskMs : null
+           } catch (pU) {
+             console.warn("Couldn't read a camera frame for a QR code", pU)
+           }
+           this.stopped || this.scanSoon(UU)
+         }
+       }
+     }, , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => HU
+       });
+       var EU = aU(1609),
+         cU = aU(2018),
+         XU = aU(6324),
+         dU = aU(1455);
+ 
+       function HU(UU) {
+ ... (93 more added lines; see GitHub link above)
```

#### 1168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29492-L29498` → after: `L127769-L127871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R127769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L127769-L127871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L127769-L127871) · [Before (L29492-L29498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29492-L29498)

```diff
-           var Tm = Qm(1375);
-           const rm = "turnstileWidgetPopup";
-           class dm {
-             constructor(mm, xm, Qm, am) {
-               let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-               this.resolveInternal = mm, this.rejectInternal = xm, this.cData = Qm, this.trigger = am, this.deadlineMs = Xm, this.settled = !1, this.outcome = "stopped", this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((mm => {
-                 this.onFulfilled = mm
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
+         HU = aU(1932),
+ ... (87 more added lines; see GitHub link above)
```

#### 1169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29501-L29506` → after: `L127874-L128061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R127874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L127874-L128061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L127874-L128061) · [Before (L29501-L29506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29501-L29506)

```diff
-             resolve(mm) {
-               this.outcome = this.settled ? this.outcome : "passed", this.settled = !0, this.resolveInternal(mm), this.onFulfilled()
-             }
-             reject(mm) {
-               let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "failed";
-               this.outcome = this.settled ? this.outcome : xm, this.settled = !0, this.rejectInternal(mm), this.onFulfilled()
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
+ ... (172 more added lines; see GitHub link above)
```

#### 1170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29508-L29516` → after: `L128063-L128185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R128063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L128063-L128185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L128063-L128185) · [Before (L29508-L29516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29508-L29516)

```diff
-           }
-           const sm = new nm.b;
-           let Gm = !1,
-             fm = 0,
-             hm = 0,
-             Um = !1;
-           class Nm extends Error {
-             constructor(mm) {
-               super("Turnstile not loaded after 15 s, script " + (mm ? "loaded" : "pending"))
+           })))
+         }
+         return (0, EU.useEffect)((() => {
+           IU.current = KU
+         }), [KU]), (0, EU.useEffect)((() => {
+           var UU;
+           FU !== PU.current && (PU.current = FU, null === (UU = IU.current) || void 0 === UU || UU.call(IU, FU))
+         }), [FU]), (0, EU.useEffect)((() => () => {
+           var UU;
+           PU.current && (PU.current = !1, null === (UU = IU.current) || void 0 === UU || UU.call(IU, !1))
+         }), []), (0, EU.useEffect)((() => {
+           if ("Enter" === TU || "Loading" === TU) return;
+           const UU = setTimeout((() => {
+             bU.current.value = "", rU(""), fU("Enter")
+           }), "Success" === TU ? 1e3 : 4e3);
+           return () => {
+ ... (107 more added lines; see GitHub link above)
```

#### 1171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29519-L29532` → after: `L128231-L128418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R128231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L128231-L128418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L128231-L128418) · [Before (L29519-L29532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29519-L29532)

```diff
- 
-           function wm(mm) {
-             return mm instanceof Nm
-           }
-           let Im = !1;
-           const Em = new Set;
-           let Bm = !1,
-             pm = 0;
- 
-           function lm() {
-             fm++, Cm();
-             let mm = !1;
-             return () => {
-               mm || (mm = !0, fm--, Cm())
+         }), [aU]);
+         const sU = null !== (pU = null === dU || void 0 === dU ? void 0 : dU.player) && void 0 !== pU ? pU : null,
+           hU = null !== dU && "prompted" !== dU.outcome ? dU.message : null;
+         return (0, rU.jsxs)("div", {
+           className: "PromptGenericPopup FriendLinkPopup",
+           children: [(0, rU.jsx)("div", {
+             className: "FriendLinkPopupPlayer",
+             children: sU ? (0, rU.jsx)(CU.g, {
+               playerSocialPreview: {
+                 ...sU,
+                 location: {
+                   status: "offline"
+                 }
+               },
+               showLocation: !1,
+               opensProfileCard: !1,
+ ... (172 more added lines; see GitHub link above)
```

#### 1172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29534-L29564` → after: `L128420-L128429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R128420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L128420-L128429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L128420-L128429) · [Before (L29534-L29564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29534-L29564)

```diff
-           }
- 
-           function Mm(mm) {
-             const xm = lm();
-             ! function(mm) {
-               let xm = !1,
-                 Qm = !1;
-               const am = () => {
-                 xm = !0, km -= Qm ? 1 : 0
-               };
-               mm.then(am, am), setTimeout((() => {
-                 Qm = !xm, km += Qm ? 1 : 0, om ||= Qm
-               }), 0)
-             }(mm), pm++;
-             for (const Qm of [...Em]) Qm();
-             mm.then(xm, xm)
- ... (15 more removed lines; see GitHub link above)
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
```

#### 1173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29566-L29628` → after: `L128431-L128438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R128431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L128431-L128438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L128431-L128438) · [Before (L29566-L29628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29566-L29628)

```diff
-             }), Fm.zD), () => {
-               var Qm;
-               mm = !0, null === (Qm = xm) || void 0 === Qm || Qm()
-             }
-           }
-           const Wm = {
-               turnstileReadyPromise: Promise.resolve(),
-               whenTurnstileLoaded: async () => {},
-               getTurnstileToken: async () => "[TURNSTILE_DISABLED]",
-               showWidgetPopupWhile: () => {},
-               waitOnCheckFromPlay: () => () => {}
-             },
-             jm = Xm.featureFlags.useTurnstile ? function() {
-               let mm = !1,
-                 xm = !1,
-                 Qm = !1,
- ... (47 more removed lines; see GitHub link above)
+             };
+           case "alreadyFriends":
+             return {
+               outcome: cU, player: aU, message: {
+                 translationKey: "socialBar:playerIsAlreadyYourFriend",
+                 params: {
+                   playerName: aU.name
+                 }
```

#### 1174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29630-L29669` → after: `L128440-L128804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R128440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L128440-L128804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L128440-L128804) · [Before (L29630-L29669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29630-L29669)

```diff
-             }() : Wm,
-             qm = "turnstile-widget-popup",
-             zm = "turnstile-widget";
-           let Lm = "hidden";
- 
-           function Cm() {
-             const mm = fm > 0;
-             let xm = Lm;
-             Gm ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Lm ? xm = "silent" : "shown" !== Lm ? mm ? xm = Um ? "shown" : "silent" : "hidden" === Lm && (0, Dm.e)() && (xm = "silent") : !mm && Bm && (xm = "silent") : xm = "hidden", xm !== Lm && … [truncated]
-                 console.log("Setting turnstile widget popup state to", mm), Lm = mm;
-                 const xm = document.getElementById(qm);
-                 if (xm) {
-                   const Qm = function(mm, xm) {
-                     const Qm = "silent" === mm;
-                     return {
-                       display: "hidden" === mm ? "none" : "block",
- ... (24 more removed lines; see GitHub link above)
+             };
+           case "prompted":
+             return {
+               outcome: cU, player: aU
+             }
+         }
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => fU,
+         f: () => rU,
+         j: () => CU
+       });
+       var EU = aU(76),
+         cU = aU(434),
+         XU = aU(1609),
+ ... (349 more added lines; see GitHub link above)
```

#### 1175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29671` → after: `L128806-L129081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R128806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L128806-L129081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L128806-L129081) · [Before (L29671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29671)

```diff
-               Rm = null
+             }, UU.preview.name)))
+           }), !(0, qU.c)() && (0, fU.jsx)(WU, {
+             coPlayers: aU,
+             now: HU
+           })]
+         })
+       }
+ 
+       function FU() {
+         const {
+           leftGame: UU,
+           coPlayers: pU
+         } = lU(!0);
+         return null === UU || 0 === pU.length ? null : (0, fU.jsx)(RU, {
+           leftGame: UU,
+           coPlayers: pU,
+ ... (260 more added lines; see GitHub link above)
```

#### 1176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29673-L29677` → after: `L129083-L129130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R129083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L129083-L129130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L129083-L129130) · [Before (L29673-L29677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29673-L29677)

```diff
-           }
-           const xx = (0, am.memo)((function() {
-               const {
-                 t: mm
-               } = (0, Om.A)(), xm = async () => {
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
+ ... (32 more added lines; see GitHub link above)
```

#### 1177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29679-L29771` → after: `L129132-L129773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R129132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L129132-L129773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L129132-L129773) · [Before (L29679-L29771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29679-L29771)

```diff
-                 const Qm = await sm.dequeue();
-                 if (Qm.settled) return;
-                 Gm = !0, Um = !1, Cm(!0), mx();
-                 const am = ++Hm;
-                 let Xm = 0;
-                 const Om = {
-                   sitekey: null !== (mm = null === (xm = (0, Jm.c)()) || void 0 === xm ? void 0 : xm.siteKey) && void 0 !== mm ? mm : Ym.g,
-                   theme: "dark",
-                   action: "Greenlight",
-                   retry: "never",
-                   "refresh-expired": "never",
-                   cData: Qm.cData,
-                   ...(0, Dm.e)() ? {
-                     appearance: "interaction-only"
-                   } : {},
-                   callback(mm) {
- ... (77 more removed lines; see GitHub link above)
+                 null === (UU = DU.current) || void 0 === UU || UU.turnCamera(KU.current), null === (pU = DU.current) || void 0 === pU || pU.setAllCosmetics(aU)
+               },
+               onSetupFailed: sU
+             }, AU ? "season" : "cape")
+           }), (0, TU.jsx)("div", {
+             className: XU()("HyperRankStageFloor", {
+               HyperRankStageFloorPlayer: !AU
+             })
+           })]
+         })
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => EU,
+         d: () => dU,
+         g: () => DU,
+ ... (626 more added lines; see GitHub link above)
```

#### 1178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29774-L29816` → after: `L129794-L130014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R129794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L129794-L130014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L129794-L130014) · [Before (L29774-L29816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29774-L29816)

```diff
-             })),
-             Qx = Xm.featureFlags.useTurnstile && (0, Tm.jsx)(xx, {})
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => km,
-             f: () => Zm,
-             h: () => tm,
-             j: () => Vm,
-             m: () => um,
-             n: () => Jm,
-             q: () => bm.k,
-             y: () => Dm,
-             s: () => Sm,
-             t: () => om,
-             u: () => Pm,
-             A: () => Em
- ... (27 more removed lines; see GitHub link above)
+             }), (0, mU.jsx)("div", {
+               className: "SuperRankAdTable",
+               children: (0, mU.jsx)(SU.b, {
+                 tierId: hU
+               })
+             })]
+           })
+         })
+       }
+ 
+       function Xp(UU) {
+         var pU, aU;
+         let {
+           pack: cU,
+           bannerInfo: XU,
+           extraContrastBackgroundBox: dU,
+ ... (205 more added lines; see GitHub link above)
```

#### 1179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29819-L29869` → after: `L130128-L130130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R130128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L130128-L130130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L130128-L130130) · [Before (L29819-L29869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29819-L29869)

```diff
-             [Km.d.SPANISH]: {
-               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAABRSURBVChTY3xi7fKfgUzABKXJAoz/nidSx+ZnIY/BmFgA18woMQ9MSx/ZDWcTAig2S62RZXhq4wrlEQZwzcL+XWAngwwAsYkBFAXYQMUzAwMALfEZwog6R6 … [truncated]
-               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/es.json`
-             },
-             [Km.d.FRENCH]: {
-               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAAqSURBVChTYxTy6/zPgAbebiyDshDgqY0rlIUATFCaLDCqmUQwJDUzMAAAgMwFdqnsgaQAAAAASUVORK5CYII=",
-               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/fr.json`
-             },
-             [Km.d.HINDI]: {
-               flagImg: gm,
-               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/hi.json`
-             },
-             [Km.d.INDONESIAN]: {
-               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAAjSURBVChTY3xi7fKfgUzABKXJAkNUM+N/IICySQYjL8AYGAB2QwZxbkPKmQAAAABJRU5ErkJggg==",
-               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/id.json`
-             },
- ... (35 more removed lines; see GitHub link above)
+             rU = {
+               width: null === bU ? CU.width : Math.min(CU.width, bU.width),
+               height: null === bU ? CU.height : Math.min(CU.height, bU.height)
```

#### 1180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29871-L29873` → after: `L130132-L130409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R130132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L130132-L130409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L130132-L130409) · [Before (L29871-L29873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29871-L29873)

```diff
-             [Km.d.CHINESE_SIMPLIFIED]: {
-               flagImg: Ym,
-               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+             TU = (0, Hp.e)(CU, rU, oU, (0, vp.getRemInPx)(), MU, VU);
+           TU === da.current && "" !== UU.style.clipPath || (da.current = TU, UU.style.clipPath = TU)
+         }
+ 
+         function Za(UU) {
+           Fa(UU), Ia(UU)
+         }
+ 
+         function xa(UU) {
+           null !== da.current && "" === UU.style.clipPath && (UU.style.clipPath = da.current)
+         }
+ 
+         function za(UU) {
+           ca.current = {
+             childList: new MutationObserver(Va.bind(null, UU)),
+             attributes: new MutationObserver((pU => {
+ ... (262 more added lines; see GitHub link above)
```

#### 1181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29875-L29877` → after: `L130411-L130424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R130411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L130411-L130424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L130411-L130424) · [Before (L29875-L29877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29875-L29877)

```diff
-             [Km.d.CHINESE_TRADITIONAL]: {
-               flagImg: Ym,
-               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+             children: [(0, mU.jsx)(yU.d, {
+               name: "bolt"
+             }), cp("general:removeAds")]
+           }), op.current), xU.currentUrl.hasSearchParam("showAdVisibilityTimer") && (0, mU.jsx)("div", {
+             ref: zp,
+             className: "VisibilityTimer"
+           }), Da && (0, mU.jsx)("div", {
+             className: BU()("AdBannerLoader", void 0 !== YU && ["AdBannerLoaderExtraContrast", pp[YU]]),
+             style: {
+               left: Kp[zU],
+               right: Vp[zU],
+               top: Kp[CU],
+               bottom: Vp[CU],
+               transform: `translate(${bp[zU]}, ${bp[CU]})`
```

#### 1182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29879-L29881` → after: `L130426-L130436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R130426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L130426-L130436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L130426-L130436) · [Before (L29879-L29881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29879-L29881)

```diff
-             [Km.d.POLISH]: {
-               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAAgSURBVChTY/wPBAxkAiYoTRYYopoZn1i7jAYY0YCBAQBe2wZxWIlQrAAAAABJRU5ErkJggg==",
-               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/pl.json`
+             children: (0, mU.jsx)(lU.c, {
+               loaderType: "Secondary"
+             })
+           }), va && (0, mU.jsx)("div", {
+             className: "BloxdAdContainer",
+             style: {
+               left: Kp[zU],
+               right: Vp[zU],
+               top: Kp[CU],
+               bottom: Vp[CU],
+               transform: `translate(${bp[zU]}, ${bp[CU]})`
```

#### 1183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29883-L29886` → after: `L130438-L130783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R130438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L130438-L130783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L130438-L130783) · [Before (L29883-L29886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29883-L29886)

```diff
-             [Km.d.UKRAINIAN]: {
-               flagImg: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsIAAA7CARUoSoAAAAAiSURBVChTYxTy6/zPQCZggtJkgSGqmfHf88TRACMaMDAAAHtSBUBwUwTdAAAAAElFTkSuQmCC",
-               translationsUrl: `${cm.clientSideServerUrls.staticUrl}/translations/uk.json`
-             }
+             children: (0, mU.jsx)(Ep, {
+               bannerInfo: xp.current,
+               extraContrastBackgroundBox: YU,
+               horizontalAlign: zU,
+               verticalAlign: CU
+             })
+           })]
+         })
+       }), ((UU, pU) => {
+         const {
+           info: aU,
+           sizeInfo: EU,
+           showing: cU,
+           covered: XU
+         } = UU, {
+           info: dU,
+ ... (330 more added lines; see GitHub link above)
```

#### 1184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29888-L29890` → after: `L130785-L130995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R130785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L130785-L130995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L130785-L130995) · [Before (L29888-L29890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29888-L29890)

```diff
-           async function Dm(mm, xm, Qm) {
-             const am = Vm[mm];
-             return await sm(am), Tm(mm, xm, Qm)
+           window.gtag("event", EU ? `${aU}_${EU}` : aU, UU)
+         } else console.log(`${UU}: gtag not available`)
+       }
+ 
+       function PU(UU, pU) {
+         console.log("customAnalyticsEvent currently does nothing")
+       }
+ 
+       function IU(UU, pU) {
+         FU("logAnalytics", {
+           send_to: dU,
+           event_label: "initial_and_over_time_fps",
+           custom_parameter_fps_over_time: Math.round(UU),
+           custom_parameter_initial_fps: Math.round(pU)
+         }, CU)
+       }
+ ... (195 more added lines; see GitHub link above)
```

#### 1185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29892-L29894` → after: `L130997-L130999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R130997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L130997-L130999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L130997-L130999) · [Before (L29892-L29894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29892-L29894)

```diff
- 
-           function um(mm) {
-             return sm(Vm[mm])
+           videoShown() {
+             const UU = performance.now();
+             this.expire(UU), this.videosShown.enqueue(UU + VU)
```

#### 1186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29896-L29898` → after: `L131001-L133025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R131001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L131001-L133025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L131001-L133025) · [Before (L29896-L29898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29896-L29898)

```diff
- 
-           function Pm(mm, xm, Qm) {
-             return Tm(mm, xm, Qm)
+           expire(UU) {
+             for (;
+               (null !== (pU = this.bannersShown.peek()) && void 0 !== pU ? pU : UU) < UU;) {
+               var pU;
+               this.bannersShown.dequeue()
+             }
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
+ ... (2009 more added lines; see GitHub link above)
```

#### 1187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29901` → after: `L133030-L133896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R133030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L133030-L133896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L133030-L133896) · [Before (L29901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29901)

```diff
-           function tm(mm, xm) {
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
+ ... (851 more added lines; see GitHub link above)
```

#### 1188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29903-L29904` → after: `L133898-L133911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R133898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L133898-L133911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L133898-L133911) · [Before (L29903-L29904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29903-L29904)

```diff
-             const [Xm, Om] = xm.split(":");
-             return Boolean(null === (Qm = Vm[mm].translations) || void 0 === Qm || null === (am = Qm[Xm]) || void 0 === am ? void 0 : am[Om])
+             const EU = null !== (pU = UU.interactionId) && void 0 !== pU ? pU : 0;
+             if (0 === EU || !this.inVisit(UU.startTime)) return;
+             (null === (aU = this.firstInput) || void 0 === aU ? void 0 : aU.id) === EU && (this.firstInput.latencyMs = Math.max(this.firstInput.latencyMs, UU.duration)), this.interactionIds.add(EU);
+             const cU = this.longestInteractions,
+               XU = cU.find((UU => UU.id === EU));
+             if (void 0 !== XU) XU.latencyMs = Math.max(XU.latencyMs, UU.duration);
+             else {
+               if (!(cU.length < 10 || UU.duration > cU[cU.length - 1].latencyMs)) return;
+               cU.push({
+                 id: EU,
+                 latencyMs: UU.duration
+               })
+             }
+             cU.sort(((UU, pU) => pU.latencyMs - UU.latencyMs)), cU.length = Math.min(cU.length, 10)
```

#### 1189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29906-L29908` → after: `L133913-L133914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R133913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L133913-L133914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L133913-L133914) · [Before (L29906-L29908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29906-L29908)

```diff
- 
-           function Jm(mm, xm) {
-             return tm(mm, xm) ? mm : Km.d.ENGLISH
+           firstContentfulPaint(UU) {
+             null === this.fcpStartMs && UU < this.firstHiddenAtMs && this.inVisit(UU) && (this.fcpStartMs = UU)
```

#### 1190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29910-L29916` → after: `L133916-L133917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R133916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L133916-L133917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L133916-L133917) · [Before (L29910-L29916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29910-L29916)

```diff
-           const Am = new Map;
- 
-           function Zm(mm, xm, Qm, am) {
-             const Xm = Jm(mm, xm),
-               Om = `${Xm} ${JSON.stringify(am)}`;
-             let nm = Am.get(Om);
-             return void 0 === nm && (nm = new Intl.DateTimeFormat(Xm, am), Am.set(Om, nm)), nm.format(Qm)
+           largestContentfulPaint(UU) {
+             UU < this.firstHiddenAtMs && this.inVisit(UU) && (this.lcpStartMs = UU)
```

#### 1191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29918-L29920` → after: `L133919-L133923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R133919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L133919-L133923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L133919-L133923) · [Before (L29918-L29920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29918-L29920)

```diff
- 
-           function km(mm) {
-             Object.assign(Vm[Km.d.ENGLISH].translations, mm)
+           input(UU, pU) {
+             this.lastInput = {
+               timeStamp: UU,
+               seenAtMs: pU
+             }
```

#### 1192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29922-L29924` → after: `L133925-L133934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R133925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L133925-L133934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L133925-L133934) · [Before (L29922-L29924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29922-L29924)

```diff
- 
-           function om(mm, xm, Qm) {
-             return dm(mm, xm, Qm)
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

#### 1193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29926-L29928` → after: `L133936-L133937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R133936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L133936-L133937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L133936-L133937) · [Before (L29926-L29928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29926-L29928)

```diff
- 
-           function Sm(mm, xm, Qm) {
-             return rm(dm(mm, xm, Qm), !0)
+           matchmakingEnded(UU) {
+             null !== UU && null !== this.playInputAtMs && (this.playToMatchmakingSeconds = (UU - this.playInputAtMs) / 1e3), this.playInputAtMs = null
```

#### 1194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29930-L29932` → after: `L133939-L135068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R133939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L133939-L135068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L133939-L135068) · [Before (L29930-L29932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29930-L29932)

```diff
- 
-           function Tm(mm, xm, Qm) {
-             return rm(dm(mm, xm, Qm), !1)
+           playInputAt() {
+             return this.playInputAtMs
+           }
+           skipPlayWait() {
+             this.playInputAtMs = null
+           }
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
+ ... (1114 more added lines; see GitHub link above)
```

#### 1195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29936-L29937` → after: `L135221-L135226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R135221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L135221-L135226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L135221-L135226) · [Before (L29936-L29937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29936-L29937)

```diff
-             const Qm = mm.map((mm => "string" === typeof mm ? mm : `[[${mm.icon}]]`)).join("");
-             return xm ? Qm : (0, em.Qb)(Qm)
+             let aU = "";
+             for (const [EU, cU] of Object.entries(UU)) {
+               const UU = pU[EU];
+               UU ? (0, dU.h)(cU) ? aU += ` ${CSS.escape(UU)}: ${cU}; ` : console.error(`Custom CSS property ${UU} with value ${cU} is not allowed`) : console.error(`Custom CSS property ${EU} is not allowed`)
+             }
+             return aU
```

#### 1196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29939-L29965` → after: `L135228-L135646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R135228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L135228-L135646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L135228-L135646) · [Before (L29939-L29965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29939-L29965)

```diff
- 
-           function dm(mm, xm, Qm) {
-             const am = Vm[mm];
-             if (!xm) return [""];
-             if (2 !== xm.split(":").length || xm.includes(" ")) return [xm];
-             const Xm = mm => {
-                 if (!mm) return {
-                   value: "",
-                   found: !1
-                 };
-                 if (2 !== mm.split(":").length) return {
-                   value: mm,
-                   found: !1
-                 };
-                 const xm = mm.split(":")[0],
-                   Qm = mm.split(":")[1];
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

#### 1197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29987-L29990` → after: `L135650-L135656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R135650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L135650-L135656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L135650-L135656) · [Before (L29987-L29990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29987-L29990)

```diff
-                     {
-                       value: xm
-                     } = Xm(mm);
-                   em = em.replace(`$t(${mm})`, xm)
+                     pU = dU[2];
+                   let aU;
+                   for (; null !== (aU = XU.exec(pU));) {
+                     const pU = aU[1],
+                       EU = aU[2];
+                     HU.customCss.classStyles[UU] || (HU.customCss.classStyles[UU] = {}), HU.customCss.classStyles[UU][pU] = EU
+                   }
```

#### 1198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29992` → after: `L135658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R135658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L135658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L135658) · [Before (L29992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29992)

```diff
-                 am = am.replace(`{{${mm}}}`, (() => em))
+                 UU()
```

#### 1199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29994-L30010` → after: `L135660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R135660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L135660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L135660) · [Before (L29994-L30010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L29994-L30010)

```diff
-               return am
-             })(mm) : mm))
-           }
- 
-           function sm(mm) {
-             var xm;
-             return (0, ym.F)(mm.translations) && (0, ym.F)(mm.translationFetchInFlightPromise) ? (mm.translationFetchInFlightPromise = fetch(mm.translationsUrl).then((async xm => xm.ok ? xm.json() : (console.error(`Error fetching translations from ${mm.translationsUrl}`), {}))).c … [truncated]
-               mm.translations = xm
-             })), mm.translationFetchInFlightPromise) : null !== (xm = mm.translationFetchInFlightPromise) && void 0 !== xm ? xm : Promise.resolve()
-           }
-           const Gm = new Map;
- 
-           function fm(mm) {
-             let xm = Gm.get(mm);
-             return xm || (xm = {
-               code: mm
- ... (1 more removed lines; see GitHub link above)
+             }))
```

#### 1200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30012-L30018` → after: `L135662-L135955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R135662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L135662-L135955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L135662-L135955) · [Before (L30012-L30018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30012-L30018)

```diff
-           let hm = null;
-           const Um = new Set;
- 
-           function Nm() {
-             if (null !== hm) return fm(hm);
-             const mm = Km.g.get().getCurrentLanguageCode();
-             return fm(Vm[mm].translations ? mm : Km.d.ENGLISH)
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

#### 1201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30020-L30027` → after: `L135957-L136124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R135957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L135957-L136124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L135957-L136124) · [Before (L30020-L30027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30020-L30027)

```diff
- 
-           function wm(mm) {
-             if (hm === mm) return;
-             hm = mm;
-             const xm = fm(mm);
-             (0, Xm.unstable_batchedUpdates)((() => {
-               for (const mm of Um) mm(xm)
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

#### 1202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30030-L30034` → after: `L136130-L136133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136130-L136133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136130-L136133) · [Before (L30030-L30034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30030-L30034)

```diff
-           function Im(mm) {
-             Vm[mm].translations ? wm(mm) : um(mm).then((() => {
-               Km.g.get().getCurrentLanguageCode() === mm && wm(mm)
-             }))
-           }
+       function qU(UU) {
+         var pU;
+         return `${UU.normalized?"normalized ":""}${null!==(pU=EU.g[UU.componentType])&&void 0!==pU?pU:UU.componentType} ${UU.type}`
+       }
```

#### 1203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30036-L30045` → after: `L136135-L136233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136135-L136233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136135-L136233) · [Before (L30036-L30045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30036-L30045)

```diff
-           function Em() {
-             const [mm, xm] = (0, am.useState)(Nm);
-             (0, am.useEffect)((() => (null === hm && (hm = Nm().code, (0, Km.h)(Im), Im(Km.g.get().getCurrentLanguageCode())), Um.add(xm), xm(Nm()), () => {
-               Um.delete(xm)
-             })), []);
-             return {
-               t: (0, am.useCallback)(((xm, Qm) => Tm(mm.code, xm, Qm)), [mm.code]),
-               tSegments: (0, am.useCallback)(((xm, Qm) => dm(mm.code, xm, Qm)), [mm.code]),
-               selectedLanguage: mm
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

#### 1204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30047-L30126` → after: `L136235-L136289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136235-L136289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136235-L136289) · [Before (L30047-L30126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30047-L30126)

```diff
-         }, , , , , , , mm => {
-           mm.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
-         }, , , , , , , , , (mm, xm, Qm) => {
-           Qm.r(xm), Qm.d(xm, {
-             clientSideServerUrls: () => um
-           });
-           var am = Qm(1497),
-             Xm = Qm(118),
-             Om = Qm(760),
-             nm = Qm(758),
-             gm = Qm(742),
-             Ym = Qm(822),
-             cm = Qm(1490),
-             Km = Qm(715),
-             ym = Qm(32),
-             em = Qm(1493);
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

#### 1205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30128-L30148` → after: `L136291-L136305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136291-L136305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136291-L136305) · [Before (L30128-L30148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30128-L30148)

```diff
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => ym
-           });
-           var am = Qm(454),
-             Xm = Qm(898),
-             Om = Qm(701),
-             nm = Qm(758),
-             gm = Qm(760),
-             Ym = Qm(118);
-           const cm = !1;
-           var Km = Qm(822);
-           const ym = new class {
-             constructor(mm) {
-               this.ey = mm, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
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

#### 1206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30151-L30154` → after: `L136308-L136313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136308-L136313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136308-L136313) · [Before (L30151-L30154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30151-L30154)

```diff
-             getClientEnvironment() {
-               return cm ? am.e.LOCAL : this.ey.isPreprod ? am.e.PREPROD : am.e.PRODUCTION
-             }
-             getIndexUrl() {
+             let hU = sU;
+             if (void 0 !== aU.indices) {
+               if (!CU(aU.indices, yU.length)) return HU;
+               const UU = yU[aU.indices];
+               if ("SCALAR" !== UU.type) return HU;
+               if (5121 === UU.componentType) return "uses 8-bit indices";
```

#### 1207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30156-L30161` → after: `L136315-L136596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136315-L136596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136315-L136596) · [Before (L30156-L30161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30156-L30161)

```diff
-               if (null !== (mm = this.ey.client) && void 0 !== mm && mm.throughDiscordProxy) return `https://${this.discordDomain}/index`;
-               if (Ym.c) return "https://bloxd.io";
-               const xm = (0, gm.g)("index");
-               return null !== xm ? xm : (0, Ym.i)() ? `http://${(0,nm.l)()}:${Ym.f.indexServerPort}` : this.ey.urls.productionIndexUrl()
-             }
-             getS3Url(mm) {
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

#### 1208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30163-L30181` → after: `L136598-L136601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136598-L136601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136598-L136601) · [Before (L30163-L30181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30163-L30181)

```diff
-               return null !== (xm = this.ey.client) && void 0 !== xm && xm.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (cm || null !== (0, gm.e)()) && Om.d.useLocalDatabase ? `${mm}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
-             }
-             getDiscordClientId() {
-               if (cm) {
-                 const mm = "REACT_APP_SECRET_DEV_DISCORD_CLIENT_ID",
-                   xm = {
-                     NODE_ENV: "production",
-                     PUBLIC_URL: "",
-                     WDS_SOCKET_HOST: void 0,
-                     WDS_SOCKET_PATH: void 0,
-                     WDS_SOCKET_PORT: void 0,
-                     FAST_REFRESH: !0,
-                     REACT_APP_DEV_URLS: "false"
-                   } [mm];
-                 if (xm) {
-                   if (null !== xm.match(/^\d{19}$/)) return xm;
- ... (3 more removed lines; see GitHub link above)
+               pU[XU(dU, sU, hU)] = {
+                 ...Object.fromEntries(UU),
+                 model: "door",
+                 blockModel: (EU = null !== (aU = HU.blockModel) && void 0 !== aU ? aU : dU, `${EU}${cU}`)
```

#### 1209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30197-L30215` → after: `L136656-L136681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136656-L136681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136656-L136681) · [Before (L30197-L30215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30197-L30215)

```diff
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Km,
-             h: () => Om,
-             i: () => cm,
-             l: () => Xm,
-             o: () => Ym,
-             p: () => ym,
-             t: () => em,
-             u: () => nm,
-             y: () => gm
-           });
-           const am = new WeakMap;
- 
-           function Xm(mm, xm) {
-             mm.signal.aborted || am.set(mm.signal, xm), mm.abort(xm)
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

#### 1210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30217-L30301` → after: `L136683-L136775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136683-L136775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136683-L136775) · [Before (L30217-L30301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30217-L30301)

```diff
-             const Qm = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.reason) && void 0 !== xm ? xm : mm && am.get(mm);
-             if (void 0 !== Qm && null !== Qm) return Qm;
-             const Xm = new DOMException("signal is aborted without reason", "AbortError");
-             return null !== mm && void 0 !== mm && mm.aborted && am.set(mm, Xm), Xm
-           }
- 
-           function nm(mm) {
-             if (null !== mm && void 0 !== mm && mm.aborted) throw Om(mm)
-           }
- 
-           function gm(mm) {
-             if ("function" === typeof AbortSignal.timeout) return AbortSignal.timeout(mm);
-             const xm = new AbortController;
-             return setTimeout((() => {
-               Xm(xm, new DOMException("signal timed out", "TimeoutError"))
-             }), mm), xm.signal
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

#### 1211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30303-L30361` → after: `L136777-L136878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136777-L136878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136777-L136878) · [Before (L30303-L30361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30303-L30361)

```diff
-               return await Promise.race([mm, am])
-             } finally {
-               clearTimeout(Qm)
-             }
-           }
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => Xm
-           });
-           class am {
-             constructor() {}
-           }
-           class Xm extends am {
-             static value(mm) {
-               return new Om(mm)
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
+ ... (86 more added lines; see GitHub link above)
```

#### 1212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30363-L30374` → after: `L136880-L137761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R136880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L136880-L137761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L136880-L137761) · [Before (L30363-L30374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30363-L30374)

```diff
-           class gm extends am {
-             constructor(mm, xm, Qm) {
-               super(), this.message = mm, this.code = xm, this.debugResult = Qm
-             }
-             isError() {
-               return !0
-             }
-             hasValue() {
-               return !1
-             }
-             asError() {
-               return this
+         let dU = XU;
+         const sU = function() {
+           let EU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XU;
+           clearTimeout(pU), dU = EU, aU = "hidden" === document.visibilityState;
+           const hU = Date.now() + dU;
+           pU = setTimeout((() => {
+             aU || Date.now() > hU + HU ? sU(dU) : (cU(), UU())
+           }), dU)
+         };
+         return document.addEventListener("visibilitychange", EU), sU(), {
+           restart: sU,
+           stop: cU
+         }
+       }
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (866 more added lines; see GitHub link above)
```

#### 1213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30376-L30377` → after: `L137763-L137946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R137763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L137763-L137946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L137763-L137946) · [Before (L30376-L30377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30376-L30377)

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

#### 1214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30379-L30380` → after: `L137948-L137953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R137948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L137948-L137953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L137948-L137953) · [Before (L30379-L30380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30379-L30380)

```diff
-             forward() {
-               return new gm(this.message, this.code, this.debugResult)
+           } else {
+             let pU = requestAnimationFrame((() => {
+               pU = requestAnimationFrame(UU)
+             }));
+             this.stop = () => {
+               cancelAnimationFrame(pU)
```

#### 1215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30383-L30410` → after: `L137956-L138007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R137956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L137956-L138007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L137956-L138007) · [Before (L30383-L30410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30383-L30410)

```diff
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => Ym,
-             g: () => em,
-             h: () => Fm
-           });
-           var am = Qm(28),
-             Xm = Qm.n(am),
-             Om = Qm(32),
-             nm = Qm(447),
-             gm = Qm(1508);
-           let Ym = function(mm) {
-             return mm.ARABIC = "ar", mm.GERMAN = "de", mm.ENGLISH = "en", mm.SPANISH = "es", mm.FRENCH = "fr", mm.HINDI = "hi", mm.INDONESIAN = "id", mm.ITALIAN = "it", mm.JAPANESE = "ja", mm.DUTCH = "nl", mm.PORTUGUESE = "pt", mm.PORTUGUESE_BRAZILIAN = "pt-BR", mm.RUSSIAN = "ru" … [truncated]
-           }({});
-           const cm = new(Xm()),
-             Km = "i18nextLng";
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

#### 1216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30412-L30423` → after: `L138009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138009) · [Before (L30412-L30423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30412-L30423)

```diff
-               const am = null !== (mm = this.getBestLanguageCodeFromCandidates(xm)) && void 0 !== mm ? mm : Ym.ENGLISH;
-               this.setCurrentLanguageCode(am)
-             }
-             static get() {
-               return null === ym && (ym = new em), ym
-             }
-             setCurrentLanguage(mm) {
-               const xm = this.getBestLanguageCodeFromCandidates([mm]);
-               null !== xm ? this.setCurrentLanguageCode(xm) : console.error(`Failed set language: could not infer language from "${mm}"`)
-             }
-             setCurrentLanguageCode(mm) {
-               mm !== this.currentLanguageCode && (this.currentLanguageCode = mm, Om.f.setItem(Km, mm), "undefined" !== typeof document && (document.documentElement.lang = mm), cm.emit("languageCodeUpdated", mm))
+               "saOEVR" in aU && cU(), pU[UU[2]]++
```

#### 1217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30425-L30426` → after: `L138011-L138025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138011-L138025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138011-L138025) · [Before (L30425-L30426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30425-L30426)

```diff
-             getCurrentLanguageCode() {
-               return this.currentLanguageCode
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
+               }
+               return "im4nzV" + UU[193] in aU && XU(), UU[73]
```

#### 1218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30428-L30437` → after: `L138027-L138167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138027-L138167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138027-L138167) · [Before (L30428-L30437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30428-L30437)

```diff
-             getBestLanguageCodeFromCandidates(mm) {
-               const xm = Object.values(Ym);
-               for (const Qm of mm) {
-                 for (const am of xm)
-                   if (am === Qm) return am;
-                 const mm = Qm.split("-")[0];
-                 for (const Qm of xm)
-                   if (Qm === mm) return Qm;
-                 for (const Qm of xm) {
-                   if (Qm.split("-")[0] === mm) return Qm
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
+ 
+                     function EU(...aU) {
+                       for (FU(aU[UU[0]] = UU[2], aU[UU[2]] = aU[UU[1]].length, aU[UU[23]] = -UU[2], aU[UU[15]] = UU[59], aU[UU[9]] = ""); ++aU[UU[23]] < aU[UU[2]];) aU[UU[15]] = aU[UU[1]][aU[UU[23]]], aU[UU[15]] > UU[43] && FU(aU[UU[15]] -= UU[63], aU[UU[9]] += pU[UU[12]](aU[UU[1 … [truncated]
+                       return aU[UU[9]]
+                     }
+ ... (125 more added lines; see GitHub link above)
```

#### 1219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30442` → after: `L138172-L138177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138172-L138177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138172-L138177) · [Before (L30442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30442)

```diff
-           }
+             return rU
+           };
+         let qU = UU[46];
+         const lU = (...EU) => (EU[UU[0]] = UU[3], "VgevT03" in aU && function(...aU) {
+             FU(aU[UU[0]] = UU[1], aU[UU[26]] = function() {
+               var aU, EU, cU = UU[1];
```

#### 1220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30444-L30450` → after: `L138179-L138181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138179-L138181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138179-L138181) · [Before (L30444-L30450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30444-L30450)

```diff
-           function Fm(mm) {
-             return cm.on("languageCodeUpdated", mm), () => {
-               cm.off("languageCodeUpdated", mm)
-             }
-           }
-           var bm, Vm, Dm, um, Pm, tm, Jm, Am, Zm;
-           const km = [2, 0, 1, 8, 186, 197, "i", 7, 96, "f", 184, 255, "length", "undefined", void 0, "c", 98, 3, 63, 6, "fromCodePoint", 12, "push", "a", 30, 219, "h", "g", 91, 5, 8191, 88, 13, 14, 4, "b", 245, 174, 37, 9, 66, 198, "e", "d", !1, !0, 94, 33554432, 67108864];
+               function XU(...pU) {
+                 return pU[UU[0]] = UU[2], vU(hU(MU(pU[UU[1]])))
+               }
```

#### 1221. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30452-L30465` → after: `L138183-L138185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138183-L138185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138183-L138185) · [Before (L30452-L30465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30452-L30465)

```diff
-           function om(...mm) {
-             return mm[km[12]] = km[2], typeof bm[mm[km[1]]] === km[13] ? bm[mm[km[1]]] = function(...mm) {
-               for (rm(mm[km[12]] = km[2], mm[km[5]] = '1eIdhGaAnQLtu=2;Hq~_%g*$}x`kEy3]?(zMovbOrBY,!9>5|/RC@:Tl[U#J^S{X6Dws8c7fp)4FPj.0NimV+Z"&K<W', mm[km[0]] = "" + (mm[km[1]] || ""), mm[km[4]] = mm[km[0]].length, mm[-km[10]] = [], mm[km[8]] = km[1], mm[km[9]] = km[1], mm[km[7]] … [truncated]
-                 if (mm[km[6]] = mm[km[5]].indexOf(mm[km[0]][mm[km[3]]]), mm[km[6]] !== -km[2])
-                   if (mm[km[7]] < km[1]) mm[km[7]] = mm[km[6]];
-                   else {
-                     rm(mm[km[7]] += mm[km[6]] * km[28], mm[km[8]] |= mm[km[7]] << mm[km[9]], mm[km[9]] += (mm[km[7]] & km[30]) > km[31] ? km[32] : km[33]);
-                     do {
-                       rm(mm[-km[10]].push(mm[km[8]] & km[11]), mm[km[8]] >>= km[3], mm[km[9]] -= km[3])
-                     } while (mm[km[9]] > km[7]);
-                     mm[km[7]] = -km[2]
-                   } return mm[km[7]] > -km[2] && mm[-km[10]].push((mm[km[8]] | mm[km[7]] << mm[km[9]]) & km[11]), Sm(mm[-km[10]])
-             }(Vm[mm[km[1]]]) : bm[mm[km[1]]]
-           }
+               function dU(...pU) {
+                 return pU[UU[0]] = UU[3], vU(DU(MU(pU[UU[1]]), MU(pU[UU[2]])))
+               }
```

#### 1222. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30467-L30469` → after: `L138187-L138189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138187-L138189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138187-L138189) · [Before (L30467-L30469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30467-L30469)

```diff
-           function Sm(...mm) {
-             return mm[km[12]] = km[2], typeof um !== km[13] && um ? (new um).decode(new Pm(mm[km[1]])) : typeof tm !== km[13] && tm ? tm.from(mm[km[1]]).toString("utf-8") : Zm(mm[km[1]])
-           }
+               function HU(...pU) {
+                 return pU[UU[0]] = UU[3], AU(DU(MU(pU[UU[1]]), MU(pU[UU[2]])))
+               }
```

#### 1223. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30501-L30510` → after: `L138192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138192) · [Before (L30501-L30510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30501-L30510)

```diff
-                 for (rm(mm[km[12]] = km[2], mm[km[23]] = 'HM*=]%2~|v<5/.iU[KtuR(NA7bIVDW@6f^?xmcj;:a38pP,o0Z9z_)+COg$ys>k!hY`d&qJFTL1newSl4GB{EQ"rX}#', mm[km[25]] = "" + (mm[km[1]] || ""), mm[km[15]] = mm[km[25]].length, mm[km[34]] = [], mm[km[29]] = km[1], mm[km[9]] = km[1], mm[ … [truncated]
-                   if (mm[km[6]] = mm[km[23]].indexOf(mm[km[25]][mm[km[26]]]), mm[km[6]] !== -km[2])
-                     if (mm[km[27]] < km[1]) mm[km[27]] = mm[km[6]];
-                     else {
-                       rm(mm[km[27]] += mm[km[6]] * km[28], mm[km[29]] |= mm[km[27]] << mm[km[9]], mm[km[9]] += (mm[km[27]] & km[30]) > km[31] ? km[32] : km[33]);
-                       do {
-                         rm(mm[km[34]].push(mm[km[29]] & km[11]), mm[km[29]] >>= km[3], mm[km[9]] -= km[3])
-                       } while (mm[km[9]] > km[7]);
-                       mm[km[27]] = -km[2]
-                     } return mm[km[27]] > -km[2] && mm[km[34]].push((mm[km[29]] | mm[km[27]] << mm[km[9]]) & km[11]), Sm(mm[km[34]])
+                 return pU[UU[0]] = UU[4], nU(DU(MU(pU[UU[1]]), MU(pU[UU[2]])), pU[UU[3]])
```

#### 1224. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30514` → after: `L138196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138196) · [Before (L30514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30514)

```diff
-                 return mm[km[12]] = km[2], typeof bm[mm[km[1]]] === km[13] ? bm[mm[km[1]]] = xm(Vm[mm[km[1]]]) : bm[mm[km[1]]]
+                 return pU[UU[0]] = UU[2], VU(RU(KU(pU[UU[1]]), pU[UU[1]].length * UU[6]))
```

#### 1225. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30545-L30547` → after: `L138199-L138205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138199-L138205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138199-L138205) · [Before (L30545-L30547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30545-L30547)

```diff
-             function sm(...mm) {
-               return mm[km[12]] = km[2], typeof bm[mm[km[1]]] === km[13] ? bm[mm[km[1]]] = dm(Vm[mm[km[1]]]) : bm[mm[km[1]]]
-             }
+               function DU(...aU) {
+                 FU(aU[UU[0]] = UU[3], aU[-UU[24]] = KU(aU[UU[1]])), aU[-UU[24]].length > UU[7] && (aU[-UU[24]] = RU(aU[-UU[24]], aU[UU[1]].length * UU[6]));
+                 var EU = Array(UU[7]),
+                   cU = Array(UU[7]);
+                 for (aU[UU[4]] = UU[1]; aU[UU[4]] < UU[7]; aU[UU[4]]++) FU(EU[aU[UU[4]]] = aU[-UU[24]][aU[UU[4]]] ^ UU[93], cU[aU[UU[4]]] = aU[-UU[24]][aU[UU[4]]] ^ UU[94]);
+                 return aU[UU[95]] = RU(EU.concat(KU(aU[UU[2]])), UU[11] + aU[UU[2]].length * UU[6]), VU(RU(cU.concat(aU[UU[95]]), pU(UU[10], UU[11], UU[96])))
+               }
```

#### 1226. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30549-L30591` → after: `L138207-L138209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138207-L138209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138207-L138209) · [Before (L30549-L30591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30549-L30591)

```diff
-             function Gm() {
-               module.exports = async (mm = () => {
-                 throw new Error(sm(89))
-               }) => {
-                 const xm = new Set(process.argv.slice(km[0]));
-                 if (!xm.has(function(...mm) {
-                     return mm[km[12]] = km[2], typeof bm[mm[km[1]]] === km[13] ? bm[mm[km[1]]] = function(...mm) {
-                       for (rm(mm[km[12]] = km[2], mm[km[2]] = 'G&$E|,]0LPO.@N[`ez3ZVsDu#{1*(!}>5SUqK)^v7C:loB=/%_kAHgn~2f4ax96hM8F+"m;yw<Rt?JIrbcTiQpWXjYd', mm[km[35]] = "" + (mm[km[1]] || ""), mm[-km[40]] = mm[km[35]].length, mm[km[43]] = [], mm[km[42]] = km[1], mm[km[19]] = km[ … [truncated]
-                         if (mm[km[6]] = mm[km[2]].indexOf(mm[km[35]][mm[km[3]]]), mm[km[6]] !== -km[2])
-                           if (mm[-km[41]] < km[1]) mm[-km[41]] = mm[km[6]];
-                           else {
-                             rm(mm[-km[41]] += mm[km[6]] * km[28], mm[km[42]] |= mm[-km[41]] << mm[km[19]], mm[km[19]] += (mm[-km[41]] & km[30]) > km[31] ? km[32] : km[33]);
-                             do {
-                               rm(mm[km[43]].push(mm[km[42]] & km[11]), mm[km[42]] >>= km[3], mm[km[19]] -= km[3])
-                             } while (mm[km[19]] > km[7]);
-                             mm[-km[41]] = -km[2]
- ... (27 more removed lines; see GitHub link above)
+               function vU(...pU) {
+                 for (pU[UU[0]] = UU[2], FU(pU[UU[12]] = cU ? UU[13] + UU[97] + UU[98] : UU[13] + UU[99] + UU[100], pU[UU[23]] = "", pU[UU[67]] = UU[59]), pU[UU[101]] = UU[1]; pU[UU[101]] < pU[UU[1]].length; pU[UU[101]]++) FU(pU[UU[67]] = pU[UU[1]].charCodeAt(pU[UU[101]]), pU[UU[2 … [truncated]
+                 return pU[UU[23]]
```

#### 1227. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30603-L30621` → after: `L138212-L138223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138212-L138223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138212-L138223) · [Before (L30603-L30621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30603-L30621)

```diff
-                   function xm(...mm) {
-                     switch (mm[km[12]] = km[2], ((mm[km[1]] & km[47]) !== km[1]) * km[2] + (mm[km[1]] < km[1]) * km[0]) {
-                       case km[1]:
-                         return [mm[km[1]] % km[47], Math.trunc(mm[km[1]] / km[48])];
-                       case km[2]:
-                         return [mm[km[1]] % km[47] - km[47], Math.trunc(mm[km[1]] / km[48]) + km[2]];
-                       case km[0]:
-                         return [((mm[km[1]] + km[47]) % km[47] + km[47]) % km[47], Math.round(mm[km[1]] / km[48])];
-                       case km[17]:
-                         return [mm[km[1]] % km[47], Math.trunc(mm[km[1]] / km[48])]
-                     }
-                   }
-                   let Qm = mm([km[0], km[34]]),
-                     am = mm([km[2], km[0]]),
-                     Xm = Qm + am,
-                     Om = Xm - am,
- ... (3 more removed lines; see GitHub link above)
+               function AU(...pU) {
+                 for (pU[UU[0]] = UU[2], FU(pU[-UU[102]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", pU[-UU[35]] = "", pU[UU[103]] = pU[UU[1]].length), pU[UU[47]] = UU[1]; pU[UU[47]] < pU[UU[103]]; pU[UU[47]] += UU[4])
+                   for (pU[-UU[105]] = pU[UU[1]].charCodeAt(pU[UU[47]]) << UU[7] | (pU[UU[47]] + UU[2] < pU[UU[103]] ? pU[UU[1]].charCodeAt(pU[UU[47]] + UU[2]) << UU[6] : UU[1]) | (pU[UU[47]] + UU[3] < pU[UU[103]] ? pU[UU[1]].charCodeAt(pU[UU[47]] + UU[3]) : UU[1]), pU[-UU[104]] = … [truncated]
+                 return pU[-UU[35]]
+               }
+ 
+               function nU(...pU) {
+                 var aU, EU, cU, XU;
+                 for (FU(pU[UU[0]] = UU[3], pU[UU[3]] = pU[UU[2]].length, pU[UU[23]] = Array()), pU[UU[15]] = Array(Math.ceil(pU[UU[1]].length / UU[3])), aU = UU[1]; aU < pU[UU[15]].length; aU++) pU[UU[15]][aU] = pU[UU[1]].charCodeAt(aU * UU[3]) << UU[6] | pU[UU[1]].charCodeAt(aU  … [truncated]
+                 for (; pU[UU[15]].length > UU[1];) {
+                   for (FU(XU = Array(), cU = UU[1]), aU = UU[1]; aU < pU[UU[15]].length; aU++) FU(cU = (cU << UU[7]) + pU[UU[15]][aU], EU = Math.floor(cU / pU[UU[3]]), cU -= EU * pU[UU[3]]), (XU.length > UU[1] || EU > UU[1]) && (XU[XU.length] = EU);
+                   FU(pU[UU[23]][pU[UU[23]].length] = cU, pU[UU[15]] = XU)
```

#### 1228. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30623` → after: `L138225-L138227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138225-L138227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138225-L138227) · [Before (L30623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30623)

```diff
-                 sm(95) in Tm && mm(), (0, gm[km[27]])()
+                 for (pU[-UU[41]] = "", aU = pU[UU[23]].length - UU[2]; aU >= UU[1]; aU--) pU[-UU[41]] += pU[UU[2]].charAt(pU[UU[23]][aU]);
+                 for (pU[UU[25]] = Math.ceil(pU[UU[1]].length * UU[6] / (Math.log(pU[UU[2]].length) / Math.log(UU[3]))), aU = pU[-UU[41]].length; aU < pU[UU[25]]; aU++) pU[-UU[41]] = pU[UU[2]][UU[1]] + pU[-UU[41]];
+                 return pU[-UU[41]]
```

#### 1229. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30629-L30640` → after: `L138230-L138234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138230-L138234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138230-L138234) · [Before (L30629-L30640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30629-L30640)

```diff
-           function rm() {
-             rm = function() {}
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           let am, Xm, Om;
-           Qm.d(xm, {
-             c: () => Om,
-             e: () => am,
-             g: () => Xm
-           }), (() => {
-             var mm, xm, Qm, nm, gm, Ym, cm, Km, ym;
-             const em = [148, 0, 1, 8, 28, "a", 9, 34, 241, 6, "d", 255, "length", 5, 3, 181, "f", "undefined", void 0, "e", 160, 2, 63, "fromCodePoint", 7, 12, "push", "c", 49, "b", 16, 91, 8191, 88, 13, 14, 86, 74, 230, "i", "g", 196, 4, 60, 229, 48, 136, "y", 128, "h", 66, 17,  … [truncated]
+               function MU(...pU) {
+                 var aU, EU;
+                 for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = "", pU[UU[23]] = -UU[2]); ++pU[UU[23]] < pU[UU[1]].length;) FU(aU = pU[UU[1]].charCodeAt(pU[UU[23]]), EU = pU[UU[23]] + UU[2] < pU[UU[1]].length ? pU[UU[1]].charCodeAt(pU[UU[23]] + UU[2]) : UU[1]), UU[60] <= aU && aU <= UU[6 … [truncated]
+                 return pU[UU[12]]
+               }
```

#### 1230. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30642-L30655` → after: `L138236-L138240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138236-L138240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138236-L138240) · [Before (L30642-L30655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30642-L30655)

```diff
-             function Fm(...Qm) {
-               return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = function(...mm) {
-                 for (tm(mm[em[12]] = em[2], mm[em[5]] = '1z$]/T5<c.dDA4+LGh!yXUxRJB`;Hgj:(%MoQElS=I@Pw_0e^s{>*mniN"}W~ZvqkVKYf?paFbOu[C3tr&9,78#)|26', mm[-em[0]] = "" + (mm[em[1]] || ""), mm[-em[4]] = mm[-em[0]].length, mm[em[10]] = [], mm[em[8]] = em[1], mm[em[9]] = em[1], mm[-e … [truncated]
-                   if (mm[em[6]] = mm[em[5]].indexOf(mm[-em[0]][mm[em[3]]]), mm[em[6]] !== -em[2])
-                     if (mm[-em[7]] < em[1]) mm[-em[7]] = mm[em[6]];
-                     else {
-                       tm(mm[-em[7]] += mm[em[6]] * em[31], mm[em[8]] |= mm[-em[7]] << mm[em[9]], mm[em[9]] += (mm[-em[7]] & em[32]) > em[33] ? em[34] : em[35]);
-                       do {
-                         tm(mm[em[10]].push(mm[em[8]] & em[11]), mm[em[8]] >>= em[3], mm[em[9]] -= em[3])
-                       } while (mm[em[9]] > em[24]);
-                       mm[-em[7]] = -em[2]
-                     } return mm[-em[7]] > -em[2] && mm[em[10]].push((mm[em[8]] | mm[-em[7]] << mm[em[9]]) & em[11]), bm(mm[em[10]])
-               }(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
-             }
+               function KU(...pU) {
+                 for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = Array(pU[UU[1]].length >> UU[3])), pU[-UU[80]] = UU[1]; pU[-UU[80]] < pU[UU[12]].length; pU[-UU[80]]++) pU[UU[12]][pU[-UU[80]]] = UU[1];
+                 for (pU[-UU[80]] = UU[1]; pU[-UU[80]] < pU[UU[1]].length * UU[6]; pU[-UU[80]] += UU[6]) pU[UU[12]][pU[-UU[80]] >> UU[20]] |= (pU[UU[1]].charCodeAt(pU[-UU[80]] / UU[6]) & UU[32]) << UU[37] - pU[-UU[80]] % UU[35];
+                 return pU[UU[12]]
+               }
```

#### 1231. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30657-L30659` → after: `L138242-L138245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138242-L138245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138242-L138245) · [Before (L30657-L30659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30657-L30659)

```diff
-             function bm(...mm) {
-               return mm[em[12]] = em[2], typeof nm !== em[17] && nm ? (new nm).decode(new gm(mm[em[1]])) : typeof Ym !== em[17] && Ym ? Ym.from(mm[em[1]]).toString("utf-8") : ym(mm[em[1]])
-             }
+               function VU(...pU) {
+                 for (FU(pU[UU[0]] = UU[2], pU[UU[2]] = ""), pU[UU[110]] = UU[1]; pU[UU[110]] < pU[UU[1]].length * UU[35]; pU[UU[110]] += UU[6]) pU[UU[2]] += String.fromCharCode(pU[UU[1]][pU[UU[110]] >> UU[20]] >>> UU[37] - pU[UU[110]] % UU[35] & UU[32]);
+                 return pU[UU[2]]
+               }
```

#### 1232. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30661-L30676` → after: `L138247-L138249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138247-L138249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138247-L138249) · [Before (L30661-L30676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30661-L30676)

```diff
-             function Vm(...Qm) {
-               if (Qm[em[12]] = em[14], Qm[em[1]] === function(...Qm) {
-                   return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = function(...mm) {
-                     for (tm(mm[em[12]] = em[2], mm[em[5]] = '1AoN9Z$)#5q+&fm?H_X<!bze2c{P/*u3FBx%]D4>^UYg=vlj:68T|syMGCp`7wJL(QO@"a}nd,tKWi.REVIr[S~0k;h', mm[em[29]] = "" + (mm[em[1]] || ""), mm[-em[30]] = mm[em[29]].length, mm[em[10]] = [], mm[em[19]] = em[1], mm[em[16]] = em[1] … [truncated]
-                       if (mm[em[6]] = mm[em[5]].indexOf(mm[em[29]][mm[em[3]]]), mm[em[6]] !== -em[2])
-                         if (mm[em[24]] < em[1]) mm[em[24]] = mm[em[6]];
-                         else {
-                           tm(mm[em[24]] += mm[em[6]] * em[31], mm[em[19]] |= mm[em[24]] << mm[em[16]], mm[em[16]] += (mm[em[24]] & em[32]) > em[33] ? em[34] : em[35]);
-                           do {
-                             tm(mm[em[10]].push(mm[em[19]] & em[11]), mm[em[19]] >>= em[3], mm[em[16]] -= em[3])
-                           } while (mm[em[16]] > em[24]);
-                           mm[em[24]] = -em[2]
-                         } return mm[em[24]] > -em[2] && mm[em[10]].push((mm[em[19]] | mm[em[24]] << mm[em[16]]) & em[11]), bm(mm[em[10]])
-                   }(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
-                 }(89) + em[47]) return Qm[em[2]] + Qm[em[21]]
-             }
+               function bU(...pU) {
+                 return pU[UU[0]] = UU[3], pU[UU[1]] >>> pU[UU[2]] | pU[UU[1]] << UU[35] - pU[UU[2]]
+               }
```

#### 1233. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30678-L30770` → after: `L138251-L138253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138251-L138253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138251-L138253) · [Before (L30678-L30770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30678-L30770)

```diff
-             function Dm() {}
-             tm(mm = {}, xm = ['{X{F{>A*VLCr"?qhB~EOB8xQHUAfipll~v*g$v?z', "PX;gaO1", "dqBn0p5}5kB", ')WE/MWj*C+NDi}oj@OY(airJ/4"NCQvQ[53<9lSe"v20/a~o.f]', "uv%5OQ:g.+>WgG3=c`v:,_=rE4vbCFig#1", ">AO(]#!r/", '(Mqbp{oq_UytuL2@N.t*,vDm~m"<}?KJ4"[:~S50OWR}z', "YbHd,_oe&~M[=,c", "Vn9c? … [truncated]
-               tm(mm[em[12]] = em[1], mm[-em[15]] = [function() {
-                 return globalThis
-               }, function() {
-                 return global
-               }, function() {
-                 return window
-               }, function() {
-                 return new Function("return this")()
-               }], mm[em[13]] = em[18], mm[em[10]] = []);
-               try {
-                 tm(mm[em[13]] = Object, mm[em[10]][em[26]]("".__proto__.constructor.name))
-               } catch (xm) {}
-               mm: for (mm[em[14]] = em[1]; mm[em[14]] < mm[-em[15]][em[12]]; mm[em[14]]++) try {
-                 for (mm[em[13]] = mm[-em[15]][mm[em[14]]](), mm[em[16]] = em[1]; mm[em[16]] < mm[em[10]][em[12]]; mm[em[16]]++)
- ... (77 more removed lines; see GitHub link above)
+               function CU(...pU) {
+                 return pU[UU[0]] = UU[3], pU[UU[1]] >>> pU[UU[2]]
+               }
```

#### 1234. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30772-L30774` → after: `L138255-L138257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138255-L138257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138255-L138257) · [Before (L30772-L30774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30772-L30774)

```diff
-                 function Xm(mm, xm) {
-                   return cm(Ym(Fm(mm), Fm(xm)))
-                 }
+               function rU(...pU) {
+                 return pU[UU[0]] = UU[4], pU[UU[1]] & pU[UU[2]] ^ ~pU[UU[1]] & pU[UU[3]]
+               }
```

#### 1235. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30776-L30777` → after: `L138259-L138283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138259-L138283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138259-L138283) · [Before (L30776-L30777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30776-L30777)

```diff
-                 function Om(...mm) {
-                   return mm[em[12]] = em[21], Km(Ym(Fm(mm[em[1]]), Fm(mm[em[2]])))
+               function TU(...pU) {
+                 return pU[UU[0]] = UU[4], pU[UU[1]] & pU[UU[2]] ^ pU[UU[1]] & pU[UU[3]] ^ pU[UU[2]] & pU[UU[3]]
+               }
+ 
+               function fU(...pU) {
+                 return pU[UU[0]] = UU[2], bU(pU[UU[1]], UU[3]) ^ bU(pU[UU[1]], UU[70]) ^ bU(pU[UU[1]], UU[111])
+               }
+ 
+               function WU(...pU) {
+                 return pU[UU[0]] = UU[2], bU(pU[UU[1]], UU[21]) ^ bU(pU[UU[1]], UU[52]) ^ bU(pU[UU[1]], UU[112])
+               }
+ 
+               function qU(...pU) {
+                 return pU[UU[0]] = UU[2], bU(pU[UU[1]], UU[38]) ^ bU(pU[UU[1]], UU[39]) ^ CU(pU[UU[1]], UU[4])
+               }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 1236. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30780-L30781` → after: `L138288-L138334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138288-L138334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138288-L138334) · [Before (L30780-L30781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30780-L30781)

```diff
-                 function nm(...mm) {
-                   return mm[em[12]] = em[14], ym(Ym(Fm(mm[em[1]]), Fm(mm[em[2]])), mm[em[21]])
+               function PU(...pU) {
+                 return FU(pU[UU[0]] = UU[3], pU[UU[3]] = (pU[UU[1]] & UU[43]) + (pU[UU[2]] & UU[43]), pU[UU[23]] = (pU[UU[1]] >> UU[7]) + (pU[UU[2]] >> UU[7]) + (pU[UU[3]] >> UU[7])), pU[UU[23]] << UU[7] | pU[UU[3]] & UU[43]
+               }
+               return aU = "", EU = new Array(UU[118], UU[119], -UU[120], -UU[121], UU[122], UU[123], -UU[124], -UU[125], -UU[126], UU[127], UU[128], UU[129], UU[130], -UU[131], -UU[132], -UU[133], -UU[134], -UU[135], UU[136], UU[137], UU[138], UU[139], UU[140], UU[141], -UU[142], … [truncated]
+                 hex: XU,
+                 b64: HU,
+                 any: sU,
+                 hex_hmac: dU,
+                 b64_hmac: HU,
+                 any_hmac: sU
+               }
+             }(), console.log(aU[UU[26]]))
+           }(), EU[UU[2]] <= UU[1] ? UU[6] : (EU[UU[1]] + EU[UU[2]]) % UU[6]),
+           RU = function(pU) {
+             let aU = arguments[UU[0]] > UU[2] && arguments[UU[2]] !== UU[59] ? arguments[UU[2]] : UU[73];
+             var EU;
+ ... (31 more added lines; see GitHub link above)
```

#### 1237. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30784-L30785` → after: `L138346-L138355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138346-L138355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138346-L138355) · [Before (L30784-L30785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30784-L30785)

```diff
-                 function gm(...mm) {
-                   return mm[em[12]] = em[2], um(rm(Dm(mm[em[1]]), mm[em[1]].length * em[3]))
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

#### 1238. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30788-L30800` → after: `L138395-L138396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138395-L138396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138395-L138396) · [Before (L30788-L30800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30788-L30800)

```diff
-                 function Ym(...Qm) {
-                   function am(mm) {
-                     var xm, Qm, am, Xm, Om, nm, gm, Ym = '&^1):u!_Acik~dvwzrlBas]Uh;V3In}CLMyG@%x/S,K`.fH*YDpQE0[?(9F4ReXNOtPjq$2o7<8|T#+56=>ZWmJgb"{';
-                     for (tm(xm = "" + (mm || ""), Qm = xm.length, am = [], Xm = em[1], Om = em[1], nm = -em[2]), gm = em[1]; gm < Qm; gm++) {
-                       var cm = Ym.indexOf(xm[gm]);
-                       if (cm !== -em[2])
-                         if (nm < em[1]) nm = cm;
-                         else {
-                           tm(nm += cm * em[31], Xm |= nm << Om, Om += (nm & em[32]) > em[33] ? em[34] : em[35]);
-                           do {
-                             tm(am.push(Xm & em[11]), Xm >>= em[3], Om -= em[3])
-                           } while (Om > em[24]);
-                           nm = -em[2]
+                         function cU(...pU) {
+                           return pU[UU[0]] = UU[4], hU(dU(vU(pU[UU[1]]), vU(pU[UU[2]])), pU[UU[3]])
```

#### 1239. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30806-L30814` → after: `L138399-L138401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138399-L138401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138399-L138401) · [Before (L30806-L30814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30806-L30814)

```diff
-                   function Xm(...Qm) {
-                     return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = am(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
-                   }
-                   Qm[em[12]] = em[21], Qm[em[21]] = Dm(Qm[em[1]]), Qm[em[21]].length > em[30] && (Qm[em[21]] = rm(Qm[em[21]], Qm[em[1]].length * em[3]));
-                   var Om = Array(em[30]),
-                     nm = Array(em[30]);
-                   for (Qm[em[14]] = em[1]; Qm[em[14]] < em[30]; Qm[em[14]]++) tm(Om[Qm[em[14]]] = 909522486 ^ Qm[em[21]][Qm[em[14]]], nm[Qm[em[14]]] = 1549556828 ^ Qm[em[21]][Qm[em[14]]]);
-                   return Qm[em[42]] = rm(Om.concat(Dm(Qm[em[2]])), em[56] + Qm[em[2]].length * em[3]), um(rm(nm.concat(Qm[em[42]]), Vm(Xm(em[55]) + em[47], em[56], em[57])))
-                 }
+                         function XU(...pU) {
+                           return pU[UU[0]] = UU[2], nU(WU(AU(pU[UU[1]]), pU[UU[1]].length * UU[6]))
+                         }
```

#### 1240. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30816-L30828` → after: `L138403-L138409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138403-L138409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138403-L138409) · [Before (L30816-L30828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30816-L30828)

```diff
-                 function cm(...am) {
-                   function Xm(...mm) {
-                     for (tm(mm[em[12]] = em[2], mm[em[2]] = '2jGgWZHhQrnai7{"6yA0[>LpBK/:.c*YXl314T;wuUN!=I5vt@?m]Sfe_qCVF(+k)E}%|DxbJz^&9OMd`8o$,#s~<PR', mm[em[21]] = "" + (mm[em[1]] || ""), mm[em[30]] = mm[em[21]].length, mm[em[42]] = [], mm[em[19]] = em[1], mm[em[16]] = em[1], … [truncated]
-                       if (mm[em[58]] = mm[em[2]].indexOf(mm[em[21]][mm[em[39]]]), mm[em[58]] !== -em[2])
-                         if (mm[em[3]] < em[1]) mm[em[3]] = mm[em[58]];
-                         else {
-                           tm(mm[em[3]] += mm[em[58]] * em[31], mm[em[19]] |= mm[em[3]] << mm[em[16]], mm[em[16]] += (mm[em[3]] & em[32]) > em[33] ? em[34] : em[35]);
-                           do {
-                             tm(mm[em[42]].push(mm[em[19]] & em[11]), mm[em[19]] >>= em[3], mm[em[16]] -= em[3])
-                           } while (mm[em[16]] > em[24]);
-                           mm[em[3]] = -em[2]
-                         } return mm[em[3]] > -em[2] && mm[em[42]].push((mm[em[19]] | mm[em[3]] << mm[em[16]]) & em[11]), bm(mm[em[42]])
-                   }
+                         function dU(...aU) {
+                           FU(aU[UU[0]] = UU[3], aU[UU[3]] = AU(aU[UU[1]])), aU[UU[3]].length > UU[7] && (aU[UU[3]] = WU(aU[UU[3]], aU[UU[1]].length * UU[6]));
+                           var EU = Array(UU[7]),
+                             cU = Array(UU[7]);
+                           for (aU[UU[23]] = UU[1]; aU[UU[23]] < UU[7]; aU[UU[23]]++) FU(EU[aU[UU[23]]] = aU[UU[3]][aU[UU[23]]] ^ UU[93], cU[aU[UU[23]]] = aU[UU[3]][aU[UU[23]]] ^ UU[94]);
+                           return aU[UU[9]] = WU(EU.concat(AU(aU[UU[2]])), UU[11] + aU[UU[2]].length * UU[6]), nU(WU(cU.concat(aU[UU[9]]), pU(UU[10], UU[11], UU[96])))
+                         }
```

#### 1241. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30830-L30841` → after: `L138411-L138420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138411-L138420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138411-L138420) · [Before (L30830-L30841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30830-L30841)

```diff
-                   function Om(Qm) {
-                     return typeof mm[Qm] === em[17] ? mm[Qm] = Xm(xm[Qm]) : mm[Qm]
-                   }
-                   am[em[12]] = em[2];
-                   try {
-                     Qm[em[27]]
-                   } catch (nm) {
-                     Qm[em[27]] = em[1]
-                   }
-                   for (tm(am[em[5]] = Qm[em[27]] ? Om(em[59]) + Om(102) + Om(em[53]) : Om(em[59]) + Om(104) + Om(105), am[em[14]] = "", am[em[27]] = em[18]), am[-em[60]] = em[1]; am[-em[60]] < am[em[1]].length; am[-em[60]]++) tm(am[em[27]] = am[em[1]].charCodeAt(am[-em[60]]), am[ … [truncated]
-                   return am[em[14]]
-                 }
+                         function HU(...pU) {
+                           pU[UU[0]] = UU[2];
+                           try {
+                             aU[UU[15]]
+                           } catch (DU) {
+                             aU[UU[15]] = UU[1]
+                           }
+                           for (FU(pU[UU[2]] = aU[UU[15]] ? UU[13] + UU[97] + UU[98] : UU[13] + UU[99] + UU[100], pU[UU[23]] = "", pU[UU[15]] = UU[59]), pU[UU[34]] = UU[1]; pU[UU[34]] < pU[UU[1]].length; pU[UU[34]]++) FU(pU[UU[15]] = pU[UU[1]].charCodeAt(pU[UU[34]]), pU[UU[23]] += … [truncated]
+                           return pU[UU[23]]
+                         }
```

#### 1242. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30843-L30855` → after: `L138422-L138434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138422-L138434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138422-L138434) · [Before (L30843-L30855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30843-L30855)

```diff
-                 function Km(...am) {
-                   function Xm(...mm) {
-                     for (tm(mm[em[12]] = em[2], mm[em[2]] = '6NKqBdsLMQAFbY1]JvUE/t+=V4e#^2G&.XplH>Rx7Izm?wnuWjfZO`@T{kD~Sro!P3)_85Cai:%cg9h(*,<|"}$[y0;', mm[em[29]] = "" + (mm[em[1]] || ""), mm[em[14]] = mm[em[29]].length, mm[em[42]] = [], mm[em[63]] = em[1], mm[em[64]] = em[1], … [truncated]
-                       if (mm[em[62]] = mm[em[2]].indexOf(mm[em[29]][mm[em[3]]]), mm[em[62]] !== -em[2])
-                         if (mm[em[24]] < em[1]) mm[em[24]] = mm[em[62]];
-                         else {
-                           tm(mm[em[24]] += mm[em[62]] * em[31], mm[em[63]] |= mm[em[24]] << mm[em[64]], mm[em[64]] += (mm[em[24]] & em[32]) > em[33] ? em[34] : em[35]);
-                           do {
-                             tm(mm[em[42]].push(mm[em[63]] & em[11]), mm[em[63]] >>= em[3], mm[em[64]] -= em[3])
-                           } while (mm[em[64]] > em[24]);
-                           mm[em[24]] = -em[2]
-                         } return mm[em[24]] > -em[2] && mm[em[42]].push((mm[em[63]] | mm[em[24]] << mm[em[64]]) & em[11]), bm(mm[em[42]])
-                   }
+                         function sU(pU) {
+                           var EU, cU, XU;
+                           try {
+                             aU[UU[47]]
+                           } catch (dU) {
+                             aU[UU[47]] = ""
+                           }
+                           for (FU("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", EU = "", cU = pU.length), XU = UU[1]; XU < cU; XU += UU[4]) {
+                             var HU, sU = pU.charCodeAt(XU) << UU[7] | (XU + UU[2] < cU ? pU.charCodeAt(XU + UU[2]) << UU[6] : UU[1]) | (XU + UU[3] < cU ? pU.charCodeAt(XU + UU[3]) : UU[1]);
+                             for (HU = UU[1]; HU < UU[9]; HU++) XU * UU[6] + HU * UU[21] > pU.length * UU[6] ? EU += aU[UU[47]] : EU += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(sU >>> UU[21] * (UU[4] - HU) & UU[29])
+                           }
+                           return EU
+                         }
```

#### 1243. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30857-L30869` → after: `L138436-L138446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138436-L138446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138436-L138446) · [Before (L30857-L30869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30857-L30869)

```diff
-                   function Om(...Qm) {
-                     return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = Xm(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
-                   }
-                   am[em[12]] = em[2];
-                   try {
-                     Qm[em[2]]
-                   } catch (nm) {
-                     Qm[em[2]] = ""
-                   }
-                   for (tm(am[em[2]] = Om(106) + Om(107) + Om(108) + Om(109) + Om(110) + Om(111), am[em[21]] = "", am[em[27]] = am[em[1]].length), am[em[65]] = em[1]; am[em[65]] < am[em[27]]; am[em[65]] += em[14])
-                     for (am[em[48]] = am[em[1]].charCodeAt(am[em[65]]) << em[30] | (am[em[65]] + em[2] < am[em[27]] ? am[em[1]].charCodeAt(am[em[65]] + em[2]) << em[3] : em[1]) | (am[em[65]] + em[21] < am[em[27]] ? am[em[1]].charCodeAt(am[em[65]] + em[21]) : em[1]), am[em[9]] = e … [truncated]
-                   return am[em[21]]
-                 }
+                         function hU(...pU) {
+                           var aU, EU, cU, XU;
+                           for (FU(pU[UU[0]] = UU[3], pU[-UU[194]] = pU[UU[2]].length, pU[UU[23]] = Array()), pU[UU[9]] = Array(Math.ceil(pU[UU[1]].length / UU[3])), aU = UU[1]; aU < pU[UU[9]].length; aU++) pU[UU[9]][aU] = pU[UU[1]].charCodeAt(aU * UU[3]) << UU[6] | pU[UU[1]].char … [truncated]
+                           for (; pU[UU[9]].length > UU[1];) {
+                             for (FU(XU = Array(), cU = UU[1]), aU = UU[1]; aU < pU[UU[9]].length; aU++) FU(cU = (cU << UU[7]) + pU[UU[9]][aU], EU = Math.floor(cU / pU[-UU[194]]), cU -= EU * pU[-UU[194]]), (XU.length > UU[1] || EU > UU[1]) && (XU[XU.length] = EU);
+                             FU(pU[UU[23]][pU[UU[23]].length] = cU, pU[UU[9]] = XU)
+                           }
+                           for (pU[UU[20]] = "", aU = pU[UU[23]].length - UU[2]; aU >= UU[1]; aU--) pU[UU[20]] += pU[UU[2]].charAt(pU[UU[23]][aU]);
+                           for (pU[UU[21]] = Math.ceil(pU[UU[1]].length * UU[6] / (Math.log(pU[UU[2]].length) / Math.log(UU[3]))), aU = pU[UU[20]].length; aU < pU[UU[21]]; aU++) pU[UU[20]] = pU[UU[2]][UU[1]] + pU[UU[20]];
+                           return pU[UU[20]]
+                         }
```

#### 1244. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30871-L30881` → after: `L138448-L138452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138448-L138452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138448-L138452) · [Before (L30871-L30881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30871-L30881)

```diff
-                 function ym(mm, xm) {
-                   var Qm, am, Xm, Om, nm, gm, Ym, cm, Km = xm.length;
-                   for (Qm = Array(), am = Array(Math.ceil(mm.length / em[21])), nm = em[1]; nm < am.length; nm++) am[nm] = mm.charCodeAt(nm * em[21]) << em[3] | mm.charCodeAt(nm * em[21] + em[2]);
-                   for (; am.length > em[1];) {
-                     for (tm(cm = Array(), Ym = em[1]), nm = em[1]; nm < am.length; nm++) tm(Ym = (Ym << em[30]) + am[nm], gm = Math.floor(Ym / Km), Ym -= gm * Km), (cm.length > em[1] || gm > em[1]) && (cm[cm.length] = gm);
-                     tm(Qm[Qm.length] = Ym, am = cm)
-                   }
-                   for (Xm = "", nm = Qm.length - em[2]; nm >= em[1]; nm--) Xm += xm.charAt(Qm[nm]);
-                   for (Om = Math.ceil(mm.length * em[3] / (Math.log(xm.length) / Math.log(em[21]))), nm = Xm.length; nm < Om; nm++) Xm = xm[em[1]] + Xm;
-                   return Xm
-                 }
+                         function vU(...pU) {
+                           var aU, EU;
+                           for (FU(pU[UU[0]] = UU[2], pU[-UU[69]] = "", pU[UU[3]] = -UU[2]); ++pU[UU[3]] < pU[UU[1]].length;) FU(aU = pU[UU[1]].charCodeAt(pU[UU[3]]), EU = pU[UU[3]] + UU[2] < pU[UU[1]].length ? pU[UU[1]].charCodeAt(pU[UU[3]] + UU[2]) : UU[1]), UU[60] <= aU && aU < … [truncated]
+                           return pU[-UU[69]]
+                         }
```

#### 1245. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30883-L30887` → after: `L138454-L138458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138454-L138458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138454-L138458) · [Before (L30883-L30887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30883-L30887)

```diff
-                 function Fm(...mm) {
-                   var xm, Qm;
-                   for (tm(mm[em[12]] = em[2], mm[em[68]] = "", mm[em[29]] = -em[2]); ++mm[em[29]] < mm[em[1]].length;) tm(xm = mm[em[1]].charCodeAt(mm[em[29]]), Qm = mm[em[29]] + em[2] < mm[em[1]].length ? mm[em[1]].charCodeAt(mm[em[29]] + em[2]) : em[1]), 55296 <= xm && xm <= 56 … [truncated]
-                   return mm[em[68]]
-                 }
+                         function AU(...pU) {
+                           for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = Array(pU[UU[1]].length >> UU[3])), pU[UU[34]] = UU[1]; pU[UU[34]] < pU[UU[12]].length; pU[UU[34]]++) pU[UU[12]][pU[UU[34]]] = UU[1];
+                           for (pU[UU[34]] = UU[1]; pU[UU[34]] < pU[UU[1]].length * UU[6]; pU[UU[34]] += UU[6]) pU[UU[12]][pU[UU[34]] >> UU[20]] |= (pU[UU[1]].charCodeAt(pU[UU[34]] / UU[6]) & UU[32]) << UU[37] - pU[UU[34]] % UU[35];
+                           return pU[UU[12]]
+                         }
```

#### 1246. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30889-L30893` → after: `L138460-L138464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138460-L138464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138460-L138464) · [Before (L30889-L30893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30889-L30893)

```diff
-                 function Dm(...mm) {
-                   for (tm(mm[em[12]] = em[2], mm[em[5]] = Array(mm[em[1]].length >> em[21])), mm[em[21]] = em[1]; mm[em[21]] < mm[em[5]].length; mm[em[21]]++) mm[em[5]][mm[em[21]]] = em[1];
-                   for (mm[em[21]] = em[1]; mm[em[21]] < mm[em[1]].length * em[3]; mm[em[21]] += em[3]) mm[em[5]][mm[em[21]] >> em[13]] |= (mm[em[1]].charCodeAt(mm[em[21]] / em[3]) & em[11]) << em[72] - mm[em[21]] % em[73];
-                   return mm[em[5]]
-                 }
+                         function nU(pU) {
+                           var aU, EU = "";
+                           for (aU = UU[1]; aU < pU.length * UU[35]; aU += UU[6]) EU += String.fromCharCode(pU[aU >> UU[20]] >>> UU[37] - aU % UU[35] & UU[32]);
+                           return EU
+                         }
```

#### 1247. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30895-L30898` → after: `L138466-L138468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138466-L138468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138466-L138468) · [Before (L30895-L30898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30895-L30898)

```diff
-                 function um(...mm) {
-                   for (tm(mm[em[12]] = em[2], mm[em[2]] = ""), mm[em[29]] = em[1]; mm[em[29]] < mm[em[1]].length * em[73]; mm[em[29]] += em[3]) mm[em[2]] += String.fromCharCode(mm[em[1]][mm[em[29]] >> em[13]] >>> em[72] - mm[em[29]] % em[73] & em[11]);
-                   return mm[em[2]]
-                 }
+                         function MU(...pU) {
+                           return pU[UU[0]] = UU[3], pU[UU[1]] >>> pU[UU[2]] | pU[UU[1]] << UU[35] - pU[UU[2]]
+                         }
```

#### 1248. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30900-L30902` → after: `L138470-L138472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138470-L138472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138470-L138472) · [Before (L30900-L30902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30900-L30902)

```diff
-                 function Pm(...mm) {
-                   return mm[em[12]] = em[21], mm[em[1]] >>> mm[em[2]] | mm[em[1]] << em[73] - mm[em[2]]
-                 }
+                         function KU(...pU) {
+                           return pU[UU[0]] = UU[3], pU[UU[1]] >>> pU[UU[2]]
+                         }
```

#### 1249. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30904-L30906` → after: `L138474-L138476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138474-L138476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138474-L138476) · [Before (L30904-L30906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30904-L30906)

```diff
-                 function Jm(...mm) {
-                   return mm[em[12]] = em[21], mm[em[1]] >>> mm[em[2]]
-                 }
+                         function VU(...pU) {
+                           return pU[UU[0]] = UU[4], pU[UU[1]] & pU[UU[2]] ^ ~pU[UU[1]] & pU[UU[3]]
+                         }
```

#### 1250. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30908-L30910` → after: `L138478-L138480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138478-L138480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138478-L138480) · [Before (L30908-L30910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30908-L30910)

```diff
-                 function Am(...mm) {
-                   return mm[em[12]] = em[14], mm[em[1]] & mm[em[2]] ^ ~mm[em[1]] & mm[em[21]]
-                 }
+                         function bU(...pU) {
+                           return pU[UU[0]] = UU[4], pU[UU[1]] & pU[UU[2]] ^ pU[UU[1]] & pU[UU[3]] ^ pU[UU[2]] & pU[UU[3]]
+                         }
```

#### 1251. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30912-L30914` → after: `L138482-L138484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138482-L138484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138482-L138484) · [Before (L30912-L30914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30912-L30914)

```diff
-                 function Zm(...mm) {
-                   return mm[em[12]] = em[14], mm[em[1]] & mm[em[2]] ^ mm[em[1]] & mm[em[21]] ^ mm[em[2]] & mm[em[21]]
-                 }
+                         function CU(...pU) {
+                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[3]) ^ MU(pU[UU[1]], UU[70]) ^ MU(pU[UU[1]], UU[111])
+                         }
```

#### 1252. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30916-L30918` → after: `L138486-L138488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138486-L138488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138486-L138488) · [Before (L30916-L30918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30916-L30918)

```diff
-                 function km(mm) {
-                   return Pm(mm, em[21]) ^ Pm(mm, em[34]) ^ Pm(mm, 22)
-                 }
+                         function rU(...pU) {
+                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[21]) ^ MU(pU[UU[1]], UU[52]) ^ MU(pU[UU[1]], UU[112])
+                         }
```

#### 1253. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30920-L30922` → after: `L138490-L138492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138490-L138492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138490-L138492) · [Before (L30920-L30922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30920-L30922)

```diff
-                 function om(...mm) {
-                   return mm[em[12]] = em[2], Pm(mm[em[1]], em[9]) ^ Pm(mm[em[1]], 11) ^ Pm(mm[em[1]], 25)
-                 }
+                         function TU(...pU) {
+                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[38]) ^ MU(pU[UU[1]], UU[39]) ^ KU(pU[UU[1]], UU[4])
+                         }
```

#### 1254. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30924-L30926` → after: `L138494-L138496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138494-L138496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138494-L138496) · [Before (L30924-L30926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30924-L30926)

```diff
-                 function Sm(mm) {
-                   return Pm(mm, em[24]) ^ Pm(mm, em[70]) ^ Jm(mm, em[14])
-                 }
+                         function fU(...pU) {
+                           return pU[UU[0]] = UU[2], MU(pU[UU[1]], UU[102]) ^ MU(pU[UU[1]], UU[41]) ^ KU(pU[UU[1]], UU[40])
+                         }
```

#### 1255. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30928-L30930` → after: `L138498-L138505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138498-L138505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138498-L138505) · [Before (L30928-L30930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30928-L30930)

```diff
-                 function Tm(...mm) {
-                   return mm[em[12]] = em[2], Pm(mm[em[1]], em[51]) ^ Pm(mm[em[1]], em[75]) ^ Jm(mm[em[1]], em[74])
-                 }
+                         function WU(...pU) {
+                           var EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU;
+                           for (FU(pU[UU[0]] = UU[3], pU[UU[3]] = new Array(UU[182], -UU[183], UU[184], -UU[185], UU[186], -UU[187], UU[188], UU[189]), pU[UU[51]] = new Array(UU[42])), FU(pU[UU[1]][pU[UU[2]] >> UU[20]] |= UU[30] << UU[37] - pU[UU[2]] % UU[35], pU[UU[1]][(pU[UU[2]] … [truncated]
+                             for (FU(EU = pU[UU[3]][UU[1]], cU = pU[UU[3]][UU[2]], XU = pU[UU[3]][UU[3]], dU = pU[UU[3]][UU[4]], HU = pU[UU[3]][UU[9]], sU = pU[UU[3]][UU[20]], hU = pU[UU[3]][UU[21]], DU = pU[UU[3]][UU[38]]), AU = UU[1]; AU < UU[42]; AU++) FU(AU < UU[7] ? pU[UU[51] … [truncated]
+                             FU(pU[UU[3]][UU[1]] = qU(EU, pU[UU[3]][UU[1]]), pU[UU[3]][UU[2]] = qU(cU, pU[UU[3]][UU[2]]), pU[UU[3]][UU[3]] = qU(XU, pU[UU[3]][UU[3]]), pU[UU[3]][UU[4]] = qU(dU, pU[UU[3]][UU[4]]), pU[UU[3]][UU[9]] = qU(HU, pU[UU[3]][UU[9]]), pU[UU[3]][UU[20]] = qU(s … [truncated]
+                           }
+                           return pU[UU[3]]
+                         }
```

#### 1256. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30932-L30936` → after: `L138507-L138524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138507-L138524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138507-L138524) · [Before (L30932-L30936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30932-L30936)

```diff
-                 function rm(...mm) {
-                   var xm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, Fm, bm;
-                   for (tm(mm[em[12]] = em[21], mm[em[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), mm[-em[77]] = new Array(em[76])), tm(mm[em[1]][mm[em[2]] >> em[13]] |= em[48] << em[72] - mm[em[2]] % em[73], mm … [truncated]
-                     for (tm(xm = mm[em[5]][em[1]], am = mm[em[5]][em[2]], Xm = mm[em[5]][em[21]], Om = mm[em[5]][em[14]], nm = mm[em[5]][em[42]], gm = mm[em[5]][em[13]], Ym = mm[em[5]][em[9]], cm = mm[em[5]][em[24]]), ym = em[1]; ym < em[76]; ym++) tm(mm[-em[77]][ym] = ym < em[30 … [truncated]
-                     tm(mm[em[5]][em[1]] = dm(xm, mm[em[5]][em[1]]), mm[em[5]][em[2]] = dm(am, mm[em[5]][em[2]]), mm[em[5]][em[21]] = dm(Xm, mm[em[5]][em[21]]), mm[em[5]][em[14]] = dm(Om, mm[em[5]][em[14]]), mm[em[5]][em[42]] = dm(nm, mm[em[5]][em[42]]), mm[em[5]][em[13]] = dm(gm, … [truncated]
+                         function qU(...pU) {
+                           return FU(pU[UU[0]] = UU[3], pU[-UU[197]] = (pU[UU[1]] & UU[43]) + (pU[UU[2]] & UU[43]), pU[UU[4]] = (pU[UU[1]] >> UU[7]) + (pU[UU[2]] >> UU[7]) + (pU[-UU[197]] >> UU[7])), pU[UU[4]] << UU[7] | pU[-UU[197]] & UU[43]
+                         }
+                         return FU(aU[UU[0]] = UU[1], aU[UU[15]] = UU[1], aU[UU[47]] = ""), aU[UU[25]] = new Array(UU[118], UU[119], -UU[120], -UU[121], UU[122], UU[123], -UU[124], -UU[125], -UU[126], UU[127], UU[128], UU[129], UU[130], -UU[131], -UU[132], -UU[133], -UU[134], -UU[ … [truncated]
+                           hex: function(...pU) {
+                             return pU[UU[0]] = UU[2], HU(XU(vU(pU[UU[1]])))
+                           },
+                           b64: EU,
+                           any: cU,
+                           hex_hmac: function(...pU) {
+                             return pU[UU[0]] = UU[3], HU(dU(vU(pU[UU[1]]), vU(pU[UU[2]])))
+                           },
+                           b64_hmac: EU,
+                           any_hmac: cU
+                         }
+                       }(), console.log(aU[UU[15]]))
+ ... (2 more added lines; see GitHub link above)
```

#### 1257. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30938-L30950` → after: `L138526-L138531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138526-L138531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138526-L138531) · [Before (L30938-L30950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30938-L30950)

```diff
-                   return mm[em[5]]
-                 }
- 
-                 function dm(...mm) {
-                   return tm(mm[em[12]] = em[21], mm[em[21]] = (mm[em[1]] & em[79]) + (mm[em[2]] & em[79]), mm[em[29]] = (mm[em[1]] >> em[30]) + (mm[em[2]] >> em[30]) + (mm[em[21]] >> em[30])), mm[em[29]] << em[30] | mm[em[21]] & em[79]
-                 }
-                 return tm(Qm[em[12]] = em[1], Qm[em[27]] = em[1], Qm[em[2]] = ""), Qm[em[78]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680 … [truncated]
-                   hex: am,
-                   b64: Om,
-                   any: nm,
-                   hex_hmac: Xm,
-                   b64_hmac: Om,
-                   any_hmac: nm
+                   vU = WU(cU);
+                   try {
+                     (vU === fU && !VU ? HU === UU[46] : vU !== TU && XU === UU[46]) && (DU = document.currentScript)
+                   } catch {}
+                 } finally {
+                   bU = UU[73]
```

#### 1258. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30952-L30979` → after: `L138533-L138534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138533-L138534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138533-L138534) · [Before (L30952-L30979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30952-L30979)

```diff
-               }(), console.log(Qm[em[5]]))
-             }(), um);
-             const Pm = globalThis[Fm(112)];
-             if (tm(Om = (...Qm) => (Qm[em[12]] = em[1], function(...Qm) {
-                 return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = function(...mm) {
-                   for (tm(mm[em[12]] = em[2], mm[em[2]] = '(sIPHcoGFEhQKXDqT[V_8~Nug#M*f!).4p<vJkRt`nW^2>reSj%|6aC1}7$b=:"ZlzBi@?x+A]L/,O&{Um590d;wYy3', mm[-em[64]] = "" + (mm[em[1]] || ""), mm[-em[78]] = mm[-em[64]].length, mm[-em[81]] = [], mm[em[19]] = em[1], mm[em[80]] = em[1 … [truncated]
-                     if (mm[em[6]] = mm[em[2]].indexOf(mm[-em[64]][mm[em[49]]]), mm[em[6]] !== -em[2])
-                       if (mm[em[24]] < em[1]) mm[em[24]] = mm[em[6]];
-                       else {
-                         tm(mm[em[24]] += mm[em[6]] * em[31], mm[em[19]] |= mm[em[24]] << mm[em[80]], mm[em[80]] += (mm[em[24]] & em[32]) > em[33] ? em[34] : em[35]);
-                         do {
-                           tm(mm[-em[81]].push(mm[em[19]] & em[11]), mm[em[19]] >>= em[3], mm[em[80]] -= em[3])
-                         } while (mm[em[80]] > em[24]);
-                         mm[em[24]] = -em[2]
-                       } return mm[em[24]] > -em[2] && mm[-em[81]].push((mm[em[19]] | mm[em[24]] << mm[em[80]]) & em[11]), bm(mm[-em[81]])
-                 }(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
- ... (12 more removed lines; see GitHub link above)
+                 if (vU === TU) return hU++, MU;
+                 if (vU === fU && !VU) {
```

#### 1259. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30981-L30990` → after: `L138536-L138548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138536-L138548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138536-L138548) · [Before (L30981-L30990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30981-L30990)

```diff
-                     for (tm(mm[em[12]] = em[2], mm[em[5]] = '~V5E*`_]9@q>)F(HlDwXPu%zKji&[^e83$hg2yW406k=sfnIT,tr+v|"1UABNZC}{7p?Qbmo!LJd:#<O/cGM;RxY.aS', mm[-em[83]] = "" + (mm[em[1]] || ""), mm[em[14]] = mm[-em[83]].length, mm[em[86]] = [], mm[-em[75]] = em[1], mm[em[85]] = em[ … [truncated]
-                       if (mm[em[6]] = mm[em[5]].indexOf(mm[-em[83]][mm[-em[84]]]), mm[em[6]] !== -em[2])
-                         if (mm[em[24]] < em[1]) mm[em[24]] = mm[em[6]];
-                         else {
-                           tm(mm[em[24]] += mm[em[6]] * em[31], mm[-em[75]] |= mm[em[24]] << mm[em[85]], mm[em[85]] += (mm[em[24]] & em[32]) > em[33] ? em[34] : em[35]);
-                           do {
-                             tm(mm[em[86]].push(mm[-em[75]] & em[11]), mm[-em[75]] >>= em[3], mm[em[85]] -= em[3])
-                           } while (mm[em[85]] > em[24]);
-                           mm[em[24]] = -em[2]
-                         } return mm[em[24]] > -em[2] && mm[em[86]].push((mm[-em[75]] | mm[em[24]] << mm[em[85]]) & em[11]), bm(mm[em[86]])
+                     FU(pU[UU[0]] = UU[1], pU[UU[15]] = function(...pU) {
+                       for (FU(pU[UU[0]] = UU[2], pU[UU[12]] = pU[UU[1]].length, pU[UU[80]] = [], pU[UU[15]] = UU[1], pU[-UU[198]] = UU[1], pU[UU[1]].sort(((UU, pU) => UU - pU))), pU[UU[95]] = UU[1]; pU[UU[95]] < pU[UU[12]]; pU[UU[95]]++)
+                         if (!(pU[UU[95]] > UU[1] && pU[UU[1]][pU[UU[95]]] === pU[UU[1]][pU[UU[95]] - UU[2]]))
+                           for (FU(pU[UU[15]] = pU[UU[95]] + UU[2], pU[-UU[198]] = pU[UU[12]] - UU[2]); pU[UU[15]] < pU[-UU[198]];)
+                             if (pU[UU[1]][pU[UU[95]]] + pU[UU[1]][pU[UU[15]]] + pU[UU[1]][pU[-UU[198]]] < UU[1]) pU[UU[15]]++;
+                             else if (pU[UU[1]][pU[UU[95]]] + pU[UU[1]][pU[UU[15]]] + pU[UU[1]][pU[-UU[198]]] > UU[1]) pU[-UU[198]]--;
+                       else {
+                         for (pU[UU[80]].push([pU[UU[1]][pU[UU[95]]], pU[UU[1]][pU[UU[15]]], pU[UU[1]][pU[-UU[198]]]]); pU[UU[15]] < pU[-UU[198]] && pU[UU[1]][pU[UU[15]]] === pU[UU[1]][pU[UU[15]] + UU[2]];) pU[UU[15]]++;
+                         for (; pU[UU[15]] < pU[-UU[198]] && pU[UU[1]][pU[-UU[198]]] === pU[UU[1]][pU[-UU[198]] - UU[2]];) pU[-UU[198]]--;
+                         FU(pU[UU[15]]++, pU[-UU[198]]--)
+                       }
+                       return pU[UU[80]]
+                     }, console.log(pU[UU[15]]))
```

#### 1260. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30992` → after: `L138550-L138557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138550-L138557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138550-L138557) · [Before (L30992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30992)

```diff
- 
+                   return "sS3e1P" in aU && CU(), RU(UU[1], UU[81]), HU === UU[46] && FU(HU = cU, sU = DU), MU
+                 }
+                 return RU(UU[1]), XU === UU[46] && FU(XU = cU, dU = DU), MU
+               },
+               [UU[206]]: (...pU) => {
+                 if (pU[UU[0]] = UU[2], "HOsKCH" in aU && function(...pU) {
+                     pU[UU[0]] = UU[1]
+                   }(), VU = UU[81], qU !== UU[46] && FU(cU = qU, qU = UU[46]), HU !== UU[46] && XU === UU[46]) {
```

#### 1261. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30994` → after: `L138559-L138586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138559-L138586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138559-L138586) · [Before (L30994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30994)

```diff
-                     return am[em[12]] = em[2], typeof mm[am[em[1]]] === em[17] ? mm[am[em[1]]] = Qm(xm[am[em[1]]]) : mm[am[em[1]]]
+                     function aU(...pU) {
+                       if (pU[UU[0]] = UU[2], !pU[UU[1]]) return -UU[2];
+                       const EU = aU(pU[UU[1]].left),
+                         cU = aU(pU[UU[1]].right),
+                         XU = Math.abs(EU - cU);
+                       if (EU === 1 / 0 || cU === 1 / 0 || XU > UU[2]) return 1 / 0;
+                       return Math.max(EU, cU) + UU[2]
+                     }
+                     pU[UU[0]] = UU[1], window.__GLOBAL__HELPERS__ = {
+                       buildCharacterMap: function(...pU) {
+                         pU[UU[0]] = UU[2];
+                         const aU = {};
+                         for (let EU of pU[UU[1]].replace(/[^w]/g, "").toLowerCase()) aU[EU] = aU[EU] + UU[2] || UU[2];
+                         return aU
+                       },
+                       isAnagrams: function(...pU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 1262. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30996` → after: `L138588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138588) · [Before (L30996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30996)

```diff
-                   am(em[60]), um = "v3"
+                   "i8tgYRL" in aU && EU(), FU(XU = HU, dU = sU, HU = UU[46], sU = UU[46])
```

#### 1263. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30998-L31013` → after: `L138590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138590) · [Before (L30998-L31013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L30998-L31013)

```diff
-               }), em[87]) {
-               function Jm(...mm) {
-                 for (tm(mm[em[12]] = em[2], mm[em[73]] = 'faqbC(BY>2j[.SD3e4p]ALy#*9l_ZW^!7o~1`n;Ng+GMcFdVR:x@{t,0ET)?rm6<=QIXJ8HUkwzOhv|i/Ks%$"u5}P&', mm[em[21]] = "" + (mm[em[1]] || ""), mm[em[88]] = mm[em[21]].length, mm[-em[84]] = [], mm[em[19]] = em[1], mm[em[9]] = em[1], mm … [truncated]
-                   if (mm[-em[89]] = mm[em[73]].indexOf(mm[em[21]][mm[em[49]]]), mm[-em[89]] !== -em[2])
-                     if (mm[em[40]] < em[1]) mm[em[40]] = mm[-em[89]];
-                     else {
-                       tm(mm[em[40]] += mm[-em[89]] * em[31], mm[em[19]] |= mm[em[40]] << mm[em[9]], mm[em[9]] += (mm[em[40]] & em[32]) > em[33] ? em[34] : em[35]);
-                       do {
-                         tm(mm[-em[84]].push(mm[em[19]] & em[11]), mm[em[19]] >>= em[3], mm[em[9]] -= em[3])
-                       } while (mm[em[9]] > em[24]);
-                       mm[em[40]] = -em[2]
-                     } return mm[em[40]] > -em[2] && mm[-em[84]].push((mm[em[19]] | mm[em[40]] << mm[em[9]]) & em[11]), bm(mm[-em[84]])
-               }
- 
-               function Am(...Qm) {
-                 return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = Jm(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
+                 FU(RU(UU[2]), MU = pU[UU[1]])
```

#### 1264. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31015-L31084` → after: `L138592-L138595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138592-L138595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138592-L138595) · [Before (L31015-L31084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31015-L31084)

```diff
-               let Zm = window[Am(em[90])];
-               Object[Am(em[93]) + Am(em[94]) + em[95]](window, Am(em[90]), {
-                 [Am(em[97])]: () => Zm,
-                 [Am(em[98])]: (...Qm) => {
-                   Qm[em[12]] = em[2],
-                     function(Qm) {
-                       return typeof mm[Qm] === em[17] ? mm[Qm] = function(...mm) {
-                         for (tm(mm[em[12]] = em[2], mm[em[5]] = 'a<{uv`~*!U3o7w9O?m)4A>xp}M2BNZghJCYDcXy/iV|.:tf+#^]kz[(blQ8E6s5,Pq;_R0WI%=$rSF1&"KendGTHjL@', mm[-em[91]] = "" + (mm[em[1]] || ""), mm[em[14]] = mm[-em[91]].length, mm[em[42]] = [], mm[em[13]] = em[1], mm[em[9]] = e … [truncated]
-                           if (mm[em[6]] = mm[em[5]].indexOf(mm[-em[91]][mm[em[49]]]), mm[em[6]] !== -em[2])
-                             if (mm[em[40]] < em[1]) mm[em[40]] = mm[em[6]];
-                             else {
-                               tm(mm[em[40]] += mm[em[6]] * em[31], mm[em[13]] |= mm[em[40]] << mm[em[9]], mm[em[9]] += (mm[em[40]] & em[32]) > em[33] ? em[34] : em[35]);
-                               do {
-                                 tm(mm[em[42]].push(mm[em[13]] & em[11]), mm[em[13]] >>= em[3], mm[em[9]] -= em[3])
-                               } while (mm[em[9]] > em[24]);
-                               mm[em[40]] = -em[2]
- ... (54 more removed lines; see GitHub link above)
+             }), FU(Object[UU[202] + UU[203] + UU[204]](window, "GpuPipelineInterface", {
+               [UU[205]]: () => (RU(UU[3]), KU),
+               [UU[206]]: (...pU) => {
+                 FU(pU[UU[0]] = UU[2], RU(UU[9]), KU = pU[UU[1]])
```

#### 1265. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31086-L31095` → after: `L138597-L138730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138597-L138730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138597-L138730) · [Before (L31086-L31095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31086-L31095)

```diff
-             return Qm
-           }
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => em,
-             f: () => Ym,
-             g: () => nm,
-             j: () => Om,
-             n: () => Km,
-             o: () => ym
+             }), vU = UU[81])
+           } catch {}
+           return vU
+         }
+       })()
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         b: () => hU,
+         e: () => HU,
+         h: () => XU,
+         k: () => sU
+       });
+       var EU = aU(2791),
+         cU = aU(5093);
+ 
+       function XU() {
+ ... (118 more added lines; see GitHub link above)
```

#### 1266. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31097-L31105` → after: `L138732-L138798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138732-L138798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138732-L138798) · [Before (L31097-L31105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31097-L31105)

```diff
-           var am = Qm(135),
-             Xm = Qm(749);
-           const Om = 4,
-             nm = 21,
-             gm = 7;
- 
-           function Ym() {
-             const mm = Math.floor(Math.random() * Math.pow(10, gm));
-             return `${(0,am.Jb)(am.Rc)}${(0,am.Jb)(am.Sc)}${mm}`
+           const aU = Math.floor((pU - 1) / 2),
+             XU = vU[Math.min(aU, vU.length - 1)],
+             HU = DU * XU,
+             sU = HU * (1 - AU);
+           pU % 2 === 1 ? (EU.push({
+             ...UU,
+             scale: XU,
+             x: cU.right - HU * AU + HU / 2,
+             depth: dU - 1 - aU
+           }), cU.right += sU) : (EU.push({
+             ...UU,
+             scale: XU,
+             x: cU.left + HU * AU - HU / 2,
+             depth: dU - 1 - aU
+           }), cU.left -= sU)
+         })), {
+ ... (51 more added lines; see GitHub link above)
```

#### 1267. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31108-L31120` → after: `L138803-L139353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R138803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L138803-L139353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L138803-L139353) · [Before (L31108-L31120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31108-L31120)

```diff
-           function cm(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             if (!mm) return mm;
-             const Qm = Math.ceil(mm.length / 2),
-               Om = mm.substring(0, Qm),
-               nm = mm.substring(Qm),
-               Ym = null === xm ? Om : `${Om}:${xm}`,
-               cm = null === xm ? nm : `${nm}:${xm}`,
-               Km = (0, Xm.b)(Ym, 0, am.Rc.length),
-               ym = (0, Xm.b)(cm, 0, am.Sc.length),
-               em = `${am.Rc[Km]}${am.Sc[ym]}`;
-             if (null === xm) return em;
-             return `${em}${(0,Xm.b)(`${mm}:${xm}`,0,Math.pow(10,gm))}`
+       function TU(UU, pU, aU) {
+         const EU = pU.touch,
+           cU = Math.min(UU.length, pU.portrait ? HU : dU),
+           {
+             offset: XU,
+             heightFor: sU
+           } = rU(UU, pU, aU, EU);
+         for (let dU = cU; dU > 1; dU--) {
+           const UU = sU(dU);
+           if (UU >= pU.height * hU || dU <= Math.min(cU, HU)) return {
+             shown: dU,
+             height: UU,
+             moreUnder: EU,
+             offset: XU
+           }
+         }
+ ... (535 more added lines; see GitHub link above)
```

#### 1268. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31122-L31124` → after: `L139355-L139489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R139355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L139355-L139489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L139355-L139489) · [Before (L31122-L31124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31122-L31124)

```diff
- 
-           function Km(mm) {
-             return mm !== ym(mm)
+         null !== UU && (OU(UU.rootObserver, UU.target, UU.handle), wU([UU.handle]))
+       }
+ 
+       function Hp() {
+         return cp((UU => UU.firstScreen))
+       }
+ 
+       function sp(UU) {
+         tU.has(UU) || (UU.firstScreen && (0, eU.g)(Hp), tU.set(UU, performance.now()), cp())
+       }
+ 
+       function hp(UU) {
+         tU.delete(UU) && ((0, eU.c)(), Xp())
+       }
+ 
+       function Dp(UU) {
+ ... (119 more added lines; see GitHub link above)
```

#### 1269. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31126-L31128` → after: `L139491-L139708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R139491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L139491-L139708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L139491-L139708) · [Before (L31126-L31128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31126-L31128)

```diff
- 
-           function ym(mm) {
-             return mm.replace(/\W/g, "")
+         }), [UU, aU, pU]), {
+           preview: (null === cU || void 0 === cU ? void 0 : cU.schematicId) === UU ? cU : null,
+           failed: dU
+         }
+       }
+ 
+       function Np(UU, pU) {
+         var aU, EU;
+         const {
+           t: XU,
+           selectedLanguage: dU
+         } = (0, cU.J)(), HU = (0, lp.c)(), sU = Bp(UU), hU = "game" === UU.type && null === sU ? UU.gameNameWithVariation : null, DU = (0, np.j)((UU => null === hU ? null : zp(hU, HU, UU))), vU = null !== hU ? bp.e[hU].countdownInformation : void 0;
+         if ((0, Pp.e)(15e3, void 0 !== vU && Date.now() < vU.countdownToTime.getTime()), null !== hU) {
+           var AU;
+           const UU = (0, Cp.A)(hU),
+             pU = bp.e[hU],
+ ... (202 more added lines; see GitHub link above)
```

#### 1270. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31130-L31143` → after: `L139710-L139999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R139710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L139710-L139999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L139710-L139999) · [Before (L31130-L31143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31130-L31143)

```diff
- 
-           function em(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-               Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             return null !== Qm ? cm(mm, Qm) : xm ? cm(mm, null) : mm
-           }
-           am.Rc.forEach((mm => {
-             if (mm.length > 7) throw new Error(`random name adjective ${mm} is too long`)
-           })), am.Sc.forEach((mm => {
-             if (mm.length > 7) throw new Error(`random name noun ${mm} is too long`)
-           }))
-         }, , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => um
+         }), [dU, pU]), Ip(cU)
+       }
+ 
+       function yp(UU) {
+         let {
+           gameNameWithVariation: pU
+         } = UU;
+         const aU = Jp(pU);
+         return null === aU ? null : (0, TU.jsx)(tp, {
+           discoverability: aU
+         })
+       }
+ 
+       function kp(UU) {
+         let {
+           schematicId: pU,
+ ... (274 more added lines; see GitHub link above)
```

#### 1271. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31145-L31164` → after: `L140001-L140268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R140001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L140001-L140268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L140001-L140268) · [Before (L31145-L31164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31145-L31164)

```diff
-           var am = Qm(1523),
-             Xm = Qm(54),
-             Om = Qm(1349),
-             nm = Qm.n(Om),
-             gm = Qm(1541),
-             Ym = Qm(16),
-             cm = Qm(1546),
-             Km = Qm(1550),
-             ym = Qm(1557);
- 
-           function em(mm) {
-             return Array.from(mm.querySelectorAll(Km.c)).filter((mm => mm.tabIndex >= 0 && !mm.matches(":disabled") && (!("checkVisibility" in mm) || mm.checkVisibility())))
-           }
- 
-           function Fm(mm, xm) {
-             const Qm = em(mm);
- ... (4 more removed lines; see GitHub link above)
+         return ap.isResolving ? (0, TU.jsx)(Ha, {
+           gameWidth: WU,
+           useLongRatio: Kp
+         }) : (0, TU.jsx)(IU.g, {
+           tooltipInner: (0, TU.jsxs)("div", {
+             className: "ChooseGameTooltip",
+             children: [pp.code !== nU.c.ENGLISH && ap.englishTitle && !(CU && rU) && (0, TU.jsxs)("span", {
+               style: {
+                 opacity: "0.5"
+               },
+               children: [ap.englishTitle, (0, TU.jsx)("br", {})]
+             }), ep]
+           }),
+           hideTooltip: (0, AU.isMobile)() || !ep,
+           hoverOnly: !(CU && rU),
+           children: (0, TU.jsx)(DU.b, {
+ ... (252 more added lines; see GitHub link above)
```

#### 1272. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31166-L31168` → after: `L140270-L140277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R140270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L140270-L140277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L140270-L140277) · [Before (L31166-L31168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31166-L31168)

```diff
-           function bm(mm) {
-             const xm = mm.closest(".MiddleScreenPopupBackground");
-             return null !== xm && null === xm.closest(".GenericPopup")
+       function RU() {
+         "function" === typeof window.matchMedia && window.matchMedia(`(resolution: ${devicePixelRatio}dppx)`).addEventListener("change", (() => {
+           AU();
+           for (const aU of MU.keys()) {
+             var UU, pU;
+             null === (UU = KU) || void 0 === UU || UU.unobserve(aU), null === (pU = KU) || void 0 === pU || pU.observe(aU, {
+               box: "border-box"
+             })
```

#### 1273. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31170-L31171` → after: `L140279-L140283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R140279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L140279-L140283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L140279-L140283) · [Before (L31170-L31171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31170-L31171)

```diff
-           var Vm = Qm(1572),
-             Dm = Qm(1375);
+           RU()
+         }), {
+           once: !0
+         })
+       }
```

#### 1274. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31173-L31224` → after: `L140285-L141709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R140285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L140285-L141709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L140285-L141709) · [Before (L31173-L31224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31173-L31224)

```diff
-           function um(mm) {
-             let {
-               children: xm,
-               hide: Qm,
-               containerClassName: Om = "",
-               bgClassName: Km = "",
-               className: um = "",
-               disableBackground: Pm = !1,
-               ignoreBackgroundPress: tm = !1,
-               disablePadClose: Jm = !1,
-               aboveTouchKeyboard: Am = !1,
-               keepsTabFocus: Zm
-             } = mm;
-             const km = (0, Xm.useRef)(null),
-               om = (0, Xm.useRef)(null),
-               {
- ... (36 more removed lines; see GitHub link above)
+       function FU() {
+         DU = vU();
+         const UU = () => {
+           const UU = vU();
+           UU !== DU && (DU = UU, AU())
+         };
+         window.addEventListener("resize", UU), window.addEventListener("orientationchange", UU);
+         const pU = new ResizeObserver((UU => {
+           (0, cU.unstable_batchedUpdates)((() => {
+             for (const aU of UU) {
+               var pU;
+               const UU = null === (pU = aU.borderBoxSize) || void 0 === pU ? void 0 : pU[0],
+                 EU = aU.target;
+               lU(EU, UU ? qU(UU.inlineSize, UU.blockSize) : qU(EU.offsetWidth, EU.offsetHeight))
+             }
+           }))
+ ... (1409 more added lines; see GitHub link above)
```

#### 1275. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31226-L31243` → after: `L141711-L141726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R141711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L141711-L141726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L141711-L141726) · [Before (L31226-L31243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31226-L31243)

```diff
-               isTouchScreen: rm
-             } = (0, Ym.s)(["isTouchScreen"]), dm = Am && rm;
-             return (0, Xm.useLayoutEffect)((() => {
-               if (!dm) return;
-               const mm = km.current;
-               let xm = Number.NaN;
-               const Qm = (0, cm.b)((Qm => {
-                 let {
-                   top: am,
-                   height: Xm
-                 } = Qm;
-                 if (mm.style.top = `${am}px`, mm.style.height = `${Xm}px`, mm.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${am}px - ${Xm}px)))`, Xm !== xm) {
-                   xm = Xm;
-                   const mm = om.current,
-                     Qm = document.activeElement;
-                   if (!(Qm instanceof HTMLInputElement || Qm instanceof HTMLTextAreaElement || Qm instanceof HTMLElement && Qm.isContentEditable) || !mm.contains(Qm)) return;
- ... (2 more removed lines; see GitHub link above)
+               icon: XU,
+               text: dU,
+               info: HU
+             } = DU.h[UU];
+             return (0, AU.jsx)(sU.g, {
+               tooltipInner: (0, AU.jsx)("div", {
+                 children: null !== HU && nU(HU)
+               }),
+               hideTooltip: null === HU,
+               hoverOnly: !0,
+               children: (0, AU.jsxs)("button", {
+                 type: "button",
+                 className: cU()("PlayerExclusionButton", `PlayerExclusionButton-${UU}`, aU),
+                 onClick: () => {
+                   null === EU || void 0 === EU || EU(), (0, vU.c)(UU, pU, {
+                     chatMessage: null
```

#### 1276. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31245-L31254` → after: `L141728-L141943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R141728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L141728-L141943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L141728-L141943) · [Before (L31245-L31254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31245-L31254)

```diff
-                 }
-               }));
-               return () => {
-                 Qm(), mm.style.removeProperty("top"), mm.style.removeProperty("height"), mm.style.removeProperty("padding-bottom")
-               }
-             }), [dm]), (0, Dm.jsx)("div", {
-               "data-click-sound": "off",
-               ...Sm,
-               onClick: mm => {
-                 !tm && Tm(mm) && Qm()
+                 },
+                 children: [(0, AU.jsx)(hU.d, {
+                   name: XU
+                 }), " ", nU(dU)]
+               })
+             }, UU)
+           }))
+         })
+       }
+     }, , , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => cU
+       });
+       var EU = aU(5093);
+ 
+       function cU() {
+ ... (200 more added lines; see GitHub link above)
```

#### 1277. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31256-L31271` → after: `L141945-L141968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R141945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L141945-L141968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L141945-L141968) · [Before (L31256-L31271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31256-L31271)

```diff
-               className: Om,
-               children: (0, Dm.jsx)("div", {
-                 ref: km,
-                 className: nm()("MiddleScreenPopupBackground", Km, {
-                   ShowBackground: !Pm,
-                   AboveKeyboard: dm
-                 }),
-                 children: (0, Dm.jsx)(am.e, {
-                   level: 3,
-                   size: "large",
-                   ref: om,
-                   onClick: mm => {
-                     mm.stopPropagation()
-                   },
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${um}`,
-                   children: xm
+               handleExited: cU,
+               firstRender: !0
+             }, EU
+           }(0, sU.e)(pU, UU);
+           var aU = pU.prototype;
+           return aU.componentDidMount = function() {
+             this.mounted = !0, this.setState({
+               contextValue: {
+                 isMounting: !1
+               }
+             })
+           }, aU.componentWillUnmount = function() {
+             this.mounted = !1
+           }, pU.getDerivedStateFromProps = function(UU, pU) {
+             var aU, cU, XU = pU.children,
+               dU = pU.handleExited;
+ ... (8 more added lines; see GitHub link above)
```

#### 1278. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31273` → after: `L141970-L142281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R141970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L141970-L142281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L141970-L142281) · [Before (L31273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31273)

```diff
-               })
+               }))) : nU(UU, XU, dU),
+               firstRender: !1
+             }
+           }, aU.handleExited = function(UU, pU) {
+             var aU = DU(this.props.children);
+             UU.key in aU || (UU.props.onExited && UU.props.onExited(pU), this.mounted && this.setState((function(pU) {
+               var aU = (0, dU.e)({}, pU.children);
+               return delete aU[UU.key], {
+                 children: aU
+               }
+             })))
+           }, aU.render = function() {
+             var UU = this.props,
+               pU = UU.component,
+               aU = UU.childFactory,
+               cU = (0, XU.e)(UU, ["component", "childFactory"]),
+ ... (296 more added lines; see GitHub link above)
```

#### 1279. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31275-L31329` → after: `L142283-L142399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142283-L142399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142283-L142399) · [Before (L31275-L31329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31275-L31329)

```diff
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => em
-           });
-           var am = Qm(1349),
-             Xm = Qm.n(am),
-             Om = Qm(54),
-             nm = Qm(1528),
-             gm = Qm(1534),
-             Ym = Qm(1375);
- 
-           function cm(mm) {
-             const xm = mm.target.closest("button, [role=button]"),
-               Qm = null !== xm && xm !== mm.currentTarget && mm.currentTarget.contains(xm);
-             Qm || null !== mm.currentTarget.querySelector("[data-pressing]") || gm.f.onPointerDown(mm), Qm || 0 !== mm.button || "touch" === mm.pointerType || (0, nm.d)(mm.currentTarget)
- ... (39 more removed lines; see GitHub link above)
+           }), (0, QU.jsx)("div", {
+             className: "NotificationToastText",
+             children: dU("notifications:friendRequestsSummary", {
+               count: aU
+             })
+           }), (0, QU.jsx)(jU.c, {
+             action: {
+               label: dU("notifications:review"),
+               answersToY: !0,
+               padAnswers: !0,
+               analyticsClick: {
+                 id: "social.review_friend_requests",
+                 value: "toast"
+               },
+               onClick: () => {
+                 ap.d.openPageOver(fU.t.SOCIAL), XU()
+ ... (101 more added lines; see GitHub link above)
```

#### 1280. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31332-L31390` → after: `L142444-L142462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142444-L142462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142444-L142462) · [Before (L31332-L31390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31332-L31390)

```diff
-           }))
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             d: () => gm,
-             e: () => Ym
-           });
-           const am = new WeakMap,
-             Xm = 150;
-           let Om;
- 
-           function nm(mm) {
-             mm.target === mm.currentTarget && "--boxOffset" === mm.propertyName && Ym(mm.currentTarget)
-           }
- 
-           function gm(mm) {
-             "function" === typeof matchMedia && (Om ??= matchMedia("(hover: hover) and (pointer: fine)"), Om.matches) && (mm.setAttribute("data-boxpress", ""), mm.addEventListener("transitionend", nm), mm.addEventListener("transitioncancel", nm), Ym(mm))
- ... (43 more removed lines; see GitHub link above)
+           }), (0, QU.jsxs)("div", {
+             className: "NotificationToastText",
+             children: [(0, QU.jsx)("div", {
+               className: "NotificationToastName",
+               children: aU.name
+             }), (0, QU.jsx)("div", {
+               className: "NotificationToastStatus",
+               children: dU("worldOwnerOffer:status")
+             })]
+           }), (0, QU.jsx)(jU.c, {
+             action: {
+               label: dU("socialBar:addFriend"),
+               answersToY: !0,
+               onClick: () => {
+                 (0, OU.reportAnalyticsClick)({
+                   id: "social.world_owner_offer",
+ ... (3 more added lines; see GitHub link above)
```

#### 1281. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31392-L31401` → after: `L142464-L142522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142464-L142522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142464-L142522) · [Before (L31392-L31401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31392-L31401)

```diff
-             onPointerUp: function(mm) {
-               if (nm.get(mm.currentTarget) !== mm.pointerId) return;
-               nm.delete(mm.currentTarget);
-               const xm = mm.currentTarget,
-                 Qm = mm.nativeEvent;
-               Xm.set(xm, setTimeout((() => {
-                 Ym(xm)
-               }), 300)), queueMicrotask((() => {
-                 Om.has(Qm) && (clearTimeout(Xm.get(xm)), Ym(xm))
-               }))
+             showKeys: cU,
+             hide: () => {
+               (0, OU.reportAnalyticsClick)({
+                 id: "social.world_owner_offer",
+                 value: "close"
+               }), XU()
+             }
+           })]
+         })
+       }
+       var bp = aU(2010),
+         Cp = aU(3142),
+         rp = aU(5516),
+         Tp = aU(4117);
+ 
+       function fp(UU) {
+ ... (43 more added lines; see GitHub link above)
```

#### 1282. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31403-L31405` → after: `L142524-L142576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142524-L142576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142524-L142576) · [Before (L31403-L31405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31403-L31405)

```diff
-             onPointerCancel: Km,
-             onPointerLeave: function(mm) {
-               0 !== mm.buttons && Km(mm)
+             showKeys: aU,
+             hide: () => {
+               (0, Tp.e)(pU), cU()
+             }
+           })]
+         })
+       }
+ 
+       function Wp(UU) {
+         let {
+           prompt: pU
+         } = UU;
+         switch (pU) {
+           case "signIn":
+             return (0, QU.jsx)(mU.d, {
+               name: "user"
+ ... (37 more added lines; see GitHub link above)
```

#### 1283. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31407-L31433` → after: `L142578-L142678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142578-L142678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142578-L142678) · [Before (L31407-L31433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31407-L31433)

```diff
-             onClickCapture: cm,
-             onContextMenu: cm
-           };
- 
-           function em(mm) {
-             Om.add(mm.nativeEvent)
-           }
- 
-           function Fm(mm, xm) {
-             clearTimeout(Xm.get(mm)), xm ? (mm.setAttribute("data-pressing", ""), mm.classList.contains("BoxInteractive") && (0, am.d)(mm)) : Ym(mm)
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             e: () => Ym,
-             h: () => gm,
-             j: () => em,
- ... (11 more removed lines; see GitHub link above)
+             showKeys: EU,
+             hide: cU
+           })]
+         })
+       }
+       var Rp = aU(4987),
+         Fp = aU(5838),
+         Pp = aU(4945);
+ 
+       function Ip(UU) {
+         let {
+           product: pU,
+           showKeys: aU,
+           hide: EU
+         } = UU;
+         const {
+ ... (85 more added lines; see GitHub link above)
```

#### 1284. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31435-L31445` → after: `L142680-L142715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142680-L142715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142680-L142715) · [Before (L31435-L31445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31435-L31445)

```diff
-             Om = new Map;
-           let nm = 0;
-           const gm = () => Om.values(),
-             Ym = () => nm;
-           let cm = 0;
-           const Km = new Set,
-             ym = mm => (Km.add(mm), () => {
-               Km.delete(mm)
-             }),
-             em = mm => {
-               for (const xm of Km) xm(mm)
+             showKeys: XU,
+             hide: dU
+           })]
+         })
+       }
+       var Gp = aU(7421);
+ 
+       function Sp(UU) {
+         let {
+           ask: pU,
+           showKeys: aU,
+           hide: EU
+         } = UU;
+         const {
+           t: cU
+         } = (0, WU.J)();
+ ... (20 more added lines; see GitHub link above)
```

#### 1285. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31447-L31455` → after: `L142717-L142788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142717-L142788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142717-L142788) · [Before (L31447-L31455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31447-L31455)

```diff
-             Fm = mm => {
-               cm++;
-               const xm = {
-                 ...mm,
-                 order: cm,
-                 shown: !1
-               };
-               return Om.set(mm.id, xm), nm++, () => {
-                 Om.get(mm.id) === xm && (Om.delete(mm.id), nm++, em(mm))
+             showKeys: aU,
+             hide: () => {
+               pU.report({
+                 kind: "closed",
+                 step: "toast"
+               }), EU()
+             }
+           })]
+         })
+       }
+       var ip = aU(799),
+         jp = aU(419),
+         ep = aU(4122),
+         Qp = aU(7446);
+ 
+       function tp(UU) {
+ ... (56 more added lines; see GitHub link above)
```

#### 1286. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31457-L31487` → after: `L142790-L142895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142790-L142895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142790-L142895) · [Before (L31457-L31487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31457-L31487)

```diff
-             };
-           let bm = 0;
-           const Vm = function(mm, xm, Qm) {
-             let Xm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-               Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               nm = arguments.length > 5 ? arguments[5] : void 0;
-             const gm = (0, am.useRef)();
-             gm.current || (bm++, gm.current = `${mm}-${bm}`);
-             const Ym = (0, am.useRef)(Qm);
-             Ym.current = Qm;
-             const cm = null !== Qm,
-               Km = (0, am.useRef)(Om);
-             Km.current = Om;
-             const ym = "function" === typeof Om,
-               em = ym ? null : Om;
-             (0, am.useEffect)((() => {
- ... (15 more removed lines; see GitHub link above)
+             } : null,
+             showKeys: EU,
+             hide: () => {
+               (0, OU.reportAnalyticsClick)({
+                 id: "super_rank_ends.close",
+                 value: hU
+               }), cU()
+             }
+           })]
+         })
+       }
+       var Jp = aU(2279),
+         yp = aU(7449),
+         kp = aU(3065),
+         op = aU(4833),
+         gp = aU(1199),
+ ... (90 more added lines; see GitHub link above)
```

#### 1287. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31489-L31507` → after: `L142897-L142913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142897-L142913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142897-L142913) · [Before (L31489-L31507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31489-L31507)

```diff
-             }), [Xm, mm, xm, cm, ym, em, nm])
-           }
-         }, , , , , (mm, xm, Qm) => {
-           function am(mm) {
-             const xm = window.visualViewport;
-             let Qm = Number.NaN,
-               am = Number.NaN;
-             const Xm = () => {
-               xm.offsetTop === Qm && xm.height === am || (Qm = xm.offsetTop, am = xm.height, mm({
-                 top: Qm,
-                 height: am
-               }))
-             };
-             return Xm(), xm.addEventListener("resize", Xm), xm.addEventListener("scroll", Xm), () => {
-               xm.removeEventListener("resize", Xm), xm.removeEventListener("scroll", Xm)
-             }
- ... (3 more removed lines; see GitHub link above)
+             }), (0, QU.jsx)("div", {
+               className: "NotificationToastText",
+               children: cU(Xa[XU], {
+                 player: pU.fromPlayerName,
+                 game: null !== HU && void 0 !== HU ? HU : ""
+               })
+             }), (0, QU.jsx)("div", {
+               className: "NotificationToastButtons",
+               children: (0, QU.jsx)(tU, {
+                 invite: pU,
+                 showKeys: aU,
+                 surface: "top_bar"
+               })
+             }), (0, QU.jsx)("div", {
+               className: "PlayRequestTopBarTimeLeft",
+               style: AU
+ ... (1 more added lines; see GitHub link above)
```

#### 1288. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31509-L31511` → after: `L142915-L142963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142915-L142963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142915-L142963) · [Before (L31509-L31511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31509-L31511)

```diff
-         }, , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => am
+         })
+       }
+       var sa = aU(7468),
+         ha = aU(7475);
+ 
+       function Da(UU) {
+         const {
+           isAppCovered: pU,
+           isAppSkipped: aU
+         } = (0, ZU.o)(["isAppCovered", "isAppSkipped"]), cU = pU && (!UU || aU);
+         (0, EU.useEffect)((() => {
+           const UU = () => {
+             FU.k.setPageVisible(!document.hidden && !cU)
+           };
+           return UU(), document.addEventListener("visibilitychange", UU), () => {
+             document.removeEventListener("visibilitychange", UU)
+ ... (33 more added lines; see GitHub link above)
```

#### 1289. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31513-L31519` → after: `L142965-L142980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142965-L142980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142965-L142980) · [Before (L31513-L31519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31513-L31519)

```diff
-           const am = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             c: () => gm,
-             e: () => Ym,
-             f: () => Om,
-             g: () => nm
+         (0, EU.useEffect)((() => (FU.k.setHeldForMenu(iU), () => {
+           FU.k.setHeldForMenu(!1)
+         })), [iU]);
+         const eU = (0, gp.m)(((UU, pU) => pU < 500)),
+           tU = (0, ha.i)(),
+           JU = null !== tU && (0, IU.t)({
+             placement: pU,
+             isUiHiddenByPostMatch: vU,
+             postMatchScreenEnabled: CU,
+             isReplayViewerShown: KU
+           }),
+           yU = JU && !GU,
+           kU = (0, IU.n)({
+             isInPostMatchSlot: yU,
+             isTouchScreen: HU,
+             isShortScreen: eU
```

#### 1290. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31533-L31540` → after: `L142983-L143036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R142983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L142983-L143036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L142983-L143036) · [Before (L31533-L31540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31533-L31540)

```diff
-           function Ym(mm) {
-             return 229 === mm.keyCode && am.g
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             b: () => nm,
-             e: () => Om,
-             g: () => Xm
+         function oU(UU) {
+           for (const pU of UU) qU.h.isUnread(pU) && "toast" === (0, lU.c)(pU, {
+             gameState: dU,
+             isMenuOpen: (0, BU.s)(),
+             isHomepagePopupPlace: MU
+           }) && FU.k.announceNotification(pU)
+         }(0, EU.useEffect)((() => {
+           FU.k.setShownLimit(kU)
+         }), [kU]), (0, EU.useEffect)((() => {
+           FU.k.forgetNotificationsExcept(new Set(aU.map((UU => UU.id)))), oU(aU.filter((UU => hU || !(0, TU.f)(UU.payload))))
+         }), [aU]), (0, EU.useEffect)((() => {
+           hU && MU && oU(aU.filter((UU => (0, TU.f)(UU.payload))))
+         }), [hU, MU]), (0, EU.useEffect)((() => {
+           FU.k.startTimers()
+         }), [nU]);
+         const gU = (0, uU.B)(sU) === fU.t.SOCIAL;
+ ... (38 more added lines; see GitHub link above)
```

#### 1291. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31542-L31549` → after: `L143038-L143486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R143038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L143038-L143486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L143038-L143486) · [Before (L31542-L31549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31542-L31549)

```diff
-           var am = Qm(1567);
-           let Xm = !0;
- 
-           function Om(mm, xm) {
-             Xm = !0, mm && xm(am.R).then((mm => {
-               Xm = !0 !== mm
-             }), (mm => {
-               console.error("ios_typing_waits_v1 read failed", mm)
+         (0, EU.useEffect)((() => (0, yp.e)(wU.e)), []), (0, va.h)("toasts", pp, "inGame" === pU);
+         const hp = (0, va.g)(),
+           Dp = dp && !hp ? da(mU) : null,
+           vp = UU => sp && (null === Hp || void 0 === Hp ? void 0 : Hp.key) === UU.key;
+         let Ap = "NotificationToasts-page";
+         yU ? Ap = null : dp && (Ap = wp.c);
+         const np = (0, QU.jsxs)("div", {
+           ref: pp,
+           className: rU()("NotificationToasts", Ap, {
+             NotificationToastsTouch: HU,
+             [wp.d]: Up && !OU,
+             NotificationToastsCornerClear: WU && "landingPage" === dU
+           }),
+           style: {
+             ...XU && {
+               opacity: 0,
+ ... (433 more added lines; see GitHub link above)
```

#### 1292. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31552-L31629` → after: `L143489-L143577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R143489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L143489-L143577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L143489-L143577) · [Before (L31552-L31629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31552-L31629)

```diff
- 
-           function nm(mm) {
-             return Xm && !0 === mm.isComposing
-           }
-         }, , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             Cb: () => um,
-             D: () => hm,
-             Db: () => om,
-             Fb: () => Zm,
-             G: () => Am,
-             I: () => Nm,
-             Ib: () => Km,
-             M: () => cm,
-             Mb: () => Vm,
-             O: () => gm,
- ... (62 more removed lines; see GitHub link above)
+         }), [XU, aU]), XU && vU() === aU
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => VU
+       });
+       var EU = aU(76),
+         cU = aU(1609),
+         XU = aU(3142),
+         dU = aU(1897),
+         HU = aU(7427),
+         sU = aU(2018),
+         hU = aU(1702),
+         DU = aU(3166),
+         vU = aU(1428),
+         AU = aU(467),
+ ... (73 more added lines; see GitHub link above)
```

#### 1293. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31631-L31650` → after: `L143579-L143580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R143579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L143579-L143580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L143579-L143580) · [Before (L31631-L31650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31631-L31650)

```diff
-           var am = Qm(54);
- 
-           function Xm() {
-             const mm = (0, am.useRef)(null),
-               xm = (0, am.useRef)(null);
-             return {
-               pressProps: {
-                 onPointerDownCapture: xm => {
-                   mm.current = xm.target
-                 },
-                 onPointerUpCapture: mm => {
-                   xm.current = mm.target
-                 }
-               },
-               pressedOnTarget: Qm => mm.current === Qm.target && xm.current === Qm.target
-             }
- ... (4 more removed lines; see GitHub link above)
+           for (const aU of dU) window.addEventListener(aU, cU, {
+             capture: !0
```

#### 1294. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31652-L31663` → after: `L143582-L143587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R143582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L143582-L143587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L143582-L143587) · [Before (L31652-L31663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31652-L31663)

```diff
-           var am = Qm(1349),
-             Xm = Qm.n(am),
-             Om = Qm(1375);
- 
-           function nm(mm) {
-             let {
-               className: xm,
-               ...Qm
-             } = mm;
-             return (0, Om.jsx)("div", {
-               className: Xm()("PopupHeader SmallTextBold", xm),
-               ...Qm
+           return () => {
+             for (const UU of XU) window.removeEventListener(UU, EU, {
+               capture: !0
+             });
+             for (const UU of dU) window.removeEventListener(UU, cU, {
+               capture: !0
```

#### 1295. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31666-L31804` → after: `L143590-L143598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R143590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L143590-L143598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L143590-L143598) · [Before (L31666-L31804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31666-L31804)

```diff
-         }, , , , , (mm, xm, Qm) => {
-           Qm.d(xm, {
-             B: () => em,
-             D: () => Km,
-             H: () => bm,
-             b: () => nm,
-             f: () => Om,
-             j: () => Dm,
-             m: () => Vm,
-             q: () => Fm,
-             u: () => ym,
-             x: () => um
-           });
-           var am = Qm(1586),
-             Xm = Qm(1588);
-           const Om = "InGameMenu",
- ... (123 more removed lines; see GitHub link above)
+         }), [hU, aU]);
+         const vU = UU => {
+           (0, XU.f)(aU, UU)
+         };
+         return "question" === hU ? (0, KU.jsx)(CU, {
+           onAnswer: UU => {
+             vU((() => {
+               dU(UU), DU("thanks")
+             }))
```

#### 1296. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31806-L31810` → after: `L143600-L143606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R143600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L143600-L143606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L143600-L143606) · [Before (L31806-L31810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31806-L31810)

```diff
- 
-           function nm(mm, xm) {
-             const Qm = xm ? xm.rect.width / xm.bufferSize.width : 1,
-               am = xm ? xm.rect.height / xm.bufferSize.height : 1;
-             mm.transformOrigin = "0 0", mm.transform = 1 !== Qm || 1 !== am ? `scale(${Qm}, ${am})` : ""
+         }) : (0, KU.jsx)(fU, {
+           suggestions: cU,
+           onSuggest: () => {
+             vU(HU)
+           },
+           onDone: () => {
+             vU(sU)
```

#### 1297. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31812-L31822` → after: `L143608-L143700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R143608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L143608-L143700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L143608-L143700) · [Before (L31812-L31822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31812-L31822)

```diff
-           let gm = null;
-           let Ym = {
-             pointerUnlockRequestsChanged: () => {},
-             untilPointerLockSettled: () => Promise.resolve(),
-             pointerLockDebugEntries: () => [],
-             setGameViewShown: () => {},
-             setGameView: () => {},
-             videoAdHold: (mm, xm) => {
-               gm = mm ? xm : null
-             },
-             gameRender: () => null
+         })
+       }
+ 
+       function CU(UU) {
+         let {
+           onAnswer: pU
+         } = UU;
+         const {
+           t: aU
+         } = (0, cU.J)();
+         return (0, KU.jsxs)("div", {
+           className: "NpsPopupInner",
+           children: [(0, KU.jsx)(hU.c, {
+             className: "NpsQuestionTitle",
+             dir: "auto",
+             "data-pad-focusable": !0,
+ ... (77 more added lines; see GitHub link above)
```

#### 1298. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31824-L31827` → after: `L143702-L144016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R143702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L143702-L144016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L143702-L144016) · [Before (L31824-L31827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31824-L31827)

```diff
- 
-           function cm(mm) {
-             Ym = mm, null !== gm && (mm.videoAdHold(!0, gm), gm = null)
-           }
+           return UU(), (0, cU.f)(UU)
+         }), []), UU
+       }
+     }, , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+         d: () => bU,
+         f: () => KU,
+         g: () => MU,
+         h: () => VU
+       });
+       var EU = aU(1690),
+         cU = aU(1566);
+       let XU = null,
+         dU = null,
+         HU = !1,
+         sU = null,
+ ... (299 more added lines; see GitHub link above)
```

#### 1299. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31830-L31836` → after: `L144019-L144024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R144019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L144019-L144024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L144019-L144024) · [Before (L31830-L31836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31830-L31836)

```diff
-             return Ym
-           }
-           const ym = new Xm.e;
-           let em = !1;
- 
-           function Fm(mm) {
-             return em && mm(), ym.add(mm)
+             var UU, pU;
+             const aU = rU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
+             AU = dU ? document.querySelector(fU) : null;
+             const cU = null === (UU = AU) || void 0 === UU ? void 0 : UU.closest(TU),
+               XU = null === (pU = AU) || void 0 === pU ? void 0 : pU.closest(`.${VU}`);
+             return sU = lU(EU, sU, AU && cU && XU ? [...aU, AU, cU, XU] : aU), aU
```

#### 1300. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31839-L31841` → after: `L144027-L144031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R144027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L144027-L144031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L144027-L144031) · [Before (L31839-L31841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31839-L31841)

```diff
-           function bm() {
-             em = !0, ym.forEach((mm => {
-               mm()
+           function MU(UU, pU, aU) {
+             DU((EU => EU.top === UU && EU.bottom === pU && EU.belowToasts === aU ? EU : {
+               top: UU,
+               bottom: pU,
+               belowToasts: aU
```

#### 1301. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31849` → after: `L144036-L144038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R144036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L144036-L144038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L144036-L144038) · [Before (L31849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31849)

```diff
-             am.k.LK("gamePlayable", mm)
+             var aU, EU;
+             const cU = null !== (aU = null === pU || void 0 === pU || null === (EU = pU.offsetParent) || void 0 === EU ? void 0 : EU.getBoundingClientRect().top) && void 0 !== aU ? aU : 0;
+             return Math.ceil(UU + hU / 2) - Math.round(cU)
```

#### 1302. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31854-L31855` → after: `L144041-L144044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R144041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L144041-L144044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L144041-L144044) · [Before (L31854-L31855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31854-L31855)

```diff
-           function Am() {
-             am.k.LK(Jm)
+           function bU(UU) {
+             if (!AU) return null;
+             const pU = AU.getBoundingClientRect();
+             return pU.height <= 0 ? null : RU(AU, UU) ? KU(pU.bottom) : null
```

#### 1303. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31859-L31867` → after: `L144048-L144315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R144048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L144048-L144315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L144048-L144315) · [Before (L31859-L31867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31859-L31867)

```diff
-             am.k.LK("gameJoined")
-           }
- 
-           function km(mm, xm, Qm) {
-             am.k.LK("wasmLoadStep", {
-               step: mm,
-               atMs: xm,
-               elementValue: Qm
-             })
+             var pU;
+             const EU = UU.getBoundingClientRect(),
+               cU = Math.ceil(EU.bottom),
+               XU = nU(),
+               dU = bU(EU),
+               HU = XU.filter((UU => {
+                 const pU = UU.getBoundingClientRect();
+                 return pU.width > 0 && pU.height > 0 && EU.left < pU.right + hU && EU.right > pU.left - hU
+               }));
+             if (0 === HU.length && !aU) return void MU(null, cU, dU);
+             const sU = XU.find((UU => UU.matches(CU)));
+             MU(KU(Math.max(null !== (pU = null === sU || void 0 === sU ? void 0 : sU.getBoundingClientRect().bottom) && void 0 !== pU ? pU : 0, ...HU.map((UU => UU.getBoundingClientRect().bottom)))), cU, dU)
+           }
+           vU.current = WU;
+           const FU = (0, HU.d)(qU, WU);
+           WU();
+ ... (252 more added lines; see GitHub link above)
```

#### 1304. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31870-L31874` → after: `L144320-L144402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R144320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L144320-L144402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L144320-L144402) · [Before (L31870-L31874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31870-L31874)

```diff
-           function om(mm, xm) {
-             am.k.LK("wasmLoadStep", {
-               step: mm,
-               atMs: xm,
-               laterJoin: !0
+       function vU(UU, pU) {
+         if (sU.gameBridge.latest("connectedGame").replay) return sU.gameBridge.send("holdReplayForShaderPackFailure", UU), void DU(UU, (() => {
+           sU.gameBridge.send("leaveGame", {
+             reloadPath: "/"
+           })
+         }));
+         const aU = sU.gameBridge.lookup("leaveGameReloadsPage", null) && HU.j.setItem(hU, UU);
+         sU.gameBridge.send("leaveGame", {
+           reloadPath: "/"
+         }), aU || (pU("/"), DU(UU))
+       }
+       async function AU() {
+         const UU = HU.j.getItem(hU);
+         null !== UU && (HU.j.removeItem(hU), await (0, cU.H)(XU.f.get().getCurrentLanguageCode(), UU), DU(UU))
+       }
+     }, , , (UU, pU, aU) => {
+ ... (67 more added lines; see GitHub link above)
```

#### 1305. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31876-L31884` → after: `L144404-L146115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R144404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L144404-L146115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L144404-L146115) · [Before (L31876-L31884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31876-L31884)

```diff
-           }
- 
-           function Sm(mm) {
-             am.k.LK("gameCodeLoaded", mm)
-           }
- 
-           function Tm(mm) {
-             am.k.LK("recorderLoad", mm)
-           }
+           })]
+         })
+       }
+ 
+       function DU(UU) {
+         return cU.NotificationProvider.showPromptPopup({
+           icon: "face-dizzy",
+           title: "texturePackLoad:failedTitle",
+           subtitle: (0, HU.jsx)(hU, {
+             failure: UU
+           }),
+           confirmText: "general:tryAgain",
+           cancelText: "general:back"
+         }).getResult().then((UU => !0 === UU))
+       }
+ 
+ ... (1696 more added lines; see GitHub link above)
```

#### 1306. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31887` → after: `L146118-L146143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R146118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L146118-L146143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L146118-L146143) · [Before (L31887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31887)

```diff
-             am.k.LK("replayOpen", mm)
+             var pU;
+             AU(this, dU), (pU = XU.call(this, UU)).handleChange = function(UU) {
+               var aU = pU.props,
+                 EU = aU.disabled,
+                 cU = aU.onChange;
+               EU || ("checked" in pU.props || pU.setState({
+                 checked: UU.target.checked
+               }), cU && cU({
+                 target: vU(vU({}, pU.props), {}, {
+                   checked: UU.target.checked
+                 }),
+                 stopPropagation: function() {
+                   UU.stopPropagation()
+                 },
+                 preventDefault: function() {
+                   UU.preventDefault()
+ ... (10 more added lines; see GitHub link above)
```

#### 1307. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31890-L31891` → after: `L146829-L147953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R146829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L146829-L147953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L146829-L147953) · [Before (L31890-L31891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31890-L31891)

```diff
-           function dm(mm) {
-             am.k.LK("midFramesFallBack", mm)
+       function DU() {
+         try {
+           var UU;
+           const pU = JSON.parse(null !== (UU = window.localStorage.getItem(sU)) && void 0 !== UU ? UU : "null");
+           if ("object" === typeof pU && null !== pU) {
+             const {
+               version: UU,
+               chunkCap: aU
+             } = pU;
+             if (UU === String(EU.b) && "number" === typeof aU && Number.isFinite(aU)) return aU
+           }
+         } catch {}
+         return null
+       }
+     }, , , , , , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (1109 more added lines; see GitHub link above)
```

#### 1308. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31893-L31895` → after: `L147955-L148033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R147955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L147955-L148033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L147955-L148033) · [Before (L31893-L31895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31893-L31895)

```diff
- 
-           function sm(mm) {
-             am.k.LK("gpuMemorySample", mm)
+           return dU > -MU[2] && EU.push((cU | dU << XU) & MU[11]), bU(EU)
+         }
+         if (UU[MU[12]] = MU[4], UU[MU[1]] === function(...UU) {
+             return UU[MU[12]] = MU[2], typeof XU[UU[MU[1]]] === MU[17] ? XU[UU[MU[1]]] = pU(dU[UU[MU[1]]]) : XU[UU[MU[1]]]
+           }(MU[41]) + MU[66]) return UU[MU[2]] + UU[MU[19]]
+       }
+ 
+       function rU() {}
+       lU(XU = {}, dU = ['fXzO(S,8>pz?B$(ACcBEjX|hE`d;=,3LlXe.l4Z?cD"kx=E', ":s;3LqE^cV*}5~DgvQj$EQR!VYz4_q2ZfOVD$oj#", "^o19o4Ae{UuY4e2g(Ra3D.UTGQ7RfqY>Io1A>?Z!Y}Lul$1dQFQ}<", "Yzo3Z=t8yDvEe{=lOQo3!z{1+hkuvG9=}m<.~", '"g1E}g<!_h9fm;Pl*g+M|GPhna`3KAT8%:KEsSZ?whK1DXltG;WP?byC{s', ' … [truncated]
+         lU(UU[MU[12]] = MU[1], UU[MU[15]] = [function() {
+           return globalThis
+         }, function() {
+           return global
+         }, function() {
+           return window
+         }, function() {
+ ... (63 more added lines; see GitHub link above)
```

#### 1309. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31898-L31899` → after: `L148036-L148037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148036-L148037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148036-L148037) · [Before (L31898-L31899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31898-L31899)

```diff
-           function Gm(mm) {
-             am.k.LK("desktopFloor", mm)
+           function xU(...UU) {
+             return UU[MU[12]] = MU[2], typeof XU[UU[MU[1]]] === MU[17] ? XU[UU[MU[1]]] = ZU(dU[UU[MU[1]]]) : XU[UU[MU[1]]]
```

#### 1310. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31901-L31903` → after: `L148039-L148054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148039-L148054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148039-L148054) · [Before (L31901-L31903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31901-L31903)

```diff
- 
-           function fm(mm) {
-             am.k.LK("underwaterTwinsPath", mm)
+           localStorage[xU(145) + "m"](IU) !== MU[52] && (qU = MU[20])
+         }
+       } catch {}
+       lU(setTimeout((() => {
+         for (const UU of fU) {
+           function pU(...UU) {
+             for (lU(UU[MU[12]] = MU[2], UU[-MU[54]] = 'iAtQpWOaoTqMdkcBmFZXPS+7jsJUl?rfbC^x6y!gNH@%e;zEDI5V{[L:0nKh$GvY9}/u8~132*]#_4)",w&.`=|>(<R', UU[MU[40]] = "" + (UU[MU[1]] || ""), UU[MU[2]] = UU[MU[40]].length, UU[-MU[53]] = [], UU[MU[8]] = MU[1], UU[MU[55]] = MU[1], UU[MU[ … [truncated]
+               if (UU[MU[42]] = UU[-MU[54]].indexOf(UU[MU[40]][UU[MU[3]]]), UU[MU[42]] !== -MU[2])
+                 if (UU[MU[49]] < MU[1]) UU[MU[49]] = UU[MU[42]];
+                 else {
+                   lU(UU[MU[49]] += UU[MU[42]] * MU[28], UU[MU[8]] |= UU[MU[49]] << UU[MU[55]], UU[MU[55]] += (UU[MU[49]] & MU[29]) > MU[30] ? MU[31] : MU[32]);
+                   do {
+                     lU(UU[-MU[53]].push(UU[MU[8]] & MU[11]), UU[MU[8]] >>= MU[3], UU[MU[55]] -= MU[3])
+                   } while (UU[MU[55]] > MU[7]);
+                   UU[MU[49]] = -MU[2]
+                 } return UU[MU[49]] > -MU[2] && UU[-MU[53]].push((UU[MU[8]] | UU[MU[49]] << UU[MU[55]]) & MU[11]), bU(UU[-MU[53]])
```

#### 1311. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31906-L31907` → after: `L148057-L148058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148057-L148058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148057-L148058) · [Before (L31906-L31907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31906-L31907)

```diff
-           function hm(mm) {
-             am.k.LK("sampledMilestone", mm)
+           function aU(...UU) {
+             return UU[MU[12]] = MU[2], typeof XU[UU[MU[1]]] === MU[17] ? XU[UU[MU[1]]] = pU(dU[UU[MU[1]]]) : XU[UU[MU[1]]]
```

#### 1312. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31910-L31912` → after: `L148061-L148077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148061-L148077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148061-L148077) · [Before (L31910-L31912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31910-L31912)

```diff
-           function Um(mm) {
-             am.k.LK("viewWait", mm)
-           }
+           function EU(...UU) {
+             lU(UU[MU[12]] = MU[1], UU[MU[58]] = function(...pU) {
+               return lU(pU[MU[12]] = MU[4], pU[MU[4]] = {}), pU[MU[19]].length !== pU[MU[1]].length + pU[MU[2]].length ? MU[57] : UU[-MU[56]](pU[MU[1]], pU[MU[2]], pU[MU[19]], MU[1], MU[1], MU[1], pU[MU[4]])
+             }, UU[-MU[56]] = function(...pU) {
+               return lU(pU[MU[12]] = MU[7], pU[MU[7]] = MU[57]), pU[MU[8]] >= pU[MU[19]].length ? MU[102] : pU[MU[9]]["" + pU[MU[4]] + pU[MU[45]] + pU[MU[8]]] !== MU[18] ? pU[MU[9]]["" + pU[MU[4]] + pU[MU[45]] + pU[MU[8]]] : (pU[MU[19]][pU[MU[8]]] === pU[MU[1]][pU[MU[4]]] && pU[M … [truncated]
+             }, console.log(UU[MU[58]]))
+           }
+           aU(146) + MU[97] in rU && EU(), document[aU(147) + aU(MU[80]) + "Id"](UU) && (qU = MU[50])
+         }
+       }), 2e3), setInterval((() => {
+         for (const UU of WU)
+           if (window[UU]) {
+             function pU(...UU) {
+               lU(UU[MU[12]] = MU[1], UU[MU[92]] = function(...UU) {
+                 function pU(...UU) {
+                   return UU[MU[12]] = MU[19], sU(cU(DU(UU[MU[1]]), DU(UU[MU[2]])))
+ ... (1 more added lines; see GitHub link above)
```

#### 1313. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31914-L31916` → after: `L148079-L148081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148079-L148081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148079-L148081) · [Before (L31914-L31916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31914-L31916)

```diff
-           function Nm(mm) {
-             am.k.LK("laterJoinWait", mm)
-           }
+                 function aU(UU, pU, aU) {
+                   return hU(cU(DU(UU), DU(pU)), aU)
+                 }
```

#### 1314. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31918-L31920` → after: `L148083-L148085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148083-L148085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148083-L148085) · [Before (L31918-L31920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31918-L31920)

```diff
-           function wm(mm) {
-             am.k.LK("viewHeld", mm)
-           }
+                 function EU(...UU) {
+                   return UU[MU[12]] = MU[2], AU(RU(vU(UU[MU[1]]), UU[MU[1]].length * MU[3]))
+                 }
```

#### 1315. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31922-L31924` → after: `L148087-L148107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148087-L148107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148087-L148107) · [Before (L31922-L31924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31922-L31924)

```diff
-           function Im(mm) {
-             am.k.LK("joinWarm", mm)
-           }
+                 function cU(...UU) {
+                   function pU(...UU) {
+                     for (lU(UU[MU[12]] = MU[2], UU[MU[2]] = '8AjNhGUmiDP7R]%|0?_Z3Sdn},4.#9H6~ct@&/[<F{$:qO"!l;ubgLBXErV^vzY5e=2*s>Qwy)TJo1fMk`WKapIxC(+', UU[MU[60]] = "" + (UU[MU[1]] || ""), UU[MU[14]] = UU[MU[60]].length, UU[MU[45]] = [], UU[MU[8]] = MU[1], UU[MU[51]] = MU[1],  … [truncated]
+                       if (UU[-MU[63]] = UU[MU[2]].indexOf(UU[MU[60]][UU[MU[62]]]), UU[-MU[63]] !== -MU[2])
+                         if (UU[MU[61]] < MU[1]) UU[MU[61]] = UU[-MU[63]];
+                         else {
+                           lU(UU[MU[61]] += UU[-MU[63]] * MU[28], UU[MU[8]] |= UU[MU[61]] << UU[MU[51]], UU[MU[51]] += (UU[MU[61]] & MU[29]) > MU[30] ? MU[31] : MU[32]);
+                           do {
+                             lU(UU[MU[45]].push(UU[MU[8]] & MU[11]), UU[MU[8]] >>= MU[3], UU[MU[51]] -= MU[3])
+                           } while (UU[MU[51]] > MU[7]);
+                           UU[MU[61]] = -MU[2]
+                         } return UU[MU[61]] > -MU[2] && UU[MU[45]].push((UU[MU[8]] | UU[MU[61]] << UU[MU[51]]) & MU[11]), bU(UU[MU[45]])
+                   }
+                   UU[MU[12]] = MU[19], UU[MU[41]] = vU(UU[MU[1]]), UU[MU[41]].length > MU[64] && (UU[MU[41]] = RU(UU[MU[41]], UU[MU[1]].length * MU[3]));
+                   var aU = Array(MU[64]),
+                     EU = Array(MU[64]);
+ ... (5 more added lines; see GitHub link above)
```

#### 1316. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31926-L31960` → after: `L148109-L148121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148109-L148121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148109-L148121) · [Before (L31926-L31960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31926-L31960)

```diff
-           function Em() {
-             am.k.LK("joinAdHoldEnded")
-           }
-           let Bm = {
-             watchFrameStarts: () => () => {},
-             watchFrames: () => () => {},
-             watchTicks: () => () => {},
-             frameWorkMs: () => 0
-           };
-           class pm {
-             constructor(mm, xm) {
-               this.watch = xm, this.listeners = new Xm.e, this.stop = null, this.label = void 0, this.fire = mm => {
-                 this.listeners.callEach(mm, this.label)
-               }, this.label = `a shell ${mm} listener`
-             }
-             listen(mm) {
- ... (19 more removed lines; see GitHub link above)
+                 function HU(...pU) {
+                   function EU(...UU) {
+                     for (lU(UU[MU[12]] = MU[2], UU[MU[15]] = '5HNfQBTXAsVFI8j6k>hUP&Jiw*a/nDd,!xgR%~2W3r[Zq)G.z=1b#YlO9<v(L`+m]:}e$Myou0tE{SC@Kc?^"47_p;|', UU[MU[40]] = "" + (UU[MU[1]] || ""), UU[MU[4]] = UU[MU[40]].length, UU[MU[69]] = [], UU[MU[68]] = MU[1], UU[MU[51]] = MU[1], … [truncated]
+                       if (UU[MU[6]] = UU[MU[15]].indexOf(UU[MU[40]][UU[MU[3]]]), UU[MU[6]] !== -MU[2])
+                         if (UU[MU[55]] < MU[1]) UU[MU[55]] = UU[MU[6]];
+                         else {
+                           lU(UU[MU[55]] += UU[MU[6]] * MU[28], UU[MU[68]] |= UU[MU[55]] << UU[MU[51]], UU[MU[51]] += (UU[MU[55]] & MU[29]) > MU[30] ? MU[31] : MU[32]);
+                           do {
+                             lU(UU[MU[69]].push(UU[MU[68]] & MU[11]), UU[MU[68]] >>= MU[3], UU[MU[51]] -= MU[3])
+                           } while (UU[MU[51]] > MU[7]);
+                           UU[MU[55]] = -MU[2]
+                         } return UU[MU[55]] > -MU[2] && UU[MU[69]].push((UU[MU[68]] | UU[MU[55]] << UU[MU[51]]) & MU[11]), bU(UU[MU[69]])
+                   }
```

#### 1317. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31962-L31966` → after: `L148123-L148134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148123-L148134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148123-L148134) · [Before (L31962-L31966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31962-L31966)

```diff
-           function jm(mm) {
-             for (const xm of Wm) xm.halt();
-             Bm = mm;
-             for (const xm of Wm) xm.start()
-           }
+                   function cU(...UU) {
+                     return UU[MU[12]] = MU[2], typeof XU[UU[MU[1]]] === MU[17] ? XU[UU[MU[1]]] = EU(dU[UU[MU[1]]]) : XU[UU[MU[1]]]
+                   }
+                   pU[MU[12]] = MU[2];
+                   try {
+                     UU[MU[61]]
+                   } catch (aU) {
+                     UU[MU[61]] = MU[1]
+                   }
+                   for (lU(pU[MU[45]] = UU[MU[61]] ? cU(MU[70]) + cU(160) + cU(161) : cU(MU[70]) + cU(162) + cU(163), pU[-MU[71]] = "", pU[MU[4]] = MU[18]), pU[MU[20]] = MU[1]; pU[MU[20]] < pU[MU[1]].length; pU[MU[20]]++) lU(pU[MU[4]] = pU[MU[1]].charCodeAt(pU[MU[20]]), pU[-MU[71] … [truncated]
+                   return pU[-MU[71]]
+                 }
```

#### 1318. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31968-L31970` → after: `L148136-L148148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148136-L148148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148136-L148148) · [Before (L31968-L31970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31968-L31970)

```diff
-           function qm(mm) {
-             return lm.listen(mm)
-           }
+                 function sU(...pU) {
+                   function EU(...UU) {
+                     for (lU(UU[MU[12]] = MU[2], UU[MU[15]] = '3TEXDPqLi+s/UbS.67KRC#Qou)2nZ8,|0YWBfdv"e;HN&p^tlwkz_OG:y=}j`][M{FIh?~a5!mr%@J$c>19<(Vxg4*A', UU[MU[40]] = "" + (UU[MU[1]] || ""), UU[MU[72]] = UU[MU[40]].length, UU[MU[20]] = [], UU[-MU[73]] = MU[1], UU[MU[51]] = MU[1 … [truncated]
+                       if (UU[MU[42]] = UU[MU[15]].indexOf(UU[MU[40]][UU[MU[3]]]), UU[MU[42]] !== -MU[2])
+                         if (UU[MU[49]] < MU[1]) UU[MU[49]] = UU[MU[42]];
+                         else {
+                           lU(UU[MU[49]] += UU[MU[42]] * MU[28], UU[-MU[73]] |= UU[MU[49]] << UU[MU[51]], UU[MU[51]] += (UU[MU[49]] & MU[29]) > MU[30] ? MU[31] : MU[32]);
+                           do {
+                             lU(UU[MU[20]].push(UU[-MU[73]] & MU[11]), UU[-MU[73]] >>= MU[3], UU[MU[51]] -= MU[3])
+                           } while (UU[MU[51]] > MU[7]);
+                           UU[MU[49]] = -MU[2]
+                         } return UU[MU[49]] > -MU[2] && UU[MU[20]].push((UU[-MU[73]] | UU[MU[49]] << UU[MU[51]]) & MU[11]), bU(UU[MU[20]])
+                   }
```

#### 1319. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31972-L31974` → after: `L148150-L148162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148150-L148162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148150-L148162) · [Before (L31972-L31974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31972-L31974)

```diff
-           function zm(mm) {
-             return Mm.listen(mm)
-           }
+                   function cU(UU) {
+                     return typeof XU[UU] === MU[17] ? XU[UU] = EU(dU[UU]) : XU[UU]
+                   }
+                   pU[MU[12]] = MU[2];
+                   try {
+                     UU[MU[74]]
+                   } catch (aU) {
+                     UU[MU[74]] = ""
+                   }
+                   for (lU(pU[MU[15]] = cU(164) + cU(MU[76]) + cU(166) + "/", pU[-MU[75]] = "", pU[MU[76]] = pU[MU[1]].length), pU[MU[45]] = MU[1]; pU[MU[45]] < pU[MU[76]]; pU[MU[45]] += MU[4])
+                     for (pU[MU[77]] = pU[MU[1]].charCodeAt(pU[MU[45]]) << MU[64] | (pU[MU[45]] + MU[2] < pU[MU[76]] ? pU[MU[1]].charCodeAt(pU[MU[45]] + MU[2]) << MU[3] : MU[1]) | (pU[MU[45]] + MU[19] < pU[MU[76]] ? pU[MU[1]].charCodeAt(pU[MU[45]] + MU[19]) : MU[1]), pU[-MU[78]] = … [truncated]
+                   return pU[-MU[75]]
+                 }
```

#### 1320. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31976-L31978` → after: `L148164-L148174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148164-L148174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148164-L148174) · [Before (L31976-L31978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31976-L31978)

```diff
-           function Lm(mm) {
-             return im.listen(mm)
-           }
+                 function hU(...UU) {
+                   var pU, aU, EU, cU;
+                   for (lU(UU[MU[12]] = MU[19], UU[MU[19]] = UU[MU[2]].length, UU[MU[4]] = Array()), UU[MU[14]] = Array(Math.ceil(UU[MU[1]].length / MU[19])), pU = MU[1]; pU < UU[MU[14]].length; pU++) UU[MU[14]][pU] = UU[MU[1]].charCodeAt(pU * MU[19]) << MU[3] | UU[MU[1]].charCode … [truncated]
+                   for (; UU[MU[14]].length > MU[1];) {
+                     for (lU(cU = Array(), EU = MU[1]), pU = MU[1]; pU < UU[MU[14]].length; pU++) lU(EU = (EU << MU[64]) + UU[MU[14]][pU], aU = Math.floor(EU / UU[MU[19]]), EU -= aU * UU[MU[19]]), (cU.length > MU[1] || aU > MU[1]) && (cU[cU.length] = aU);
+                     lU(UU[MU[4]][UU[MU[4]].length] = EU, UU[MU[14]] = cU)
+                   }
+                   for (UU[MU[20]] = "", pU = UU[MU[4]].length - MU[2]; pU >= MU[1]; pU--) UU[MU[20]] += UU[MU[2]].charAt(UU[MU[4]][pU]);
+                   for (UU[MU[79]] = Math.ceil(UU[MU[1]].length * MU[3] / (Math.log(UU[MU[2]].length) / Math.log(MU[19]))), pU = UU[MU[20]].length; pU < UU[MU[79]]; pU++) UU[MU[20]] = UU[MU[2]][MU[1]] + UU[MU[20]];
+                   return UU[MU[20]]
+                 }
```

#### 1321. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L31980-L32024` → after: `L148176-L148180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148176-L148180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148176-L148180) · [Before (L31980-L32024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L31980-L32024)

```diff
-           function Cm() {
-             return Bm.frameWorkMs()
-           }
-         }, , , , , , , (mm, xm, Qm) => {
-           Qm.r(xm), Qm.d(xm, {
-             annotateLoggedErrors: () => cx,
-             filterFaroItem: () => nx,
-             getPageType: () => Qx,
-             isPageLoadSampled: () => lm,
-             zD: () => ux,
-             logClientErrorFromEveryPage: () => Px,
-             logClientLineFromEveryPage: () => tx,
-             logClientMeasurement: () => Dx,
-             logDiagItem: () => bx,
-             preloadFaro: () => Jx,
-             setDiagFaroAttributes: () => yx,
- ... (29 more removed lines; see GitHub link above)
+                 function DU(...UU) {
+                   var pU, aU;
+                   for (lU(UU[MU[12]] = MU[2], UU[MU[15]] = "", UU[-MU[80]] = -MU[2]); ++UU[-MU[80]] < UU[MU[1]].length;) lU(pU = UU[MU[1]].charCodeAt(UU[-MU[80]]), aU = UU[-MU[80]] + MU[2] < UU[MU[1]].length ? UU[MU[1]].charCodeAt(UU[-MU[80]] + MU[2]) : MU[1]), 55296 <= pU && pU  … [truncated]
+                   return UU[MU[15]]
+                 }
```

#### 1322. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32026-L32038` → after: `L148182-L148186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148182-L148186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148182-L148186) · [Before (L32026-L32038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32026-L32038)

```diff
-           function dm(mm, xm) {
-             var Qm;
-             if ("" === mm) return "inline";
-             let am;
-             try {
-               am = new URL(mm)
-             } catch {
-               return "unknown"
-             }
-             if ("blob:" === am.protocol || "data:" === am.protocol) return am.protocol.slice(0, -1);
-             const Xm = null !== (Qm = am.pathname.split("/").pop()) && void 0 !== Qm ? Qm : "";
-             return (am.host === xm || bm.c.test(am.hostname) ? Xm : `${am.host}/${Xm}`).slice(0, tm)
-           }
+                 function vU(...UU) {
+                   for (lU(UU[MU[12]] = MU[2], UU[MU[2]] = Array(UU[MU[1]].length >> MU[19])), UU[MU[40]] = MU[1]; UU[MU[40]] < UU[MU[2]].length; UU[MU[40]]++) UU[MU[2]][UU[MU[40]]] = MU[1];
+                   for (UU[MU[40]] = MU[1]; UU[MU[40]] < UU[MU[1]].length * MU[3]; UU[MU[40]] += MU[3]) UU[MU[2]][UU[MU[40]] >> MU[8]] |= (UU[MU[1]].charCodeAt(UU[MU[40]] / MU[3]) & MU[11]) << MU[44] - UU[MU[40]] % MU[85];
+                   return UU[MU[2]]
+                 }
```

#### 1323. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32040-L32075` → after: `L148188-L148191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148188-L148191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148188-L148191) · [Before (L32040-L32075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32040-L32075)

```diff
-           function sm() {
-             try {
-               Sm = window.innerWidth > window.innerHeight ? "landscape" : "portrait", window.matchMedia("(orientation: landscape)").addEventListener("change", (mm => {
-                 Tm.length < rm && Tm.push({
-                   atMs: performance.now(),
-                   to: mm.matches ? "landscape" : "portrait"
-                 })
-               }))
-             } catch {}
-             try {
-               const mm = location.host,
-                 xm = (0, Dm.d)("long-animation-frame", (Qm => {
-                   if (Jm.length >= um) return void(null === xm || void 0 === xm || xm.disconnect());
-                   const am = Qm;
-                   Jm.push({
-                     startTime: am.startTime,
- ... (20 more removed lines; see GitHub link above)
+                 function AU(...UU) {
+                   for (lU(UU[MU[12]] = MU[2], UU[-MU[82]] = ""), UU[MU[19]] = MU[1]; UU[MU[19]] < UU[MU[1]].length * MU[85]; UU[MU[19]] += MU[3]) UU[-MU[82]] += String.fromCharCode(UU[MU[1]][UU[MU[19]] >> MU[8]] >>> MU[44] - UU[MU[19]] % MU[85] & MU[11]);
+                   return UU[-MU[82]]
+                 }
```

#### 1324. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32077-L32080` → after: `L148193-L148195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148193-L148195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148193-L148195) · [Before (L32077-L32080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32077-L32080)

```diff
-           function Gm(mm) {
-             return null === mm || void 0 === mm ? "none" : String(mm)
-           }
-           const fm = ["party", "prefetch", "popup"];
+                 function nU(...UU) {
+                   return UU[MU[12]] = MU[19], UU[MU[1]] >>> UU[MU[2]] | UU[MU[1]] << MU[85] - UU[MU[2]]
+                 }
```

#### 1325. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32082-L32129` → after: `L148197-L148199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148197-L148199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148197-L148199) · [Before (L32082-L32129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32082-L32129)

```diff
-           function hm(mm, xm) {
-             if ("back-forward-cache" === xm.navigation_type) return {};
-             try {
-               const xm = mm + (0, Fm.c)(),
-                 Qm = (0, em.h)(),
-                 am = {
-                   lcp_strip_shown_ms: Gm(Qm.stripArtShownAtMs)
-                 };
-               km && (am.lcp_strip_render_ms = Gm(om));
-               for (const mm of fm) am[`lcp_${mm}_ms`] = Gm(Qm.workStartedAtMs[mm]);
-               if (null !== Sm && (am.lcp_orientation_start = Sm, am.lcp_orientation = function(mm, xm, Qm) {
-                   let am = mm;
-                   for (const Xm of xm) Xm.atMs <= Qm && (am = Xm.to);
-                   return am
-                 }(Sm, Tm, xm)), Zm) {
-                 let mm = 0,
- ... (32 more removed lines; see GitHub link above)
+                 function KU(...UU) {
+                   return UU[MU[12]] = MU[19], UU[MU[1]] >>> UU[MU[2]]
+                 }
```

#### 1326. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32131-L32133` → after: `L148201-L148203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148201-L148203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148201-L148203) · [Before (L32131-L32133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32131-L32133)

```diff
-           function pm() {
-             return !(0, am.i)()
-           }
+                 function VU(...UU) {
+                   return UU[MU[12]] = MU[4], UU[MU[1]] & UU[MU[2]] ^ ~UU[MU[1]] & UU[MU[19]]
+                 }
```

#### 1327. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32135-L32145` → after: `L148205-L148207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148205-L148207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148205-L148207) · [Before (L32135-L32145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32135-L32145)

```diff
-           function lm() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
-             return pm() && ((0, am.e)() || mm() < Nm)
-           }
-           const Mm = lm() || pm() && (0, nm.g)(),
-             im = null === nm.h ? 10 : 50,
-             Wm = new Set;
-           let jm, qm, zm = 0,
-             Lm = 0,
-             Cm = null,
-             Rm = null;
+                 function rU(...UU) {
+                   return UU[MU[12]] = MU[4], UU[MU[1]] & UU[MU[2]] ^ UU[MU[1]] & UU[MU[19]] ^ UU[MU[2]] & UU[MU[19]]
+                 }
```

#### 1328. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32147-L32151` → after: `L148209-L148211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148209-L148211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148209-L148211) · [Before (L32147-L32151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32147-L32151)

```diff
-           function Hm(mm) {
-             return "true" === (null === mm || void 0 === mm ? void 0 : mm.fatal)
-           }
-           const mx = new Set(["", "custom-games", "shader-packs", "player"]),
-             xx = new Set(["game", "place"]);
+                 function TU(...UU) {
+                   return UU[MU[12]] = MU[2], nU(UU[MU[1]], MU[19]) ^ nU(UU[MU[1]], MU[31]) ^ nU(UU[MU[1]], 22)
+                 }
```

#### 1329. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32153-L32157` → after: `L148213-L148215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148213-L148215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148213-L148215) · [Before (L32153-L32157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32153-L32157)

```diff
-           function Qx(mm) {
-             var xm;
-             const Qm = null !== (xm = mm.toLowerCase().split("/")[1]) && void 0 !== xm ? xm : "";
-             return mx.has(Qm) ? "home" : xx.has(Qm) ? "game" : "play" === Qm ? "play" : "other"
-           }
+                 function fU(UU) {
+                   return nU(UU, MU[9]) ^ nU(UU, 11) ^ nU(UU, 25)
+                 }
```

#### 1330. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32159-L32162` → after: `L148217-L148219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148217-L148219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148217-L148219) · [Before (L32159-L32162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32159-L32162)

```diff
-           function ax() {
-             return Qx("undefined" === typeof location ? "/" : location.pathname)
-           }
-           const Xx = ax();
+                 function WU(...UU) {
+                   return UU[MU[12]] = MU[2], nU(UU[MU[1]], MU[7]) ^ nU(UU[MU[1]], MU[83]) ^ KU(UU[MU[1]], MU[4])
+                 }
```

#### 1331. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32164-L32188` → after: `L148221-L148222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148221-L148222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148221-L148222) · [Before (L32164-L32188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32164-L32188)

```diff
-           function Ox(mm) {
-             const xm = mm.payload;
-             if (!xm.stacktrace) return mm;
-             const am = new URL(Qm.p, location.href).href,
-               Xm = xm.stacktrace.frames.map((mm => function(mm, xm) {
-                 const Qm = Em.exec(mm.filename),
-                   am = Qm && Bm.exec(mm.function);
-                 return Qm && am ? {
-                   ...mm,
-                   filename: `app:///wasm/${am[1]}`,
-                   function: Qm[1],
-                   lineno: 1,
-                   colno: parseInt(Qm[2], 16) - Number(am[2])
-                 } : mm.filename.startsWith(xm) ? {
-                   ...mm,
-                   filename: `app:///${mm.filename.slice(xm.length).split(/[?#]/)[0]}`
- ... (9 more removed lines; see GitHub link above)
+                 function qU(...UU) {
+                   return UU[MU[12]] = MU[2], nU(UU[MU[1]], 17) ^ nU(UU[MU[1]], MU[87]) ^ KU(UU[MU[1]], MU[86])
```

#### 1332. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32194-L32239` → after: `L148225-L148229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148225-L148229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148225-L148229) · [Before (L32194-L32239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32194-L32239)

```diff
-           function nx(mm) {
-             if ("exception" === mm.type) {
-               const {
-                 context: Qm,
-                 stacktrace: am
-               } = mm.payload;
-               if (! function(mm) {
-                   return void 0 !== (null === mm || void 0 === mm ? void 0 : mm.fatal)
-                 }(Qm)) {
-                 var xm;
-                 const mm = (null !== (xm = null === am || void 0 === am ? void 0 : am.frames) && void 0 !== xm ? xm : []).find((mm => Im.test(mm.filename)));
-                 if (mm && (0, cm.m)(mm.filename)) return null
-               }
-               if (!Hm(Qm)) {
-                 if (zm >= im) return null;
-                 zm++
- ... (30 more removed lines; see GitHub link above)
+                 function RU(...pU) {
+                   var aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU;
+                   for (lU(pU[MU[12]] = MU[19], pU[MU[19]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), pU[MU[88]] = new Array(MU[89])), lU(pU[MU[1]][pU[MU[2]] >> MU[8]] |= MU[36] << MU[44] - pU[MU[2]] % MU[85], pU[ … [truncated]
+                     for (lU(aU = pU[MU[19]][MU[1]], EU = pU[MU[19]][MU[2]], cU = pU[MU[19]][MU[19]], XU = pU[MU[19]][MU[4]], dU = pU[MU[19]][MU[45]], HU = pU[MU[19]][MU[8]], sU = pU[MU[19]][MU[9]], hU = pU[MU[19]][MU[7]]), vU = MU[1]; vU < MU[89]; vU++) lU(pU[MU[88]][vU] = vU < M … [truncated]
+                     lU(pU[MU[19]][MU[1]] = FU(aU, pU[MU[19]][MU[1]]), pU[MU[19]][MU[2]] = FU(EU, pU[MU[19]][MU[2]]), pU[MU[19]][MU[19]] = FU(cU, pU[MU[19]][MU[19]]), pU[MU[19]][MU[4]] = FU(XU, pU[MU[19]][MU[4]]), pU[MU[19]][MU[45]] = FU(dU, pU[MU[19]][MU[45]]), pU[MU[19]][MU[8]]  … [truncated]
```

#### 1333. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32241-L32247` → after: `L148231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148231) · [Before (L32241-L32247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32241-L32247)

```diff
-                 };
-               return {
-                 ...mm,
-                 meta: em,
-                 payload: {
-                   ...xm,
-                   context: Qm
+                   return pU[MU[19]]
```

#### 1334. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32253-L32262` → after: `L148234-L148236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148234-L148236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148234-L148236) · [Before (L32253-L32262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32253-L32262)

```diff
-           function gx(mm) {
-             var xm;
-             const Qm = null === (xm = mm.meta.page) || void 0 === xm ? void 0 : xm.url;
-             return Qm ? {
-               ...mm,
-               meta: {
-                 ...mm.meta,
-                 page: {
-                   ...mm.meta.page,
-                   url: Qm.split(/[?#]/)[0]
+                 function FU(UU, pU) {
+                   var aU = (UU & MU[91]) + (pU & MU[91]);
+                   return (UU >> MU[64]) + (pU >> MU[64]) + (aU >> MU[64]) << MU[64] | aU & MU[91]
```

#### 1335. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32264-L32265` → after: `L148238-L148252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148238-L148252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148238-L148252) · [Before (L32264-L32265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32264-L32265)

```diff
-               }
-             } : mm
+                 return lU(UU[MU[12]] = MU[1], UU[MU[61]] = MU[1], UU[MU[74]] = ""), UU[-MU[90]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16 … [truncated]
+                   hex: function(...UU) {
+                     return UU[MU[12]] = MU[2], HU(EU(DU(UU[MU[1]])))
+                   },
+                   b64: pU,
+                   any: aU,
+                   hex_hmac: function(UU, pU) {
+                     return HU(cU(DU(UU), DU(pU)))
+                   },
+                   b64_hmac: pU,
+                   any_hmac: aU
+                 }
+               }(), console.log(UU[MU[92]]))
+             }
+             VU(MU[58]) in rU && pU(), qU = MU[49]
```

#### 1336. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32268-L32291` → after: `L148269-L148271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148269-L148271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148269-L148271) · [Before (L32268-L32291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32268-L32291)

```diff
-           function Yx() {
-             return Cm ??= Qm.e(41).then((() => Qm(11177))).then((mm => mm.initializeFaro({
-               url: (0, Ym.isThroughDiscordProxy)() ? `https://${Om.b.discordDomain}/jotunn/r` : Um,
-               app: {
-                 name: "bloxd-web",
-                 version: String(Xm.c),
-                 release: String(Xm.c),
-                 environment: (0, am.e)() ? "preprod" : "prod"
-               },
-               instrumentations: Mm ? [new mm.WebVitalsInstrumentation] : [],
-               webVitalsInstrumentation: {
-                 trackAttributionSources: !0
-               },
-               sessionTracking: {
-                 enabled: !1
-               },
- ... (8 more removed lines; see GitHub link above)
+         function uU(...UU) {
+           return UU[MU[12]] = MU[2], typeof XU[UU[MU[1]]] === MU[17] ? XU[UU[MU[1]]] = BU(dU[UU[MU[1]]]) : XU[UU[MU[1]]]
+         }
```

#### 1337. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32293-L32294` → after: `L148273-L148605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148273-L148605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148273-L148605) · [Before (L32293-L32294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32293-L32294)

```diff
-           function cx(mm) {
-             vx = mm
+         function YU(...UU) {
+           var pU;
+           lU(UU[MU[12]] = MU[1], pU = function(...UU) {
+             lU(UU[MU[12]] = MU[2], this.capacity = UU[MU[1]], this.length = MU[1], this.map = {}, this.head = MU[52], this.tail = MU[52])
+           }, pU.prototype.get = function(...UU) {
+             var pU;
+             return lU(UU[MU[12]] = MU[2], pU = this.map[UU[MU[1]]]), pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -MU[2]
+           }, pU.prototype.put = function(...UU) {
+             lU(UU[MU[12]] = MU[19], this.map[UU[MU[1]]] ? (this.remove(this.map[UU[MU[1]]]), this.insert(UU[MU[1]], UU[MU[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[MU[1]], UU[MU[2]])) : (this.insert(UU[MU[1]], UU[MU[2]]), this.length++))
+           }, pU.prototype.remove = function(...UU) {
+             lU(UU[MU[12]] = MU[2], UU[MU[2]] = UU[MU[1]].prev, UU[MU[40]] = UU[MU[1]].next), UU[MU[40]] && (UU[MU[40]].prev = UU[MU[2]]), UU[MU[2]] && (UU[MU[2]].next = UU[MU[40]]), this.head === UU[MU[1]] && (this.head = UU[MU[40]]), this.tail === UU[MU[1]] && (this.tail = UU[MU … [truncated]
+           }, pU.prototype.insert = function(...UU) {
+             lU(UU[MU[12]] = MU[19], UU[MU[98]] = new List(UU[MU[1]], UU[MU[2]]), this.tail ? (this.tail.next = UU[MU[98]], UU[MU[98]].prev = this.tail, this.tail = UU[MU[98]]) : (this.tail = UU[MU[98]], this.head = UU[MU[98]]), this.map[UU[MU[1]]] = UU[MU[98]])
+           }, console.log(pU))
+         }
+         if (VU(169) + MU[97] in rU && YU(), zU[uU(MU[99])][uU(MU[100])] === uU(MU[78]) || zU[uU(MU[99])][uU(MU[100])] === uU(173)) {
+ ... (317 more added lines; see GitHub link above)
```

#### 1338. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32296-L32298` → after: `L148607-L148626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148607-L148626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148607-L148626) · [Before (L32296-L32298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32296-L32298)

```diff
- 
-           function Kx(mm, xm) {
-             if (null === vx) return {};
+         };
+         return (0, bU.jsxs)(nU.V, {
+           className: "StreakFreezeControl",
+           disabled: DU || cU,
+           ariaLabel: hU("streakSave:freezeCount", {
+             count: pU
+           }),
+           onClick: () => {
+             AU()
+           },
+           children: ["\ud83e\uddca ", pU]
+         })
+       }
+ 
+       function TU(UU, pU, aU) {
+         const XU = void 0 !== (null === UU || void 0 === UU ? void 0 : UU.streakFreezePrice);
+ ... (4 more added lines; see GitHub link above)
```

#### 1339. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32300` → after: `L148628-L148631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148628-L148631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148628-L148631) · [Before (L32300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32300)

```diff
-               return vx(mm, xm)
+               const EU = await dU.e.checkStreak(pU, {
+                 today: (0, cU.n)()
+               });
+               !UU && "checked" === EU.outcome && EU.used.frozen.length > 0 && await aU()
```

#### 1340. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32302` → after: `L148633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148633) · [Before (L32302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32302)

```diff
-               return console.warn("Failed to annotate a logged client error", Qm), {}
+               console.error("Failed to check the streak", EU)
```

#### 1341. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32305-L32307` → after: `L148638-L148670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148638-L148670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148638-L148670) · [Before (L32305-L32307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32305-L32307)

```diff
- 
-           function yx(mm) {
-             Rm = mm
+         }), [XU, pU])
+       }
+       const fU = new Set;
+ 
+       function WU() {
+         const {
+           userContext: UU,
+           isUserContextUpdating: pU
+         } = (0, MU.d)(), {
+           t: aU,
+           selectedLanguage: hU
+         } = (0, HU.J)();
+         return (0, EU.useEffect)((() => {
+           const EU = UU.getPlayerName();
+           if (pU || !EU) return;
+           const HU = (0, cU.n)(),
+ ... (17 more added lines; see GitHub link above)
```

#### 1342. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32309-L32311` → after: `L148672-L148865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148672-L148865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148672-L148865) · [Before (L32309-L32311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32309-L32311)

```diff
- 
-           function ex(mm) {
-             jm = mm, null !== Cm && Fx((() => {}), "Failed to name the player in Faro")
+         }), [UU, pU, aU, hU.code]), null
+       }
+       async function qU(UU, pU, aU, EU, XU) {
+         var dU, HU;
+         let {
+           state: sU,
+           playDays: DU,
+           used: vU
+         } = UU;
+         const AU = pU - 1,
+           nU = vU.frozen.length > 0 ? Math.max(...vU.frozen) : (null !== (dU = sU.frozenPlayDays) && void 0 !== dU ? dU : []).includes(AU) ? AU : null;
+         if (null === nU) return;
+         const MU = new Set(null !== (HU = (0, cU.r)(DU)) && void 0 !== HU ? HU : []);
+         if (!0 !== await hU.NotificationProvider.showPromptPopup({
+             title: "streakSave:freezeUsedTitle",
+             subtitle: vU.frozen.length > 1 ? "streakSave:freezesUsedDetail" : "streakSave:freezeUsedDetail",
+ ... (178 more added lines; see GitHub link above)
```

#### 1343. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32313-L32330` → after: `L148867-L149080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R148867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L148867-L149080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L148867-L149080) · [Before (L32313-L32330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32313-L32330)

```diff
- 
-           function Fx(mm, xm) {
-             Yx().then((xm => {
-               ! function(mm) {
-                 var xm, Qm, am;
-                 const Xm = mm.api.getSession(),
-                   Om = null !== (xm = (0, Km.s)()) && void 0 !== xm ? xm : null === Xm || void 0 === Xm ? void 0 : Xm.id;
-                 (null === Xm || void 0 === Xm ? void 0 : Xm.id) === Om && (null === Xm || void 0 === Xm || null === (Qm = Xm.attributes) || void 0 === Qm ? void 0 : Qm.diag_claim) === (null === (am = Rm) || void 0 === am ? void 0 : am.diag_claim) || mm.api.setSession({
-                   id: Om,
-                   ...null !== Rm && {
-                     attributes: {
-                       ...Rm
-                     }
-                   }
-                 }), jm !== qm && (mm.api.setUser(jm), qm = jm)
-               }(xm), mm(xm)
- ... (2 more removed lines; see GitHub link above)
+         };
+         return (0, nU.jsx)(vU.j, {
+           className: "PlayerProfileStreakSave",
+           loading: VU,
+           disabled: dU,
+           onClick: () => {
+             rU()
+           },
+           analyticsClick: {
+             id: "streak_save.open",
+             value: String(aU - pU)
+           },
+           children: (0, nU.jsxs)("span", {
+             className: "PlayerProfileStreakSaveLabel",
+             children: [MU("streakSave:repairButton"), " \ud83d\udd25 ", (0, nU.jsx)(hU.j, {
+               amount: XU
+ ... (198 more added lines; see GitHub link above)
```

#### 1344. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32333-L32338` → after: `L149086-L149536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149086-L149536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149086-L149536) · [Before (L32333-L32338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32333-L32338)

```diff
- 
-           function bx(mm, xm) {
-             pm() && Fx((Qm => {
-               Qm.api.pushLog([mm], {
-                 context: xm,
-                 skipDedupe: !0
+         }), [DU, XU, EU]);
+         const AU = new Set;
+         return UU.flatMap((UU => {
+           var EU, cU;
+           if ("bloxd" === UU.type) {
+             const EU = (0, lU.p)(UU.gameNameWithVariation),
+               cU = VU.e[EU];
+             if (!cU || AU.has(EU)) return [];
+             AU.add(EU);
+             const XU = (0, vU.l)(EU, cU.smallPicture);
+             if ("classic_worlds" === EU) return [{
+               key: `bloxd-${EU}`,
+               eyebrow: cU.cardEyebrow ? pU(cU.cardEyebrow) : null,
+               name: pU("game:worlds"),
+               variationTitle: null,
+               thumbnail: XU,
+ ... (435 more added lines; see GitHub link above)
```

#### 1345. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32340-L32353` → after: `L149538-L149565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149538-L149565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149538-L149565) · [Before (L32340-L32353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32340-L32353)

```diff
-             }), "Failed to send a diag log item")
-           }
- 
-           function Vx() {
-             Mm && ((0, bm.j)(), sm(), (0, ym.g)(), Fx((() => {}), "Failed to start web vitals logging"))
-           }
- 
-           function Dx(mm, xm, Qm) {
-             Mm && Fx((am => {
-               am.api.pushMeasurement({
-                 type: mm,
-                 values: xm
-               }, {
-                 context: Qm
+             })]
+           }), (0, IU.jsxs)("div", {
+             className: "MyWorldsBlock OwnedWorldsBlock",
+             children: [(0, IU.jsxs)("h1", {
+               className: "MyWorldsSectionTitle",
+               children: [(0, IU.jsx)(WU.d, {
+                 name: "planet-ringed",
+                 kit: "duotone"
+               }), (0, IU.jsxs)("div", {
+                 className: "MyWorldsSectionTitleText",
+                 children: [(0, IU.jsx)("div", {
+                   className: "MyWorldsSectionTitleTextBackground"
+                 }), cU("homePage:ownedWorlds")]
+               })]
+             }), (0, IU.jsx)("div", {
+               className: "MyWorldsList",
+ ... (12 more added lines; see GitHub link above)
```

#### 1346. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32355-L32371` → after: `L149567-L149625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149567-L149625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149567-L149625) · [Before (L32355-L32371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32355-L32371)

```diff
-             }), "Failed to log client measurement")
-           }
- 
-           function ux(mm) {
-             Mm && Ax(mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }
- 
-           function Px(mm) {
-             let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             pm() && Ax(mm, xm)
-           }
- 
-           function tx(mm, xm) {
-             pm() && Fx((Qm => {
-               Qm.api.pushLog([mm], {
-                 context: xm,
- ... (1 more removed lines; see GitHub link above)
+             })]
+           })]
+         })
+       }
+ 
+       function tU() {
+         return aU.e(150).then((() => aU(43162))).then((UU => {
+           let {
+             showFirstWorldSetupPopup: pU
+           } = UU;
+           return pU
+         }))
+       }
+ 
+       function JU(UU) {
+         DU.NotificationProvider.showAlertPopup({
+ ... (43 more added lines; see GitHub link above)
```

#### 1347. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32373-L32384` → after: `L149627-L149770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149627-L149770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149627-L149770) · [Before (L32373-L32384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32373-L32384)

```diff
-             }), "Failed to send a client log line")
-           }
- 
-           function Jx() {
-             pm() && Yx().catch((() => {}))
-           }
- 
-           function Ax(mm, xm) {
-             try {
-               const Qm = {
-                   ...(0, gm.b)(),
-                   ...xm
+             }), (UU => {
+               console.error("Couldn't load the first world setup", UU), cU.current = !1, hU(), DU.NotificationProvider.showAlertPopup({
+                 title: "homePage:loadInterrupted",
+                 subtitle: "homePage:loadInterruptedHelp",
+                 confirmText: "general:ok"
+               })
+             })))
+           }), [dU, hU]);
+         return {
+           handleClick: (0, HU.useCallback)((UU => {
+             if (EU || UU) return void yU((UU => (0, IU.jsx)(QU, {
+               closePopup: UU
+             })));
+             if (XU.current) return;
+             const pU = yU((UU => (0, IU.jsx)(eU, {
+               closePopup: UU,
+ ... (128 more added lines; see GitHub link above)
```

#### 1348. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L32386-L32401` → after: `L149772-L149774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R149772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L149772-L149774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/main.js#L149772-L149774) · [Before (L32386-L32401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/main.js#L32386-L32401)

```diff
-                 am = function(mm) {
-                   return mm instanceof Error ? mm : new Error("string" === typeof mm ? mm : String(mm))
-                 }(mm),
-                 Xm = `${am.name}: ${am.message}`;
-               if ((0, cm.g)(Xm)) return;
-               const Om = `${Xm}|${JSON.stringify(Qm)}`,
-                 nm = Hm(Qm);
-               if (Wm.has(Om) || !nm && Wm.size - Lm >= wm) return;
-               Wm.add(Om), nm && Lm++;
-               const Ym = {
-                 ...Qm,
-                 ...Kx(am, Qm)
-               };
-               Fx((mm => {
-                 mm.api.pushError(am, {
-                   context: Ym
+                 children: (0, fU.jsx)("div", {
+                   className: "CustomLobbyBackgroundEmojis",
+                   children: rU && zU(xU)
```
